/* Kitoblar va javonlar. Avval katalog.json (ilova ichida), keyin bazadagi jonli ro'yxat ustidan yoziladi. */
var B=/*KATALOG*/[],by={},S={},NEW=[],LOC={};
B.forEach(function(b){LOC[b.i]=1}); // muqovasi ilova ichida bor kitoblar
/* yangi asar kelsa muallif nomini o'zbekcha yozish uchun */
var AU={};
function ids(s){return s.split(' ').map(function(k){return B.filter(function(b){return b.i.indexOf(k)>=0})[0]}).filter(Boolean)}
function has(f){return B.filter(f)}
function shelves(){return{ // javonlar: [nomi, izohi, kitoblari]
 iliq:['Yengil va iliq',"Ko'ngilni ko'taradigan, oxiri yorug' kitoblar.",ids('daddy-long blue-castle pride-and secret-garden persuasion')],
 ayol:['Ayollar qalamidan',"Adibalar yozgan asarlar.",ids('persuasion frankenstein secret-garden pride-and blue-castle daddy-long')],
 kulgi:['Kulgili va kinoyali',"Jilmaytiradi, ba'zan esa achchiq kuldiradi.",ids('daddy-long pride-and blue-castle the-nose animal-farm')],
 sevgi:['Muhabbat haqida',"Kutilgan, yashiringan va kechikkan sevgi.",ids('persuasion pride-and blue-castle werther phantom hunchback')],
 sirli:['Sirli va qo\'rqinchli',"Kechasi chiroqni yoqib o'qiladiganlar.",ids('phantom hunchback sandman frankenstein tell-tale cask')],
 kelajak:['Kelajakdan ogohlantirish',"Ertangi kun haqida kechagi xavotirlar.",ids('orwell-1984 brave-new zamyatin capek animal-farm')],
 galati:['G\'alati voqealar',"Bir kuni ertalab hammasi teskari bo'lib qoladi.",ids('metamorphosis the-nose the-trial the-castle hunger-artist the-judgment penal bartleby')],
 ozini:['O\'zini izlaganlar',"Ulg'ayish, yolg'izlik va o'z yo'li haqida.",ids('demian blue-castle secret-garden no-longer underground the-stranger the-fall exile')],
 savol:['Katta savollar',"Qanday yashash kerak, nimani bilamiz?",ids('sisyphus the-rebel joyful zarathustra beyond-good controversy pessimism kant stirner hofstadter ivan-ilyich plague karamazov caligula')],
 v1:['Bir o\'tirishda',"Yarim soatcha vaqt yetadi.",has(function(b){return b.m<=35})],
 v2:['Bir ikki oqshomda',"To'rt soatgacha.",has(function(b){return b.m>35&&b.m<=240})],
 v3:['Bir haftada',"To'rt soatdan o'n soatgacha.",has(function(b){return b.m>240&&b.m<=600})],
 v4:['Uzoq yo\'l',"O'n soatdan ko'p, shoshilmasdan o'qiladi.",has(function(b){return b.m>600})],
 d1:['B1–B2',"Birinchi inglizcha kitob uchun.",has(function(b){return b.l==='B1–B2'})],
 d2:['B2 va B2–C1',"Bemalol o'qiydiganlar uchun.",has(function(b){return b.l==='B2'||b.l==='B2–C1'})],
 d3:['C1',"Boy va murakkab til.",has(function(b){return b.l==='C1'})],
 kafka:['Frans Kafka',"Kutubxonadagi hamma asari.",has(function(b){return b.o==='Franz Kafka'})],
 kamyu:['Alber Kamyu',"O'quv nashrlari: o'z so'zimiz bilan qayta hikoya qilingan.",has(function(b){return b.o==='Albert Camus'})],
 rus:['Rus adabiyoti',"Gogoldan Zamyatingacha.",has(function(b){return b.g==='ru'})],
 en:['Ingliz tilida yozilgan',"Tarjimasiz, asl tilida.",has(function(b){return b.g==='en'})],
 de:['Nemis tilidan',"",has(function(b){return b.g==='de'})],
 fr:['Fransuz tilidan',"",has(function(b){return b.g==='fr'})],
 bosh:['Boshqa tillardan',"Yapon va chex adabiyoti.",has(function(b){return b.g==='ja'||b.g==='cs'})]
}}
var G=[['Kayfiyatga qarab','iliq kulgi sevgi sirli kelajak galati ozini savol'],['Vaqtingizga qarab','v1 v2 v3 v4'],['Darajangizga qarab','d1 d2 d3'],['Muallifiga qarab','ayol kafka kamyu rus'],['Qaysi tilda yozilgan','en de fr bosh']];
function build(){by={};B.forEach(function(b){by[b.i]=b;b.m=Math.max(1,Math.round(b.w/170));AU[b.o]=AU[b.o]||b.a});S=shelves();S.v1[2].sort(function(a,b){return a.m-b.m});
 G.forEach(function(g){g[1]=g[1].split(' ').filter(function(k){return S[k][2].length}).join(' ')});
 NEW=B.slice().sort(function(a,b){return b.r-a.r}).slice(0,8)}
/* jonli ro'yxat: yopilgan asar chiqib ketadi, yangisi qo'shiladi. O'zgarish bo'lsa true */
function live(L){if(!L||!L.length)return false;var ch=0,N=L.map(function(w){var o=by[w.id],f=function(s){return String(s||'').replace(/\s*—\s*/g,', ')},x={i:w.id,e:w.title,t:w.t||w.title,a:AU[w.author]||w.author,o:w.author,y:w.year,l:w.level||'',g:w.orig_lang,n:(w.n|0)+1,w:w.words,s:w.edition==='study'?1:0,h:o?o.h:1.5,r:w.sort||0,k:[w.bg,w.accent],b:f(w.b),q:f(w.q),v:w.updated_at,u:w.img};
  if(!o||o.t!==x.t||o.n!==x.n||o.l!==x.l||o.b!==x.b||Math.round(o.w/o.n/100)!==Math.round(x.w/x.n/100))ch=1;return x});if(N.length!==B.length)ch=1;B=N;build();return !!ch}

/* telefondagi mayda holat (mushuk ovozi, takliflar navbati, qog'oz rangi). Tokcha va o'qish K ichida, hisob bilan yuradi */
var KEY='kutubxona-holat',st=K.ls(KEY,{});if(!st||typeof st!=='object')st={};st.rd=st.rd||{};
function save(){K.lsSet(KEY,st)}
/* tokcham */
function my(id){var p=K.peek(id);return p&&p.my&&p.my.d||''}
function myL(){var P=K.all();return Object.keys(P).filter(function(i){return by[i]&&P[i].my&&P[i].my.d}).sort(function(a,b){return P[a].my.t-P[b].my.t})}
function today(){var d=new Date();return('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)}
function put(id,on){K.shelf(id,on?today():'')}
/* o'qilayotganlar, eng oxirgisi birinchi */
function fin(id){var p=K.peek(id),b=by[id];return !!(p&&b&&p.done&&p.done.length>=b.n)}
function reading(){var P=K.all();return Object.keys(P).filter(function(i){return by[i]&&P[i].t&&!fin(i)}).sort(function(a,b){return P[b].t-P[a].t})}
function going(id){var p=K.peek(id);return !!(p&&p.t)}
/* kitobning qancha qismi o'qilgan: tugagan boblar va ochiq bobning ulushi */
function part(id){var p=K.peek(id),b=by[id];if(!p||!b)return 0;var d=(p.done||[]).length,c=p.done&&p.done.indexOf(p.cur)>=0?0:Math.min(1,p.pos||0);return Math.min(1,(d+c)/b.n)}
build();
