-- Let a build name the catalog version it grades against.
--
-- Why: the book's lessons (u1l1 among them) live under the book's label, and the active
-- label does not contain them. adventure_access_allowed looks a lesson up under the ACTIVE
-- label only, and adventure_begin_attempt refuses any label that is not the active one, so
-- a preview pinned to the book's label can neither find the lesson nor start an attempt.
--
-- What this does: the same functions, with the version they grade against as an argument.
-- Production still passes the active label and behaves exactly as before; a preview passes
-- the book's label, which must exist in adventure_catalog_versions. No row is touched, no
-- label moves, nothing is deleted.
--
-- NOT RUN BY US until the owner says so.
begin;

-- One access rule, evaluated against a named version.
create or replace function public.adventure_access_allowed_at(p_user uuid, p_language text, p_lesson text, p_version text)
returns boolean language plpgsql stable security definer set search_path = '' as $$
declare v_ord int;
begin
  if p_user is null then return false; end if;
  if not exists (select 1 from auth.users u where u.id=p_user and u.email_confirmed_at is not null and not u.is_anonymous) then return false; end if;
  if not public.adventure_catalog_verified(p_version) then return false; end if;
  select c.ord into v_ord from public.adventure_catalog c where c.catalog_version=p_version and c.language=p_language and c.lesson_id=p_lesson;
  if v_ord is null then return false; end if;
  if public.pixa_is_owner_id(p_user) then return true; end if;
  if v_ord = 1 then return true; end if;
  if not exists (select 1 from public.subscriptions s where s.user_id=p_user and public.pixa_sub_active(s)) then return false; end if;
  return not exists (
    select 1 from public.adventure_catalog c
    where c.catalog_version=p_version and c.language=p_language and c.ord < v_ord
      and not exists (select 1 from public.adventure_progress p
        where p.user_id=p_user and p.language=c.language and p.lesson_id=c.lesson_id and p.completed));
end $$;

-- The old name keeps its meaning: the active label.
create or replace function public.adventure_access_allowed(p_user uuid, p_language text, p_lesson text)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.adventure_access_allowed_at(p_user, p_language, p_lesson,
    (select catalog_version from public.adventure_catalog_active))
$$;

-- Lessons open to this child, for a named version.
create or replace function public.adventure_allowed_lessons_at(p_user uuid, p_language text, p_version text)
returns table(lesson_id text) language sql stable security definer set search_path = '' as $$
  select c.lesson_id from public.adventure_catalog c
  where c.catalog_version=p_version and c.language=p_language
    and public.adventure_access_allowed_at(p_user,c.language,c.lesson_id,p_version)
  order by c.ord
$$;

create or replace function public.adventure_allowed_lessons(p_user uuid, p_language text)
returns table(lesson_id text) language sql stable security definer set search_path = '' as $$
  select * from public.adventure_allowed_lessons_at(p_user, p_language,
    (select catalog_version from public.adventure_catalog_active))
$$;

-- Begin or resume, against the version the caller names.
create or replace function public.adventure_begin_attempt(p_user uuid, p_language text, p_lesson text, p_catalog_version text, p_state jsonb default '{}'::jsonb, p_ttl_minutes int default 120)
returns table(attempt_id uuid, revision integer, state jsonb, resumed boolean) language plpgsql security definer set search_path = '' as $$
declare v_id uuid; a public.adventure_attempts;
begin
  if public.pixa_is_owner_id(p_user) then raise exception 'owner_preview_no_save' using errcode='42501'; end if;
  if not exists (select 1 from public.adventure_catalog_versions v where v.catalog_version=p_catalog_version) then
    raise exception 'catalog_mismatch' using errcode='22023';
  end if;
  if not public.adventure_access_allowed_at(p_user,p_language,p_lesson,p_catalog_version) then raise exception 'lesson_locked' using errcode='42501'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_user::text||'|'||p_language||'|'||p_lesson,0));
  update public.adventure_attempts t set abandoned=true where t.user_id=p_user and t.language=p_language and t.lesson_id=p_lesson and not t.completed and not t.abandoned and (t.expires_at <= now() or t.catalog_version <> p_catalog_version or t.state->>'terminal' = 'true');
  select * into a from public.adventure_attempts t
    where t.user_id=p_user and t.language=p_language and t.lesson_id=p_lesson and t.catalog_version=p_catalog_version
      and not t.completed and not t.abandoned and t.expires_at > now()
    order by t.created_at desc limit 1 for update;
  if found then return query select a.id, a.revision, a.state, true; return; end if;
  insert into public.adventure_attempts(user_id,catalog_version,language,lesson_id,state,expires_at)
  values(p_user,p_catalog_version,p_language,p_lesson,coalesce(p_state,'{}'::jsonb),now()+make_interval(mins=>least(greatest(p_ttl_minutes,5),1440)))
  returning id into v_id;
  return query select v_id, 0, coalesce(p_state,'{}'::jsonb), false;
end $$;

-- Save, re-checking the attempt's own version.
create or replace function public.adventure_save_attempt(p_user uuid, p_attempt uuid, p_expected_revision int, p_state jsonb, p_completed boolean, p_score int, p_position jsonb default null)
returns table(revision integer, completed boolean, saved boolean) language plpgsql security definer set search_path = '' as $$
declare a public.adventure_attempts; v_score int := least(greatest(coalesce(p_score,0),0),100); v_done boolean := coalesce(p_completed,false);
begin
  if public.pixa_is_owner_id(p_user) then raise exception 'owner_preview_no_save' using errcode='42501'; end if;
  select * into a from public.adventure_attempts t where t.id=p_attempt and t.user_id=p_user for update;
  if not found then raise exception 'attempt_not_found' using errcode='42501'; end if;
  if a.expires_at <= now() then raise exception 'attempt_expired' using errcode='42501'; end if;
  if not exists (select 1 from public.adventure_catalog_versions v where v.catalog_version=a.catalog_version) then raise exception 'catalog_stale' using errcode='42501'; end if;
  if a.revision <> p_expected_revision then raise exception 'revision_conflict' using errcode='40001'; end if;
  if a.abandoned then raise exception 'attempt_expired' using errcode='42501'; end if;
  if a.completed then raise exception 'attempt_finished' using errcode='42501'; end if;
  if not public.adventure_access_allowed_at(p_user,a.language,a.lesson_id,a.catalog_version) then raise exception 'lesson_locked' using errcode='42501'; end if;
  update public.adventure_attempts t set state=coalesce(p_state,t.state), revision=t.revision+1, completed=v_done where t.id=a.id;
  if v_done then
    insert into public.adventure_progress(user_id,language,lesson_id,completed,best_score,position)
      values(p_user,a.language,a.lesson_id,true,v_score,'{}'::jsonb)
    on conflict (user_id,language,lesson_id) do update
      set completed = true,
          best_score = greatest(public.adventure_progress.best_score, excluded.best_score),
          position = '{}'::jsonb,
          updated_at = now();
  elsif p_position is not null then
    insert into public.adventure_progress(user_id,language,lesson_id,completed,best_score,position)
      values(p_user,a.language,a.lesson_id,false,0,p_position)
    on conflict (user_id,language,lesson_id) do update
      set position = case when public.adventure_progress.completed then public.adventure_progress.position else excluded.position end,
          updated_at = now();
  end if;
  return query select a.revision+1, v_done, v_done;
end $$;

-- Resume lookup for a named version (the active one when omitted).
create or replace function public.adventure_get_resume(p_user uuid, p_language text, p_lesson text, p_catalog_version text default null)
returns table(attempt_id uuid, revision integer, state jsonb, expires_at timestamptz) language sql stable security definer set search_path = '' as $$
  select t.id, t.revision, t.state, t.expires_at from public.adventure_attempts t
  where t.user_id=p_user and t.language=p_language and t.lesson_id=p_lesson
    and t.catalog_version=coalesce(p_catalog_version,(select catalog_version from public.adventure_catalog_active))
    and not t.completed and not t.abandoned and t.expires_at > now()
    and public.adventure_access_allowed_at(p_user,p_language,p_lesson,
      coalesce(p_catalog_version,(select catalog_version from public.adventure_catalog_active)))
  order by t.created_at desc limit 1
$$;

revoke all on function public.adventure_access_allowed_at(uuid,text,text,text), public.adventure_allowed_lessons_at(uuid,text,text) from public, anon, authenticated;
grant execute on function public.adventure_access_allowed_at(uuid,text,text,text), public.adventure_allowed_lessons_at(uuid,text,text) to service_role;

commit;
