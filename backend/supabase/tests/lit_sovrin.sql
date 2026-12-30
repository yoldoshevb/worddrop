\set QUIET 1
\pset tuples_only on
set client_min_messages=info; set check_function_bodies=off;
create role anon; create role authenticated; create role service_role; create schema auth;
create table auth.users(id uuid primary key,is_anonymous boolean,email text);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('t.uid',true),'')::uuid $$;
create table profiles(id uuid primary key,name text,avatar text);
create function wd_lit_can_read() returns boolean language sql as $$ select true $$;
create table wd_lit_works(id text primary key,toc jsonb,words int,published boolean);
create table wd_lit_progress(user_id uuid references auth.users(id),work_id text references wd_lit_works(id),data jsonb,updated_at timestamptz default now(),primary key(user_id,work_id));
create table wd_tg_kv(key text primary key,val jsonb); insert into wd_tg_kv values('admins','["egasi@x"]');
create table wd_tg_chats(chat_id bigint primary key,user_id uuid,username text,first_name text);
create function wd_uid_is_admin(uid uuid) returns boolean language sql stable security definer as $$ select coalesce((select lower(u.email) in (select lower(x) from jsonb_array_elements_text(k.val) x) from auth.users u, public.wd_tg_kv k where u.id=uid and k.key='admins'),false) $$;
grant usage on schema auth,public to authenticated,anon,service_role;
create function u(i int) returns uuid language sql immutable as $$ select ('00000000-0000-0000-0000-00000000000'||i)::uuid $$;
insert into auth.users select u(i),i=9,case when i=1 then 'Egasi@x' else 'a'||i||'@b' end from generate_series(1,9) i;
insert into profiles select u(i),'Odam '||i,null from generate_series(1,9) i;
insert into wd_lit_works select 'k','[]',1,true;
create function odam(i int) returns void language sql as $$ select set_config('t.uid',coalesce(u(i)::text,''),false) $$;
create function ok(n text,c boolean) returns void language plpgsql as $$ begin raise info '% %',case when c then 'ok  ' else 'XATO' end,n; end $$;
create function xato(q text,r text,kod text) returns boolean language plpgsql as $$ begin execute 'set local role '||r; execute q; reset role; return false; exception when others then return sqlstate=kod; end $$;
\i 20261230130000_lit_league.sql
\i 20261231010000_lit_halol.sql
\i 20261231020000_lit_sovrin.sql
\i 20261231020000_lit_sovrin.sql
-- ball(kim, ball, hafta (0 = shu hafta, 1 = o'tgan), soat)
create sequence s; create function ball(i int,p int,h int,soat int default 10,e boolean default false) returns void language sql as $$
 insert into public.wd_lit_clock(user_id,liga) values(u(i),true) on conflict do nothing;
 insert into public.wd_lit_points(user_id,work_id,idx,pts,words,at,eski) values(u(i),'k',nextval('s')::int,p,p*100,public.wd_lit_week()-make_interval(days=>7*h)+make_interval(hours=>soat),e) $$;
create temp table g as select '[{"g":"tort","stars":50},{"g":"gul","stars":25},{"g":"ayiq","stars":15}]'::jsonb v;
select odam(2);
select ok('boshida sovrin o''chiq',wd_lit_prize()->>'yoq'='false' and not wd_lit_prize() ? 'sov');
select ok('admin bo''lmagan panelni ocholmaydi',xato('select public.wd_lit_prize_admin()','authenticated','42501'));
select ok('admin bo''lmagan sozlay olmaydi',xato($$select public.wd_lit_prize_set(auth.uid(),true,1,'[]')$$,'authenticated','42501'));
select ok('kitobxon band qila olmaydi',xato($$select public.wd_lit_prize_claim(auth.uid(),auth.uid())$$,'authenticated','42501'));
select ok('kitobxon natija yoza olmaydi',xato($$select public.wd_lit_prize_done(auth.uid(),'yuborildi')$$,'authenticated','42501'));
select ok('jadvallar yopiq',xato('select * from public.wd_lit_win','authenticated','42501') and xato('select * from public.wd_lit_prize_cfg','anon','42501'));
select ok('sovg''a rasmi hammaga ochiq, yozish yopiq',not xato('select * from public.wd_lit_gift','anon','42501') and xato($$insert into public.wd_lit_gift values('x',1)$$,'authenticated','42501'));
select ok('admin bo''lmagan uid bilan sozlash ham o''tmaydi',xato($$select public.wd_lit_prize_set('00000000-0000-0000-0000-000000000002',true,100,'[]')$$,'service_role','42501'));
-- o'tgan hafta: 1 admin 900; 2:300, 3:300 (2 dan oldin yetgan), 4:120, 5:99, 6: eski 500, 7: 101
select ball(1,900,1),ball(2,300,1,40),ball(3,300,1,20),ball(4,120,1),ball(5,99,1),ball(6,500,1,10,true),ball(7,101,1);
select wd_lit_prize_close(); select ok('o''chiq paytda hafta yopilmaydi',not exists(select 1 from wd_lit_prize_week));
select wd_lit_prize_set(u(1),true,100,(select v from g));
select wd_lit_prize_close(); select ok('yoqilishidan oldingi hafta yopilmaydi',not exists(select 1 from wd_lit_prize_week));
do $$ begin perform wd_lit_prize_set(u(1),true,0,'[]'); perform ok('noto''g''ri sozlama',false); exception when others then perform ok('noto''g''ri sozlama saqlanmaydi',sqlstate='22023'); end $$;
update wd_lit_prize_cfg set boshi=wd_lit_week()-interval '14 days';
select ok('ikki hafta yopildi, uch g''olib',wd_lit_prize_close()=3);
select ok('g''olibsiz hafta ham yopildi',(select count(*) from wd_lit_prize_week)=2);
select ok('qayta yopish yangi g''olib qo''shmaydi',wd_lit_prize_close()=0 and (select count(*) from wd_lit_win)=3);
select ok('teng ballda oldin yetgani yuqori, admin va eski ball sanalmaydi',(select array_agg(user_id order by o) from wd_lit_win)=array[u(3),u(2),u(4)]);
select ok('sovrinlar o''rniga mos',(select array_agg(stars order by o) from wd_lit_win)=array[50,25,15]);
-- eng kam ball: faqat bitta odam yetsa, bitta g'olib
select ball(5,99,0),ball(7,130,0);
select odam(5); select ok('ball yetmagan: o''rin yo''q',wd_lit_prize()->'men'='{"p":99,"joy":null}');
select odam(7); select ok('ball yetgan: sovrinli o''rni bor',wd_lit_prize()->'men'='{"p":130,"joy":1}');
select odam(3); select ok('g''olib o''z sovg''asini ko''radi, Telegram ulanmagan',wd_lit_prize()->'yutuq'->0->>'h'='kutmoqda' and wd_lit_prize()->>'tg'='false');
select ok('o''tgan hafta g''oliblari ko''rinadi, id chiqmaydi',jsonb_array_length(wd_lit_prize()->'otgan')=3 and position('0000-0000' in wd_lit_prize()::text)=0);
select set_config('t.uid','',false); select ok('kirmagan odam: faqat sovrinlar, ismsiz',wd_lit_prize()->'sov' is not null and not wd_lit_prize() ? 'otgan' and not wd_lit_prize() ? 'men');
-- yuborish
select odam(1); create view w1 as select * from wd_lit_win where o=1; create view w2 as select * from wd_lit_win where o=2;
select ok('admin panelni ochadi, g''olib Telegramsiz',wd_lit_prize_admin()->'golib'->0->>'h'='tgsiz');
select ok('Telegramsiz g''olibga yuborilmaydi',wd_lit_prize_claim(u(1),(select id from w1))->>'h'='tgsiz' and (select holat from w1)='kutmoqda');
insert into wd_tg_chats values(33,u(3),'uch','Uch'),(44,u(4),null,'To''rt');
select ok('admin bo''lmagan nomidan band qilinmaydi',xato($$select public.wd_lit_prize_claim('00000000-0000-0000-0000-000000000002',null)$$,'service_role','42501'));
select ok('band qilindi',(wd_lit_prize_claim(u(1),(select id from w1))) @> '{"ok":true,"tg":33,"g":"tort","stars":50}');
select ok('ikkinchi bosish o''tmaydi',wd_lit_prize_claim(u(1),(select id from w1))='{"ok":false,"h":"yuborilmoqda"}');
select wd_lit_prize_done((select id from w1),'noaniq','javob kelmadi'); select ok('noaniq holatda qayta yuborib bo''lmaydi',wd_lit_prize_claim(u(1),(select id from w1))->>'h'='noaniq');
select wd_lit_prize_done((select id from w1),'yuborildi',null,'tx1'); select ok('yuborildi',(select holat='yuborildi' and sent_at is not null and tx='tx1' from w1));
select ok('yuborilgani boshqa o''zgarmaydi',not wd_lit_prize_done((select id from w1),'xato') and wd_lit_prize_claim(u(1),(select id from w1))->>'h'='yuborildi' and not wd_lit_prize_skip((select id from w1),true) and not wd_lit_prize_swap(u(1),(select id from w1),'x',1));
-- bitta Telegram ikkinchi hisobga ko'chirildi
update wd_tg_chats set user_id=u(2) where chat_id=33;
select ok('bir Telegramga bir haftada ikkinchi sovg''a ketmaydi',wd_lit_prize_claim(u(1),(select id from w2))->>'h'='takror' and (select holat from w2)='kutmoqda');
insert into wd_tg_chats values(22,u(2),'ikki','Ikki') ; update wd_tg_chats set user_id=null where chat_id=33;
select wd_lit_prize_claim(u(1),(select id from w2)); select wd_lit_prize_done((select id from w2),'xato','balans'); select ok('aniq xatodan keyin qayta yuborsa bo''ladi',wd_lit_prize_claim(u(1),(select id from w2))->>'ok'='true');
update wd_lit_win set claimed_at=now()-interval '3 minutes' where o=2; select odam(1); select ok('javobsiz qolgan yuborish noaniq ko''rinadi',wd_lit_prize_admin()->'golib'->1->>'h'='noaniq');
select wd_lit_prize_done((select id from w2),'xato'); select wd_lit_prize_swap(u(1),(select id from w2),'atirgul',25); select ok('sovg''ani almashtirish',(select gift_id='atirgul' and holat='kutmoqda' from w2));
select wd_lit_prize_skip((select id from w2),true); select ok('o''tkazib yuborilganiga yuborilmaydi',wd_lit_prize_claim(u(1),(select id from w2))->>'h'='bekor');
select wd_lit_prize_skip((select id from w2),false); select ok('qaytarildi',(select holat from w2)='kutmoqda');
select odam(4); select ok('kitobxon o''tkazib yubora olmaydi',xato($$select public.wd_lit_prize_skip('00000000-0000-0000-0000-000000000002',true)$$,'authenticated','42501'));
delete from wd_lit_points where user_id=u(2); delete from wd_lit_clock where user_id=u(2); delete from profiles where id=u(2); delete from auth.users where id=u(2);
select ok('hisobi o''chgan g''olib: yozuv qoladi, yuborilmaydi',wd_lit_prize_claim(u(1),(select id from w2))->>'h'='tgsiz');
select wd_lit_prize_set(u(1),false,null,null); select ok('o''chirilsa kitobxonga ko''rinmaydi, sovrinlar saqlanadi',wd_lit_prize()->>'yoq'='false' and (select jsonb_array_length(sov)=3 and min=100 from wd_lit_prize_cfg));
create table navbat as select id from wd_lit_win where o=3;
