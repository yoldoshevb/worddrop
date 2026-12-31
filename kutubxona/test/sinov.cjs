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
  /* haftalik sovrinlar: liga, qoidalar va egasining paneli */
  if(!only||only==='ball'){const S3=[{g:'5170564780938756245',stars:50},{g:'5170250947678437525',stars:25},{g:'5170145012310081615',stars:15}],GF=[['5170233102089322756',15],['5170145012310081615',15],['5170250947678437525',25],['5170564780938756245',50],['5170144170496491616',50]].map(q=>({g:q[0],stars:q[1],qoldi:null})),pub=o=>Object.assign({yoq:true,admin:false,tg:true,yutuq:[],min:100,sov:S3,tugash:'2027-01-03T19:00:00Z',men:{p:36,joy:null},otgan:[]},o),X=s=>s.q('.lp-so').textContent;
   const L=async(sov,o={})=>{const s=start(dist,'#liga',Object.assign({kim:'u1',sov},o));s.w.__X.K.liga=()=>Promise.resolve({jami:1,qatnash:0,hafta:[],umumiy:[]});await s.wait(90);return s};
   s=await L({pub:pub()});ok('sovrin: tokcha',s.qa('.sg-j').length===3&&/yana 64 ball/.test(X(s))&&/50 Stars/.test(X(s))&&!s.q('a[href="#boshqaruv"]')&&!/NaN|undefined|null/.test(s.q('.lp-so').innerHTML)&&!s.er.length,X(s),s.er[0]);s.ck('.sg-j.j1');ok('sovrin: asl rasmlar',s.qa('.sg-j img').length===3&&/raketa/i.test(s.q('.j1').getAttribute('aria-label')));await s.wait(60);ok('sovrin: bosilganda asl animatsiyasi olinadi',s.net.some(n=>/l\/tg\/5170564780938756245\.json/.test(n[1]))&&!s.er.length,s.er[0]);
   await s.go('#qoidalar');ok('sovrin: qoidada',s.qa('.qd .lp-d').length===3&&/almashtirib bo'lmaydi/.test(s.q('.qd').textContent));s.w.close();
   s=await L({pub:pub({men:{p:120,joy:2},tg:false})});ok('sovrin: 2-o\'rin, Telegram yo\'q',/Hozir 2-o'rindasiz/.test(X(s))&&/25 Starslik/.test(X(s))&&s.q('[data-tgu]'),X(s));s.ck('[data-tgu]');await s.wait(40);ok('sovrin: ulash havolasi',s.q('.lp-so a.btn').getAttribute('href')==='https://t.me/b?start=c');s.w.close();
   s=await L({pub:pub({men:{p:120,joy:2},tg:false}),url:'javascript:alert(1)'});s.ck('[data-tgu]');await s.wait(40);ok('sovrin: begona havola o\'tmaydi',!s.q('.lp-so a.btn')&&s.q('[data-tgu]'));s.w.close();
   s=await L({pub:pub({men:{p:150,joy:5}})});ok('sovrin: uchlikdan tashqari',/birinchi uch o'ringa/.test(X(s)),X(s));s.w.close();
   s=await L({pub:{yoq:false,admin:false,tg:false,yutuq:[{week:'2026-12-27T19:00:00Z',o:1,g:'5170564780938756245',stars:50,h:'kutmoqda'}]}});ok('sovrin: yutuq',/Siz 1-o'rinni oldingiz/.test(X(s))&&/Telegramingizni ulang/.test(X(s))&&!s.q('.sg-t'),X(s));await s.go('#hisob');ok('sovrin: profilda',/sovg'a yutdingiz/.test(s.q('.hb-gl').textContent));s.w.close();
   s=await L({pub:{yoq:false,admin:false,tg:false,yutuq:[]}});ok('sovrin: o\'chiq',X(s)===''&&!s.er.length);await s.go('#qoidalar');ok('sovrin: o\'chiq, qoidada yo\'q',s.qa('.qd .lp-d').length===2);s.w.close();
   s=await L(null);ok('sovrin: bazada yo\'q',X(s)===''&&!s.er.length,s.er[0]);s.w.close();
   s=await L({pub:{yoq:true,admin:false,min:100,sov:S3}},{kim:''});ok('sovrin: mehmon',/kamida 100 ball/.test(X(s))&&s.qa('.sg-j').length===3&&!s.er.length,X(s),s.er[0]);s.w.close();
   /* panel */
   const G=(id,o,h,izoh)=>({id,week:'2026-12-20T19:00:00Z',o,n:id==='a'?'<i>Ali</i>':'Vali',p:200,bob:3,sek:3700,g:S3[o-1].g,stars:S3[o-1].stars,h,tn:'@x',izoh:izoh||null,sent:h==='yuborildi'?'2026-12-28T05:00:00Z':null}),yasa=o=>{const B={bal:110,log:[],pub:pub({admin:true}),admin:Object.assign({yoq:true,min:100,sov:S3,hafta:'2026-12-27T19:00:00Z',tugash:'2027-01-03T19:00:00Z',hozir:[{o:1,n:'Ali',p:120,tg:false},{o:2,n:'Vali',p:30,tg:true}],golib:[G('a',1,'kutmoqda'),G('b',2,'tgsiz'),G('c',3,'xato','tugagan')]},o)};
     B.fn=b=>{B.log.push(b);if(B.javob&&b.action!=='holat')return B.javob(b);if(b.action==='holat')return{balans:B.bal,gifts:GF};const g=B.admin.golib.find(q=>q.id===b.id);if(b.action==='yubor'){g.h='yuborildi';g.sent='2026-12-30T10:00:00Z';return{ok:true,h:'yuborildi'}}if(b.action==='saqla'){B.admin.yoq=b.yoq;if(b.yoq){B.admin.min=b.min;B.admin.sov=b.g.map(q=>({g:q,stars:GF.find(z=>z.g===q).stars}))}return{ok:true}}if(b.action==='almash'){g.g=b.g;g.h='kutmoqda';return{ok:true}}if(b.action==='toldir')return{ok:true,url:'https://t.me/$abc'};return{ok:true,h:'yuborildi'}};return B};
   const Pn=async(B,o={})=>{const s=start(dist,'#boshqaruv',Object.assign({kim:'u1',sov:B},o));await s.wait(90);return s},son=(B,a)=>B.log.filter(q=>q.action===a).length,T=s=>s.q('.bq').textContent;
   let B2=yasa();s=await Pn(B2);ok('panel: ochildi',/Tasdiqlashingizni kutyapti/.test(T(s))&&s.qa('.bq-g').length===3&&s.qa('.sg-j').length===3&&/110 Stars/.test(T(s))&&!/NaN|undefined|null/.test(s.q('.bq').innerHTML)&&!s.er.length,s.er[0]);ok('panel: ism xavfsiz',!s.q('.bq-g i')&&/<i>Ali<\/i>/.test(T(s)));ok('panel: Telegramsizga yuborilmaydi',!s.q('[data-bq-yu=b]')&&s.q('[data-bq-al=c]'));
   s.ck('[data-bq-yu=a]');ok('panel: avval tasdiq so\'raydi',s.q('.bq-o')&&/qaytarib bo'lmaydi/.test(s.q('.bq-o').textContent)&&son(B2,'yubor')===0);s.ck('.bq-o [data-yop]');ok('panel: bekor qilsa ketmaydi',!s.q('.bq-o')&&son(B2,'yubor')===0);
   const ha=s=>s.q('.bq-o form').dispatchEvent(new s.w.Event('submit',{bubbles:true,cancelable:true}));s.ck('[data-bq-yu=a]');ha(s);ha(s);ha(s);await s.wait(60);ok('panel: uch marta bosilsa ham bitta so\'rov',son(B2,'yubor')===1&&/Sovg'a yuborildi/.test(s.q('.bq-o').textContent),son(B2,'yubor'));s.ck('.bq-o [data-yop]');ok('panel: ro\'yxat yangilandi',s.q('.bq-g.yuborildi')&&!s.q('[data-bq-yu=a]'));
   s.ck('[data-bq-al=c]');ok('panel: almashtirish',s.qa('.bq-gg button').length===5);s.ck('.bq-gg [data-gg="5170233102089322756"]');await s.wait(60);ok('panel: almashdi',s.q('[data-bq-yu=c]')&&B2.admin.golib[2].g==='5170233102089322756');s.ck('[data-bq-ot=c]');await s.wait(50);ok('panel: o\'tkazildi',s.q('[data-bq-qa=c]'));s.ck('[data-bq-qa=c]');await s.wait(50);ok('panel: qaytarildi',s.q('[data-bq-yu=c]'));
   ok('panel: o\'zgarish yo\'q',!s.q('[data-bq-sa]'));s.ck('[data-bq="0"]');s.ck('.bq-gg [data-gg="5170144170496491616"]');const mi=s.q('[data-bq-min]');mi.value='250';mi.dispatchEvent(new s.w.Event('input',{bubbles:true}));ok('panel: eng kam ball izohi',/25 000 so'z/.test(s.q('#bqm').textContent),s.q('#bqm').textContent);s.ck('[data-bq-sa]');await s.wait(60);const sq=B2.log.find(q=>q.action==='saqla');ok('panel: saqlandi',sq&&sq.min===250&&sq.g.join()==='5170144170496491616,5170250947678437525,5170145012310081615'&&sq.yoq===true&&!s.q('[data-bq-sa]'),JSON.stringify(sq));
   s.ck('[data-bq-to]');s.q('.bq-o [name=n]').value='15';ha(s);await s.wait(50);ok('panel: to\'ldirish havolasi',s.q('.bq-o a.btn').getAttribute('href')==='https://t.me/$abc'&&B2.log.find(q=>q.action==='toldir').stars===15);s.ck('.bq-o [data-yop]');
   s.ck('[data-bq-of]');ha(s);await s.wait(60);ok('panel: o\'chirildi',B2.admin.yoq===false&&/Hozir o'chiq/.test(T(s))&&s.q('[data-bq-sa]')&&!s.er.length,s.er[0]);s.w.close();
   for(const[n,j,r]of[['balans',{ok:false,h:'balans',balans:10,kerak:50},/10 Stars bor, 50 kerak/],['telegram',{ok:false,h:'telegram'},/hech narsa yuborilmadi/],['noaniq',{ok:false,h:'noaniq'},/qayta yubormang/],['uzilish',null,/qayta yubormang/],['takror',{ok:false,h:'takror'},/allaqachon/],['rad',{ok:false,h:'xato',izoh:'qabul'},/qabul qilishni o'chirib/]]){B2=yasa();B2.javob=()=>j;s=await Pn(B2);s.ck('[data-bq-yu=a]');ha(s);await s.wait(50);ok('panel: '+n,r.test(s.q('.bq-o').textContent)&&!s.er.length,s.q('.bq-o').textContent);ha(s);await s.wait(20);ok('panel: '+n+', o\'zi takrorlamaydi',son(B2,'yubor')===(n==='telegram'?2:1),son(B2,'yubor'));s.w.close()}
   B2=yasa({golib:[G('a',1,'noaniq')]});s=await Pn(B2);ok('panel: noaniqda yuborish yo\'q',!s.q('[data-bq-yu]')&&s.q('[data-bq-te=a]'));s.ck('[data-bq-te=a]');await s.wait(50);ok('panel: tekshirdi',son(B2,'tekshir')===1&&son(B2,'yubor')===0);s.w.close();
   B2=yasa({yoq:false,min:100,sov:[],golib:[],hozir:[]});s=await Pn(B2);ok('panel: birinchi marta',/Hozir o'chiq/.test(T(s))&&s.qa('.sg-j').length===3&&/Sovrinlarni yoqish/.test(T(s))&&!s.er.length,s.er[0]);s.ck('[data-bq-sa]');ok('panel: yoqish ham so\'raydi',son(B2,'saqla')===0&&s.q('.bq-o'));ha(s);await s.wait(60);ok('panel: yoqildi',B2.admin.yoq===true&&B2.log.find(q=>q.action==='saqla').g.length===3);s.w.close();
   s=await Pn({pub:pub(),admin:null,fn:()=>({ok:false,h:'admin'})});ok('panel: begonaga yopiq',/faqat kutubxona egasiga/.test(T(s))&&!s.q('.sg-j')&&!s.q('[data-bq-sa]')&&!s.er.length,T(s));s.w.close();s=await Pn(yasa(),{kim:''});ok('panel: kirmagan',/hisobingizga kiring/.test(T(s)));s.w.close()}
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
  await s.go('#liga');await s.wait(40);ok('liga: olti daraja',s.qa('.lp-v li').length===6&&s.qa('.lp-v [aria-current]').length===1&&s.qa('.uy .ux').length===6);ok('liga: har xonaning ball oralig\'i',s.qa('.uy .ur').map(function(e){return e.textContent}).join('|')==='0–39ball|40–199ball|200–799ball|800–2 499ball|2 500–6 999ball|7 000+ball');ok('liga: bo\'sh hafta',/hech kim/.test(s.q('.lp-bd').textContent)&&!s.q('.lp-r'));s.ck('.lp-k');ok('liga: uy ochildi',s.q('.uy').classList.contains('och')&&/yig'ish/.test(s.q('.lp-k').textContent));s.ck('.uy-i');ok('liga: uy yig\'ildi',!s.q('.uy').classList.contains('och')&&s.q('.lp-k').getAttribute('aria-expanded')==='false');s.ck('[data-lt=umumiy]');await s.wait(20);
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
