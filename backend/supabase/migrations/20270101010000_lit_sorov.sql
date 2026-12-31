-- Bookshelf: kitob so'rash. Kitobxon o'z so'zi bilan yozadi, lit-sorov funksiyasi (AI) undan haqiqiy asarni topadi.
-- Hammaga faqat asar nomi, muallifi va nechta kitobxon xohlashi ko'rinadi. Kim so'ragani va yozgan matni ko'rinmaydi, matn umuman saqlanmaydi.
-- yopiq: null = ro'yxatda; 'din' = diniy asar, 'tekshir' = AI tanimagan nom, 'admin' = admin olib tashlagan. Yopiqlarini faqat admin ko'radi.
create table if not exists public.wd_lit_wish (
  id bigint generated always as identity primary key,
  nom text not null,
  ism text[] not null default '{}',
  title text not null check (char_length(title) between 1 and 120),
  orig text not null default '' check (char_length(orig) <= 120),
  author text not null default '' check (char_length(author) <= 80),
  yopiq text check (yopiq in ('din', 'tekshir', 'admin')),
  created_at timestamptz not null default now()
);
create index if not exists wd_lit_wish_nom_idx on public.wd_lit_wish(nom);
create table if not exists public.wd_lit_wish_vote (
  wish_id bigint not null references public.wd_lit_wish(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  at timestamptz not null default now(),
  primary key (wish_id, user_id)
);
create index if not exists wd_lit_wish_vote_user on public.wd_lit_wish_vote(user_id);
-- Kunlik chegara va «qaysi biri?» variantlari. Ikki kundan keyin o'chadi.
create table if not exists public.wd_lit_wish_ask (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  res jsonb,
  at timestamptz not null default now()
);
create index if not exists wd_lit_wish_ask_day on public.wd_lit_wish_ask(day, user_id);
alter table public.wd_lit_wish enable row level security;
alter table public.wd_lit_wish_vote enable row level security;
alter table public.wd_lit_wish_ask enable row level security;
revoke all on public.wd_lit_wish, public.wd_lit_wish_vote, public.wd_lit_wish_ask from public, anon, authenticated;

-- Bir asarning turli yozilishi bitta kalitga tushadi: katta-kichik harf, urg'u, tinish belgisi, boshidagi the/a/an, ikki nuqtadan keyingi qism.
create or replace function public.wd_lit_wish_nom(p text) returns text
language sql immutable set search_path = '' as $$
  select regexp_replace(regexp_replace(split_part(split_part(
    regexp_replace(normalize(lower(coalesce(p, '')), NFD), U&'[\0300-\036f''\2018\2019\02BB\02BC`]', '', 'g'),
    ':', 1), ';', 1), '^\s*(the|a|an)\s+', ''), '[^[:alnum:]]+', '', 'g')
$$;
-- Muallif ismidagi har so'zning birinchi uch harfi: Dostoevsky, Dostoyevsky, F. M. Dostoevskiy bir kishi
create or replace function public.wd_lit_wish_ism(p text) returns text[]
language sql immutable set search_path = '' as $$
  select coalesce(array_agg(distinct left(x, 3)), '{}')
    from unnest(regexp_split_to_array(regexp_replace(normalize(lower(coalesce(p, '')), NFD), U&'[\0300-\036f]', '', 'g'), '[^[:alnum:]]+')) x where char_length(x) >= 3
$$;
create or replace function public.wd_lit_wish_bir(a text[], b text[]) returns boolean
language sql immutable set search_path = '' as $$ select a && b or a = '{}' or b = '{}' $$;
-- Asar kutubxonada bo'lsa, uning id'si
create or replace function public.wd_lit_wish_bor(p_nom text, p_ism text[]) returns text
language sql stable security definer set search_path = '' as $$
  select id from public.wd_lit_works where published and public.wd_lit_wish_nom(title) = p_nom and public.wd_lit_wish_bir(public.wd_lit_wish_ism(author), p_ism) order by id limit 1
$$;

-- Hamma ko'radigan ro'yxat: eng ko'p so'ralgani tepada
create or replace function public.wd_lit_wish_list() returns jsonb
language sql stable security definer set search_path = '' as $$
  with me as (select auth.uid() as u, coalesce(public.wd_is_admin(), false) as adm),
  q as (select w.*, v.n, v.men from public.wd_lit_wish w
        cross join lateral (select count(*)::int as n, coalesce(bool_or(x.user_id = (select u from me)), false) as men
                            from public.wd_lit_wish_vote x where x.wish_id = w.id) v
        where v.n > 0),
  o as (select * from q where yopiq is null and public.wd_lit_wish_bor(nom, ism) is null order by n desc, created_at, id limit 200),
  y as (select * from q where yopiq is not null and (select adm from me) order by n desc, created_at, id limit 200)
  select jsonb_build_object(
    'list', coalesce((select jsonb_agg(jsonb_build_object('id', id, 't', title, 'o', orig, 'a', author, 'n', n, 'men', men) order by n desc, created_at, id) from o), '[]'),
    'admin', (select adm from me),
    'yopiq', coalesce((select jsonb_agg(jsonb_build_object('id', id, 't', title, 'o', orig, 'a', author, 'n', n, 'y', yopiq) order by n desc, created_at, id) from y), '[]'))
$$;

create or replace function public.wd_lit_wish_me() returns uuid
language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then raise exception 'login' using errcode = '28000'; end if;
  return auth.uid();
end $$;

-- «Men ham xohlayman»: bir kitobxon bir asarga bir marta sanaladi
create or replace function public.wd_lit_wish_vote(p_id bigint, p_on boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := public.wd_lit_wish_me();
begin
  perform pg_advisory_xact_lock(hashtextextended('wd_lit_wish:' || u, 0));
  if p_on then
    if not exists (select 1 from public.wd_lit_wish where id = p_id and yopiq is null) then raise exception 'yoq' using errcode = 'P0002'; end if;
    if (select count(*) from public.wd_lit_wish_vote where user_id = u) >= 60 then return jsonb_build_object('limit', true); end if;
    insert into public.wd_lit_wish_vote(wish_id, user_id) values (p_id, u) on conflict do nothing;
  else
    delete from public.wd_lit_wish_vote where wish_id = p_id and user_id = u;
  end if;
  return jsonb_build_object('id', p_id, 'men', coalesce(p_on, false), 'n', (select count(*) from public.wd_lit_wish_vote where wish_id = p_id));
end $$;

-- Bitta asarni ro'yxatga qo'shadi va kitobxonni sanaydi. Faqat ichkaridan chaqiriladi.
create or replace function public.wd_lit_wish_add(p_uid uuid, p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare w public.wd_lit_wish; k text; m text[]; b text; yangi boolean := false;
begin
  perform pg_advisory_xact_lock(hashtextextended('wd_lit_wish_add', 0));
  if p ? 'id' then select * into w from public.wd_lit_wish where id = (p ->> 'id')::bigint; end if;
  if w.id is null then
    k := public.wd_lit_wish_nom(coalesce(nullif(p ->> 'orig', ''), p ->> 'title')); m := public.wd_lit_wish_ism(coalesce(nullif(p ->> 'author_en', ''), p ->> 'author'));
    if k = '' then return jsonb_build_object('k', 'yoq'); end if;
    b := public.wd_lit_wish_bor(k, m);
    if b is not null then return jsonb_build_object('k', 'bor', 'work', b); end if;
    select * into w from public.wd_lit_wish where nom = k and public.wd_lit_wish_bir(ism, m) order by yopiq is not null, id limit 1;
    if w.id is null then
      insert into public.wd_lit_wish(nom, ism, title, orig, author, yopiq)
        values (k, m, p ->> 'title', coalesce(p ->> 'orig', ''), coalesce(p ->> 'author', ''), p ->> 'yopiq') returning * into w;
    elsif w.yopiq = 'tekshir' and p ->> 'yopiq' is null then   -- ilgari tanilmagan nomni AI endi tanidi
      update public.wd_lit_wish set yopiq = null, title = p ->> 'title', orig = coalesce(p ->> 'orig', ''), author = coalesce(p ->> 'author', ''), ism = m where id = w.id returning * into w;
    end if;
  end if;
  if (select count(*) from public.wd_lit_wish_vote where user_id = p_uid) >= 60 and not exists (select 1 from public.wd_lit_wish_vote where user_id = p_uid and wish_id = w.id) then
    return jsonb_build_object('k', 'limit'); end if;
  insert into public.wd_lit_wish_vote(wish_id, user_id) values (w.id, p_uid) on conflict do nothing;
  yangi := found;
  if w.yopiq is not null then return jsonb_build_object('k', w.yopiq); end if;
  return jsonb_build_object('k', 'qoshildi', 'yangi', yangi, 'id', w.id, 't', w.title, 'o', w.orig, 'a', w.author,
    'n', (select count(*) from public.wd_lit_wish_vote where wish_id = w.id));
end $$;

-- AI'dan oldin: aynan shu nom ro'yxatda yoki kutubxonada bo'lsa, AI kerak emas; aks holda kunlik chegara (kitobxonga 10, hammaga 150)
create or replace function public.wd_lit_wish_gate(p_uid uuid, p_q text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare d date := (now() at time zone 'Asia/Tashkent')::date; k text := public.wd_lit_wish_nom(p_q); h bigint[]; b text; i bigint;
begin
  if k <> '' then
    select array_agg(id) into h from public.wd_lit_wish where yopiq is null and k in (public.wd_lit_wish_nom(title), public.wd_lit_wish_nom(orig));
    select id into b from public.wd_lit_works where published and public.wd_lit_wish_nom(title) = k limit 1;
    if b is not null then return jsonb_build_object('hit', jsonb_build_array(jsonb_build_object('k', 'bor', 'work', b))); end if;
    if array_length(h, 1) = 1 then return jsonb_build_object('hit', jsonb_build_array(public.wd_lit_wish_add(p_uid, jsonb_build_object('id', h[1])))); end if;
  end if;
  perform pg_advisory_xact_lock(hashtextextended('wd_lit_wish_gate', 0));
  delete from public.wd_lit_wish_ask where day < d - 1;
  if (select count(*) from public.wd_lit_wish_ask where day = d and user_id = p_uid) >= 10 then return jsonb_build_object('why', 'limit'); end if;
  if (select count(*) from public.wd_lit_wish_ask where day = d) >= 150 then return jsonb_build_object('why', 'band'); end if;
  insert into public.wd_lit_wish_ask(user_id, day) values (p_uid, d) returning id into i;
  return jsonb_build_object('ask', i);
end $$;
create or replace function public.wd_lit_wish_ask_off(p_ask bigint) returns void
language sql security definer set search_path = '' as $$ delete from public.wd_lit_wish_ask where id = p_ask $$;
create or replace function public.wd_lit_wish_ask_set(p_ask bigint, p_res jsonb) returns void
language sql security definer set search_path = '' as $$ update public.wd_lit_wish_ask set res = p_res where id = p_ask $$;

-- Kitobxon taklif qilingan variantlardan birini tanladi. Nom brauzerdan emas, serverda saqlangan variantdan olinadi.
create or replace function public.wd_lit_wish_pick(p_ask bigint, p_n int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u uuid := public.wd_lit_wish_me(); w jsonb;
begin
  select res -> p_n into w from public.wd_lit_wish_ask where id = p_ask and user_id = u and p_n between 0 and 9;
  if w is null then raise exception 'yoq' using errcode = 'P0002'; end if;
  perform pg_advisory_xact_lock(hashtextextended('wd_lit_wish:' || u, 0));
  return public.wd_lit_wish_add(u, w);
end $$;

-- Admin: ro'yxatdan olish yoki qaytarish. Diniy asar bu yo'l bilan ham ochilmaydi.
create or replace function public.wd_lit_wish_hide(p_id bigint, p_on boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not coalesce(public.wd_is_admin(), false) then raise exception 'forbidden' using errcode = '42501'; end if;
  update public.wd_lit_wish set yopiq = case when p_on then 'admin' end where id = p_id and yopiq is distinct from 'din';
end $$;

revoke all on function public.wd_lit_wish_nom(text), public.wd_lit_wish_ism(text), public.wd_lit_wish_bir(text[], text[]), public.wd_lit_wish_bor(text, text[]), public.wd_lit_wish_me(),
  public.wd_lit_wish_list(), public.wd_lit_wish_vote(bigint, boolean), public.wd_lit_wish_pick(bigint, int), public.wd_lit_wish_hide(bigint, boolean),
  public.wd_lit_wish_add(uuid, jsonb), public.wd_lit_wish_gate(uuid, text), public.wd_lit_wish_ask_off(bigint), public.wd_lit_wish_ask_set(bigint, jsonb)
  from public, anon, authenticated;
grant execute on function public.wd_lit_wish_list() to anon, authenticated;
grant execute on function public.wd_lit_wish_vote(bigint, boolean), public.wd_lit_wish_pick(bigint, int), public.wd_lit_wish_hide(bigint, boolean) to authenticated;
grant execute on function public.wd_lit_wish_add(uuid, jsonb), public.wd_lit_wish_gate(uuid, text), public.wd_lit_wish_ask_off(bigint), public.wd_lit_wish_ask_set(bigint, jsonb) to service_role;
