-- Early-warning: free-tier usage tracking (approved plan, message 48165905).
-- Adds new objects only; modifies and deletes nothing.
-- Apply in the Supabase SQL editor like adventure-persistence.sql.

-- Daily counters the app increments when it serves audio (the dominant
-- bandwidth). Anonymous + signed-in callers may increment; nobody reads.
create table if not exists public.pixa_usage_daily (
  day date primary key default current_date,
  audio_bytes bigint not null default 0,
  audio_requests integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.pixa_usage_daily enable row level security;
revoke all on public.pixa_usage_daily from anon, authenticated;

-- Increment-only tracker. Unprivileged by design: it can only add to today's
-- counters, never read or change anything else.
create or replace function public.pixa_usage_track(p_bytes bigint)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.pixa_usage_daily (day, audio_bytes, audio_requests)
  values (current_date, greatest(coalesce(p_bytes, 0), 0), 1)
  on conflict (day) do update set
    audio_bytes = public.pixa_usage_daily.audio_bytes + greatest(coalesce(p_bytes, 0), 0),
    audio_requests = public.pixa_usage_daily.audio_requests + 1,
    updated_at = now();
end;
$$;

grant execute on function public.pixa_usage_track(bigint) to anon, authenticated;

-- Owner-only snapshot of the free-tier limits that matter:
-- DB 500 MB, storage 1 GB, 50k MAU, plus app-measured audio egress.
create or replace function public.pixa_usage_report()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_db bigint;
  v_storage bigint;
  v_files bigint;
  v_users bigint;
  v_egress_month bigint;
begin
  if not public.pixa_is_owner() then
    raise exception 'forbidden' using errcode = '42501';
  end if;

  select pg_database_size(current_database()) into v_db;

  select coalesce(sum((metadata->>'size')::bigint), 0), count(*)
    into v_storage, v_files
    from storage.objects;

  select count(*) into v_users from auth.users;

  select coalesce(sum(audio_bytes), 0)
    into v_egress_month
    from public.pixa_usage_daily
    where day >= date_trunc('month', current_date)::date;

  return jsonb_build_object(
    'db_bytes', v_db,
    'db_limit', 524288000,
    'storage_bytes', v_storage,
    'storage_files', v_files,
    'storage_limit', 1073741824,
    'auth_users', v_users,
    'mau_limit', 50000,
    'audio_egress_month_bytes', v_egress_month,
    'daily', (
      select coalesce(jsonb_agg(row_json order by row_json->>'day' desc), '[]'::jsonb)
      from (
        select jsonb_build_object(
          'day', day,
          'audio_bytes', audio_bytes,
          'audio_requests', audio_requests
        ) as row_json
        from public.pixa_usage_daily
        order by day desc
        limit 30
      ) t
    )
  );
end;
$$;

grant execute on function public.pixa_usage_report() to authenticated;
