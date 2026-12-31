-- Bookshelf: kitobxonlar fikri. Bir kitobxon bir kitobga bitta fikr yozadi, uni keyin o'zgartira oladi yoki o'chiradi.
-- Yozish sharti serverda: shu kitobdan taxminan ikki sahifa (500 so'z) o'qilgani wd_lit_reads yoki wd_lit_points'da tasdiqlangan bo'lishi kerak.
-- Hammaga faqat ism, profil rasmi, matn va sana ko'rinadi. Hisob id'si, pochta, Telegram va jins hech qachon chiqmaydi.
create table if not exists public.wd_lit_fikr (
  id bigint generated always as identity primary key,
  work_id text not null references public.wd_lit_works(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  matn text not null check (char_length(matn) between 2 and 600),
  yopiq boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (work_id, user_id)
);
create index if not exists wd_lit_fikr_work on public.wd_lit_fikr(work_id, id desc);
create index if not exists wd_lit_fikr_user on public.wd_lit_fikr(user_id, updated_at desc);
alter table public.wd_lit_fikr enable row level security;
revoke all on public.wd_lit_fikr from public, anon, authenticated;

-- Ikki sahifa o'qilganmi: 500 so'zni daqiqasiga 340 so'zdan o'qish 88 soniya. Vaqtni wd_lit_read o'zi o'lchagan, sahifa aytganiga ishonilmaydi.
create or replace function public.wd_lit_fikr_oqigan(p_user uuid, p_work text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.wd_lit_points where user_id = p_user and work_id = p_work)
      or coalesce((select sum(sec) from public.wd_lit_reads where user_id = p_user and work_id = p_work), 0) >= 88
$$;

-- Bitta fikr, tashqariga chiqadigan ko'rinishi. Rasm: o'zi qo'ygani, bo'lmasa Google rasmi, bo'lmasa null (sahifa harf chizadi).
create or replace function public.wd_lit_fikr_bitta(f public.wd_lit_fikr, p_men uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', f.id, 'm', f.matn, 'at', f.created_at, 'men', f.user_id is not distinct from p_men, 'y', f.yopiq,
    'n', case when btrim(coalesce(p.name, '')) = '' or p.name ~ '@' or length(regexp_replace(p.name, '\D', '', 'g')) >= 5 then 'Kitobxon' else left(btrim(p.name), 40) end,
    'r', case when p.avatar ~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' and length(p.avatar) < 40000 then p.avatar
              when length(g.u) < 400 and g.u ~ '^https://[a-z0-9]+\.googleusercontent\.com/[A-Za-z0-9/_=.-]+$' then g.u end)
  from auth.users a left join public.profiles p on p.id = a.id
  cross join lateral (select coalesce(a.raw_user_meta_data ->> 'avatar_url', a.raw_user_meta_data ->> 'picture') as u) g
  where a.id = f.user_id
$$;

-- Kitobning fikrlari, yangisi tepada. O'ziniki alohida keladi. p_dan: shu id'dan eskilari. Yashirilganini faqat egasi va admin ko'radi.
create or replace function public.wd_lit_fikr_list(p_work text, p_dan bigint default null, p_n int default 3) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  u uuid := case when coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then null else auth.uid() end;
  adm boolean := coalesce(public.wd_is_admin(), false);
  k int := least(20, greatest(1, coalesce(p_n, 3)));
begin
  if not exists (select 1 from public.wd_lit_works where id = p_work and (published or adm)) then raise exception 'yoq' using errcode = 'P0002'; end if;
  return jsonb_build_object(
    'admin', adm,
    'mumkin', u is not null and public.wd_lit_fikr_oqigan(u, p_work),
    'jami', (select count(*) from public.wd_lit_fikr where work_id = p_work and (adm or not yopiq) and user_id is distinct from u),
    'men', (select public.wd_lit_fikr_bitta(f, u) from public.wd_lit_fikr f where f.work_id = p_work and f.user_id = u),
    'list', coalesce((select jsonb_agg(public.wd_lit_fikr_bitta(f, u) order by f.id desc) from (
      select x.* from public.wd_lit_fikr x where x.work_id = p_work and (adm or not x.yopiq) and x.user_id is distinct from u and (p_dan is null or x.id < p_dan)
      order by x.id desc limit k) f), '[]'));
end $$;

create or replace function public.wd_lit_fikr_me() returns uuid
language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then raise exception 'login' using errcode = '28000'; end if;
  return auth.uid();
end $$;

-- Yozish yoki o'zgartirish. Admin yashirgan fikr o'zgartirilsa ham yashirin qoladi.
create or replace function public.wd_lit_fikr_yoz(p_work text, p_matn text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := public.wd_lit_fikr_me(); t text; r public.wd_lit_fikr;
begin
  -- ko'rinmas va yo'nalishni buzadigan belgilar olinadi, bo'sh qatorlar ko'pi bilan bitta
  t := regexp_replace(coalesce(p_matn, ''), U&'[\0001-\0009\000B-\001F\007F\200B\200E\200F\202A-\202E\2060-\2069\FEFF]', ' ', 'g');
  t := btrim(regexp_replace(regexp_replace(regexp_replace(t, ' +', ' ', 'g'), ' ?\n ?', E'\n', 'g'), '\n\n+', E'\n\n', 'g'), E' \n');
  if char_length(t) < 2 then raise exception 'bosh' using errcode = '22023'; end if;
  if char_length(t) > 600 then raise exception 'uzun' using errcode = '22023'; end if;
  if t ~* '(https?://|www\.|t\.me/|(^|[^[:alnum:]])@[a-z]\w{3,})' then raise exception 'havola' using errcode = '22023'; end if;
  if not exists (select 1 from public.wd_lit_works where id = p_work and published) then raise exception 'yoq' using errcode = 'P0002'; end if;
  perform pg_advisory_xact_lock(hashtextextended('wd_lit_fikr:' || u, 0));
  if not public.wd_lit_fikr_oqigan(u, p_work) then raise exception 'oqi' using errcode = '22023'; end if;
  if not exists (select 1 from public.wd_lit_fikr where user_id = u and work_id = p_work)
     and (select count(*) from public.wd_lit_fikr where user_id = u and created_at > now() - interval '24 hours') >= 20 then
    raise exception 'limit' using errcode = '22023';
  end if;
  insert into public.wd_lit_fikr as f (work_id, user_id, matn) values (p_work, u, t)
    on conflict (work_id, user_id) do update set matn = excluded.matn, updated_at = now() returning f.* into r;
  return public.wd_lit_fikr_bitta(r, u);
end $$;

create or replace function public.wd_lit_fikr_ochir(p_work text) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := public.wd_lit_fikr_me();
begin
  delete from public.wd_lit_fikr where work_id = p_work and user_id = u;
end $$;

-- Admin: haqorat yoki reklamani boshqalardan yashirish va qaytarish. Matn o'chmaydi.
create or replace function public.wd_lit_fikr_yop(p_id bigint, p_on boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not coalesce(public.wd_is_admin(), false) then raise exception 'forbidden' using errcode = '42501'; end if;
  update public.wd_lit_fikr set yopiq = coalesce(p_on, true) where id = p_id;
end $$;

revoke all on function public.wd_lit_fikr_oqigan(uuid, text), public.wd_lit_fikr_bitta(public.wd_lit_fikr, uuid), public.wd_lit_fikr_me(),
  public.wd_lit_fikr_list(text, bigint, int), public.wd_lit_fikr_yoz(text, text), public.wd_lit_fikr_ochir(text), public.wd_lit_fikr_yop(bigint, boolean)
  from public, anon, authenticated;
grant execute on function public.wd_lit_fikr_list(text, bigint, int) to anon, authenticated;
grant execute on function public.wd_lit_fikr_yoz(text, text), public.wd_lit_fikr_ochir(text), public.wd_lit_fikr_yop(bigint, boolean) to authenticated;
