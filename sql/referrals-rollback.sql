drop trigger if exists pixa_subscriptions_referral on public.subscriptions;
drop function if exists public.pixa_subscriptions_referral_trigger();
drop function if exists public.pixa_referral_award(uuid,uuid,int);
drop function if exists public.pixa_referral_summary();
drop function if exists public.pixa_referral_claim(text);
drop function if exists public.pixa_referral_code();
drop table if exists public.referral_rewards;
drop table if exists public.referrals;
drop table if exists public.referral_codes;
