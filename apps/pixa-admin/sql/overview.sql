create or replace function public.pixa_admin_overview() returns jsonb language plpgsql security definer set search_path='' as $f$
declare r jsonb;
begin
if not public.pixa_is_owner() then raise exception 'forbidden' using errcode='42501'; end if;
select jsonb_build_object(
'users_total',(select count(*) from auth.users where not is_anonymous),
'users_confirmed',(select count(*) from auth.users where not is_anonymous and email_confirmed_at is not null),
'signups_24h',(select count(*) from auth.users where not is_anonymous and created_at>now()-interval '1 day'),
'signups_7d',(select count(*) from auth.users where not is_anonymous and created_at>now()-interval '7 days'),
'signups_30d',(select count(*) from auth.users where not is_anonymous and created_at>now()-interval '30 days'),
'logins_24h',(select count(*) from auth.users where last_sign_in_at>now()-interval '1 day'),
'logins_7d',(select count(*) from auth.users where last_sign_in_at>now()-interval '7 days'),
'signups_by_day',(select coalesce(jsonb_agg(jsonb_build_object('d',d,'n',n) order by d),'[]'::jsonb) from (select g::date d,(select count(*) from auth.users u where not u.is_anonymous and u.created_at::date=g::date) n from generate_series(current_date-29,current_date,interval '1 day') g) x),
'logins_by_day',(select coalesce(jsonb_agg(jsonb_build_object('d',d,'n',n) order by d),'[]'::jsonb) from (select g::date d,(select count(*) from auth.users u where u.last_sign_in_at::date=g::date) n from generate_series(current_date-13,current_date,interval '1 day') g) x),
'subs_active_paid',(select count(*) from public.subscriptions where is_active and plan_type<>'free' and (expires_at is null or expires_at>now())),
'subs_by_plan',(select coalesce(jsonb_object_agg(plan_type,c),'{}'::jsonb) from (select plan_type,count(*) c from public.subscriptions where is_active and (expires_at is null or expires_at>now()) group by 1) y),
'expiring_7d',(select coalesce(jsonb_agg(jsonb_build_object('email',u.email,'plan',s.plan_type,'expires',s.expires_at) order by s.expires_at),'[]'::jsonb) from public.subscriptions s join auth.users u on u.id=s.user_id where s.is_active and s.plan_type<>'free' and s.expires_at between now() and now()+interval '7 days'),
'expired_30d',(select count(*) from public.subscriptions where plan_type<>'free' and expires_at between now()-interval '30 days' and now()),
'recent_signups',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select u.email,coalesce(p.full_name,'') name,coalesce(p.country_code,'') country,u.created_at at,(u.email_confirmed_at is not null) confirmed from auth.users u left join public.profiles p on p.id=u.id where not u.is_anonymous order by u.created_at desc limit 10) x),
'recent_logins',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select u.email,u.last_sign_in_at at from auth.users u where u.last_sign_in_at is not null order by u.last_sign_in_at desc limit 10) x),
'recent_subs',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select u.email,s.plan_type plan,s.started_at,s.expires_at,s.is_active active from public.subscriptions s left join auth.users u on u.id=s.user_id order by s.created_at desc limit 12) x),
'countries',(select coalesce(jsonb_object_agg(c,n),'{}'::jsonb) from (select coalesce(nullif(country_code,''),'?') c,count(*) n from public.profiles group by 1) y),
'lessons_completed_by_lang',(select coalesce(jsonb_object_agg(language,c),'{}'::jsonb) from (select language,count(*) c from public.adventure_progress where completed group by 1) z),
'active_learners_7d',(select count(distinct user_id) from public.adventure_progress where updated_at>now()-interval '7 days')
) into r;
return r;
end $f$;
create or replace function public.pixa_admin_users(p_q text default '', p_limit int default 100) returns jsonb language plpgsql security definer set search_path='' as $f$
begin
if not public.pixa_is_owner() then raise exception 'forbidden' using errcode='42501'; end if;
return (select coalesce(jsonb_agg(x),'[]'::jsonb) from (select u.id,u.email,coalesce(p.full_name,'') name,coalesce(p.country_code,'') country,u.created_at,u.last_sign_in_at,(u.email_confirmed_at is not null) confirmed,
(select s.plan_type from public.subscriptions s where s.user_id=u.id and s.is_active order by s.expires_at desc nulls last limit 1) plan,
(select s.expires_at from public.subscriptions s where s.user_id=u.id and s.is_active order by s.expires_at desc nulls last limit 1) expires,
(select count(*) from public.adventure_progress a where a.user_id=u.id and a.completed) lessons_done
from auth.users u left join public.profiles p on p.id=u.id where not u.is_anonymous and (p_q='' or u.email ilike '%'||p_q||'%' or p.full_name ilike '%'||p_q||'%') order by u.created_at desc limit least(p_limit,500)) x);
end $f$;
create or replace function public.pixa_admin_user(p_id uuid) returns jsonb language plpgsql security definer set search_path='' as $f$
begin
if not public.pixa_is_owner() then raise exception 'forbidden' using errcode='42501'; end if;
return jsonb_build_object(
'subscriptions',(select coalesce(jsonb_agg(x order by x.created_at desc),'[]'::jsonb) from (select plan_type,is_active,started_at,expires_at,created_at from public.subscriptions where user_id=p_id) x),
'progress_by_lang',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select language,count(*) filter (where completed) done,count(*) started,max(best_score) best,max(updated_at) last from public.adventure_progress where user_id=p_id group by language) x),
'players',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select hero_name,hero_type,total_stars,xp,created_at from public.players where user_id=p_id) x));
end $f$;
revoke all on function public.pixa_admin_overview(),public.pixa_admin_users(text,int),public.pixa_admin_user(uuid) from public,anon;
grant execute on function public.pixa_admin_overview(),public.pixa_admin_users(text,int),public.pixa_admin_user(uuid) to authenticated;
