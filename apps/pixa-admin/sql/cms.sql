-- Pixa admin CMS. Additive only: new tables, nothing existing is changed.
create table if not exists public.cms_kv(kind text not null check (kind in ('text','theme','asset')), key text not null, value jsonb not null, updated_at timestamptz not null default now(), primary key(kind,key));
create table if not exists public.cms_lessons(language text not null, lesson_id text not null, title text not null, section text not null default '', ord int not null default 0, content jsonb not null, status text not null default 'published' check (status in ('draft','published')), updated_at timestamptz not null default now(), primary key(language,lesson_id));
create table if not exists public.cms_history(id bigserial primary key, at timestamptz not null default now(), actor uuid default auth.uid(), tbl text not null, k text not null, old jsonb, new jsonb);
alter table public.cms_kv enable row level security; alter table public.cms_lessons enable row level security; alter table public.cms_history enable row level security;
drop policy if exists cms_kv_read on public.cms_kv; create policy cms_kv_read on public.cms_kv for select using (true);
drop policy if exists cms_kv_write on public.cms_kv; create policy cms_kv_write on public.cms_kv for all to authenticated using (public.pixa_is_owner()) with check (public.pixa_is_owner());
drop policy if exists cms_lessons_read on public.cms_lessons; create policy cms_lessons_read on public.cms_lessons for select using (status='published' or (auth.uid() is not null and public.pixa_is_owner()));
drop policy if exists cms_lessons_write on public.cms_lessons; create policy cms_lessons_write on public.cms_lessons for all to authenticated using (public.pixa_is_owner()) with check (public.pixa_is_owner());
drop policy if exists cms_history_read on public.cms_history; create policy cms_history_read on public.cms_history for select to authenticated using (public.pixa_is_owner());
create or replace function public.cms_log() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if tg_table_name='cms_kv' then
    insert into public.cms_history(tbl,k,old,new) values('cms_kv', coalesce(new.kind,old.kind)||':'||coalesce(new.key,old.key), case when tg_op='INSERT' then null else old.value end, case when tg_op='DELETE' then null else new.value end);
  else
    insert into public.cms_history(tbl,k,old,new) values('cms_lessons', coalesce(new.language,old.language)||':'||coalesce(new.lesson_id,old.lesson_id), case when tg_op='INSERT' then null else to_jsonb(old) end, case when tg_op='DELETE' then null else to_jsonb(new) end);
  end if;
  return coalesce(new,old);
end $$;
drop trigger if exists cms_kv_log on public.cms_kv; create trigger cms_kv_log after insert or update or delete on public.cms_kv for each row execute function public.cms_log();
drop trigger if exists cms_lessons_log on public.cms_lessons; create trigger cms_lessons_log after insert or update or delete on public.cms_lessons for each row execute function public.cms_log();
insert into storage.buckets(id,name,public) values('cms-assets','cms-assets',true) on conflict (id) do nothing;
drop policy if exists cms_assets_write on storage.objects; create policy cms_assets_write on storage.objects for all to authenticated using (bucket_id='cms-assets' and public.pixa_is_owner()) with check (bucket_id='cms-assets' and public.pixa_is_owner());
