const {start,work,toc}=require('./soxta.cjs'),path=require('path'),fs=require('fs');const dist=path.resolve(process.argv[2]||path.join(__dirname,'../dist')),only=process.argv[3];
let bad=0;const ok=(n,c,...r)=>{if(!c)bad++;if(!c||process.env.V)console.log(c?'ok  ':'XATO',n,...r)};
const MV=fs.existsSync(path.join(__dirname,'../src/mavzu'))?fs.readdirSync(path.join(__dirname,'../src/mavzu')).filter(f=>/\.js$/.test(f)).map(f=>f.slice(0,-3)):[];
/* mavzu fayli soxta muhitda script orqali yuklanmaydi, shuning uchun oldindan ulanadi */
const loadT=(s,id)=>{const f=path.join(__dirname,'../src/mavzu',id+'.js');if(fs.existsSync(f))s.w.eval(fs.readFileSync(f,'utf8'))};
async function read(id,i,o={}){const s=start(dist,'#hisob',{pro:1,anim:1,...o});await s.wait();loadT(s,id);await s.go('#o-'+id+'/'+i);await s.wait(80);if(s.q('[data-wok]')){s.ck('[data-wok]');await s.wait(40)}return s}
async function chap(id,i,o){const T=id+'/'+i,s=await read(id,i,o),R=s.X.RD,c=work(id).chapters[i],J=()=>s.d.documentElement.innerHTML;
 ok(T+' xatboshilar',s.qa('.pa').length===c.paras.length,s.qa('.pa').length,s.er[0],s.q('.tx')&&s.q('.tx').textContent.slice(0,120));if(!s.qa('.pa').length)return s;
 ok(T+' matn o\'zgarmagan',s.qa('.pa').every((e,k)=>e.textContent.replace(/\s+/g,' ')===c.paras[k].en.replace(/\s+/g,' ')));
 ok(T+' yakun',s.q('.gs').innerHTML.length>200);const vw=s.qa('.vw').length,N=c.gloss.length;ok(T+' lug\'at matnda',vw>=Math.ceil(N*.5),vw+'/'+N);
 const t0=R.t();if(t0.H.walk){ok(T+' yo\'ldosh',s.q('.bd .fc')&&!s.q('.bd').hidden)}
 ok(T+' so\'z joylari',s.qa('.wl [data-w]').length===N,s.qa('.wl [data-w]').length);
 ok(T+' yakunda so\'zlar',s.qa('.gt [data-f]').length===0||s.qa('.gt [data-f]').length===N,s.qa('.gt [data-f]').length);
 for(const y of [0,400,1500,900,9e6]){s.w.scrollTo(0,Math.min(y,260+c.paras.length*200));await s.wait(30)}
 ok(T+' oxiriga keldi',R.t().pr===1,R.t().pr);ok(T+' ko\'rindi',s.q('.gt').classList.contains('s1'));
 if(vw){s.ck('.vw');await s.wait(40);ok(T+' so\'z kartasi',!s.q('.wc').hidden&&s.X.K.ch(id,i).w.length>=1)}
 if(!s.q('.wc').hidden)s.ck('.wc');s.ck('.pa');ok(T+' tarjima',s.q('.uz p').textContent.length>1);
 const F=s.qa('.gt [data-f]');if(F.length){s.ck(F[F.length-1]);ok(T+' yakundan so\'z',s.X.K.ch(id,i).w.length>=1)}
 if(s.q('[data-play]'))s.ck('[data-play]');await s.wait(Math.max.apply(0,(t0.H.steps||[]).map(x=>x[1]).concat(0))+(t0.H.rest==null?700:t0.H.rest)+(t0.H.act?0:t0.H.wait||900)+120);
 ok(T+' tugadi',s.X.K.ch(id,i).d===1&&s.X.K.prog(id).done.includes(i));
 for(const q of c.quiz){const wr=(q.a+1)%q.o.length;if(!s.q('[data-q]'))break;s.ck(`[data-q="${wr}"]`);ok(T+' xato javob',s.q(`[data-q="${wr}"]`).className==='no');s.ck(`[data-q="${q.a}"]`);await s.wait(8);s.ck('[data-qn]')}
 ok(T+' savollar',s.X.K.ch(id,i).q===c.quiz.length&&(!c.quiz.length||s.X.K.prog(id).quizN[i]===c.quiz.length));
 ok(T+' keyingi',i===work(id).chapters.length-1?s.q('.qz a[href="#mushuk"]'):s.q('[data-next]'));
 ok(T+' NaN yo\'q',!/="[^"]*(NaN|undefined)|>\s*(NaN|undefined)\s*</.test(s.q('.rd').innerHTML),(/.{60}(NaN|undefined).{40}/.exec(s.q('.rd').innerHTML)||[])[0]);ok(T+' js xatosi yo\'q',!s.er.length,s.er[0]);
 /* SVG qoidasi: transform atributi bor elementga CSS transform berilmaydi */
 const css=(t0.H.css||'').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*\}/g,'').replace(/@media[^{]*\{/g,'');for(const m of css.matchAll(/([^{}]+)\{([^}]*)\}/g)){if(!/(^|;|\s)(transform|animation):/.test(m[2])||/transform:none/.test(m[2]))continue;for(const sl of m[1].split(',')){const cl=(sl.trim().split(/\s+/).pop().match(/\.[\w-]+/g)||[]).join('');if(!cl)continue;const e=s.qa('.rd svg '+cl+'[transform]')[0];ok(T+' transform '+sl.trim(),!e)}}
 return s}
(async()=>{let s;
 if(!only){
 {const r=path.join(__dirname,'..'),n=fs.readdirSync(path.join(r,'public/v')).length,g=require('child_process').execFileSync('git',['ls-files','public/v'],{cwd:r,encoding:'utf8'}).trim().split('\n').filter(Boolean).length;ok('ovozlar git ichida',g===n,g+'/'+n)}
 s=start(dist,'#xona',{media:q=>/reduced/.test(q)});await s.wait(60);ok('bosh sahifa',s.q('.fur')&&!s.er.length,s.er[0]);
 for(const h of ['#katalog','#meniki','#mushuk','#hisob','#k-pride-and-prejudice','#k-orwell-1984','#j-kelajak','#xona']){await s.go(h);ok('sahifa '+h,s.q('#m').innerHTML.length>300&&!s.er.length,s.er[0])}
 await s.go('#katalog');const q=s.q('#q');q.value='kafka';q.dispatchEvent(new s.w.Event('input',{bubbles:true}));await s.wait();ok('qidiruv',/Kafka/.test(s.q('#m').textContent));
 await s.go('#k-pride-and-prejudice');ok('o\'qish havolasi',s.q('a[href^="#o-pride-and-prejudice/"]'));s.w.close();
 /* ochilmagan bob */
 s=await read('pride-and-prejudice',5,{pro:0});ok('qulf',s.q('.pr8')&&/Pro/.test(s.q('.pr8').textContent)&&!s.er.length,s.er[0]);s.ck('[data-in]');await s.wait(60);ok('kirish',s.w.location.hash==='#hisob');s.w.close();
 /* internet yo'q */
 s=await read('pride-and-prejudice',0,{offline:1});ok('internetsiz',s.q('[data-re]')&&!s.er.length,s.er[0]);s.w.close();
 /* joy saqlanadi, sozlama, boblar, belgilangan so'z */
 s=await read('pride-and-prejudice',0);s.w.scrollTo(0,1500);await s.wait(480);const c0=s.X.K.ch('pride-and-prejudice',0);ok('joy',c0.p>0,JSON.stringify(c0));await s.go('#hisob');await s.go('#o-pride-and-prejudice/0');await s.wait(80);ok('joyga qaytdi',Math.abs(s.Y.v-1500)<30,s.Y.v);
 s.ck('[data-aa]');ok('sozlama',!s.q('.as').hidden);s.ck('[data-c=tun]');ok('tun',s.d.body.getAttribute('data-pp')==='tun');s.ck('[data-toc]');ok('boblar',!s.q('.sh8').hidden&&s.qa('.sh8 .chp').length>10,s.qa('.sh8 .chp').length);s.ck('[data-tx]');
 {const p=s.q('.pa'),n=[...p.childNodes].find(x=>x.nodeType===3&&/universally|acknowledged/.test(x.data))||p.lastChild,r=s.d.createRange(),m=/acknowledged|\w{5,}/.exec(n.data||n.textContent);r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);r.getBoundingClientRect=()=>({left:0,top:0,width:9,height:9,bottom:9,right:9});const g=s.w.getSelection();g.removeAllRanges();g.addRange(r);s.d.dispatchEvent(new s.w.Event('selectionchange'));await s.wait(460);ok('belgilangan so\'z',s.q('.wc b')&&(/soxta/.test(s.q('.wc').textContent)||s.X.K.ch('pride-and-prejudice',0).w.length),s.q('.wc').textContent)}
 ok('js xatosi yo\'q',!s.er.length,s.er[0]);s.w.close();
 for(const id of ['pride-and-prejudice','capek-rur','webster-daddy-long-legs','poe-the-tell-tale-heart','kant-critique-of-pure-reason','nietzsche-thus-spoke-zarathustra'])if(!MV.includes(id)){s=await chap(id,0);s.w.close()}
 s=await chap('poe-the-tell-tale-heart',4);s.w.close();}
 /* halol ball: haqiqatan o'qilgan bob hisoblanadi, surib o'tilgani, yashirin sahifa va takror yo'q */
 if(!only||only==='hisob'||only==='ball'){
  const A='kafka-the-trial',B='pride-and-prejudice',tc=toc(work(B))[0],need=tc.words*60/340,bal=Math.max(1,Math.round(tc.words/100)),{server}=require('./soxta.cjs');
  const matn=s=>s.q('.bl8').textContent,kun=s=>s.X.RD.qolch(),oqi=async(s,sek,bosh=0)=>{const n=s.qa('.pa').length;for(let k=0,t=0;t<sek;t+=5,k++){s.w.scrollTo(0,(bosh+t/sek*(1-bosh))*(n*200));s.yur(5);await s.wait(0)}await s.wait(20)};
  let S=server();
  /* odatdagi o'qish: taxminiy vaqt bilan */
  s=await read(B,0,{srv:S,kim:'u1'});ok('ball: boshida so\'raladi',/surib o'tildi/.test(matn(s))&&s.q('[data-qol]')&&S.log.some(p=>p.length===1&&p[0].s===0),matn(s));
  await oqi(s,Math.ceil(need*2));ok('ball: oddiy o\'qish',S.bal[B+'/0']&&/\+/.test(matn(s))&&matn(s).includes('+'+bal+' ball')&&s.X.K.ch(B,0).h===1&&s.X.LG.jami()===bal,matn(s),JSON.stringify(kun(s)),JSON.stringify(S));
  ok('ball: har daqiqada xabar',S.log.length>=3&&S.log.length<need*2/40+8,S.log.length);
  const L1=S.log.length;await s.go('#hisob');ok('ball: profilda',s.q('.hb-bl').textContent.replace(/\D/g,'')===String(bal),s.q('.hb-bl').textContent);await s.go('#o-'+B+'/0');await s.wait(80);s.yur(200);await s.wait(20);ok('ball: ikkinchi marta yozilmaydi',s.X.LG.jami()===bal&&S.log.length===L1,S.log.length,L1);ok('ball: js',!s.er.length,s.er[0]);s.w.close();
  /* tez o'qiydigan: taxminiydan 1.8 barobar tez */
  S=server();s=await read(B,0,{srv:S,kim:'u1'});await oqi(s,Math.ceil(need*2/1.8));s.yur(4);await s.wait(20);ok('ball: tez o\'qiydigan ham oladi',!!S.bal[B+'/0'],matn(s),JSON.stringify({f:kun(s).f}));s.w.close();
  /* oxirigacha surib yuborish, keyin keyingi bob */
  S=server();s=await read(B,0,{srv:S,kim:'u1'});for(const y of [900,2500,9e6]){s.w.scrollTo(0,y);s.yur(1)}await s.wait(20);s.yur(400);await s.wait(20);ok('ball: surib o\'tilgan bob yozilmaydi',!S.bal[B+'/0']&&s.X.K.ch(B,0).o!==1&&/foizi/.test(matn(s))&&kun(s).f<60,matn(s));
  const y0=s.Y.v;s.ck('[data-qol]');ok('ball: qolgan joyga qaytaradi',s.Y.v<y0&&s.Y.v<900,s.Y.v);
  /* chiqib, ertasiga qaytib davom ettirish */
  const f1=kun(s).f;await s.go('#xona');S.t+=86400;await s.go('#o-'+B+'/0');await s.wait(80);ok('ball: o\'qilgani saqlanadi',Math.abs(kun(s).f-f1)<=6&&f1>0,kun(s).f,f1);s.w.scrollTo(0,0);await oqi(s,Math.ceil(need*2));ok('ball: qaytib tugatdi',!!S.bal[B+'/0'],matn(s));s.w.close();
  /* bir joyda turish: faqat ekrandagi matn sanaladi */
  S=server();s=await read(B,0,{srv:S,kim:'u1'});s.w.scrollTo(0,300);s.yur(3600);await s.wait(20);ok('ball: qimirlamay turish bermaydi',!S.bal[B+'/0']&&kun(s).f<60,kun(s).f);s.w.close();
  /* yashirin sahifa va boblar ro'yxati */
  S=server();s=await read(B,0,{srv:S,kim:'u1'});Object.defineProperty(s.d,'hidden',{configurable:true,get:()=>true});await oqi(s,Math.ceil(need*2));ok('ball: yashirin sahifada to\'xtaydi',kun(s).s===0,kun(s).s);Object.defineProperty(s.d,'hidden',{configurable:true,get:()=>false});s.w.scrollTo(0,0);s.ck('[data-aa]');s.ck('[data-toc]');s.yur(30);ok('ball: ro\'yxat ochiqligida to\'xtaydi',kun(s).s===0,kun(s).s);s.w.close();
  /* server vaqti yetmasa ball kutadi, keyin yoziladi */
  S=server();s=await read(B,0,{srv:S,kim:'u1'});S.muz=1;const n0=s.qa('.pa').length;for(let t=0;t<need*2;t+=5){s.w.scrollTo(0,t/(need*2)*n0*200);for(let i=0;i<5;i++){s.Y.off+=1000;s.X.RD.tik()}}await s.wait(20);ok('ball: brauzer soati aldansa server yozmaydi',!S.bal[B+'/0']&&/necha daqiqada/.test(matn(s)),matn(s));S.t+=Math.ceil(need);await s.X.K.yubor();await s.wait(20);ok('ball: vaqti o\'tgach yoziladi',!!S.bal[B+'/0']&&/hisoblandi/.test(matn(s)),matn(s));s.w.close();
  /* internet uziladi va qaytadi */
  S=server();s=await read(B,0,{srv:S,kim:'u1'});S.uzuq=1;await oqi(s,Math.ceil(need*2));ok('ball: uzilganda kutadi',/Internet qaytganda/.test(matn(s))&&!S.bal[B+'/0'],matn(s));S.uzuq=0;s.w.dispatchEvent(new s.w.Event('online'));await s.wait(30);ok('ball: internet qaytganda yoziladi',!!S.bal[B+'/0']&&/hisoblandi/.test(matn(s)),matn(s));s.w.close();
  /* kunlik chegara, bazada hali yo'qligi */
  S=server();S.chegara=1000;S.bal['x/0']={b:9,w:900};s=await read(B,0,{srv:S,kim:'u1'});await oqi(s,Math.ceil(need*2));ok('ball: kunlik chegara',(tc.words>100)&&/ertaga/.test(matn(s)),matn(s));s.w.close();
  S=server();S.yoq=1;s=await read(B,0,{srv:S,kim:'u1'});await oqi(s,Math.ceil(need*2));ok('ball: baza tayyor emas',/hozircha ochilmagan/.test(matn(s))&&!s.er.length,matn(s),s.er[0]);s.w.close();
  /* mehmon: qurilmada turadi, hisobga kirish taklif qilinadi. Tarjimani o'qigan ham oladi */
  s=await read(B,0,{});await oqi(s,Math.ceil(need*2));ok('ball: mehmon',/hisobingizga kiring/.test(matn(s))&&s.q('.bl8 [data-in]')&&s.X.LG.jami()===bal&&!s.net.some(q=>/wd_lit_read/.test(q[1])),matn(s));s.w.close();
  /* qoidalar sahifasi */
  s=start(dist,'#qoidalar');await s.wait(60);ok('qoidalar',s.qa('.qd .lp-d').length===2&&s.qa('.qd dt').length>=13&&/Qoidalar/.test(s.d.title)&&s.q('.qd-s svg')&&!/NaN|undefined/.test(s.q('.qd').innerHTML)&&!s.er.length,s.er[0],s.d.title);
  await s.go('#liga');ok('qoidalar: ligadan',!!s.q('.lp a[href="#qoidalar"]'));await s.go('#hisob');ok('qoidalar: profildan',!!s.q('.hb a[href="#qoidalar"]'));s.w.close();
  if(only==='ball'){console.log(bad?bad+' ta xato':'hammasi joyida');process.exit(bad?1:0)}}
 /* hisob sahifasi: kirmagan, yangi, uzun ismli va ko'p o'qigan odam */
 if(!only||only==='hisob'||only==='hamroh'){
  s=start(dist,'#xona');await s.wait(60);const K=s.X.K,odam=(n,D,o={})=>{K.all=()=>D;K.peek=i=>D[i];K.keep=K.shelf=()=>{};K.user=()=>o.m?null:{id:n||'y',created_at:'2026-06-14T08:00:00Z',user_metadata:{}};K.name=()=>o.m?'':n;K.isPro=()=>!!o.pro;K.face=()=>o.f||''},bor=()=>{const h=s.q('.hb').innerHTML;return!/NaN|undefined|null/.test(h)&&!s.er.length};
  odam('',{},{m:1});await s.go('#hisob');ok('hisob: kirmagan',s.q('#lg [data-tg],#lg button')&&!s.q('[data-exit]')&&!s.q('.hb-qu')&&bor(),s.er[0]);
  await s.go('#xona');odam('',{});await s.go('#hisob');ok('hisob: yangi odam',/Kitobxon/.test(s.q('.hb-lt h1').textContent)&&s.q('.hb-ox3.bo')&&s.q('[data-rasm]')&&s.q('[data-exit]')&&!s.q('[data-soz]')&&bor(),s.er[0]);
  const D={'pride-and-prejudice':{cur:3,pos:.2,done:[0,1,2],quiz:{},t:Date.now(),k:{0:{w:[0,1,2],x:[['wistful','sog\'inchli']]}}},'kafka-the-trial':{cur:1,pos:0,done:[0],quiz:{},t:Date.now()-9e8,k:{}}};
  await s.go('#xona');odam('Muhammadabdulloh <b>Abdurahmonov</b>',D);await s.go('#hisob');await s.wait(60);ok('hisob: ism xavfsiz',s.q('.hb-lt h1').textContent==='Muhammadabdulloh <b>Abdurahmonov</b>'&&s.q('.hb-lt h1.u3'));
  ok('hisob: raqamlar',/4 ta so'z/.test(s.q('.hb-qu').textContent)&&/2 ta kitob, 4 ta bob/.test(s.q('.hb-la').textContent)&&s.qa('.hb-ki').length===2&&s.qa('.hb-o3 .vj').length===2&&s.qa('.hb-kr').length===2,s.q('.hb-la').textContent);
  ok('hisob: so\'z ko\'rindi',s.q('.hb-sz b')&&s.q('.hb-sz b').textContent.length>1&&bor());const L=new Set();for(let i=0;i<4;i++){L.add(s.q('.hb-sz b').textContent);s.ck('[data-soz]');await s.wait(290)}ok('hisob: qutidagi hamma so\'z aylanadi',L.size===4,[...L].join());
  ok('hisob: Pro g\'aladoni',/Pro'ni ko'rish/.test(s.q('.hb-gl').textContent));await s.go('#xona');odam('Dilnoza',D,{pro:1});await s.go('#hisob');ok('hisob: Pro karta',/Pro yoniq/.test(s.q('.hb-sn').textContent)&&!/Pro'ni ko'rish/.test(s.q('.hb-gl').textContent)&&bor());
  /* liga: ball, reyting, bo'sh va xato holatlar, ism xavfsiz */
  s.X.LG.ser('Dilnoza',34);await s.go('#xona');await s.go('#hisob');const P0=s.d.querySelector('.hb-bl').textContent.replace(/\D/g,'');ok('liga: ball yig\'ildi',+P0===34,P0);let RJ={jami:15,qatnash:2,hafta:[],umumiy:[{o:1,n:'<i>Ali</i>',p:90,j:90,r:null,men:false},{o:9,n:'Dilnoza',p:4,j:4,r:'javascript:1',men:true}]},LX=0;K.liga=()=>LX?Promise.reject(Object.assign(new Error('x'),{status:LX})):Promise.resolve(RJ);
  await s.go('#liga');await s.wait(40);ok('liga: olti daraja',s.qa('.lp-v li').length===6&&s.qa('.lp-v [aria-current]').length===1&&s.qa('.uy .ux').length===6);ok('liga: bo\'sh hafta',/hech kim/.test(s.q('.lp-bd').textContent)&&!s.q('.lp-r'));s.ck('.lp-k');ok('liga: uy ochildi',s.q('.uy').classList.contains('och')&&/yig'ish/.test(s.q('.lp-k').textContent));s.ck('.uy-i');ok('liga: uy yig\'ildi',!s.q('.uy').classList.contains('och')&&s.q('.lp-k').getAttribute('aria-expanded')==='false');s.ck('[data-lt=umumiy]');await s.wait(20);
  ok('liga: umumiy',s.qa('.lp-r').length===2&&s.q('.lp-n b').textContent==='<i>Ali</i>'&&s.qa('.lp-g').length===1&&s.qa('.lp-r.men em').length===1&&!s.q('.lp-r img')&&s.qa('.lp-m .kb').length===1&&!/NaN|undefined/.test(s.q('.lp').innerHTML)&&!s.er.length,s.er[0]);
  /* profil va liga bitta raqam, WordDrop yopiq payt aylanma havola yo'q */
  s.X.LG.ser('Dilnoza',77);K.user=()=>({id:'Dilnoza',user_metadata:{}});await s.go('#xona');await s.go('#hisob');ok('liga: server hisobi asosiy',s.q('.hb-bl').textContent==='77',s.q('.hb-bl').textContent);s.X.LG.ser('',0);
  {const y=K.yopiq;K.yopiq=()=>({on:true,until:new Date(Date.now()+9e8).toISOString()});await s.go('#xona');await s.go('#hisob');ok('yopiq: havola yo\'q',!s.q('.hb-gl a[href*="worddrop.uz"]')&&/ta'mirda/.test(s.q('.hb-gl').textContent)&&/gacha yopiq/.test(s.q('.hb-gl').textContent)&&!s.er.length,s.er[0]);K.yopiq=y}
  await s.go('#xona');LX=404;K.user=()=>({id:'b',user_metadata:{}});await s.go('#liga');await s.wait(40);ok('liga: hali yo\'q',/hali ochilmadi/.test(s.q('.lp-bd').textContent)&&!s.er.length,s.er[0]);await s.go('#hisob');
  /* kirish va hisob ochish */
  {const u=K.user;K.user=()=>null;await s.go('#xona');await s.go('#hisob');s.ck('[data-l=ochish]');ok('hisob ochish',/Hisob ochish/.test(s.q('#lgh').textContent)&&/shartlari/.test(s.q('#lg').textContent)&&!s.q('[data-l=email]')&&s.q('[data-l=tg]')&&s.q('[data-l=google]'));s.ck('[data-l=kirish]');ok('kirishga qaytish',/kirish/.test(s.q('#lgh').textContent)&&s.q('[data-l=email]'));K.user=u;await s.go('#xona');await s.go('#hisob')}
  /* yigitlar dunyosi va tanishuv oynasi: ism, keyin jins; saqlanmasa aytadi, «Keyinroq» qayta bezovta qilmaydi */
  {let J='',Y=0,B=1;const N=K.name;K.user=()=>({id:'t1',user_metadata:{}});K.jins=()=>J;K.men=()=>Promise.resolve();K.name=()=>'Test';K.tanish=(n,j)=>{Y++;if(B)return Promise.reject(new Error('x'));J=j;K.name=()=>n;return Promise.resolve()};
   s.w.document.querySelectorAll('.oy').forEach(e=>e.remove());s.X.OY.yop();s.w.sessionStorage.clear();const D1=()=>s.w.document.querySelector('.oy'),F=()=>D1().querySelector('form').dispatchEvent(new s.w.Event('submit',{bubbles:true,cancelable:true})),B1=x=>D1().querySelector(x).dispatchEvent(new s.w.MouseEvent('click',{bubbles:true}));
   await s.go('#xona');await s.go('#hisob');await s.wait(40);ok('tanishuv: chiqdi',D1()&&D1().querySelector('input').value==='Test'&&!s.q('.hb.og')&&s.q('[data-oy]'),s.er[0]);
   D1().querySelector('input').value=' 12 ';F();ok('tanishuv: ismsiz o\'tmaydi',D1().querySelector('.er1')&&!D1().querySelector('[data-j]'));
   D1().querySelector('input').value=' Ali  <b>Vali ';F();ok('tanishuv: ikkinchi savol',/Ali bVali/.test(D1().querySelector('h2').textContent)&&D1().querySelectorAll('[data-j] svg').length===2&&!/NaN|undefined/.test(D1().innerHTML));
   B1('[data-j=o]');await s.wait(30);ok('tanishuv: xato aytildi',D1()&&/Saqlanmadi/.test(D1().querySelector('.er1').textContent)&&Y===1);
   B=0;B1('[data-j=o]');B1('[data-j=q]');await s.wait(40);ok('tanishuv: saqlandi, bir marta',!D1()&&Y===2&&J==='o'&&s.q('.hb.og')&&/Ali bVali/.test(s.q('.hb-lt h1').textContent)&&!s.w.document.documentElement.classList.contains('oy-on'),s.er[0]);
   ok('yigitlar: chizildi',s.q('.og-mk')&&s.q('.og-st')&&s.q('.og-sm')&&s.q('.og-ra')&&!/NaN|undefined/.test(s.q('#m').innerHTML)&&bor(),(s.q('#m').innerHTML.match(/.{60}(NaN|undefined).{20}/)||[''])[0]);
   s.ck('[data-tv]');ok('yigitlar: radio',s.q('.og-ra'));s.ck('[data-tv]');s.ck('[data-oy]');ok('tanishuv: keyin o\'zgartirsa bo\'ladi',D1());F();B1('[data-j=q]');await s.wait(30);ok('qizlar: gulli shkaf',!D1()&&!s.q('.hb.og')&&!s.q('.og-sm'));
   J='';await s.go('#xona');await s.go('#hisob');await s.wait(30);B1('[data-oq="0"]');await s.go('#xona');await s.go('#hisob');await s.wait(30);ok('tanishuv: Keyinroq',!D1()&&/to'ldiring/.test(s.q('[data-oy]').textContent));K.name=N;J='q'}
  let ch=0;K.out=()=>{ch++};s.w.confirm=()=>true;s.ck('[data-exit]');await s.wait(20);ok('hisob: chiqish',ch===1);s.w.close();
  if(only==='hisob'){console.log(bad?bad+' ta xato':'hammasi joyida');process.exit(bad?1:0)}}
 /* bosilganda to'rtburchak chiqmasin: umumiy qoida bor, uni hech bir mavzu qaytarmagan, :active da fon bo'yalmaydi */
 {const F=require('fs'),P=require('path'),S=P.join(__dirname,'../src'),A=['css','js','mavzu'].flatMap(d=>F.readdirSync(P.join(S,d)).map(f=>[f,F.readFileSync(P.join(S,d,f),'utf8')]));
  ok('bosish izi o\'chirilgan',/\*,\*::before,\*::after\{[^}]*-webkit-tap-highlight-color:transparent/.test(A.find(x=>x[0]==='uy.css')[1]));
  A.forEach(([f,t])=>{ok(f+' bosish izini yoqmagan',!/tap-highlight-color:(?!transparent)/.test(t));ok(f+' :active da fon yo\'q',!/:active[^{}]*\{[^}]*background/.test(t))})}
 /* kitobdagi mushuk: surganda turib yuradi, 5 soniya to'xtasa o'tiradi, kitob yopilsa kutubxonaga qaytadi */
 if(!only||/hamroh|pride/.test(only)){let T=1000,Q=[];const id='pride-and-prejudice',tick=n=>{for(let i=0;i<n;i++){T+=16;const q=Q;Q=[];q.forEach(f=>f(T))}};
  s=await read(id,0,{pre:w=>{w.innerWidth=360;w.requestAnimationFrame=f=>Q.push(f);w.cancelAnimationFrame=()=>{};Object.defineProperty(w.performance,'now',{value:()=>T})}});for(let i=0;i<6;i++){tick(4);await s.wait(20)}if(s.q('[data-wok]')){s.ck('[data-wok]');await s.wait(40)}tick(20);
  const y=()=>s.X.YH().t();ok('mushuk bor',!!s.X.YH()&&!!s.q('.bd .kat [data-p=ch]').innerHTML);if(s.X.YH()){ok('mushuk o\'tiribdi',!y().on);const a=y().x;s.w.scrollTo(0,1500);tick(40);ok('mushuk turdi',y().on===1);let far=0,p=null;for(let i=0;i<160;i++){tick(1);const f=y().f;if(!y().sp){p=null;continue}if(p)f.forEach((e,k)=>{if(!e.s&&!p[k][1])far=Math.max(far,Math.abs(e.p-p[k][0]))});p=f.map(e=>[e.p,e.s])}
   ok('mushuk yurdi',y().x>a+20,y().x,a);ok('panja sirpanmadi',far<.01,far);tick(220);tick(200);ok('5 soniyadan keyin o\'tirdi',!y().on);const b=y().x;s.w.scrollTo(0,200);tick(300);ok('orqaga burildi',y().d===-1&&y().x<b);tick(600);ok('yana o\'tirdi',!y().on);ok('mushuk NaN yo\'q',!/NaN|undefined/.test(s.q('.bd').innerHTML));
   await s.go('#mushuk');tick(10);ok('mushuk xonasiga qaytdi',!s.X.YH()&&!s.er.length,s.er[0])}s.w.close();if(only==='hamroh'){console.log(bad?bad+' ta xato':'hammasi joyida');process.exit(bad?1:0)}}
 for(const id of only?[only]:MV){const n=work(id).chapters.length;const L=only&&process.env.HAMMA?[...Array(n).keys()]:[...new Set([0,Math.floor(n/4),Math.floor(n/2),n-1])];if(id==='burnett-secret-garden')L.push(7,8,20);for(const i of L){s=await chap(id,i);s.w.close()}}
 console.log(bad?bad+' ta xato':'hammasi joyida');process.exit(bad?1:0)})();
