-- Kutubxona ligasi: tugatilgan boblar uchun ball.
-- Faqat qo'shimcha: bitta yangi jadval va bitta funksiya. Mavjud jadvallar, triggerlar va WordDrop o'zgarmaydi.
-- Bekor qilish: drop function public.wd_lit_league(); drop table public.wd_lit_points;

create table if not exists public.wd_lit_points(
  user_id uuid not null references auth.users(id) on delete cascade,
  work_id text not null,
  idx integer not null,
  pts integer not null,
  words integer not null,
  at timestamptz not null default now(),
  primary key(user_id, work_id, idx)
);
create index if not exists wd_lit_points_at on public.wd_lit_points(at);
-- jadvalga to'g'ridan-to'g'ri hech kim yozolmaydi va o'qiy olmaydi: faqat pastdagi funksiya orqali
alter table public.wd_lit_points enable row level security;
revoke all on public.wd_lit_points from anon, authenticated;

create or replace function public.wd_lit_league()
returns jsonb language plpgsql security definer set search_path = '' as $f$
declare
  me uuid := auth.uid();
  is_new boolean;
  budget integer;
  -- hafta Toshkent vaqti bilan dushanbadan boshlanadi
  wk timestamptz := date_trunc('week', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent';
  res jsonb;
begin
  if me is null or coalesce((select u.is_anonymous from auth.users u where u.id = me), true) then
    raise exception 'login' using errcode = '28000';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('lit_league:' || me::text, 0));

  -- 1. chaqirganning o'zi tugatgan yangi boblarni hisobga olish.
  -- Birinchi safar o'sha kitob oxirgi o'qilgan vaqt yoziladi, keyin hozirgi vaqt.
  is_new := not exists(select 1 from public.wd_lit_points p where p.user_id = me);
  -- bir kunda odam o'qiy oladigan hajmdan ko'pi sanalmaydi (60 ming so'z, boshida 400 ming)
  budget := case when is_new then 400000
    else 60000 - coalesce((select sum(p.words) from public.wd_lit_points p where p.user_id = me and p.at > now() - interval '24 hours'), 0) end;
  insert into public.wd_lit_points(user_id, work_id, idx, pts, words, at)
  select me, q.work_id, q.idx, q.pts, q.w, case when is_new then least(q.updated_at, now()) else now() end
  from (
    select d.work_id, d.idx, d.updated_at, k.w, k.pts,
           sum(k.w) over (order by d.updated_at, d.work_id, d.idx) acc
    from (
      select distinct g.work_id, (e.v)::integer idx, g.updated_at
      from public.wd_lit_progress g
      cross join lateral jsonb_array_elements_text(case when jsonb_typeof(g.data->'done') = 'array' then g.data->'done' else '[]'::jsonb end) e(v)
      where g.user_id = me and e.v ~ '^[0-9]{1,4}$'
    ) d
    join (
      select w.id, jsonb_array_length(w.toc) n, (w.words / greatest(1, jsonb_array_length(w.toc)))::integer w,
             greatest(3, round(w.words::numeric / greatest(1, jsonb_array_length(w.toc)) / 100))::integer pts
      from public.wd_lit_works w where w.published and jsonb_typeof(w.toc) = 'array'
    ) k on k.id = d.work_id and d.idx < k.n
    where not exists(select 1 from public.wd_lit_points p where p.user_id = me and p.work_id = d.work_id and p.idx = d.idx)
  ) q
  where q.acc <= budget
  on conflict do nothing;

  -- 2. reyting: faqat ro'yxatdan o'tganlar. Boshqalarga faqat ism va ball chiqadi: id, email, telefon va rasm chiqmaydi (rasm faqat odamning o'ziga).
  with s as (
    select p.user_id, sum(p.pts)::integer a, coalesce(sum(p.pts) filter (where p.at >= wk), 0)::integer h
    from public.wd_lit_points p join auth.users u on u.id = p.user_id and not coalesce(u.is_anonymous, false)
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
