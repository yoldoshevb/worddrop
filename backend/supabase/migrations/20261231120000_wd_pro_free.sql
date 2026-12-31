-- Pro 14-yanvar oxirigacha hammaga bepul (faqat ro'yxatdan o'tganlarga).
-- wd_pro jadvaliga tegilmaydi: to'langan, promokod va taklif kunlari o'z holicha turadi, bepul muddat
-- alohida bitta qatorda. Muddat tugashi bilan tekshiruv o'zi eski holatga qaytadi, hech kimdan pul yechilmaydi.

create table if not exists public.wd_pro_free (
  id boolean primary key default true check (id),
  since timestamptz not null default now(),
  until timestamptz not null
);
alter table public.wd_pro_free enable row level security;
revoke all on public.wd_pro_free from anon, authenticated;
-- 14-yanvar ham kiradi: Toshkent vaqti bilan yarim tunda tugaydi
insert into public.wd_pro_free(id, until) values (true, '2027-01-14 23:59:59+05') on conflict (id) do nothing;

-- Shu hisobga bepul muddat tegishlimi: mehmon (anonim) hisobga yo'q
create or replace function public.wd_pro_free_until(uid uuid) returns timestamptz
language sql stable security definer set search_path to 'public', 'auth' as $$
  select f.until from public.wd_pro_free f
   where now() >= f.since and now() < f.until
     and exists (select 1 from auth.users u where u.id = uid and u.is_anonymous is false);
$$;
revoke all on function public.wd_pro_free_until(uuid) from public, anon, authenticated;
grant execute on function public.wd_pro_free_until(uuid) to service_role;

-- Yangi Pro kunlari qaysi paytdan sanaladi: bepul kunlar to'langan kunni yeb qo'ymasin
create or replace function public.wd_pro_from(uid uuid) returns timestamptz
language sql stable security definer set search_path to 'public' as $$
  select greatest(now(), public.wd_pro_free_until(uid), (select p.until from public.wd_pro p where p.user_id = uid));
$$;
revoke all on function public.wd_pro_from(uuid) from public, anon, authenticated;
grant execute on function public.wd_pro_from(uuid) to service_role;

-- Yagona tekshiruv: kutubxona, Multilevel, Drop AI, SAT va boshqa funksiyalar shuni chaqiradi
create or replace function public.wd_is_pro(uid uuid) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select exists(select 1 from public.wd_pro where user_id = uid and until > now())
      or public.wd_pro_free_until(uid) is not null;
$$;

-- Eski maydonlar (pro, until, plan, sub_active) o'sha ma'noda; until: Pro haqiqatda qachongacha ochiq
create or replace function public.wd_pro_status() returns json
language sql stable security definer set search_path to 'public' as $$
  select json_build_object(
      'pro', coalesce(p.until > now(), false) or f.u is not null,
      'until', greatest(p.until, f.u),
      'plan', p.plan, 'sub_active', coalesce(p.sub_active, false),
      'paid_until', p.until,
      'free', f.u is not null and coalesce(p.until < f.u, true),
      'free_until', f.u)
    from (select public.wd_pro_free_until(auth.uid()) as u) f
    left join public.wd_pro p on p.user_id = auth.uid();
$$;

-- Kirmagan odamga ham aytish uchun: aksiya bormi, qachongacha
create or replace function public.wd_pro_free_info() returns json
language sql stable security definer set search_path to 'public' as $$
  select json_build_object('until', (select f.until from public.wd_pro_free f where now() >= f.since and now() < f.until));
$$;
revoke all on function public.wd_pro_free_info() from public;
grant execute on function public.wd_pro_free_info() to anon, authenticated, service_role;

-- Promokod va taklif kunlari ham bepul muddatdan keyin boshlanadi (qolgan hammasi o'zgarmagan)
do $m$
declare d text; n text;
begin
  d := pg_get_functiondef('public.wd_promo_redeem(uuid,text,bigint,text)'::regprocedure);
  n := replace(d, 'values (uid, now() + make_interval(days => p.days)', 'values (uid, public.wd_pro_from(uid) + make_interval(days => p.days)');
  n := replace(n, 'greatest(wd_pro.until, now()) + make_interval', 'public.wd_pro_from(uid) + make_interval');
  if position('wd_pro_from' in d) = 0 then
    if (length(n) - length(replace(n, 'wd_pro_from', ''))) / 11 <> 2 then raise exception 'wd_promo_redeem kutilgandek emas'; end if;
    execute n;
  end if;
  d := pg_get_functiondef('public.wd_ref_claim(text)'::regprocedure);
  n := replace(d, 'values (by_id, now() + interval ''7 days''', 'values (by_id, public.wd_pro_from(by_id) + interval ''7 days''');
  n := replace(n, 'greatest(wd_pro.until, now()) + interval', 'public.wd_pro_from(by_id) + interval');
  if position('wd_pro_from' in d) = 0 then
    if (length(n) - length(replace(n, 'wd_pro_from', ''))) / 11 <> 2 then raise exception 'wd_ref_claim kutilgandek emas'; end if;
    execute n;
  end if;
end $m$;
