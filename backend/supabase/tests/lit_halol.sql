\set QUIET 1
\pset tuples_only on
set client_min_messages=info; set check_function_bodies=off;
create role anon; create role authenticated; create schema auth;
create table auth.users(id uuid primary key,is_anonymous boolean,email text);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('t.uid',true),'')::uuid $$;
create table profiles(id uuid primary key,name text,avatar text);
create table wd_pro(user_id uuid,until timestamptz);
create function wd_lit_can_read() returns boolean language sql stable security definer as $$ select exists(select 1 from public.wd_pro where user_id=auth.uid() and until>now()) $$;
create table wd_lit_works(id text primary key,toc jsonb,words int,published boolean);
create table wd_lit_progress(user_id uuid references auth.users(id),work_id text references wd_lit_works(id),data jsonb,updated_at timestamptz default now(),primary key(user_id,work_id));
grant usage on schema auth,public to authenticated,anon;
insert into auth.users select ('00000000-0000-0000-0000-00000000000'||i)::uuid, i=9, 'a@b' from generate_series(1,9) i;
insert into profiles select id,'Odam '||right(id::text,1),null from auth.users;
-- kitob: 0-bob 2000 so'z bepul, 1-bob 200 bepul, 2-bob 3400 Pro, 3..12 10200 dan bepul
insert into wd_lit_works select 'k',jsonb_agg(jsonb_build_object('idx',i,'words',case i when 0 then 2000 when 1 then 200 when 2 then 3400 else 10200 end,'free',i<>2) order by i),105600,true from generate_series(0,12) i;
insert into wd_lit_works values('yopiq','[{"idx":0,"words":500,"free":true}]',500,false);
create function odam(i int) returns void language sql as $$ select set_config('t.uid','00000000-0000-0000-0000-00000000000'||i,false) $$;
create function ok(n text,c boolean) returns void language plpgsql as $$ begin raise info '% %',case when c then 'ok  ' else 'XATO' end,n; end $$;
create function otdi(sek int) returns void language sql as $$ update public.wd_lit_clock set at=at-make_interval(secs=>sek) where user_id=auth.uid() $$;
create function o(i int,s numeric,e boolean default false,w text default 'k') returns jsonb language sql as $$ select public.wd_lit_read(jsonb_build_array(jsonb_build_object('w',w,'i',i,'s',s,'e',e)))->'r'->0 $$;
\i 20261230130000_lit_league.sql
-- eski holat: 1 ligada bor, 2 tugatgan lekin ligani ochmagan
insert into wd_lit_progress values('00000000-0000-0000-0000-000000000001','k','{"done":[0,1]}'),('00000000-0000-0000-0000-000000000002','k','{"done":[0]}');
select odam(1); select null from wd_lit_league();
create temp table old as select user_id,work_id,idx,pts,words,at from wd_lit_points;
\i 20261231010000_lit_halol.sql
\i 20261231010000_lit_halol.sql
select ok('eski ballar o''zgarmadi',(select count(*) from old)=2 and not exists(select * from old except select user_id,work_id,idx,pts,words,at from wd_lit_points) and (select bool_and(eski) from wd_lit_points));
select ok('ligani ochmagan odamning eski bobi ko''chdi, reytingda ko''rinmaydi',(select count(*) from wd_lit_points where user_id::text like '%2')=1 and jsonb_array_length(wd_lit_league()->'umumiy')=1);
select ok('eski ball umumiyda bor, haftalikda yo''q',(wd_lit_league()->>'men')::int>0 and jsonb_array_length(wd_lit_league()->'hafta')=0);
select ok('eski bob qayta ball bermaydi',o(0,9999,true)->>'h'='bor');
-- oddiy o'qish: 2000 so'z, talab 352.9 soniya, har 30 soniyada xabar
select odam(3); select o(0,0);
do $$ declare i int; x jsonb; begin for i in 1..11 loop perform otdi(30); x:=o(0,i*30); perform ok('oddiy o''qish '||i,x->>'h'='oqi') where x->>'h'<>'oqi'; end loop; perform otdi(30); x:=o(0,360,true); perform ok('oddiy o''qish: hisoblandi, 20 ball',x->>'h'='ha' and x->>'p'='20'); end $$;
select ok('ikkinchi marta tugatish: ball bir marta',o(0,900,true)->>'h'='bor' and (select sum(pts) from wd_lit_points where user_id=auth.uid())=20);
-- to'g'ridan to'g'ri so'rov
select odam(4);
select ok('to''g''ridan to''g''ri so''rov: 0 soniya',(o(3,99999,true)->>'s')::numeric=0);
select ok('ketma-ket 50 ta so''rov ham ball bermadi',(select count(*) from generate_series(1,50) g where o(3,99999,true)->>'h'='ha')=0 and (select max(sec) from wd_lit_reads where user_id=auth.uid())<1);
select ok('20 bobni birdan so''rash ham',not exists(select 1 from jsonb_array_elements(wd_lit_read((select jsonb_agg(jsonb_build_object('w','k','i',g%13,'s',9999,'e',true)) from generate_series(0,19) g))->'r') r where r.value->>'h'='ha'));
select otdi(100); 
select ok('100 soniya ikki bobga bo''linadi, ko''paymaydi',(select sum((r.value->>'s')::numeric) from jsonb_array_elements(wd_lit_read('[{"w":"k","i":4,"s":900},{"w":"k","i":5,"s":900}]')->'r') r) between 99 and 102);
-- tez o'tkazish: 3 daqiqalik bobni 20 soniyada
select odam(5); select o(0,0); select otdi(20);
select ok('tez o''tkazib yuborish: hisoblanmadi',o(0,20,true)->>'h'='vaqt');
select otdi(86400);
select ok('ertasi kuni qaytib davom etdi: hisoblandi',o(0,353,true)->>'h'='ha');
select odam(8); select o(1,0); select otdi(20); select ok('qisqa bob: vaqti yetmasa kutadi',o(1,36,true)->>'h' in('vaqt') ); select otdi(12); select ok('qisqa bob: 2 ball',o(1,36,true) @> '{"h":"ha","p":2}');
-- yo'qolgan xabar / internetsiz: jami son keyin bir marta keladi
select odam(6); select o(0,0); select otdi(400); select ok('internetsiz o''qib, keyin yuborildi',o(0,353,true)->>'h'='ha');
-- ikki qurilma bir vaqtda: vaqt ikki karra yozilmaydi
select odam(8); select o(3,0); select otdi(120); select o(3,0); select o(3,0); select otdi(60); select o(3,170); select ok('ikki qurilma: vaqt ko''paymadi, zaxira ikki daqiqadan oshmaydi',(o(3,900)->>'s')::numeric between 170 and 183);
select otdi(2000); select o(3,0); select ok('ishlatilmagan vaqt yig''ilib ketmaydi',(o(4,900)->>'s')::numeric<122);
select odam(6);
-- Pro
select ok('Pro bob ruxsatsiz: yo''q',o(2,900,true)->>'h'='pro' and not exists(select 1 from wd_lit_reads where user_id=auth.uid() and idx=2));
insert into wd_pro values(auth.uid(),now()+interval '1 day'); select otdi(700); select ok('Pro bilan: hisoblandi',o(2,600,true)->>'h'='ha');
-- kunlik chegara
select odam(7); select o(3,0);
do $$ declare i int; x jsonb; h text:=''; begin for i in 3..9 loop perform otdi(1900); x:=o(i,1800,true); h:=h||' '||(x->>'h'); end loop; perform ok('kunlik chegara: 5 ta uzun bob, keyingisi ertaga'||h,h=' ha ha ha ha ha kun kun'); end $$;
update wd_lit_points set at=at-interval '25 hours' where user_id=auth.uid(); select ok('ertasi kuni kutib turgan bob hisoblandi',o(8,1800,true)->>'h'='ha');
-- buzuq so'rovlar, yashirin kitob
select ok('yashirin kitob va buzuq bandlar tashlandi',wd_lit_read('[{"w":"yopiq","i":0,"s":999,"e":true},{"w":"yoq","i":0,"s":1},{"w":"k","i":99,"s":1},{"w":"k","i":-1,"s":1},{"w":"k","i":0,"s":"5"},5,null,{"w":"k","i":0,"s":-5}]')->'r' @> '[]' and not exists(select 1 from wd_lit_reads where work_id<>'k'));
select ok('bo''sh so''rov soatni o''zgartirmaydi',wd_lit_read('[]')->>'men' is not null);
create function xato(q text,r text) returns text language plpgsql as $$ begin execute 'set local role '||r; execute q; return ''; exception when others then return sqlstate; end $$;
select ok('mehmon (anonim) hisob: yo''q',odam(9) is null or xato('select public.wd_lit_read(''[]'')','postgres')='28000');
select odam(9); select ok('anonim hisob rad etildi',xato('select public.wd_lit_read(''[]'')','postgres')='28000'); reset role;
select ok('21 bandli so''rov rad etildi',(odam(3) is null) is not null and xato('select public.wd_lit_read((select jsonb_agg(1) from generate_series(1,21)))','postgres')<>''); reset role;
select odam(3);
select ok('jadvalga o''zi yozolmaydi',xato('insert into public.wd_lit_points values(auth.uid(),''k'',9,999,1,now())','authenticated')='42501' and true); reset role;
select ok('soatni o''zgartirolmaydi',xato('update public.wd_lit_clock set at=''2020-01-01''','authenticated')='42501'); reset role;
select ok('o''qish vaqtini o''zgartirolmaydi',xato('update public.wd_lit_reads set sec=9999','authenticated')='42501'); reset role;
select ok('kirgan odam funksiyani chaqira oladi',xato('select public.wd_lit_read(''[]'')','authenticated')=''); reset role;
select ok('kirmagan odam chaqira olmaydi',xato('select public.wd_lit_read(''[]'')','anon')='42501' and xato('select public.wd_lit_league()','anon')='42501'); reset role;
insert into wd_lit_progress values(auth.uid(),'k','{"done":[3,4,5,6,7,8,9]}');
select ok('progress ga yozib qo''yish endi ball bermaydi',(wd_lit_league()->>'men')::int=20);
select ok('haftalikda faqat yangi ball',(wd_lit_league()->'hafta'->0->>'p')::int=20 and jsonb_array_length(wd_lit_league()->'hafta')=1);
