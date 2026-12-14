-- Child profiles: one account, up to N children (N = device limit of the plan: free 1, monthly 2,
-- quarterly 3, yearly 4). Each child has its own lesson progress.
--
-- Design (no data is moved):
--   * The account's existing progress IS the first child. That child is stored with is_primary = true and
--     every progress row it owns keeps its current key: child_id = '00000000-...' in the adventure tables,
--     device_id = 'account_<user>' in lesson_progress (German/Spanish). Nothing is rewritten.
--   * A second/third/fourth child gets real keys: child_id = children.id in the adventure tables,
--     device_id = 'child_<children.id>' in lesson_progress.
--   * Every existing function keeps its signature and behaviour (it acts for the primary child), so the
--     current site keeps working unchanged until the new code sends a child id.
--
-- Rollback: migrations/child-profiles-rollback.sql
begin;

-- 1. children ---------------------------------------------------------------------------------------
create table if not exists public.children (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 30),
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index if not exists children_one_primary on public.children(user_id) where is_primary;
create index if not exists children_user_idx on public.children(user_id, created_at);
alter table public.children enable row level security;
revoke all on public.children from public, anon;
grant select, insert, update, delete on public.children to authenticated;
grant all on public.children to service_role;
drop policy if exists children_own on public.children;
create policy children_own on public.children for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- The progress key of a child. Primary (or no child) = the zero uuid = the account's existing progress.
create or replace function public.pixa_child_key(p_user uuid, p_child uuid)
returns uuid language sql stable security definer set search_path = '' as $$
  select case
    when p_child is null or p_child = '00000000-0000-0000-0000-000000000000'::uuid then '00000000-0000-0000-0000-000000000000'::uuid
    when exists (select 1 from public.children c where c.id = p_child and c.user_id = p_user and c.is_primary) then '00000000-0000-0000-0000-000000000000'::uuid
    when exists (select 1 from public.children c where c.id = p_child and c.user_id = p_user) then p_child
    else null end
$$;

-- Children allowed for the account's plan (same numbers as devices).
create or replace function public.pixa_children_limit(p_user uuid)
returns int language sql stable security definer set search_path = '' as $$
  select public.pixa_device_limit_for(coalesce(public.pixa_plan_of(p_user), 'free'))
$$;

create or replace function public.pixa_children_guard() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.children c where c.user_id = new.user_id) >= public.pixa_children_limit(new.user_id)
     and not public.pixa_is_owner_id(new.user_id) then
    raise exception 'children_limit' using errcode = '42501';
  end if;
  -- the first child of an account is the primary one (owns the existing progress)
  if not exists (select 1 from public.children c where c.user_id = new.user_id) then new.is_primary := true;
  else new.is_primary := false; end if;
  return new;
end $$;
drop trigger if exists children_guard on public.children;
create trigger children_guard before insert on public.children for each row execute function public.pixa_children_guard();

-- 2. adventure tables get a child_id; existing rows = primary child -------------------------------------
alter table public.adventure_progress add column if not exists child_id uuid not null default '00000000-0000-0000-0000-000000000000'::uuid;
alter table public.adventure_attempts add column if not exists child_id uuid not null default '00000000-0000-0000-0000-000000000000'::uuid;
alter table public.adventure_progress drop constraint if exists adventure_progress_pkey;
alter table public.adventure_progress add primary key (user_id, child_id, language, lesson_id);
drop index if exists public.adventure_attempts_one_open;
create unique index adventure_attempts_one_open on public.adventure_attempts(user_id, child_id, language, lesson_id) where not completed and not abandoned;

-- 3. adventure functions with a child; the old signatures call them with the primary child ---------------
create or replace function public.adventure_access_allowed(p_user uuid, p_language text, p_lesson text, p_child uuid)
returns boolean language plpgsql stable security definer set search_path = '' as $$
-- Same rule as the live function (2026-12-14), including guests (anonymous sessions: first lesson only);
-- the sequence check now reads the given child's progress.
declare v_ver text; v_ord int; v_anon boolean; v_key uuid := public.pixa_child_key(p_user, p_child);
begin
  if p_user is null or v_key is null then return false; end if;
  select u.is_anonymous into v_anon from auth.users u where u.id=p_user and (u.is_anonymous or u.email_confirmed_at is not null);
  if v_anon is null then return false; end if;
  select catalog_version into v_ver from public.adventure_catalog_active;
  if not public.adventure_catalog_verified(v_ver) then return false; end if;
  select c.ord into v_ord from public.adventure_catalog c where c.catalog_version=v_ver and c.language=p_language and c.lesson_id=p_lesson;
  if v_ord is null then return false; end if;
  if v_anon then return v_ord = 1; end if;
  if public.pixa_is_owner_id(p_user) then return true; end if;
  if v_ord = 1 then return true; end if;
  if not exists (select 1 from public.subscriptions s where s.user_id=p_user and public.pixa_sub_active(s)) then return false; end if;
  return not exists (
    select 1 from public.adventure_catalog c
    where c.catalog_version=v_ver and c.language=p_language and c.ord < v_ord
      and not exists (select 1 from public.adventure_progress p
        where p.user_id=p_user and p.child_id=v_key and p.language=c.language and p.lesson_id=c.lesson_id and p.completed));
end $$;
create or replace function public.adventure_access_allowed(p_user uuid, p_language text, p_lesson text)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.adventure_access_allowed(p_user, p_language, p_lesson, null::uuid)
$$;

create or replace function public.adventure_begin_attempt(p_user uuid, p_language text, p_lesson text, p_catalog_version text, p_state jsonb, p_ttl_minutes int, p_child uuid)
returns table(attempt_id uuid, revision integer, state jsonb, resumed boolean) language plpgsql security definer set search_path = '' as $$
declare v_id uuid; a public.adventure_attempts; v_key uuid := public.pixa_child_key(p_user, p_child);
begin
  if public.pixa_is_owner_id(p_user) then raise exception 'owner_preview_no_save' using errcode='42501'; end if;
  if v_key is null then raise exception 'lesson_locked' using errcode='42501'; end if;
  if not public.adventure_access_allowed(p_user,p_language,p_lesson,p_child) then raise exception 'lesson_locked' using errcode='42501'; end if;
  if p_catalog_version is distinct from (select catalog_version from public.adventure_catalog_active) then raise exception 'catalog_mismatch' using errcode='22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_user::text||'|'||v_key::text||'|'||p_language||'|'||p_lesson,0));
  update public.adventure_attempts t set abandoned=true where t.user_id=p_user and t.child_id=v_key and t.language=p_language and t.lesson_id=p_lesson and not t.completed and not t.abandoned and (t.expires_at <= now() or t.catalog_version <> p_catalog_version or t.state->>'terminal' = 'true');
  select * into a from public.adventure_attempts t
    where t.user_id=p_user and t.child_id=v_key and t.language=p_language and t.lesson_id=p_lesson and t.catalog_version=p_catalog_version
      and not t.completed and not t.abandoned and t.expires_at > now()
    order by t.created_at desc limit 1 for update;
  if found then return query select a.id, a.revision, a.state, true; return; end if;
  insert into public.adventure_attempts(user_id,child_id,catalog_version,language,lesson_id,state,expires_at)
  values(p_user,v_key,p_catalog_version,p_language,p_lesson,coalesce(p_state,'{}'::jsonb),now()+make_interval(mins=>least(greatest(p_ttl_minutes,5),1440)))
  returning id into v_id;
  return query select v_id, 0, coalesce(p_state,'{}'::jsonb), false;
end $$;
create or replace function public.adventure_begin_attempt(p_user uuid, p_language text, p_lesson text, p_catalog_version text, p_state jsonb default '{}'::jsonb, p_ttl_minutes int default 120)
returns table(attempt_id uuid, revision integer, state jsonb, resumed boolean) language sql security definer set search_path = '' as $$
  select * from public.adventure_begin_attempt(p_user, p_language, p_lesson, p_catalog_version, p_state, p_ttl_minutes, null::uuid)
$$;

create or replace function public.adventure_get_resume(p_user uuid, p_language text, p_lesson text, p_child uuid)
returns table(attempt_id uuid, revision integer, state jsonb, expires_at timestamptz) language sql stable security definer set search_path = '' as $$
  select t.id, t.revision, t.state, t.expires_at from public.adventure_attempts t
  where t.user_id=p_user and t.child_id=public.pixa_child_key(p_user,p_child) and t.language=p_language and t.lesson_id=p_lesson
    and t.catalog_version=(select catalog_version from public.adventure_catalog_active)
    and not t.completed and not t.abandoned and t.expires_at > now()
    and public.adventure_access_allowed(p_user,p_language,p_lesson,p_child)
  order by t.created_at desc limit 1
$$;
create or replace function public.adventure_get_resume(p_user uuid, p_language text, p_lesson text)
returns table(attempt_id uuid, revision integer, state jsonb, expires_at timestamptz) language sql stable security definer set search_path = '' as $$
  select * from public.adventure_get_resume(p_user, p_language, p_lesson, null::uuid)
$$;

-- save: the attempt row already carries its child_id, so the signature does not change; only the
-- progress upsert now keys on (user, child, language, lesson).
create or replace function public.adventure_save_attempt(p_user uuid, p_attempt uuid, p_expected_revision int, p_state jsonb, p_completed boolean, p_score int, p_position jsonb default null)
returns table(revision integer, completed boolean, saved boolean) language plpgsql security definer set search_path = '' as $$
declare a public.adventure_attempts; v_score int := least(greatest(coalesce(p_score,0),0),100); v_done boolean := coalesce(p_completed,false);
begin
  if public.pixa_is_owner_id(p_user) then raise exception 'owner_preview_no_save' using errcode='42501'; end if;
  select * into a from public.adventure_attempts t where t.id=p_attempt and t.user_id=p_user for update;
  if not found then raise exception 'attempt_not_found' using errcode='42501'; end if;
  if a.expires_at <= now() then raise exception 'attempt_expired' using errcode='42501'; end if;
  if a.catalog_version is distinct from (select catalog_version from public.adventure_catalog_active) then raise exception 'catalog_stale' using errcode='42501'; end if;
  if a.revision <> p_expected_revision then raise exception 'revision_conflict' using errcode='40001'; end if;
  if a.abandoned then raise exception 'attempt_expired' using errcode='42501'; end if;
  if a.completed then raise exception 'attempt_finished' using errcode='42501'; end if;
  if not public.adventure_access_allowed(p_user,a.language,a.lesson_id,case when a.child_id='00000000-0000-0000-0000-000000000000'::uuid then null else a.child_id end) then raise exception 'lesson_locked' using errcode='42501'; end if;
  update public.adventure_attempts t set state=coalesce(p_state,t.state), revision=t.revision+1, completed=v_done, expires_at=greatest(t.expires_at, now() + interval '120 minutes') where t.id=a.id;
  if v_done then
    insert into public.adventure_progress(user_id,child_id,language,lesson_id,completed,best_score,position)
      values(p_user,a.child_id,a.language,a.lesson_id,true,v_score,'{}'::jsonb)
    on conflict (user_id,child_id,language,lesson_id) do update
      set completed = true,
          best_score = greatest(public.adventure_progress.best_score, excluded.best_score),
          position = '{}'::jsonb,
          updated_at = now();
  elsif p_position is not null then
    insert into public.adventure_progress(user_id,child_id,language,lesson_id,completed,best_score,position)
      values(p_user,a.child_id,a.language,a.lesson_id,false,0,p_position)
    on conflict (user_id,child_id,language,lesson_id) do update
      set position = case when public.adventure_progress.completed then public.adventure_progress.position else excluded.position end,
          updated_at = now();
  end if;
  return query select a.revision+1, v_done, v_done;
end $$;

create or replace function public.adventure_allowed_lessons(p_user uuid, p_language text, p_child uuid)
returns table(lesson_id text) language sql stable security definer set search_path = '' as $$
  select c.lesson_id from public.adventure_catalog c
  where c.catalog_version=(select catalog_version from public.adventure_catalog_active)
    and c.language=p_language and public.adventure_access_allowed(p_user,c.language,c.lesson_id,p_child)
  order by c.ord
$$;
create or replace function public.adventure_allowed_lessons(p_user uuid, p_language text)
returns table(lesson_id text) language sql stable security definer set search_path = '' as $$
  select * from public.adventure_allowed_lessons(p_user, p_language, null::uuid)
$$;

revoke all on function public.pixa_child_key(uuid,uuid), public.pixa_children_limit(uuid),
  public.adventure_access_allowed(uuid,text,text,uuid), public.adventure_begin_attempt(uuid,text,text,text,jsonb,int,uuid),
  public.adventure_get_resume(uuid,text,text,uuid), public.adventure_allowed_lessons(uuid,text,uuid) from public, anon, authenticated;
grant execute on function public.pixa_child_key(uuid,uuid), public.pixa_children_limit(uuid),
  public.adventure_access_allowed(uuid,text,text,uuid), public.adventure_begin_attempt(uuid,text,text,text,jsonb,int,uuid),
  public.adventure_get_resume(uuid,text,text,uuid), public.adventure_allowed_lessons(uuid,text,uuid) to service_role;
grant execute on function public.pixa_children_limit(uuid) to authenticated;

-- 4. German/Spanish (lesson_progress): a child writes under device_id 'child_<id>' --------------------
create or replace function public.pixa_progress_key(p_user uuid, p_child uuid)
returns text language sql stable security definer set search_path = '' as $$
  select case
    when k.key is null then null
    when k.key = '00000000-0000-0000-0000-000000000000'::uuid then 'account_' || p_user::text
    else 'child_' || k.key::text end
  from (select public.pixa_child_key(p_user, p_child) as key) k
$$;

create or replace function public.pixa_progress_write_allowed(p_user uuid, p_lesson text, p_child uuid)
returns boolean language plpgsql stable security definer set search_path = '' as $$
declare
  v_lesson text := public.pixa_canonical_lesson(p_lesson);
  v_idx int := public.pixa_lesson_index(v_lesson);
  v_key uuid := public.pixa_child_key(p_user, p_child);
  v_has_sub boolean;
begin
  if p_user is null or v_key is null then return false; end if;
  if v_idx = 0 then return false; end if;
  if public.pixa_is_owner_id(p_user) then return true; end if;
  if v_idx = 1 then return true; end if;
  select exists(select 1 from public.subscriptions s where s.user_id=p_user and public.pixa_sub_active(s)) into v_has_sub;
  if not v_has_sub then return false; end if;
  return not exists (
    select 1 from public.pixa_lesson_order() l
    where l.lang = (select lang from public.pixa_lesson_order() where id = v_lesson)
      and l.ord < v_idx
      and not exists (
        select 1 from public.lesson_progress lp
        where lp.user_id = p_user
          -- primary child: every row of the account counts, exactly as before; other children: only their rows
          and (v_key = '00000000-0000-0000-0000-000000000000'::uuid and lp.device_id not like 'child\_%'
               or lp.device_id = 'child_' || v_key::text)
          and public.pixa_canonical_lesson(lp.lesson_id) = l.id
          and coalesce(lp.completed,false)
      )
  );
end $$;
-- the old two-argument version keeps its exact rule for the primary child
create or replace function public.pixa_progress_write_allowed(p_user uuid, p_lesson text)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.pixa_progress_write_allowed(p_user, p_lesson, null::uuid)
$$;

create or replace function public.pixa_save_lesson_progress(p_lesson text, p_stars integer, p_completed boolean, p_position jsonb, p_child uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_lesson text := public.pixa_canonical_lesson(p_lesson);
  v_stars int := least(greatest(coalesce(p_stars, 0), 0), 3);
  v_dev text;
  v_id uuid;
  v_pg int; v_pl int; v_pp text;
begin
  if v_user is null or not public.pixa_registered() then raise exception 'auth_required' using errcode='42501'; end if;
  v_dev := public.pixa_progress_key(v_user, p_child);
  if v_dev is null then raise exception 'unknown_child' using errcode='42501'; end if;
  if not public.pixa_progress_write_allowed(v_user, v_lesson, p_child) then raise exception 'lesson_locked' using errcode='42501'; end if;
  update public.lesson_progress set
    completed = completed or p_completed,
    completed_at = case when completed or p_completed then coalesce(completed_at, now()) else null end,
    stars = greatest(coalesce(stars,0), v_stars),
    current_group = coalesce((p_position->>'current_group')::int, current_group),
    current_letter = coalesce((p_position->>'current_letter')::int, current_letter),
    current_phase = coalesce(p_position->>'current_phase', current_phase),
    updated_at = now()
  where device_id = v_dev and lesson_id = v_lesson and user_id = v_user
  returning id into v_id;
  if not found then
    if v_dev like 'account\_%' and (p_position is null or (p_position->>'current_group') is null
       or (p_position->>'current_letter') is null or (p_position->>'current_phase') is null) then
      select lp.current_group, lp.current_letter, lp.current_phase into v_pg, v_pl, v_pp
      from public.lesson_progress lp
      where lp.user_id = v_user and lp.device_id not like 'child\_%' and public.pixa_canonical_lesson(lp.lesson_id) = v_lesson
      order by lp.updated_at desc limit 1;
    end if;
    begin
      insert into public.lesson_progress(user_id, device_id, lesson_id, completed, completed_at, stars, current_group, current_letter, current_phase)
      values (v_user, v_dev, v_lesson, p_completed, case when p_completed then now() else null end, v_stars,
              coalesce((p_position->>'current_group')::int, v_pg, 0),
              coalesce((p_position->>'current_letter')::int, v_pl, 0),
              coalesce(p_position->>'current_phase', v_pp, 'learn-letter'))
      returning id into v_id;
    exception when unique_violation then
      update public.lesson_progress set
        completed = completed or p_completed,
        completed_at = case when completed or p_completed then coalesce(completed_at, now()) else null end,
        stars = greatest(coalesce(stars,0), v_stars),
        current_group = coalesce((p_position->>'current_group')::int, current_group),
        current_letter = coalesce((p_position->>'current_letter')::int, current_letter),
        current_phase = coalesce(p_position->>'current_phase', current_phase),
        updated_at = now()
      where device_id = v_dev and lesson_id = v_lesson and user_id = v_user
      returning id into v_id;
      if not found then raise exception 'progress_device_key_conflict' using errcode='42501'; end if;
    end;
  end if;
end $$;
-- the old four-argument version is unchanged in behaviour (primary child)
create or replace function public.pixa_save_lesson_progress(p_lesson text, p_stars integer default null, p_completed boolean default false, p_position jsonb default null)
returns void language sql security definer set search_path = '' as $$
  select public.pixa_save_lesson_progress(p_lesson, p_stars, p_completed, p_position, null::uuid)
$$;

create or replace function public.pixa_lesson_access(p_lesson text, p_device text, p_child uuid)
returns text language plpgsql stable security definer set search_path = '' as $$
declare v_idx int := public.pixa_lesson_index(public.pixa_canonical_lesson(p_lesson));
begin
  if v_idx = 0 then return 'locked'; end if;
  if v_idx > 1 then
    if auth.uid() is null or not public.pixa_registered() then return 'locked'; end if;
    if not public.pixa_progress_write_allowed(auth.uid(), p_lesson, p_child) then return 'locked'; end if;
  end if;
  if not public.pixa_device_allowed(p_device) then return 'device'; end if;
  return 'ok';
end $$;

revoke all on function public.pixa_progress_key(uuid,uuid), public.pixa_progress_write_allowed(uuid,text,uuid) from public, anon, authenticated;
grant execute on function public.pixa_save_lesson_progress(text,integer,boolean,jsonb,uuid), public.pixa_lesson_access(text,text,uuid) to authenticated;

commit;
