-- Bookshelf: haftalik sovrinlar. Hafta tugagach, eng kam balldan o'tgan birinchi uch kitobxon aniqlanadi.
-- Bu yerda hech narsa yuborilmaydi: sovg'a faqat admin panelda tasdiqlagandan keyin, lit-sovga funksiyasi orqali ketadi.
-- Bir haftada bir o'ringa, bir kitobxonga va bir Telegramga bittadan sovg'a: buni jadvalning o'zi kafolatlaydi.
-- 20261231010000_lit_halol.sql dan keyin ishga tushiriladi, qayta ishga tushirsa ham zarar qilmaydi.

create table if not exists public.wd_lit_prize_cfg(
  id boolean primary key default true check (id),
  yoq boolean not null default false,
  min integer not null default 100 check (min between 1 and 20000),
  sov jsonb not null default '[]'::jsonb,          -- [{"g":"<gift id>","stars":50}, ...] 1, 2, 3-o'rin
  boshi timestamptz,                                -- shu haftadan boshlab hisoblanadi
  updated_at timestamptz not null default now());
insert into public.wd_lit_prize_cfg(id) values(true) on conflict do nothing;

-- Telegram sovg'asining o'z animatsiyasi (bot olib qo'yadi, kitobxonlar shu yerdan ko'radi)
create table if not exists public.wd_lit_gift(
  gift_id text primary key, stars integer not null, anim jsonb, fayl text, updated_at timestamptz not null default now());

create table if not exists public.wd_lit_prize_week(
  week timestamptz primary key, min integer not null, sov jsonb not null, closed_at timestamptz not null default now());

create table if not exists public.wd_lit_win(
  id uuid primary key default gen_random_uuid(),
  week timestamptz not null references public.wd_lit_prize_week(week),
  o smallint not null check (o between 1 and 3),
  user_id uuid references auth.users(id) on delete set null,
  nom text not null, pts integer not null, bob integer not null default 0, sek integer not null default 0,
  gift_id text not null, stars integer not null,
  holat text not null default 'kutmoqda' check (holat in ('kutmoqda','yuborilmoqda','yuborildi','xato','noaniq','bekor')),
  tg bigint, izoh text, tx text, urinish integer not null default 0,
  claimed_at timestamptz, sent_at timestamptz, admin uuid, created_at timestamptz not null default now(),
  unique(week, o), unique(week, user_id));
-- bitta Telegram bir haftada ikki hisob bilan ikki sovg'a ololmaydi
create unique index if not exists wd_lit_win_tg on public.wd_lit_win(week, tg) where holat in ('yuborilmoqda','yuborildi','noaniq');

alter table public.wd_lit_prize_cfg enable row level security;
alter table public.wd_lit_prize_week enable row level security;
alter table public.wd_lit_win enable row level security;
alter table public.wd_lit_gift enable row level security;
revoke all on public.wd_lit_prize_cfg, public.wd_lit_prize_week, public.wd_lit_win, public.wd_lit_gift from public, anon, authenticated;
grant select on public.wd_lit_gift to anon, authenticated;
drop policy if exists wd_lit_gift_read on public.wd_lit_gift;
create policy wd_lit_gift_read on public.wd_lit_gift for select to anon, authenticated using (true);
grant all on public.wd_lit_prize_cfg, public.wd_lit_prize_week, public.wd_lit_win, public.wd_lit_gift to service_role;

create or replace function public.wd_lit_week(t timestamptz default now())
returns timestamptz language sql stable set search_path = '' as $f$
  select date_trunc('week', t at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent'
$f$;

-- bir haftaning sovrinli tartibi: ligadagilar, eski ballarsiz, adminsiz. Ball teng bo'lsa, shu ballga oldin yetgani yuqorida.
create or replace function public.wd_lit_prize_rank(wk timestamptz)
returns table(o bigint, user_id uuid, nom text, pts integer, bob integer, sek integer)
language sql stable security definer set search_path = '' as $f$
  select row_number() over (order by s.p desc, s.oxiri, s.user_id), s.user_id,
         case when btrim(coalesce(f.name, '')) = '' or f.name ~ '@' or length(regexp_replace(f.name, '\D', '', 'g')) >= 5 then 'Kitobxon' else left(btrim(f.name), 40) end,
         s.p, s.b, s.v
  from (select p.user_id, sum(p.pts)::integer p, count(*)::integer b, max(p.at) oxiri, coalesce(sum(r.sec), 0)::integer v
        from public.wd_lit_points p
        join public.wd_lit_clock k on k.user_id = p.user_id and k.liga
        join auth.users u on u.id = p.user_id and not coalesce(u.is_anonymous, false)
        left join public.wd_lit_reads r on r.user_id = p.user_id and r.work_id = p.work_id and r.idx = p.idx
        where p.at >= wk and p.at < wk + interval '7 days' and not p.eski
        group by p.user_id) s
  left join public.profiles f on f.id = s.user_id
  where not public.wd_uid_is_admin(s.user_id)
$f$;

-- tugagan haftalarni yopadi: faqat g'oliblarni yozib qo'yadi. Har hafta bir marta yopiladi.
create or replace function public.wd_lit_prize_close()
returns integer language plpgsql security definer set search_path = '' as $f$
declare c public.wd_lit_prize_cfg; w timestamptz; n integer := 0; k integer;
begin
  select * into c from public.wd_lit_prize_cfg where id for update;
  if not c.yoq or c.boshi is null or jsonb_array_length(c.sov) <> 3 then return 0; end if;
  for w in select g from generate_series(c.boshi, public.wd_lit_week() - interval '7 days', interval '7 days') g
           where not exists(select 1 from public.wd_lit_prize_week x where x.week = g) order by g loop
    insert into public.wd_lit_prize_week(week, min, sov) values(w, c.min, c.sov);
    insert into public.wd_lit_win(week, o, user_id, nom, pts, bob, sek, gift_id, stars)
      select w, r.o, r.user_id, r.nom, r.pts, r.bob, r.sek, c.sov->(r.o::integer - 1)->>'g', (c.sov->(r.o::integer - 1)->>'stars')::integer
      from public.wd_lit_prize_rank(w) r where r.o <= 3 and r.pts >= c.min;
    get diagnostics k = row_count; n := n + k;
  end loop;
  return n;
end $f$;

-- kitobxon ko'radigani: sovrinlar, eng kam ball, o'zining holati va o'tgan hafta g'oliblari
create or replace function public.wd_lit_prize()
returns jsonb language plpgsql stable security definer set search_path = '' as $f$
declare me uuid := auth.uid(); c public.wd_lit_prize_cfg; wk timestamptz := public.wd_lit_week(); p integer := 0; j integer; res jsonb; uw timestamptz;
begin
  if me is not null and coalesce((select u.is_anonymous from auth.users u where u.id = me), true) then me := null; end if;
  select * into c from public.wd_lit_prize_cfg where id;
  res := jsonb_build_object('yoq', c.yoq and jsonb_array_length(c.sov) = 3, 'admin', me is not null and public.wd_uid_is_admin(me));
  if me is not null then
    res := res || jsonb_build_object('tg', exists(select 1 from public.wd_tg_chats t where t.user_id = me),
      'yutuq', coalesce((select jsonb_agg(jsonb_build_object('week', w.week, 'o', w.o, 'g', w.gift_id, 'stars', w.stars,
                 'h', case when w.holat = 'yuborildi' then 'yuborildi' else 'kutmoqda' end) order by w.week desc)
               from public.wd_lit_win w where w.user_id = me and w.holat <> 'bekor' and w.week > now() - interval '35 days'), '[]'::jsonb));
  end if;
  if not (res->>'yoq')::boolean then return res; end if;
  if me is not null then
    select r.o, r.pts into j, p from public.wd_lit_prize_rank(wk) r where r.user_id = me;
    res := res || jsonb_build_object('men', jsonb_build_object('p', coalesce(p, 0), 'joy', case when coalesce(p, 0) >= c.min then j end));
    select max(x.week) into uw from public.wd_lit_prize_week x where x.week >= wk - interval '7 days';
    res := res || jsonb_build_object('otgan', coalesce((select jsonb_agg(jsonb_build_object('o', w.o, 'n', w.nom, 'p', w.pts, 'g', w.gift_id, 'stars', w.stars, 'men', coalesce(w.user_id = me, false)) order by w.o)
      from public.wd_lit_win w where w.week = uw and w.holat <> 'bekor' and w.user_id is not null), '[]'::jsonb));
  end if;
  return res || jsonb_build_object('min', c.min, 'sov', c.sov, 'tugash', wk + interval '7 days');
end $f$;

-- admin paneli ko'radigani. Tekshiruv shu yerda, sahifada emas.
create or replace function public.wd_lit_prize_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $f$
declare c public.wd_lit_prize_cfg; wk timestamptz := public.wd_lit_week();
begin
  if auth.uid() is null or not public.wd_uid_is_admin(auth.uid()) then raise exception 'admin' using errcode = '42501'; end if;
  select * into c from public.wd_lit_prize_cfg where id;
  return jsonb_build_object('yoq', c.yoq, 'min', c.min, 'sov', c.sov, 'boshi', c.boshi, 'hafta', wk, 'tugash', wk + interval '7 days',
    'hozir', coalesce((select jsonb_agg(jsonb_build_object('o', r.o, 'n', r.nom, 'p', r.pts, 'tg', exists(select 1 from public.wd_tg_chats t where t.user_id = r.user_id)) order by r.o)
             from public.wd_lit_prize_rank(wk) r where r.o <= 5), '[]'::jsonb),
    'golib', coalesce((select jsonb_agg(q.j order by q.week desc, q.o) from (
        select w.week, w.o, jsonb_build_object('id', w.id, 'week', w.week, 'o', w.o, 'n', w.nom, 'p', w.pts, 'bob', w.bob, 'sek', w.sek, 'g', w.gift_id, 'stars', w.stars,
          'h', case when w.holat = 'yuborilmoqda' and w.claimed_at < now() - interval '2 minutes' then 'noaniq'
                    when w.holat in ('kutmoqda', 'xato') and t.chat_id is null then 'tgsiz' else w.holat end,
          'tn', coalesce('@' || t.username, t.first_name), 'izoh', w.izoh, 'sent', w.sent_at) j
        from public.wd_lit_win w left join lateral (select x.chat_id, x.username, x.first_name from public.wd_tg_chats x where x.user_id = w.user_id limit 1) t on true
        where w.week > now() - interval '70 days' or w.holat not in ('yuborildi', 'bekor') limit 60) q), '[]'::jsonb));
end $f$;

-- g'olibni o'tkazib yuborish yoki qaytarish. O'rinlar siljimaydi.
create or replace function public.wd_lit_prize_skip(p_id uuid, p_on boolean)
returns boolean language plpgsql security definer set search_path = '' as $f$
begin
  if auth.uid() is null or not public.wd_uid_is_admin(auth.uid()) then raise exception 'admin' using errcode = '42501'; end if;
  update public.wd_lit_win set holat = case when p_on then 'bekor' else 'kutmoqda' end, admin = auth.uid()
    where id = p_id and holat = any(case when p_on then array['kutmoqda', 'xato'] else array['bekor'] end);
  return found;
end $f$;

/* ---- faqat lit-sovga funksiyasi (service_role) chaqiradi ---- */
-- sozlamani saqlash. Sovg'aning narxini brauzer emas, funksiya Telegramdan olib beradi.
create or replace function public.wd_lit_prize_set(p_admin uuid, p_yoq boolean, p_min integer, p_sov jsonb)
returns void language plpgsql security definer set search_path = '' as $f$
begin
  if not public.wd_uid_is_admin(p_admin) then raise exception 'admin' using errcode = '42501'; end if;
  -- o'chirish Telegram javob bermay turganda ham ishlashi kerak: sovrinlar o'z holicha qoladi
  if p_sov is null and not p_yoq then update public.wd_lit_prize_cfg set yoq = false, updated_at = now() where id; return; end if;
  if p_min is null or p_min not between 1 and 20000 or coalesce(jsonb_typeof(p_sov), '') <> 'array' or jsonb_array_length(p_sov) <> 3
     or exists(select 1 from jsonb_array_elements(p_sov) e where coalesce(e.value->>'g', '') = '' or not coalesce((e.value->>'stars')::integer > 0, false)) then
    raise exception 'sozlama' using errcode = '22023'; end if;
  update public.wd_lit_prize_cfg set boshi = case when not p_yoq then boshi when yoq then coalesce(boshi, public.wd_lit_week()) else public.wd_lit_week() end,
    yoq = p_yoq, min = p_min, sov = (select jsonb_agg(jsonb_build_object('g', e.value->>'g', 'stars', (e.value->>'stars')::integer) order by e.ordinality) from jsonb_array_elements(p_sov) with ordinality e),
    updated_at = now() where id;
end $f$;

-- yuborishdan oldin band qilish: ikki marta bosilsa yoki ikki oynada ochilsa ham, faqat bittasi o'tadi
create or replace function public.wd_lit_prize_claim(p_admin uuid, p_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $f$
declare w public.wd_lit_win; t bigint;
begin
  if not public.wd_uid_is_admin(p_admin) then raise exception 'admin' using errcode = '42501'; end if;
  select * into w from public.wd_lit_win where id = p_id for update;
  if w.id is null then return '{"ok":false,"h":"yoq"}'; end if;
  if w.holat not in ('kutmoqda', 'xato') then return jsonb_build_object('ok', false, 'h', w.holat); end if;
  select x.chat_id into t from public.wd_tg_chats x where x.user_id = w.user_id and x.chat_id > 0 limit 1;
  if t is null then return '{"ok":false,"h":"tgsiz"}'; end if;
  begin
    update public.wd_lit_win set holat = 'yuborilmoqda', tg = t, izoh = null, tx = null, claimed_at = now(), admin = p_admin, urinish = urinish + 1 where id = p_id;
  exception when unique_violation then return '{"ok":false,"h":"takror"}'; end;
  return jsonb_build_object('ok', true, 'tg', t, 'g', w.gift_id, 'stars', w.stars, 'o', w.o, 'p', w.pts, 'week', w.week);
end $f$;

-- yuborish natijasi. Yuborilgan sovg'a boshqa holatga qaytmaydi.
create or replace function public.wd_lit_prize_done(p_id uuid, p_holat text, p_izoh text default null, p_tx text default null)
returns boolean language plpgsql security definer set search_path = '' as $f$
begin
  if p_holat not in ('yuborildi', 'xato', 'noaniq', 'kutmoqda') then raise exception 'holat' using errcode = '22023'; end if;
  update public.wd_lit_win set holat = p_holat, izoh = left(p_izoh, 200), tx = p_tx, sent_at = case when p_holat = 'yuborildi' then now() end
    where id = p_id and holat in ('yuborilmoqda', 'noaniq');
  return found;
end $f$;

-- sovg'a Telegramda tugab qolgan bo'lsa, shu g'olib uchun boshqasini tanlash
create or replace function public.wd_lit_prize_swap(p_admin uuid, p_id uuid, p_g text, p_stars integer)
returns boolean language plpgsql security definer set search_path = '' as $f$
begin
  if not public.wd_uid_is_admin(p_admin) then raise exception 'admin' using errcode = '42501'; end if;
  update public.wd_lit_win set gift_id = p_g, stars = p_stars, holat = 'kutmoqda', izoh = null where id = p_id and holat in ('kutmoqda', 'xato');
  return found;
end $f$;

do $m$ declare f text; begin
  foreach f in array array['wd_lit_week(timestamptz)', 'wd_lit_prize_rank(timestamptz)', 'wd_lit_prize_close()', 'wd_lit_prize_set(uuid,boolean,integer,jsonb)',
    'wd_lit_prize_claim(uuid,uuid)', 'wd_lit_prize_done(uuid,text,text,text)', 'wd_lit_prize_swap(uuid,uuid,text,integer)',
    'wd_lit_prize()', 'wd_lit_prize_admin()', 'wd_lit_prize_skip(uuid,boolean)'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
  grant execute on function public.wd_lit_prize() to anon, authenticated;
  grant execute on function public.wd_lit_prize_admin() to authenticated;
  grant execute on function public.wd_lit_prize_skip(uuid, boolean) to authenticated;
  -- har kecha 00:10 da (Toshkent) tekshiriladi, hafta tugagan bo'lsa yopiladi; g'olib chiqsa, adminga bitta eslatma ketadi
  if exists(select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule('wd-lit-sovrin') where exists(select 1 from cron.job where jobname = 'wd-lit-sovrin');
    perform cron.schedule('wd-lit-sovrin', '10 19 * * *', $c$
      select case when public.wd_lit_prize_close() > 0 then net.http_post(
        url := 'https://jgeycbyaoiybpudakgmk.supabase.co/functions/v1/lit-sovga',
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', (select val #>> '{}' from public.wd_tg_kv where key = 'cron_secret')),
        body := '{"action":"xabar"}'::jsonb, timeout_milliseconds := 20000) end $c$);
  end if;
end $m$;
