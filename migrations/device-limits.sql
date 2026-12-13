-- Device limits per plan (owner request, Telegram 121158205).
-- Monthly opens on the account's own device plus 1 more, quarterly plus 2, yearly plus 3.
-- Adds new objects only. The existing lesson gate keeps working untouched; a wrapper adds the device check.
-- Apply in the Supabase SQL editor, like adventure-persistence.sql and early-warning.sql.

-- ── Registry ────────────────────────────────────────────────────────────────
-- One row per device an account has opened the platform from. The oldest row is the
-- account's own device (is_primary); the rest are the extra devices its plan allows.
create table if not exists public.account_devices (
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id text not null,
  label text,
  is_primary boolean not null default false,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  primary key (user_id, device_id)
);

create index if not exists account_devices_user_idx on public.account_devices (user_id);

alter table public.account_devices enable row level security;
revoke all on public.account_devices from anon, authenticated;
-- Deliberately no policies: the security-definer functions below are the only way in.

-- ── Plan and limit ──────────────────────────────────────────────────────────
-- Total devices a plan may open on, counting the account's own device.
create or replace function public.pixa_device_limit_for(p_plan text)
returns integer
language sql
immutable
set search_path = ''
as $f$
  select case p_plan
    when 'monthly'   then 2
    when 'quarterly' then 3
    when 'yearly'    then 4
    else 1
  end
$f$;

-- The account's live paid plan, strongest first. Null when it has no live paid plan.
create or replace function public.pixa_plan_of(p_user uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $f$
  select s.plan_type
    from public.subscriptions s
   where s.user_id = p_user
     and s.is_active
     and s.plan_type in ('monthly', 'quarterly', 'yearly')
     and (s.started_at is null or s.started_at <= now())
     and (s.expires_at is null or s.expires_at > now())
   order by case s.plan_type when 'yearly' then 3 when 'quarterly' then 2 else 1 end desc,
            s.expires_at desc nulls last
   limit 1
$f$;

-- The oldest registered device is the account's own device.
create or replace function public.pixa_device_fix_primary(p_user uuid)
returns void
language sql
security definer
set search_path = ''
as $f$
  update public.account_devices d
     set is_primary = (d.device_id = (
           select o.device_id from public.account_devices o
            where o.user_id = p_user
            order by o.first_seen, o.device_id
            limit 1))
   where d.user_id = p_user
     and d.is_primary is distinct from (d.device_id = (
           select o.device_id from public.account_devices o
            where o.user_id = p_user
            order by o.first_seen, o.device_id
            limit 1))
$f$;

create or replace function public.pixa_devices_json(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $f$
  select coalesce(
    jsonb_agg(jsonb_build_object(
      'device_id', d.device_id,
      'label', d.label,
      'primary', d.is_primary,
      'first_seen', d.first_seen,
      'last_seen', d.last_seen
    ) order by d.is_primary desc, d.first_seen, d.device_id), '[]'::jsonb)
  from public.account_devices d
  where d.user_id = p_user
$f$;

-- ── Register / free / swap, as the signed-in account ───────────────────────
-- Called on every app load. A known device is refreshed and allowed; a new device is
-- added while the plan has room and refused when it does not.
create or replace function public.pixa_device_register(p_device text, p_label text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $f$
declare
  v_user uuid := auth.uid();
  v_plan text;
  v_paid boolean;
  v_limit int;
  v_count int;
  v_owner boolean;
  v_device text := nullif(btrim(coalesce(p_device, '')), '');
  v_label text := nullif(btrim(coalesce(p_label, '')), '');
begin
  if v_user is null then
    return jsonb_build_object('signed_in', false, 'allowed', true, 'devices', '[]'::jsonb);
  end if;
  if v_device is null or length(v_device) < 8 or length(v_device) > 120 then
    return jsonb_build_object('signed_in', true, 'allowed', true, 'unchecked', true,
                              'devices', public.pixa_devices_json(v_user));
  end if;

  v_owner := public.pixa_is_owner();
  v_plan := public.pixa_plan_of(v_user);
  v_paid := v_plan is not null;
  v_limit := public.pixa_device_limit_for(coalesce(v_plan, 'free'));

  update public.account_devices d
     set last_seen = now(),
         label = coalesce(v_label, d.label)
   where d.user_id = v_user and d.device_id = v_device;
  if found then
    return jsonb_build_object(
      'signed_in', true, 'allowed', true, 'plan', v_plan, 'limit', case when v_owner then null else v_limit end,
      'primary', (select d.is_primary from public.account_devices d where d.user_id = v_user and d.device_id = v_device),
      'devices', public.pixa_devices_json(v_user));
  end if;

  select count(*) into v_count from public.account_devices where user_id = v_user;

  -- Free accounts have nothing to protect: record a few devices for the dashboard and let them in.
  if not v_paid and not v_owner and v_count >= 5 then
    return jsonb_build_object('signed_in', true, 'allowed', true, 'plan', null, 'limit', null,
                              'primary', false, 'devices', public.pixa_devices_json(v_user));
  end if;

  if v_paid and not v_owner and v_count >= v_limit then
    return jsonb_build_object(
      'signed_in', true, 'allowed', false, 'reason', 'device_limit',
      'plan', v_plan, 'limit', v_limit, 'primary', false,
      'devices', public.pixa_devices_json(v_user));
  end if;

  insert into public.account_devices (user_id, device_id, label, is_primary)
  values (v_user, v_device, v_label, v_count = 0);

  perform public.pixa_device_fix_primary(v_user);

  return jsonb_build_object(
    'signed_in', true, 'allowed', true, 'plan', v_plan, 'limit', case when v_owner then null else v_limit end,
    'primary', (select d.is_primary from public.account_devices d where d.user_id = v_user and d.device_id = v_device),
    'devices', public.pixa_devices_json(v_user));
end
$f$;

-- Free one of the account's other devices. The caller's own device is never removed here.
create or replace function public.pixa_device_free(p_device text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $f$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  delete from public.account_devices
   where user_id = v_user and device_id = btrim(coalesce(p_device, ''));
  perform public.pixa_device_fix_primary(v_user);
  return jsonb_build_object('devices', public.pixa_devices_json(v_user));
end
$f$;

-- Use this device in place of one already registered: drop the old one, then register this one.
create or replace function public.pixa_device_swap(p_free text, p_device text, p_label text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $f$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  delete from public.account_devices
   where user_id = v_user
     and device_id = btrim(coalesce(p_free, ''))
     and device_id <> btrim(coalesce(p_device, ''));
  perform public.pixa_device_fix_primary(v_user);
  return public.pixa_device_register(p_device, p_label);
end
$f$;

-- Read-only view of the account's devices for the account itself.
create or replace function public.pixa_devices()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $f$
declare
  v_user uuid := auth.uid();
  v_plan text;
begin
  if v_user is null then
    return jsonb_build_object('signed_in', false, 'devices', '[]'::jsonb);
  end if;
  v_plan := public.pixa_plan_of(v_user);
  return jsonb_build_object(
    'signed_in', true,
    'plan', v_plan,
    'limit', case when public.pixa_is_owner() then null
                  when v_plan is null then null
                  else public.pixa_device_limit_for(v_plan) end,
    'devices', public.pixa_devices_json(v_user));
end
$f$;

-- ── The gate ───────────────────────────────────────────────────────────────
-- True when this device may use the account: guests and the owner always pass, an
-- account without a live paid plan passes, a registered device passes, and an
-- unregistered device passes only while the plan still has room for it.
create or replace function public.pixa_device_allowed(p_device text)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $f$
declare
  v_user uuid := auth.uid();
  v_plan text;
  v_count int;
  v_device text := nullif(btrim(coalesce(p_device, '')), '');
begin
  if v_user is null then return true; end if;
  if public.pixa_is_owner() then return true; end if;
  if v_device is null or length(v_device) < 8 then return true; end if;
  if exists (select 1 from public.account_devices where user_id = v_user and device_id = v_device) then
    return true;
  end if;
  v_plan := public.pixa_plan_of(v_user);
  if v_plan is null then return true; end if;
  select count(*) into v_count from public.account_devices where user_id = v_user;
  return v_count < public.pixa_device_limit_for(v_plan);
end
$f$;

-- Why a lesson page was refused, so the app can send the family to the right place:
-- 'locked' means the account has no access to that lesson, 'device' means this device
-- is past the plan's limit. One call, one answer, no guessing on the server.
create or replace function public.pixa_lesson_access(p_lesson text, p_device text default null)
returns text
language plpgsql
stable
security definer
set search_path = ''
as $f$
begin
  if not public.pixa_can_access_lesson(p_lesson) then return 'locked'; end if;
  if not public.pixa_device_allowed(p_device) then return 'device'; end if;
  return 'ok';
end
$f$;

-- ── Owner dashboard ────────────────────────────────────────────────────────
create or replace function public.pixa_admin_devices(p_user uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $f$
declare
  v_plan text;
begin
  if not public.pixa_is_owner() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  v_plan := public.pixa_plan_of(p_user);
  return jsonb_build_object(
    'plan', v_plan,
    'limit', public.pixa_device_limit_for(coalesce(v_plan, 'free')),
    'devices', public.pixa_devices_json(p_user));
end
$f$;

create or replace function public.pixa_admin_device_free(p_user uuid, p_device text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $f$
begin
  if not public.pixa_is_owner() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  delete from public.account_devices
   where user_id = p_user and device_id = btrim(coalesce(p_device, ''));
  perform public.pixa_device_fix_primary(p_user);
  return public.pixa_devices_json(p_user);
end
$f$;

-- ── Grants ─────────────────────────────────────────────────────────────────
grant execute on function public.pixa_device_limit_for(text) to anon, authenticated;
grant execute on function public.pixa_plan_of(uuid) to authenticated;
grant execute on function public.pixa_device_register(text, text) to authenticated;
grant execute on function public.pixa_device_free(text) to authenticated;
grant execute on function public.pixa_device_swap(text, text, text) to authenticated;
grant execute on function public.pixa_devices() to authenticated;
grant execute on function public.pixa_device_allowed(text) to anon, authenticated;
grant execute on function public.pixa_lesson_access(text, text) to anon, authenticated;
grant execute on function public.pixa_admin_devices(uuid) to authenticated;
grant execute on function public.pixa_admin_device_free(uuid, text) to authenticated;
