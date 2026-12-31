-- Ilova ichidagi shaxsiy xatlar: Bexruz (admin) yozadi, foydalanuvchi o'z xatini o'qiydi va javob beradi.
-- Jadvallarga to'g'ridan hech kim kira olmaydi, hammasi shu fayldagi funksiyalar orqali:
--   foydalanuvchi: wd_xat_mine, wd_xat_read, wd_xat_reply (faqat o'z suhbati)
--   admin:         wd_xat_people, wd_xat_thread, wd_xat_write (wd_is_admin tekshiradi)
--   bot:           wd_xat_new_claim, wd_xat_reply_claim, wd_xat_release (faqat service_role)

create table if not exists public.wd_xat (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  admin boolean not null,                       -- true: Bexruz yozgan, false: foydalanuvchi javobi
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  read_at timestamptz,                          -- qarshi tomon o'qigan payt
  told_at timestamptz                           -- javob haqida bot xabar bergan payt
);
create index if not exists wd_xat_user on public.wd_xat(user_id, id);
create index if not exists wd_xat_new_reply on public.wd_xat(id) where not admin and told_at is null;
-- Yangi foydalanuvchi haqida bot faqat bir marta xabar beradi
create table if not exists public.wd_xat_new (
  user_id uuid primary key references auth.users(id) on delete cascade,
  at timestamptz not null default now()
);
alter table public.wd_xat enable row level security;
alter table public.wd_xat_new enable row level security;
revoke all on public.wd_xat, public.wd_xat_new from anon, authenticated;
-- Shu kalit bor paytdagina xabar ketadi; eski foydalanuvchilar uchun xabar yog'ilib ketmasin
insert into public.wd_tg_kv(key, val) values ('xat_new_from', to_jsonb(now())) on conflict (key) do nothing;

-- Admin tanishi uchun: ism, bo'lmasa yashirilgan email (al…@gmail.com)
create or replace function public.wd_xat_name(uid uuid) returns text
language sql stable security definer set search_path to 'public', 'auth' as $$
  select left(coalesce(
      nullif(btrim(u.raw_user_meta_data->>'kx_ism'), ''), nullif(btrim(u.raw_user_meta_data->>'full_name'), ''), nullif(btrim(u.raw_user_meta_data->>'name'), ''),
      nullif(btrim(concat_ws(' ', w.first_name, w.last_name)), ''), nullif(btrim(p.name), ''),
      left(split_part(u.email, '@', 1), 2) || '…@' || split_part(u.email, '@', 2), 'Ismsiz'), 60)
    from auth.users u left join public.wd_profiles w on w.user_id = u.id left join public.profiles p on p.id = u.id
   where u.id = uid;
$$;
revoke all on function public.wd_xat_name(uuid) from public, anon, authenticated;

-- Google yoki email bilan ochilgan haqiqiy hisoblar. joined: mehmon keyin ro'yxatdan o'tgan bo'lsa, o'sha payt
create or replace view public.wd_xat_accounts with (security_invoker = true) as
  select u.id, i.joined, i.google, exists (select 1 from public.wd_tg_chats c where c.user_id = u.id) as linked
    from auth.users u
    join (select user_id, min(created_at) joined, bool_or(provider = 'google') google from auth.identities where provider in ('google', 'email') group by 1) i on i.user_id = u.id
   where u.is_anonymous is false and coalesce(u.email, '') not like '%@tg.worddrop-app.uz'
     and not exists (select 1 from public.wd_access_blocks b where u.id = any(b.accounts));
revoke all on public.wd_xat_accounts from anon, authenticated;

/* ---- foydalanuvchi ---- */
create or replace function public.wd_xat_mine() returns json
language sql stable security definer set search_path to 'public' as $$
  select json_build_object(
    'unread', (select count(*) from public.wd_xat where user_id = auth.uid() and admin and read_at is null),
    'linked', exists (select 1 from public.wd_tg_chats where user_id = auth.uid()),
    -- admin: sahifada «Xatlar» g'aladoni ko'rinsinmi (huquqni har funksiya baribir o'zi tekshiradi); new: o'qilmagan javoblar
    'admin', public.wd_is_admin(),
    'new', case when public.wd_is_admin() then (select count(*) from public.wd_xat where not admin and read_at is null) else 0 end,
    'list', coalesce((select json_agg(json_build_object('me', not x.admin, 'body', x.body, 'at', x.created_at) order by x.id)
              from (select * from public.wd_xat where user_id = auth.uid() order by id desc limit 100) x), '[]'::json));
$$;
create or replace function public.wd_xat_read() returns void
language sql security definer set search_path to 'public' as $$
  update public.wd_xat set read_at = now() where user_id = auth.uid() and admin and read_at is null;
$$;
create or replace function public.wd_xat_reply(p_body text) returns json
language plpgsql security definer set search_path to 'public' as $$
declare me uuid := auth.uid(); t text := btrim(coalesce(p_body, ''));
begin
  if me is null then raise exception 'login' using errcode = '42501'; end if;
  if t = '' or char_length(t) > 1000 then raise exception 'length' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtext('wd_xat:' || me::text));
  -- avval Bexruz yozgan bo'lishi kerak: bu joy umumiy chat emas
  if not exists (select 1 from public.wd_xat where user_id = me and admin) then raise exception 'closed' using errcode = '42501'; end if;
  if (select count(*) from public.wd_xat where user_id = me and not admin and created_at > now() - interval '1 day') >= 20 then raise exception 'limit' using errcode = 'P0001'; end if;
  insert into public.wd_xat(user_id, admin, body) values (me, false, t);
  update public.wd_xat set read_at = now() where user_id = me and admin and read_at is null;
  return public.wd_xat_mine();
end $$;

/* ---- admin ---- */
create or replace function public.wd_xat_people() returns json
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public.wd_is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return coalesce((select json_agg(json_build_object('id', q.id, 'name', public.wd_xat_name(q.id), 'google', q.google, 'joined', q.joined, 'linked', q.linked,
      'new', q.new, 'last', q.body, 'last_me', q.admin, 'last_at', q.created_at, 'seen', q.admin and q.read_at is not null)
      order by q.new > 0 desc, coalesce(q.created_at, q.joined) desc)
    from (select a.*, l.body, l.admin, l.created_at, l.read_at,
             (select count(*) from public.wd_xat n where n.user_id = a.id and not n.admin and n.read_at is null) as new
            from public.wd_xat_accounts a
            left join lateral (select x.body, x.admin, x.created_at, x.read_at from public.wd_xat x where x.user_id = a.id order by x.id desc limit 1) l on true
           where not public.wd_uid_is_admin(a.id) and (not a.linked or l.body is not null)
           order by coalesce(l.created_at, a.joined) desc limit 300) q), '[]'::json);
end $$;
create or replace function public.wd_xat_thread(p_user uuid) returns json
language plpgsql security definer set search_path to 'public' as $$
declare r json;
begin
  if not public.wd_is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  select json_build_object('id', a.id, 'name', public.wd_xat_name(a.id), 'google', a.google, 'joined', a.joined, 'linked', a.linked,
      'tg', (select c.username from public.wd_tg_chats c where c.user_id = a.id limit 1),
      'list', coalesce((select json_agg(json_build_object('me', x.admin, 'body', x.body, 'at', x.created_at, 'seen', x.read_at is not null) order by x.id)
                from (select * from public.wd_xat where user_id = a.id order by id desc limit 100) x), '[]'::json))
    into r from public.wd_xat_accounts a where a.id = p_user;
  if r is null then raise exception 'user' using errcode = 'P0002'; end if;
  update public.wd_xat set read_at = now() where user_id = p_user and not admin and read_at is null;
  return r;
end $$;
create or replace function public.wd_xat_write(p_user uuid, p_body text) returns json
language plpgsql security definer set search_path to 'public' as $$
declare t text := btrim(coalesce(p_body, ''));
begin
  if not public.wd_is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if t = '' or char_length(t) > 2000 then raise exception 'length' using errcode = '22023'; end if;
  if not exists (select 1 from public.wd_xat_accounts where id = p_user) then raise exception 'user' using errcode = 'P0002'; end if;
  insert into public.wd_xat(user_id, admin, body) values (p_user, true, t);
  return public.wd_xat_thread(p_user);
end $$;

/* ---- bot (har 5 daqiqada) ---- */
-- Ro'yxatdan o'tganiga 30 daqiqa bo'lgan va hali ham Telegrami ulanmaganlar. Olingan odam qayta chiqmaydi.
create or replace function public.wd_xat_new_claim() returns table(user_id uuid, name text, google boolean, joined timestamptz)
language sql security definer set search_path to 'public' as $$
  with c as (
    select a.* from public.wd_xat_accounts a, public.wd_tg_kv k
     where k.key = 'xat_new_from' and a.joined >= (k.val #>> '{}')::timestamptz and a.joined < now() - interval '30 minutes'
       and not a.linked and not public.wd_uid_is_admin(a.id)
       and not exists (select 1 from public.wd_xat_new n where n.user_id = a.id)
     order by a.joined limit 10),
  i as (insert into public.wd_xat_new(user_id) select id from c on conflict do nothing returning wd_xat_new.user_id)
  select c.id, public.wd_xat_name(c.id), c.google, c.joined from c join i on i.user_id = c.id order by c.joined;
$$;
create or replace function public.wd_xat_reply_claim() returns table(user_id uuid, name text, ids bigint[], body text)
language sql security definer set search_path to 'public' as $$
  with c as (update public.wd_xat x set told_at = now()
     where x.id in (select id from public.wd_xat where not admin and told_at is null and read_at is null order by id limit 50 for update skip locked) returning x.*)
  select c.user_id, public.wd_xat_name(c.user_id), array_agg(c.id order by c.id), string_agg(c.body, E'\n' order by c.id) from c group by c.user_id;
$$;
-- Telegram qabul qilmasa: keyingi safar qayta urinilsin
create or replace function public.wd_xat_release(p_user uuid, p_ids bigint[] default null) returns void
language sql security definer set search_path to 'public' as $$
  delete from public.wd_xat_new where user_id = p_user and p_ids is null;
  update public.wd_xat set told_at = null where id = any(p_ids);
$$;

do $g$
declare f text;
begin
  foreach f in array array['wd_xat_mine()', 'wd_xat_read()', 'wd_xat_reply(text)', 'wd_xat_people()', 'wd_xat_thread(uuid)', 'wd_xat_write(uuid,text)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
  foreach f in array array['wd_xat_new_claim()', 'wd_xat_reply_claim()', 'wd_xat_release(uuid,bigint[])'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
end $g$;
