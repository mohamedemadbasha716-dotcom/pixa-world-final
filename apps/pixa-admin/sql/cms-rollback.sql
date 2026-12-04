drop table if exists public.cms_history; drop table if exists public.cms_lessons; drop table if exists public.cms_kv; drop function if exists public.cms_log();
drop policy if exists cms_assets_write on storage.objects; delete from storage.buckets where id='cms-assets';
