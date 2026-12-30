-- Bookshelf ligasi: ball faqat haqiqiy o'qish uchun. HALI JONLI BAZADA EMAS, Bexruzning "ha"sidan keyin qo'llanadi.
-- Oldin: liga ballni wd_lit_progress.data->'done' dan olardi, uni esa har kim o'zi yoza oladi. Endi ballni faqat wd_lit_read() beradi:
-- o'qishga ketgan vaqtni serverning o'z soati cheklaydi, brauzer aytgan raqamga ishonilmaydi.
-- Qo'shiladi: 2 jadval, wd_lit_points.eski ustuni, wd_lit_read(). O'zgaradi: wd_lit_league(). Eski ballar o'chmaydi.
-- Bekor qilish: 20261230130000_lit_league.sql dagi wd_lit_league() ni qayta yozish; drop function public.wd_lit_read(jsonb);
--   drop table public.wd_lit_reads, public.wd_lit_clock; delete from public.wd_lit_points where yangi; alter table public.wd_lit_points drop column eski, drop column yangi;

-- har bobga ketgan, server tasdiqlagan o'qish vaqti
create table if not exists public.wd_lit_reads(
  user_id  uuid not null references auth.users(id) on delete cascade,
  work_id  text not null,
  idx      integer not null,
  sec      numeric(8,1) not null default 0,  -- tasdiqlangan soniya
  n        integer not null default 0,       -- necha marta xabar keldi (shubhali yutuqni ko'rish uchun)
  first_at timestamptz not null default now(),
  last_at  timestamptz not null default now(),
  primary key(user_id, work_id, idx)
);
-- odamning o'qish soati: ikki xabar orasida o'tgan haqiqiy vaqtdan ko'pi hech qachon yozilmaydi (hamma bob va qurilma uchun bitta)
create table if not exists public.wd_lit_clock(
  user_id uuid primary key references auth.users(id) on delete cascade,
  at      timestamptz,
  liga    boolean not null default false     -- liga sahifasini ochganmi: ochmagan odam reytingda ko'rinmaydi
);
alter table public.wd_lit_reads enable row level security;
alter table public.wd_lit_clock enable row level security;
revoke all on public.wd_lit_reads, public.wd_lit_clock from anon, authenticated;

-- eski = eski tartibda yig'ilgan ball: umumiyda qoladi, haftalikda sanalmaydi
alter table public.wd_lit_points add column if not exists eski boolean not null default false;
alter table public.wd_lit_points add column if not exists yangi boolean not null default false; -- shu ko'chirishda qo'shilgan eski boblar
do $m$ begin
  if not exists(select 1 from public.wd_lit_clock) then
    insert into public.wd_lit_clock(user_id, liga) select distinct p.user_id, true from public.wd_lit_points p on conflict do nothing;
    update public.wd_lit_points set eski = true;
    -- shu paytgacha tugatilgan, lekin ligaga hali kirmagan boblar bir marta ko'chiriladi (odam boshiga 400 ming so'zgacha, oldingi qoida)
    insert into public.wd_lit_points(user_id, work_id, idx, pts, words, at, eski, yangi)
    select q.user_id, q.work_id, q.idx, q.pts, q.w, least(q.updated_at, now()), true, true from (
      select d.*, k.w, k.pts, sum(k.w) over (partition by d.user_id order by d.updated_at, d.work_id, d.idx)
             + coalesce((select sum(p.words) from public.wd_lit_points p where p.user_id = d.user_id), 0) acc
      from (select distinct g.user_id, g.work_id, (e.v)::integer idx, g.updated_at from public.wd_lit_progress g
              join auth.users u on u.id = g.user_id and not coalesce(u.is_anonymous, false)
              cross join lateral jsonb_array_elements_text(case when jsonb_typeof(g.data->'done') = 'array' then g.data->'done' else '[]'::jsonb end) e(v)
            where e.v ~ '^[0-9]{1,4}$') d
      join (select w.id, jsonb_array_length(w.toc) n, (w.words / greatest(1, jsonb_array_length(w.toc)))::integer w,
                   greatest(3, round(w.words::numeric / greatest(1, jsonb_array_length(w.toc)) / 100))::integer pts
            from public.wd_lit_works w where w.published and jsonb_typeof(w.toc) = 'array') k on k.id = d.work_id and d.idx < k.n
      where not exists(select 1 from public.wd_lit_points p where p.user_id = d.user_id and p.work_id = d.work_id and p.idx = d.idx)
    ) q where q.acc <= 400000 on conflict do nothing;
  end if;
end $m$;

-- O'qish xabari. p = [{w: asar, i: bob, s: shu bobda jami o'qilgan soniya, e: oxirigacha o'qildimi}], ko'pi bilan 20 ta.
-- Sahifa taxminan har daqiqada, bob ochilganda, tugaganda va sahifa yopilganda yuboradi. s jami son bo'lgani uchun xabar yo'qolsa ham, ikki marta kelsa ham hisob buzilmaydi.
-- Javob: h = ha (hozir hisoblandi) | bor (avval hisoblangan) | oqi (hali tugamagan) | vaqt (server soati hali yetmagan) | kun (kunlik chegara) | pro
create or replace function public.wd_lit_read(p jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $f$
declare
  me uuid := auth.uid();
  t timestamptz; t0 timestamptz;
  qol numeric;      -- shu xabarda yozish mumkin bo'lgan soniya
  kun integer;      -- 24 soatda hisoblangan so'z
  can boolean; x jsonb; c jsonb; wid text; ix integer; s numeric; w integer; need numeric; sc numeric; ball integer; h text;
  res jsonb := '[]'::jsonb;
begin
  if me is null or coalesce((select u.is_anonymous from auth.users u where u.id = me), true) then
    raise exception 'login' using errcode = '28000';
  end if;
  if p is null or jsonb_typeof(p) <> 'array' or jsonb_array_length(p) > 20 then
    raise exception 'shakl' using errcode = '22023';
  end if;
  if jsonb_array_length(p) > 0 then
    perform pg_advisory_xact_lock(hashtextextended('lit_read:' || me::text, 0));
    t := clock_timestamp();
    select k.at into t0 from public.wd_lit_clock k where k.user_id = me;
    -- birinchi xabar faqat soatni yurgizadi. Keyin o'tgan haqiqiy vaqt, bitta xabarga ko'pi bilan 45 daqiqa (internetsiz o'qilgani ham kiradi, qolgani keyingi xabarlarda qo'shiladi)
    qol := case when t0 is null then 0 else least(2700, greatest(0, extract(epoch from t - t0))) end;
    can := public.wd_lit_can_read();
    select coalesce(sum(q.words), 0) into kun from public.wd_lit_points q where q.user_id = me and not q.eski and q.at > t - interval '24 hours';
    for x in select e.v from jsonb_array_elements(p) e(v) loop
      if jsonb_typeof(x) <> 'object' or coalesce(x->>'i', '') !~ '^[0-9]{1,4}$' or coalesce(jsonb_typeof(x->'s'), '') <> 'number' then continue; end if;
      wid := left(x->>'w', 60); ix := (x->>'i')::integer; s := least(1e5, greatest(0, (x->>'s')::numeric)); c := null;
      select g.toc->ix into c from public.wd_lit_works g where g.id = wid and g.published and jsonb_typeof(g.toc) = 'array';
      if c is null or coalesce(c->>'words', '') !~ '^[0-9]{1,6}$' then continue; end if;
      -- taxminiy vaqt daqiqasiga 170 so'zdan yozilgan; talab undan ikki baravar tez o'qiydigan odamniki
      w := (c->>'words')::integer; need := round(w * 60 / 340.0, 1); ball := greatest(1, round(w / 100.0))::integer; sc := 0;
      if exists(select 1 from public.wd_lit_points q where q.user_id = me and q.work_id = wid and q.idx = ix) then h := 'bor';
      elsif not coalesce((c->>'free')::boolean, false) and not can then h := 'pro';
      else
        insert into public.wd_lit_reads(user_id, work_id, idx, first_at, last_at) values(me, wid, ix, t, t) on conflict do nothing;
        select r.sec into sc from public.wd_lit_reads r where r.user_id = me and r.work_id = wid and r.idx = ix;
        s := least(greatest(0, s - sc), qol, greatest(0, need - sc)); qol := qol - s; sc := sc + s;
        update public.wd_lit_reads r set sec = sc, n = r.n + 1, last_at = t where r.user_id = me and r.work_id = wid and r.idx = ix;
        if coalesce(x->>'e', '') not in ('true', '1') then h := 'oqi';
        elsif sc < need * 0.85 then h := 'vaqt';
        elsif kun > 0 and kun + w > 60000 then h := 'kun';
        else
          insert into public.wd_lit_points(user_id, work_id, idx, pts, words, at) values(me, wid, ix, ball, w, t);
          kun := kun + w; h := 'ha';
        end if;
      end if;
      res := res || jsonb_build_object('w', wid, 'i', ix, 'h', h, 'p', ball, 's', sc);
    end loop;
    -- ishlatilmagan vaqtdan ko'pi bilan ikki daqiqasi keyingi xabarga o'tadi: sekin internetda kechikkan xabar halol o'qigan odamning vaqtini yemasin
    insert into public.wd_lit_clock(user_id, at) values(me, t) on conflict(user_id) do update set at = t - make_interval(secs => least(120, qol)::double precision);
  end if;
  return jsonb_build_object('r', res, 'men', coalesce((select sum(q.pts) from public.wd_lit_points q where q.user_id = me), 0));
end $f$;
revoke all on function public.wd_lit_read(jsonb) from public, anon;
grant execute on function public.wd_lit_read(jsonb) to authenticated;

-- Reyting: endi faqat o'qiydi, o'zi ball yozmaydi. Javob shakli avvalgidek.
create or replace function public.wd_lit_league()
returns jsonb language plpgsql security definer set search_path = '' as $f$
declare
  me uuid := auth.uid();
  -- hafta Toshkent vaqti bilan dushanbadan boshlanadi
  wk timestamptz := date_trunc('week', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent';
  res jsonb;
begin
  if me is null or coalesce((select u.is_anonymous from auth.users u where u.id = me), true) then
    raise exception 'login' using errcode = '28000';
  end if;
  insert into public.wd_lit_clock(user_id, liga) values(me, true) on conflict(user_id) do update set liga = true where not public.wd_lit_clock.liga;
  -- faqat ligani ochgan, ro'yxatdan o'tganlar. Boshqalarga faqat ism va ball chiqadi: id, email, telefon va rasm chiqmaydi (rasm faqat odamning o'ziga).
  with s as (
    select p.user_id, sum(p.pts)::integer a, coalesce(sum(p.pts) filter (where p.at >= wk and not p.eski), 0)::integer h
    from public.wd_lit_points p join public.wd_lit_clock k on k.user_id = p.user_id and k.liga
    join auth.users u on u.id = p.user_id and not coalesce(u.is_anonymous, false)
    group by p.user_id
  ), r as (
    select s.*, rank() over (order by s.a desc) ra, rank() over (order by s.h desc) rh,
           row_number() over (order by s.a desc, s.user_id) na, row_number() over (order by s.h desc, s.user_id) nh from s
  ), t as (
    select r.*, case when btrim(coalesce(f.name, '')) = '' or f.name ~ '@' or length(regexp_replace(f.name, '\D', '', 'g')) >= 5 then 'Kitobxon' else left(btrim(f.name), 40) end nm,
           case when r.user_id = me and f.avatar like 'data:image/%' and length(f.avatar) < 40000 then f.avatar end av
    from r left join public.profiles f on f.id = r.user_id
    where r.na <= 30 or r.nh <= 30 or r.user_id = me
  )
  select jsonb_build_object(
    'jami', (select count(*) from auth.users u where not coalesce(u.is_anonymous, false)),
    'qatnash', (select count(*) from s),
    'hafta', coalesce((select jsonb_agg(jsonb_build_object('o', t.rh, 'n', t.nm, 'p', t.h, 'j', t.a, 'r', t.av, 'men', t.user_id = me) order by t.nh)
              from t where t.h > 0 and (t.nh <= 30 or t.user_id = me)), '[]'::jsonb),
    'umumiy', coalesce((select jsonb_agg(jsonb_build_object('o', t.ra, 'n', t.nm, 'p', t.a, 'j', t.a, 'r', t.av, 'men', t.user_id = me) order by t.na)
              from t where t.a > 0 and (t.na <= 30 or t.user_id = me)), '[]'::jsonb),
    'men', coalesce((select s.a from s where s.user_id = me), 0)
  ) into res;
  return res;
end $f$;
revoke all on function public.wd_lit_league() from public, anon;
grant execute on function public.wd_lit_league() to authenticated;
