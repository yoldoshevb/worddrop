\set QUIET on
\pset format unaligned
\pset tuples_only on
-- Supabase'ning kerakli qismi
create role anon; create role authenticated; create role service_role bypassrls;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
create schema auth; grant usage on schema auth, public to anon, authenticated, service_role;
create table auth.users(id uuid primary key, email text, is_anonymous boolean not null default false, raw_user_meta_data jsonb default '{}', created_at timestamptz default now());
create table auth.identities(id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete cascade, provider text, created_at timestamptz default now());
create function auth.jwt() returns jsonb language sql stable as $$ select nullif(current_setting('request.jwt.claims', true), '')::jsonb $$;
create function auth.uid() returns uuid language sql stable as $$ select (auth.jwt()->>'sub')::uuid $$;
grant execute on all functions in schema auth to anon, authenticated, service_role;
create table wd_pro(user_id uuid primary key, until timestamptz not null, plan text, sub_active boolean not null default false, sub_charge_id text, tg_user bigint, updated_at timestamptz default now());
create table wd_tg_chats(chat_id bigint primary key, user_id uuid, username text, first_name text);
create table wd_tg_kv(key text primary key, val jsonb not null, updated_at timestamptz default now());
create table wd_profiles(user_id uuid primary key, first_name text, last_name text);
create table profiles(id uuid primary key, name text);
create table wd_access_blocks(telegram_id bigint primary key, accounts uuid[] not null default '{}');
create table wd_referrals(id serial, referrer uuid, invitee uuid unique, tg_chat bigint, days int, source text);
create table wd_promo_codes(code text primary key, days int, max_uses int default 10, used int default 0, active boolean default true, only_new boolean default false, valid_until timestamptz);
create table wd_promo_uses(code text, user_id uuid, tg_user bigint, via text, days int);
create table wd_promo_fails(user_id uuid, at timestamptz default now());
\i asl.sql
\i 20261231120000_wd_pro_free.sql
\i 20261231121000_wd_xat.sql
-- ikki marta qo'yilsa ham buzilmasin
set client_min_messages = error;
\i 20261231120000_wd_pro_free.sql
\i 20261231121000_wd_xat.sql
create function t(ok boolean, n text) returns text language sql as $$ select case when ok then 'ok   ' else 'XATO ' end || n $$;
create function kim(u text, e text default 'x@y.uz') returns void language sql as $$ select set_config('request.jwt.claims', json_build_object('sub', '00000000-0000-0000-0000-0000000000'||u, 'email', e, 'role', 'authenticated')::text, false) $$;
create function u(x text) returns uuid language sql immutable as $$ select ('00000000-0000-0000-0000-0000000000'||x)::uuid $$;
create function bad(q text) returns text language plpgsql as $$ begin execute q; return ''; exception when others then return sqlstate; end $$;
grant execute on function t, kim, u, bad to public;
insert into wd_tg_kv values ('admins', '["egasi@misol.uz"]');
insert into auth.users(id, email, is_anonymous, raw_user_meta_data) values
 (u('01'), 'egasi@misol.uz', false, '{}'), (u('02'), 'lola@misol.uz', false, '{"full_name":"Lola Misolova"}'), (u('03'), null, true, '{}'),
 (u('04'), 'tolov@misol.uz', false, '{}'), (u('05'), 'eski@misol.uz', false, '{}'), (u('06'), 'tg77@tg.worddrop-app.uz', false, '{"name":"Tgdan"}'),
 (u('07'), 'ulangan@misol.uz', false, '{}'), (u('08'), 'mehmonedi@misol.uz', false, '{}'), (u('09'), 'yangi@misol.uz', false, '{}'), (u('10'), 'blok@misol.uz', false, '{}');
insert into auth.identities(user_id, provider, created_at) values (u('01'),'google',now()+'1 s'), (u('02'),'google',now()+'1 s'), (u('04'),'email',now()+'1 s'), (u('05'),'email',now()-interval '9 days'),
 (u('06'),'email',now()+'1 s'), (u('07'),'email',now()+'1 s'), (u('08'),'google',now()+'2 s'), (u('10'),'email',now()+'1 s');
update auth.users set created_at = now() - interval '40 days' where id = u('08');
insert into wd_tg_chats values (77, u('06'), 'tgdan'), (78, u('07'), 'ulangan');
insert into wd_access_blocks values (9, array[u('10')]);
insert into wd_pro values (u('04'), '2027-05-01', 'y1', false, null, null, now()), (u('05'), now() + interval '2 days', 'promo', false, null, null, now()), (u('07'), now() - interval '2 days', 'm1', false, null, null, now());

select t((select until from wd_pro_free) = '2027-01-15 00:00+05'::timestamptz - interval '1 second', 'muddat: 14-yanvar oxiri, Toshkent');
select t(wd_is_pro(u('02')), 'ro''yxatdan o''tganga Pro ochiq');
select t(not wd_is_pro(u('03')), 'mehmonga ochiq emas');
select t(not wd_is_pro(gen_random_uuid()) and not coalesce(wd_is_pro(null), false), 'yo''q hisobga ochiq emas');
set role authenticated;
select kim('02');
select t((wd_pro_status()->>'pro')::boolean and (wd_pro_status()->>'free')::boolean and wd_pro_status()->>'paid_until' is null, 'holat: bepul, to''langan emas');
select t(wd_lit_can_read(), 'kutubxona boblari ochiq');
select t((wd_drop_bump(20)->>'max')::int = 100, 'Drop AI kuniga 100 ta');
select kim('03');
select t(not wd_lit_can_read() and not (wd_pro_status()->>'pro')::boolean and (wd_drop_bump(20)->>'max')::int = 20, 'mehmon: kutubxona yopiq, Drop AI 20 ta');
select kim('04');
select t((wd_pro_status()->>'until')::timestamptz = '2027-05-01' and not (wd_pro_status()->>'free')::boolean, 'to''langan Pro sanasi o''sha');
select kim('05');
select t((wd_pro_status()->>'free')::boolean and (wd_pro_status()->>'until')::timestamptz > now() + interval '5 days' or (wd_pro_status()->>'until')::timestamptz >= (wd_pro_free_info()->>'until')::timestamptz, 'qisqa Pro: bepul muddatgacha ochiq');
select t(bad('select * from wd_pro_free') = '42501' and bad('update wd_pro_free set until = ''2030-01-01''') = '42501', 'muddatni foydalanuvchi o''zgartira olmaydi');
select t(bad('select wd_is_pro(u(''02''))') = '42501' and bad('select wd_pro_from(u(''02''))') = '42501' and bad('select wd_pro_free_until(u(''02''))') = '42501', 'ichki funksiyalar yopiq');
reset role; set role anon; select set_config('request.jwt.claims', '', false) = '';
select t(wd_pro_free_info()->>'until' is not null, 'kirmagan odam muddatni ko''radi');
reset role;
-- promokod va taklif bepul muddatdan keyin sanaladi
insert into wd_promo_codes(code, days) values ('WD-A', 10);
select t((wd_promo_redeem(u('02'), 'WD-A')->>'until')::timestamptz = (select until from wd_pro_free) + interval '10 days', 'promokod kunlari 14-yanvardan keyin boshlanadi');
select t((wd_promo_redeem(u('04'), 'WD-A')->>'until')::timestamptz = '2027-05-11', 'uzoq Pro ustiga qo''shiladi');
insert into auth.users(id, email, created_at) values (u('21'),'a@m.uz',now()+'1 s'), (u('22'),'b@m.uz',now()+'1 s'), (u('23'),'c@m.uz',now()+'1 s');
select kim('21'); select wd_ref_claim(u('08')::text) is null; select kim('22'); select wd_ref_claim(u('08')::text) is null; select kim('23'); select wd_ref_claim(u('08')::text) is null;
select t((select until from wd_pro where user_id = u('08')) = (select until from wd_pro_free) + interval '7 days', 'taklif kunlari ham 14-yanvardan keyin');
delete from auth.users where id in (u('21'),u('22'),u('23'));
-- tugashi: hamma o'z holiga qaytadi
begin;
update wd_pro_free set until = now() - interval '1 second';
delete from wd_pro where user_id = u('08');
select t(not wd_is_pro(u('08')) and wd_is_pro(u('04')) and wd_is_pro(u('05')) and not wd_is_pro(u('07')), 'muddat o''tdi: bepul yopildi, to''langan qoldi');
set role authenticated; select kim('07');
select t(not (wd_pro_status()->>'pro')::boolean and (wd_pro_status()->>'until')::timestamptz < now() and wd_pro_free_info()->>'until' is null, 'muddat o''tdi: holat avvalgidek');
reset role; select t(wd_pro_from(u('07')) = now(), 'muddat o''tdi: yangi Pro bugundan sanaladi');
rollback;

-- yangi foydalanuvchi xabari
select t((select count(*) from wd_xat_new_claim()) = 0, 'yarim soat o''tmaguncha xabar yo''q');
update wd_tg_kv set val = to_jsonb(now() - interval '1 day') where key = 'xat_new_from';
update auth.identities set created_at = now() - interval '40 minutes' where user_id <> u('05');
insert into auth.identities(user_id, provider, created_at) values (u('09'),'email',now() - interval '10 minutes');
create temp table c as select * from wd_xat_new_claim();
select t((select array_agg(user_id order by user_id) from c) = array[u('02'),u('04'),u('08')], 'faqat Telegramsiz yangilar: adminsiz, eskisiz, bloksiz, tg hisobsiz');
select t((select name from c where user_id = u('02')) = 'Lola Misolova' and (select name from c where user_id = u('04')) = 'to…@misol.uz', 'ism, bo''lmasa yashirilgan email');
select t((select count(*) from wd_xat_new_claim()) = 0, 'bir odam haqida bir marta');
select wd_xat_release(u('04')) is null;
select t((select array_agg(user_id) from wd_xat_new_claim()) = array[u('04')], 'yuborilmasa qayta uriniladi');
insert into wd_tg_chats values (79, u('09'), 'yangi'); update auth.identities set created_at = now() - interval '1 hour' where user_id = u('09');
select t((select count(*) from wd_xat_new_claim()) = 0, 'shu orada ulagan odam haqida xabar yo''q');

-- xatlar
set role authenticated;
select kim('02');
select t(bad('select wd_xat_people()') = '42501' and bad('select wd_xat_thread(u(''04''))') = '42501' and bad('select wd_xat_write(u(''04''),''salom'')') = '42501', 'oddiy odam boshqaga yoza olmaydi, ro''yxatni ko''rmaydi');
select t(bad('select * from wd_xat') = '42501' and bad('insert into wd_xat(user_id,admin,body) values (u(''04''),true,''x'')') = '42501' and bad('select * from wd_xat_accounts') = '42501' and bad('select * from wd_xat_new') = '42501', 'jadvallar to''g''ridan yopiq');
select t(bad('select * from wd_xat_new_claim()') = '42501' and bad('select * from wd_xat_reply_claim()') = '42501' and bad('select wd_xat_release(u(''02''))') = '42501' and bad('select wd_xat_name(u(''04''))') = '42501', 'bot funksiyalari yopiq');
select t(bad('select wd_xat_reply(''salom'')') = '42501', 'xat kelmaguncha yozib bo''lmaydi');
select kim('01', 'egasi@misol.uz');
select t((select json_array_length(wd_xat_people())) = 4, 'ro''yxat: Telegramsizlar (eskilari ham)');
select t((select json_array_length(wd_xat_write(u('02'), '  Salom Lola  ')->'list')) = 1, 'admin yozdi');
select t(bad('select wd_xat_write(u(''03''),''x'')') = 'P0002' and bad('select wd_xat_write(u(''02''),''  '')') = '22023', 'mehmonga va bo''sh xat ketmaydi');
select kim('04'); select t(not (wd_xat_mine()->>'admin')::boolean and (wd_xat_mine()->>'new')::int = 0, 'oddiy odamga xatlar bo''limi ko''rinmaydi');
select kim('04'); select t((wd_xat_mine()->>'unread')::int = 0 and json_array_length(wd_xat_mine()->'list') = 0, 'boshqa odam bu xatni ko''rmaydi');
select kim('02');
select t((wd_xat_mine()->>'unread')::int = 1 and wd_xat_mine()->'list'->0->>'body' = 'Salom Lola', 'egasi o''z xatini ko''radi');
select wd_xat_read() is null; select t((wd_xat_mine()->>'unread')::int = 0, 'o''qildi');
select t(json_array_length(wd_xat_reply('@lola_misol')->'list') = 2, 'javob berdi');
select t(bad(format('select wd_xat_reply(%L)', repeat('a', 1001))) = '22023', 'juda uzun javob o''tmaydi');
select count(*) from (select wd_xat_reply('x' || g) from generate_series(1, 19) g) z where false;
do $$ begin for i in 1..19 loop perform wd_xat_reply('x' || i); end loop; end $$;
select t(bad('select wd_xat_reply(''yana'')') = 'P0001', 'kuniga 20 tadan ortiq javob o''tmaydi');
reset role; delete from wd_xat where body like 'x%';
create temp table r as select * from wd_xat_reply_claim();
select t((select body from r) = '@lola_misol' and (select count(*) from wd_xat_reply_claim()) = 0, 'javob haqida bir marta xabar');
select wd_xat_release(u('02'), (select ids from r)) is null;
select t((select count(*) from wd_xat_reply_claim()) = 1, 'javob xabari yuborilmasa qayta uriniladi');
select t((select count(*) from wd_xat_new where user_id = u('02')) = 1, 'qayta urinish yangi odam belgisini o''chirmaydi');
set role authenticated; select kim('01', 'egasi@misol.uz');
select t((wd_xat_people()->0->>'new')::int = 1 and wd_xat_people()->0->>'name' = 'Lola Misolova', 'javob bergan odam tepada');
select t(wd_xat_thread(u('02'))->'list'->0->>'seen' = 'true', 'uning o''qigani ko''rinadi');
select t((wd_xat_people()->0->>'new')::int = 0, 'suhbat ochilgach javob yangi emas');
reset role; delete from auth.users where id = u('02');
select t((select count(*) from wd_xat) = 0, 'hisob o''chsa xatlari ham o''chadi');
set role anon; select set_config('request.jwt.claims', '', false) = '';
select t(bad('select wd_xat_mine()') = '42501' and bad('select wd_xat_people()') = '42501', 'kirmagan odamga hammasi yopiq');
