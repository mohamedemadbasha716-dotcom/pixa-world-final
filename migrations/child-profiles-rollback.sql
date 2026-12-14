-- Undo child-profiles.sql. Progress of extra children (child_id <> zero, device_id 'child_%') is deleted;
-- the primary child's progress (the account's original progress) is kept untouched.
begin;
drop function if exists public.pixa_lesson_access(text,text,uuid);
drop function if exists public.pixa_save_lesson_progress(text,integer,boolean,jsonb,uuid);
drop function if exists public.pixa_progress_write_allowed(uuid,text,uuid);
drop function if exists public.pixa_progress_key(uuid,uuid);
drop function if exists public.adventure_allowed_lessons(uuid,text,uuid);
drop function if exists public.adventure_get_resume(uuid,text,text,uuid);
drop function if exists public.adventure_begin_attempt(uuid,text,text,text,jsonb,int,uuid);
drop function if exists public.adventure_access_allowed(uuid,text,text,uuid);
delete from public.lesson_progress where device_id like 'child\_%';
delete from public.adventure_attempts where child_id <> '00000000-0000-0000-0000-000000000000'::uuid;
delete from public.adventure_progress where child_id <> '00000000-0000-0000-0000-000000000000'::uuid;
drop index if exists public.adventure_attempts_one_open;
alter table public.adventure_progress drop constraint if exists adventure_progress_pkey;
alter table public.adventure_progress add primary key (user_id, language, lesson_id);
create unique index adventure_attempts_one_open on public.adventure_attempts(user_id, language, lesson_id) where not completed and not abandoned;
-- NOTE: after this, re-run the original function bodies (adventure-persistence.sql section 3 and the live
-- pixa_progress_write_allowed / pixa_save_lesson_progress / pixa_lesson_access saved in qa/live-functions-20261214.sql),
-- because the 3-/4-/6-argument versions were rewritten as wrappers and the wrappers reference dropped functions.
alter table public.adventure_attempts drop column if exists child_id;
alter table public.adventure_progress drop column if exists child_id;
drop trigger if exists children_guard on public.children;
drop function if exists public.pixa_children_guard();
drop function if exists public.pixa_children_limit(uuid);
drop function if exists public.pixa_child_key(uuid,uuid);
drop table if exists public.children;
commit;
