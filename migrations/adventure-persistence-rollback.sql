-- Rollback of FUNCTIONS and policy only. Learner data tables (progress, attempts) and catalog tables are retained, no drop.
begin;
drop function public.adventure_allowed_lessons(uuid,text);
drop function public.adventure_catalog_verified(text);
drop function public.adventure_catalog_hash(text);
drop function public.adventure_save_attempt(uuid,uuid,int,jsonb,boolean,int,jsonb);
drop function public.adventure_get_resume(uuid,text,text);
drop function public.adventure_begin_attempt(uuid,text,text,text,jsonb,int);
drop function public.adventure_access_allowed(uuid,text,text);
drop policy adventure_progress_own_read on public.adventure_progress;
revoke select on public.adventure_progress from authenticated;
commit;
