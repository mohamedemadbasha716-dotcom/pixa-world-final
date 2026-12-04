-- Referral rewards. Additive only: new tables, new functions, one trigger on subscriptions.
create table if not exists public.referral_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text not null unique,
  created_at timestamptz not null default now()
);
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_user_id uuid not null references auth.users(id) on delete cascade,
  referred_user_id uuid unique references auth.users(id) on delete cascade,
  code text not null,
  status text not null default 'pending' check (status in ('pending','qualified','void')),
  months_awarded int not null default 0,
  created_at timestamptz not null default now(),
  qualified_at timestamptz,
  reward_subscription_id uuid
);
create table if not exists public.referral_rewards (
  id uuid primary key default gen_random_uuid(),
  referral_id uuid references public.referrals(id) on delete cascade,
  referrer_user_id uuid not null references auth.users(id) on delete cascade,
  referred_user_id uuid,
  months int not null,
  applied_to_subscription uuid,
  previous_expires_at timestamptz,
  new_expires_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.referral_codes enable row level security;
alter table public.referrals enable row level security;
alter table public.referral_rewards enable row level security;

create or replace function public.pixa_referral_code() returns text
language plpgsql security definer set search_path=public as $$
declare uid uuid := auth.uid(); c text;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  select code into c from referral_codes where user_id=uid;
  if c is not null then return c; end if;
  for i in 1..5 loop
    c := 'PX' || upper(substr(md5(random()::text || uid::text || clock_timestamp()::text),1,6));
    begin
      insert into referral_codes(user_id,code) values(uid,c);
      return c;
    exception when unique_violation then c := null;
    end;
  end loop;
  raise exception 'code_generation_failed';
end $$;

create or replace function public.pixa_referral_claim(p_code text) returns jsonb
language plpgsql security definer set search_path=public as $$
declare uid uuid := auth.uid(); owner uuid; created timestamptz; ref_email text; own_email text; d1 text; d2 text;
begin
  if uid is null then return jsonb_build_object('ok',false,'reason','not_authenticated'); end if;
  select user_id into owner from referral_codes where upper(code)=upper(trim(p_code));
  if owner is null then return jsonb_build_object('ok',false,'reason','code_not_found'); end if;
  if owner = uid then return jsonb_build_object('ok',false,'reason','self'); end if;
  select created_at, lower(email) into created, own_email from auth.users where id=uid;
  if created is null then return jsonb_build_object('ok',false,'reason','not_authenticated'); end if;
  if created < now() - interval '24 hours' then return jsonb_build_object('ok',false,'reason','not_new'); end if;
  select lower(email) into ref_email from auth.users where id=owner;
  if ref_email is not null and ref_email = own_email then return jsonb_build_object('ok',false,'reason','self'); end if;
  select device_id into d1 from profiles where id=uid;
  select device_id into d2 from profiles where id=owner;
  if d1 is not null and d2 is not null and d1 = d2 then return jsonb_build_object('ok',false,'reason','self'); end if;
  if exists(select 1 from referrals where referred_user_id=uid) then return jsonb_build_object('ok',false,'reason','already'); end if;
  insert into referrals(referrer_user_id,referred_user_id,code) values(owner,uid,upper(trim(p_code)));
  return jsonb_build_object('ok',true);
end $$;

create or replace function public.pixa_referral_summary() returns jsonb
language plpgsql security definer set search_path=public as $$
declare uid uuid := auth.uid(); c text; friends int; months int; pending int;
begin
  if uid is null then raise exception 'not_authenticated'; end if;
  c := pixa_referral_code();
  select count(*) filter (where status='qualified'), coalesce(sum(months_awarded),0), count(*) filter (where status='pending')
    into friends, months, pending from referrals where referrer_user_id=uid;
  return jsonb_build_object('code',c,'friends',friends,'months',months,'pending',pending,'cap',12,'remaining',greatest(0,12-months));
end $$;

create or replace function public.pixa_referral_award(p_referred uuid, p_sub uuid, p_months int) returns void
language plpgsql security definer set search_path=public as $$
declare r referrals; already int; award int; sub subscriptions; new_exp timestamptz;
begin
  select * into r from referrals where referred_user_id=p_referred and status='pending' limit 1;
  if r.id is null then return; end if;
  select coalesce(sum(months_awarded),0) into already from referrals where referrer_user_id=r.referrer_user_id;
  award := least(greatest(coalesce(p_months,0),0), greatest(0, 12-already));
  select * into sub from subscriptions where user_id=r.referrer_user_id order by is_active desc, expires_at desc nulls last limit 1;
  if award > 0 and sub.id is not null then
    new_exp := greatest(coalesce(sub.expires_at, now()), now()) + make_interval(months => award);
    update subscriptions set expires_at=new_exp, is_active=true, updated_at=now() where id=sub.id;
  end if;
  insert into referral_rewards(referral_id,referrer_user_id,referred_user_id,months,applied_to_subscription,previous_expires_at,new_expires_at)
    values(r.id,r.referrer_user_id,p_referred,award,sub.id,sub.expires_at,new_exp);
  update referrals set status='qualified', qualified_at=now(), months_awarded=award, reward_subscription_id=sub.id where id=r.id;
end $$;

create or replace function public.pixa_subscriptions_referral_trigger() returns trigger
language plpgsql security definer set search_path=public as $$
declare m int;
begin
  if new.is_active and (tg_op='INSERT' or coalesce(old.is_active,false)=false) then
    m := case new.plan_type when 'yearly' then 12 when 'quarterly' then 3 when '3months' then 3 when 'monthly' then 1 else 1 end;
    perform public.pixa_referral_award(new.user_id, new.id, m);
  end if;
  return new;
end $$;

drop trigger if exists pixa_subscriptions_referral on public.subscriptions;
create trigger pixa_subscriptions_referral after insert or update of is_active on public.subscriptions
for each row execute function public.pixa_subscriptions_referral_trigger();

revoke all on function public.pixa_referral_code() from public, anon;
revoke all on function public.pixa_referral_claim(text) from public, anon;
revoke all on function public.pixa_referral_summary() from public, anon;
revoke all on function public.pixa_referral_award(uuid,uuid,int) from public, anon, authenticated;
grant execute on function public.pixa_referral_code() to authenticated;
grant execute on function public.pixa_referral_claim(text) to authenticated;
grant execute on function public.pixa_referral_summary() to authenticated;
