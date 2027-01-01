/* Bepul Pro belgilari va Bexruz bilan yozishuv: soxta baza, haqiqiy K. JSDOM=/yo'l/jsdom node test/xat.cjs [dist] */
const {start}=require('./soxta.cjs'),path=require('path'),fs=require('fs'),TH=s=>s.w.eval(fs.readFileSync(path.join(__dirname,'../src/mavzu/pride-and-prejudice.js'),'utf8'));const dist=path.resolve(process.argv[2]||path.join(__dirname,'../dist'));let bad=0;
const ok=(n,c,...r)=>{if(!c)bad++;if(!c||process.env.V)console.log(c?'ok  ':'XATO',n,...r)},J=o=>JSON.stringify(o);
const ID='11111111-2222-4333-8444-555555555555',U='99999999-2222-4333-8444-555555555555',G=/14-yanvar oxirigacha/;
const ses=w=>{w.localStorage.setItem('kutubxona-auth',J({access_token:'t',refresh_token:'r',expires_at:4e9,user:{id:U,created_at:'2026-12-31T05:00:00Z',user_metadata:{full_name:'Lola Misolova',jins:'q'}}}));};
const bep={wd_pro_free_info:()=>({until:'2027-01-14T23:59:59+05:00'}),wd_pro_status:()=>({pro:true,free:true})};
/* aksiya muddati bugungi kunga bog'liq bo'lmasin */
const vaqt=t=>w=>{const D=w.Date;w.Date=class extends D{constructor(...a){a.length?super(...a):super(t)}static now(){return t}}};
const Y=Date.parse('2027-01-02T10:00:00+05:00');
(async()=>{let s,d;const kir=(...f)=>w=>f.forEach(x=>x(w)),D=()=>s.q('.xt-o'),B=x=>{const e=s.q(x);if(!e)throw new Error('yo\'q '+x);e.dispatchEvent(new s.w.MouseEvent('click',{bubbles:true,cancelable:true}))},Fm=x=>s.q(x).dispatchEvent(new s.w.Event('submit',{bubbles:true,cancelable:true})),yoz=(x,t)=>{const e=s.q(x);e.value=t;e.dispatchEvent(new s.w.Event('input',{bubbles:true}))},net=n=>s.net.filter(x=>x[1].includes(n));
 /* kirmagan odam */
 s=start(dist,'#k-pride-and-prejudice',{rpc:bep,pre:vaqt(Y)});await s.wait(80);ok('mehmon: kitob sahifasida aytildi',/kirsangiz/.test(s.q('#bnote').textContent)&&G.test(s.q('#bnote').textContent),s.er[0]);
 await s.go('#hisob');ok('mehmon: kirish varag\'ida aytildi',G.test(s.q('.hb-bp').textContent));
 TH(s);await s.go('#o-pride-and-prejudice/4');await s.wait(80);ok('mehmon: yopiq bob hisobga chaqiradi',/hisob bilan ochiladi/.test(s.q('.pr8').textContent)&&s.q('.pr8 [data-in]')&&!/worddrop\.uz/.test(s.q('.pr8').innerHTML),s.er[0]);ok('mehmon: xat so\'ralmaydi',!net('wd_xat').length);s.w.close();
 /* muddat o'tgan, yoki baza hali yangilanmagan */
 s=start(dist,'#k-pride-and-prejudice',{rpc:bep,pre:vaqt(Date.parse('2027-01-15T00:00:01+05:00'))});await s.wait(80);ok('15-yanvarda belgi yo\'q',!G.test(s.q('#m').textContent)&&/qolgani Pro/.test(s.q('#bnote').textContent));s.w.close();
 s=start(dist,'#hisob',{rpc:{wd_pro_free_info:()=>({xato:'yoq',kod:404}),wd_xat_mine:()=>({xato:'yoq',kod:404})},pre:kir(ses)});await s.wait(80);ok('baza eski bo\'lsa hammasi avvalgidek',s.q('.hb-lt')&&!s.q('.hb-bp')&&!D()&&!s.er.length,s.er[0]);s.w.close();
 /* bepul Pro'li odam, xat keldi */
 let M={unread:1,linked:false,admin:false,'new':0,list:[{me:false,body:'Salom <b>Lola</b>\n\nIkkinchi',at:'2027-01-02T04:00:00Z'}]},oq=0,xt=0;
 const R={...bep,wd_xat_mine:()=>M,wd_xat_read:()=>{oq++;return null},wd_xat_reply:b=>{if(xt)return{xato:xt,kod:400};M={...M,unread:0,list:[...M.list,{me:true,body:b.p_body,at:'2027-01-02T05:00:00Z'}]};return M}};
 s=start(dist,'#hisob',{pro:1,rpc:R,pre:kir(vaqt(Y),ses)});await s.wait(120);ok('xat o\'zi ochildi',D()&&/Bexruzdan xat/.test(D().textContent)&&oq===1,s.er[0]);
 ok('xat matni xavfsiz va qatorlari joyida',D().querySelector('.xt-p p').textContent===M.list[0].body&&!D().querySelector('.xt-p b'));ok('profil: bepul muddat',G.test(s.q('.hb-sn').textContent)&&!/Pro yoniq/.test(s.q('.hb-sn').textContent));
 ok('Telegram va Pro tugmalari',s.q('.xt-o [data-xb]')&&s.q('.xt-o [data-xo=pro]'));
 Fm('.xt-o form');await s.wait(20);ok('bo\'sh javob ketmaydi',!net('wd_xat_reply').length);
 xt='limit';yoz('.xt-o textarea','@lola_misol');Fm('.xt-o form');await s.wait(30);ok('chegara aytildi, matn qoldi',/ertaga/.test(s.q('.xt-o .er1').textContent)&&s.q('.xt-o textarea').value==='@lola_misol');
 xt=0;Fm('.xt-o form');Fm('.xt-o form');await s.wait(30);ok('javob ketdi, bir marta',net('wd_xat_reply').length===2&&s.qa('.xt-o .men').length===1&&s.q('.xt-o textarea').value==='');
 B('.xt-o [data-xo=pro]');await s.wait(30);ok('narxlar ochilmasa aytadi',/Narxlar ochilmadi/.test(D().textContent));B('.xt-o [data-xo]');ok('yuborilgani pufakda yozilgan',/yuborildi/.test(s.q('.xt-o .men small').textContent));B('.xt-o [data-xb]');await s.wait(40);ok('Telegram ochilmasa oynaning o\'zida aytadi',/Telegram ochilmadi/.test(s.q('.xt-o .er1').textContent));B('.xt-o [data-xq]');ok('yopildi',!D()&&!s.d.documentElement.classList.contains('oy-on'));
 ok('g\'aladon qoldi',s.q('[data-xt]'));s.ck('[data-xt]');ok('qayta ochildi, o\'qilgan',D()&&oq===1);B('.xt-o [data-xq]');s.w.close();
 /* to'lagan odam */
 s=start(dist,'#hisob',{pro:1,rpc:{...R,wd_xat_mine:()=>({...M,list:[],unread:0}),wd_pro_status:()=>({pro:true,free:false})},pre:kir(vaqt(Y),ses)});await s.wait(120);ok('to\'lagan Pro o\'z nomi bilan',/Pro yoniq/.test(s.q('.hb-sn').textContent)&&!s.q('[data-xt]')&&!D());s.w.close();
 /* o'qiyotganda xalaqit bermaydi, chiqqach ochiladi; yopilish vaqtida ulash bor, to'lov yo'q */
 M={...M,unread:1,list:M.list.slice(0,1)};s=start(dist,'#o-pride-and-prejudice/0',{pro:1,rpc:{...R,wd_tamir:()=>({on:true,until:'2027-01-14T12:00:00+05:00'})},pre:kir(vaqt(Y),ses)});TH(s);await s.wait(120);ok('o\'qiyotganda ochilmaydi',!D());await s.go('#hisob');await s.wait(30);
 ok('kitobdan chiqqach ochildi, yopilishda faqat ulash tugmasi',D()&&s.q('.xt-o [data-xb]')&&!s.q('.xt-o [data-xo]')&&/14-yanvardan keyin ochiladi/.test(D().textContent)&&s.q('.xt-o textarea'),s.er[0]);s.w.close();
 s=start(dist,'#hisob',{pro:1,rpc:{...R,wd_xat_mine:()=>({...M,linked:true}),wd_tamir:()=>({on:true,until:null})},pre:kir(vaqt(Y),ses)});await s.wait(120);ok('yopilishda, ulangan: tugma yo\'q, muddatsiz gap to\'g\'ri',D()&&!s.q('.xt-o .xt-i')&&/ta'mirdan keyin ochiladi/.test(D().textContent),s.er[0]);s.w.close();
 /* admin */
 const T={id:ID,name:'Lola Misolova',google:true,joined:'2027-01-02T04:00:00Z',linked:false,tg:null,list:[]};let wr=0;
 const A={...bep,wd_xat_mine:()=>({unread:0,linked:true,admin:true,'new':1,list:[]}),wd_xat_people:()=>[{id:ID,name:'Lola <i>M',google:true,joined:T.joined,linked:false,'new':1,last:'@lola_misol',last_me:false,last_at:T.joined},{id:U,name:'sh***@misol.uz',google:false,joined:T.joined,linked:false,'new':0,last:null}],wd_xat_thread:b=>b.p_user===ID?T:{xato:'user'},wd_xat_write:b=>{wr++;return{...T,list:[{me:true,body:b.p_body,at:T.joined,seen:false},{me:false,body:'mana @lola_misol',at:T.joined,seen:true}]}}};
 s=start(dist,'#hisob',{pro:1,rpc:A,pre:kir(vaqt(Y),ses)});await s.wait(120);ok('admin: g\'aladon',s.q('.hb-ga[href="#xatlar"]')&&/1 ta yangi javob/.test(s.q('.hb-gl').textContent));await s.go('#xatlar');await s.wait(30);
 ok('admin: ro\'yxat',s.qa('.xt-r li').length===2&&s.q('.xt-r b').textContent==='Lola <i>M'&&/1 kishi javob/.test(s.q('#xt-u').textContent),s.er[0]);
 await s.go('#xat-'+ID);await s.wait(30);const t=s.q('.xt-f textarea');ok('admin: tayyor matn, o\'zi ketmaydi',/Assalomu alaykum, Lola!/.test(t.value)&&G.test(t.value)&&/username/.test(t.value)&&!wr);
 ok('admin: ochiq paytda eslatmalar va to\'lov aytiladi',/eslatmalari botdan/.test(t.value));
 yoz('.xt-f textarea','Boshqa matn');Fm('.xt-f');Fm('.xt-f');await s.wait(30);ok('admin: bir marta ketdi',wr===1&&s.qa('.xt-p').length===2&&s.q('.xt-f textarea').value==='',wr);ok('admin: username havola',s.q('.xt-p a[href="https://t.me/lola_misol"]'));s.w.close();
 s=start(dist,'#xat-'+ID,{pro:1,rpc:{...A,wd_xat_thread:()=>({...T,list:[]}),wd_tamir:()=>({on:true,until:'2027-01-14T12:00:00+05:00'})},pre:kir(vaqt(Y),ses)});await s.wait(150);{const t=s.q('.xt-f textarea').value;ok('admin: yopiq paytda matn rost',/14-yanvardan keyin shu xat ostida ochiladi/.test(t)&&!/eslatmalari/.test(t)&&/hozir ham shu yerda ulab/.test(t),t)}s.w.close();
 /* oddiy odam admin sahifasida, bot havolasi, kirmagan */
 s=start(dist,'#xatlar',{pro:1,rpc:{...bep,wd_xat_people:()=>({xato:'forbidden',kod:403})},pre:kir(ses)});await s.wait(120);ok('oddiy odamga yopiq',/bu hisob uchun yopiq/.test(s.q('#xt-u').textContent));s.w.close();
 s=start(dist,'?xat='+ID,{pro:1,rpc:A,pre:kir(vaqt(Y),ses)});await s.wait(120);ok('botdagi havola suhbatni ochadi',s.w.location.hash==='#xat-'+ID&&!s.w.location.search&&/Lola/.test(s.q('h1').textContent),s.w.location.href);s.w.close();
 s=start(dist,'#xatlar',{rpc:bep});await s.wait(60);ok('kirmaganga kirish tugmasi',s.q('[data-xk]')&&!net('wd_xat').length);s.w.close();
 /* Orqaga: yozish sahifasiga qaytarib qo'ymaydi, telefonning o'z tugmasi ham */
 {const H=()=>s.w.location.hash,bos=async()=>{B('[data-back]');await s.wait(90)};
 s=start(dist,'#xona',{pro:1,rpc:A,pre:kir(vaqt(Y),ses)});await s.wait(80);await s.go('#xatlar');await s.go('#xat-'+ID);await bos();ok('xatdan ro\'yxatga',H()==='#xatlar',H());await bos();ok('ro\'yxatdan nariga, xatga emas',H()==='#xona',H());
 await s.go('#xatlar');await s.go('#xat-'+ID);s.w.history.back();await s.wait(90);ok('telefon tugmasi: ro\'yxat',H()==='#xatlar',H());s.w.history.back();await s.wait(90);ok('telefon tugmasi: xona',H()==='#xona',H());s.w.close();
 s=start(dist,'?xat='+ID,{pro:1,rpc:A,pre:kir(vaqt(Y),ses)});await s.wait(120);const n=s.w.history.length;await bos();ok('botdan kirganda ham ro\'yxat',H()==='#xatlar'&&s.q('.xt-r'),H());await bos();ok('undan keyin xona, yangi yozuvsiz',H()==='#xona'&&s.w.history.length===n,H());s.w.close()}
 console.log(bad?bad+' ta xato':'hammasi joyida');process.exit(bad?1:0)})();
