-- Live definitions read from production on 2026-12-14 before child-profiles.sql (for rollback).
-- adventure_* functions: identical in purpose to migrations/adventure-persistence.sql section 3.
CREATE OR REPLACE FUNCTION public.pixa_progress_write_allowed(p_user uuid, p_lesson text)
 RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO ''
AS $function$
declare
  v_lesson text := public.pixa_canonical_lesson(p_lesson);
  v_idx int := public.pixa_lesson_index(v_lesson);
  v_has_sub boolean;
begin
  if p_user is null then return false; end if;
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
          and public.pixa_canonical_lesson(lp.lesson_id) = l.id
          and coalesce(lp.completed,false)
      )
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.pixa_lesson_access(p_lesson text, p_device text DEFAULT NULL::text)
 RETURNS text LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO ''
AS $function$
begin
  if not public.pixa_can_access_lesson(p_lesson) then return 'locked'; end if;
  if not public.pixa_device_allowed(p_device) then return 'device'; end if;
  return 'ok';
end
$function$;

CREATE OR REPLACE FUNCTION public.pixa_save_lesson_progress(p_lesson text, p_stars integer DEFAULT NULL::integer, p_completed boolean DEFAULT false, p_position jsonb DEFAULT NULL::jsonb)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
declare
  v_user uuid := auth.uid();
  v_lesson text := public.pixa_canonical_lesson(p_lesson);
  v_stars int := least(greatest(coalesce(p_stars, 0), 0), 3);
  v_id uuid;
  v_pg int; v_pl int; v_pp text;
begin
  if v_user is null or not public.pixa_registered() then
    raise exception 'auth_required' using errcode='42501';
  end if;
  if not public.pixa_progress_write_allowed(v_user, v_lesson) then
    raise exception 'lesson_locked' using errcode='42501';
  end if;
  update public.lesson_progress set
    completed = completed or p_completed,
    completed_at = case when completed or p_completed then coalesce(completed_at, now()) else null end,
    stars = greatest(coalesce(stars,0), v_stars),
    current_group = coalesce((p_position->>'current_group')::int, current_group),
    current_letter = coalesce((p_position->>'current_letter')::int, current_letter),
    current_phase = coalesce(p_position->>'current_phase', current_phase),
    updated_at = now()
  where device_id = 'account_' || v_user::text and lesson_id = v_lesson and user_id = v_user
  returning id into v_id;
  if not found then
    if p_position is null or (p_position->>'current_group') is null
       or (p_position->>'current_letter') is null or (p_position->>'current_phase') is null then
      select lp.current_group, lp.current_letter, lp.current_phase
        into v_pg, v_pl, v_pp
      from public.lesson_progress lp
      where lp.user_id = v_user
        and public.pixa_canonical_lesson(lp.lesson_id) = v_lesson
      order by lp.updated_at desc
      limit 1;
    end if;
    begin
      insert into public.lesson_progress(user_id, device_id, lesson_id, completed, completed_at, stars,
                                         current_group, current_letter, current_phase)
      values (v_user, 'account_' || v_user::text, v_lesson, p_completed,
              case when p_completed then now() else null end, v_stars,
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
      where device_id = 'account_' || v_user::text and lesson_id = v_lesson and user_id = v_user
      returning id into v_id;
      if not found then
        raise exception 'progress_device_key_conflict' using errcode='42501';
      end if;
    end;
  end if;
end;
$function$;

-- Live adventure_access_allowed (differs from adventure-persistence.sql: guests get lesson 1)
CREATE OR REPLACE FUNCTION public.adventure_access_allowed(p_user uuid, p_language text, p_lesson text) RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $function$ declare v_ver text; v_ord int; v_anon boolean; begin if p_user is null then return false; end if; select u.is_anonymous into v_anon from auth.users u where u.id=p_user and (u.is_anonymous or u.email_confirmed_at is not null); if v_anon is null then return false; end if; select catalog_version into v_ver from public.adventure_catalog_active; if not public.adventure_catalog_verified(v_ver) then return false; end if; select c.ord into v_ord from public.adventure_catalog c where c.catalog_version=v_ver and c.language=p_language and c.lesson_id=p_lesson; if v_ord is null then return false; end if; if v_anon then return v_ord = 1; end if; if public.pixa_is_owner_id(p_user) then return true; end if; if v_ord = 1 then return true; end if; if not exists (select 1 from public.subscriptions s where s.user_id=p_user and public.pixa_sub_active(s)) then return false; end if; return not exists ( select 1 from public.adventure_catalog c where c.catalog_version=v_ver and c.language=p_language and c.ord < v_ord and not exists (select 1 from public.adventure_progress p where p.user_id=p_user and p.language=c.language and p.lesson_id=c.lesson_id and p.completed)); end $function$;
-- Live adventure_save_attempt differs from the file only by: expires_at=greatest(t.expires_at, now() + interval '120 minutes') in the attempt update.
