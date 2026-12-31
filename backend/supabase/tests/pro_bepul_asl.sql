-- Jonli bazadagi funksiyalarning 2026-12-31 dagi nusxasi (faqat sinov uchun)
create table wd_drop_usage(user_id uuid primary key, day date, count int, updated_at timestamptz);
CREATE OR REPLACE FUNCTION public.wd_is_pro(uid uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select exists(select 1 from public.wd_pro where user_id = uid and until > now());
$function$;
revoke all on function wd_is_pro(uuid) from public, anon, authenticated;
CREATE OR REPLACE FUNCTION public.wd_is_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select coalesce(
    (select lower(auth.jwt() ->> 'email') in (select lower(x) from jsonb_array_elements_text(val) x)
       from public.wd_tg_kv where key = 'admins'), false);
$function$;
CREATE OR REPLACE FUNCTION public.wd_uid_is_admin(uid uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public', 'auth'
AS $function$
  select coalesce((select lower(u.email) in (select lower(x) from jsonb_array_elements_text(k.val) x)
                   from auth.users u, public.wd_tg_kv k where u.id = uid and k.key = 'admins'), false);
$function$;
CREATE OR REPLACE FUNCTION public.wd_lit_can_read() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select coalesce(auth.uid() is not null and (public.wd_is_pro(auth.uid()) or public.wd_is_admin()), false)
$function$;
CREATE OR REPLACE FUNCTION public.wd_pro_status() RETURNS json LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select json_build_object('pro', coalesce(p.until > now(), false), 'until', p.until, 'plan', p.plan, 'sub_active', coalesce(p.sub_active, false))
    from (select 1) x left join public.wd_pro p on p.user_id = auth.uid();
$function$;
CREATE OR REPLACE FUNCTION public.wd_drop_bump(p_max integer DEFAULT 10) RETURNS json LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare uid uuid := auth.uid(); c integer; m integer; adm boolean;
begin
  if uid is null then return json_build_object('day', current_date::text, 'count', 0); end if;
  adm := public.wd_uid_is_admin(uid);
  m := case when adm then 1000000 when public.wd_is_pro(uid) then 100 else least(greatest(coalesce(p_max,20), 0), 20) end;
  insert into public.wd_drop_usage (user_id, day, count, updated_at)
       values (uid, current_date, 1, now())
  on conflict (user_id) do update
     set count = case when public.wd_drop_usage.day = current_date then least(public.wd_drop_usage.count + 1, m) else 1 end,
         day = current_date, updated_at = now()
  returning count into c;
  return json_build_object('day', current_date::text, 'count', c, 'max', m, 'unlimited', adm);
end $function$;
CREATE OR REPLACE FUNCTION public.wd_promo_redeem(uid uuid, c text, tg bigint DEFAULT NULL::bigint, via text DEFAULT 'app'::text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare k text := upper(regexp_replace(coalesce(c,''), '\s+', '', 'g')); p record; nu timestamptz; fails int;
begin
  if uid is null then return jsonb_build_object('ok',false,'msg','Avval WordDrop hisobingizga kiring'); end if;
  select count(*) into fails from wd_promo_fails where user_id = uid and at > now() - interval '15 minutes';
  if fails >= 10 then return jsonb_build_object('ok',false,'msg','Juda ko''p noto''g''ri urinish. 15 daqiqadan keyin qayta urinib ko''ring'); end if;
  select * into p from wd_promo_codes where code = k for update;
  if p is null or not p.active then
    insert into wd_promo_fails(user_id) values (uid);
    return jsonb_build_object('ok',false,'msg','Bunday promokod topilmadi');
  end if;
  if p.valid_until is not null and p.valid_until < now() then return jsonb_build_object('ok',false,'msg','Promokod muddati tugagan'); end if;
  if exists(select 1 from wd_promo_uses where code = k and user_id = uid) then return jsonb_build_object('ok',false,'msg','Siz bu promokodni allaqachon ishlatgansiz'); end if;
  if p.used >= p.max_uses then return jsonb_build_object('ok',false,'msg','Promokod limiti tugagan'); end if;
  if p.only_new and exists(select 1 from wd_pro where user_id = uid) then return jsonb_build_object('ok',false,'msg','Bu promokod faqat ilgari Pro bo''lmagan foydalanuvchilar uchun'); end if;
  insert into wd_promo_uses(code, user_id, tg_user, via, days) values (k, uid, tg, via, p.days);
  update wd_promo_codes set used = used + 1 where code = k;
  insert into wd_pro(user_id, until, plan, tg_user, updated_at)
    values (uid, now() + make_interval(days => p.days), 'promo', tg, now())
  on conflict (user_id) do update set until = greatest(wd_pro.until, now()) + make_interval(days => p.days), updated_at = now()
  returning until into nu;
  return jsonb_build_object('ok',true,'days',p.days,'until',nu);
end $function$;
CREATE OR REPLACE FUNCTION public.wd_ref_claim(c text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  me uuid := auth.uid();
  k text := lower(regexp_replace(coalesce(c, ''), '[^0-9A-Fa-f]', '', 'g'));
  me_anon boolean; me_created timestamptz;
  by_id uuid; by_created timestamptz; matches int;
  n int; rewarded boolean := false;
begin
  if me is null then return jsonb_build_object('ok', false, 'reason', 'no_session'); end if;
  select is_anonymous, created_at into me_anon, me_created from auth.users where id = me;
  if me_anon is distinct from false then return jsonb_build_object('ok', false, 'reason', 'anon'); end if;

  if length(k) = 32 then
    select id, created_at into by_id, by_created from auth.users where replace(id::text, '-', '') = k;
  elsif length(k) = 8 then
    select count(*) into matches from auth.users where left(replace(id::text, '-', ''), 8) = k;
    if matches = 1 then
      select id, created_at into by_id, by_created from auth.users where left(replace(id::text, '-', ''), 8) = k;
    end if;
  end if;
  if by_id is null then return jsonb_build_object('ok', false, 'reason', 'unknown_code'); end if;
  if by_id = me then return jsonb_build_object('ok', false, 'reason', 'self'); end if;
  if me_created <= by_created or me_created < now() - interval '30 days' then
    return jsonb_build_object('ok', false, 'reason', 'not_new');
  end if;

  perform pg_advisory_xact_lock(hashtext('wd_ref:' || by_id::text));
  insert into wd_referrals(referrer, invitee, tg_chat, days, source)
    values (by_id, me, null, 0, 'web')
  on conflict (invitee) do nothing;
  if not found then return jsonb_build_object('ok', false, 'reason', 'already'); end if;

  select count(*) into n from wd_referrals where referrer = by_id;
  rewarded := n % 3 = 0 and n / 3 <= 10;
  if rewarded then
    insert into wd_pro(user_id, until, plan, updated_at)
      values (by_id, now() + interval '7 days', 'referral', now())
    on conflict (user_id) do update set until = greatest(wd_pro.until, now()) + interval '7 days', updated_at = now();
    update wd_referrals set days = 7 where invitee = me;
  end if;
  return jsonb_build_object('ok', true, 'count', n, 'rewarded', rewarded);
end $function$;
