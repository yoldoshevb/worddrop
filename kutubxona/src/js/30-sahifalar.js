/* Sahifalar: Xona, Katalog, javon, kitob, Tokcham, Hisob. Har biri html qaytaradi, 90-ilova.js uni joyiga qo'yadi. */
var LK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><path d="M4.500 11h15v10h-15Z" class="fl"/></svg>',
 CK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="m4.500 13 5 5L20 6.500"/></svg>';
var PROU='https://worddrop.uz/app.html#pro';
function low1(s){return s.charAt(0).toLowerCase()+s.slice(1)}
/* o'qiladigan bob: boshlangan bo'lsa turgan joyi, tugagan bo'lsa keyingisi */
function nowCh(id){var p=K.peek(id),b=by[id],i;if(!p||!p.t)return 0;i=Math.min(b.n-1,p.cur|0);if(p.done&&p.done.indexOf(i)>=0&&i<b.n-1&&p.done.indexOf(i+1)<0)return i+1;return i}
/* ---- Xona ---- */
function nowCard(){var L=reading(),b=by[L[0]],go=!!b,i;if(!b){b=by['burnett-secret-garden']||B[0];if(!b)return'';i=0}else i=nowCh(b.i);
 return '<div class="cont"><a class="cr" href="#k-'+b.i+'" aria-label="'+esc(b.t)+'">'+img(b)+(go?'<svg viewBox="0 0 15 34" aria-hidden="true"><path d="M1.500 -2h12v33l-6-6-6 6Z" style="fill:var(--red);stroke:var(--line)" stroke-width="2.500" stroke-linejoin="round"/></svg>':'')+'</a><div class="d"><b>'+esc(b.t)+'</b>'+(go?b.n+' bobdan '+(i+1)+'-bobi<span class="pr"><i style="width:'+Math.round(100*part(b.i))+'%"></i></span>':'<span class="fr0">Birinchi kitob uchun yaxshi tanlov, boshi bepul.</span>')+'<a class="btn" href="#o-'+b.i+'/'+i+'">'+(go?'Davom etish':'O\'qish')+'</a></div></div>'}
function home(){return '<section class="scene"><div class="say"><h1>Bugun nima o\'qiymiz?</h1><p>Ikki savolga javob bersangiz, sizga bitta kitob topib beraman.</p><a class="btn" href="#mushuk">Mushukdan so\'rash</a>'+TL+TR+'</div>'+PH()+WD()+'</section><div class="floor">'+nowCard()+'</div>'+
 '<div class="wrap wallgrid w3">'+niche('iliq')+niche('ayol')+niche('v1')+niche('sirli')+cart()+niche('kelajak')+niche('savol')+'<p class="full"><a class="btn two" href="#katalog">Butun katalogni ochish</a></p></div>'}
/* ---- Katalog ---- */
var qv='',LEAD='Tortmani oching yoki nomini yozing.';
function katalog(){return '<div class="wrap page"><h1>Katalog</h1><p class="lead" id="ld" aria-live="polite"></p><label class="find"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="7"/><path d="m16 16 5.500 5.500"/></svg><input id="q" type="text" inputmode="search" enterkeyhint="search" placeholder="Kitob yoki muallif" aria-label="Kitob yoki muallif" autocomplete="off" autocorrect="off" spellcheck="false" value="'+esc(qv)+'"><button class="x" id="qx" type="button" aria-label="Tozalash" hidden><svg viewBox="0 0 26 26" fill="none" stroke-linecap="round" aria-hidden="true"><circle cx="13" cy="13" r="11" style="fill:var(--rule)"/><path d="m9 9 8 8M17 9l-8 8" stroke="currentColor" stroke-width="2.800"/></svg></button></label><div id="res"></div></div>'}
function norm(s){return String(s).toLowerCase().replace(/[ʻʼ’‘'`]/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function find(){var n=norm(qv.trim()),L=LEAD,h;if(!n)h=drawers();else{var f=B.filter(function(b){return norm(b.t+' '+b.e+' '+b.a+' '+b.o).indexOf(n)>=0});
 L=f.length?f.length+' ta kitob topildi':'Hech narsa topilmadi';
 h=f.length?list(f):'<div class="list"><div class="none"><div><p>Bu kitob hali tokchada yo\'q. Boshqacha yozib ko\'ring yoki mushuk shunga yaqinini topib bersin.</p><a class="btn" href="#mushuk">Mushukdan so\'rash</a></div>'+kat()+'</div></div>'}
 document.getElementById('res').innerHTML=h;lay();bind('near');document.getElementById('ld').textContent=L;document.getElementById('qx').hidden=!qv}
function shelf(k){var s=S[k],o=OB[k]?[OB[k],k==='iliq'||k==='kulgi'||k==='sevgi'?88:70]:TOP[k]?[TOP[k],TOP[k][3]]:/^[vd]\d/.test(k)?[TOP[k[0]],TOP[k[0]][3]]:[TOP.x,116];
 return '<div class="wrap page"><a class="link back" href="#katalog">'+IC.back+'Katalogga qaytish</a><div class="dh"><div><h1>'+s[0]+'</h1><p class="lead">'+(s[1]?s[1]+' ':'')+s[2].length+' ta kitob.</p></div>'+art(o[0],o[1])+'</div>'+list(s[2])+'</div>'}
/* ---- Kitob ---- */
function stamp(d,n){return '<span class="stamp'+(n?' new':'')+'">Tokchamda<br>'+d+'</span>'}
function book(id,n){var b=by[id],d=my(id),i=nowCh(id),g=going(id),f=fin(id);
 var near=Object.keys(S).filter(function(k){return ' iliq kulgi sevgi sirli kelajak galati ozini savol '.indexOf(' '+k+' ')>=0&&S[k][2].indexOf(b)>=0})[0];
 var nb=(near?S[near][2]:has(function(x){return x.g===b.g})).filter(function(x){return x!==b}).slice(0,6);
 var o=near&&OB[near]||['cup',44,34],w=near?{iliq:62,kulgi:64,sevgi:64}[near]||54:48,r=near==='iliq'||near==='sevgi'?['flower',92,120,54]:['cup',44,34,46];
 return '<div class="bp"><div class="wrap"><button class="link back" data-back>'+IC.back+'Orqaga</button></div><div class="sv"><div class="scn"><span class="ob">'+art(o,w)+'</span><span class="mh"><span class="cv">'+img(b)+(d?stamp(d,n):'')+'</span></span><span class="ob">'+art(r,r[3])+'</span></div><div class="plk"></div></div><div class="sheet"><div class="wrap txt"><h1>'+esc(b.t)+'</h1><p class="au">'+esc(b.a)+', '+b.y+'</p>'+
 '<p class="fct"><span><b>'+esc(b.l.replace('–','-'))+'</b>darajasi</span><span><b>'+b.n+'</b>ta bob</span><span><b>'+time(b.m).replace(' soatcha','').replace(' daqiqa','')+'</b>'+(b.m<60?'daqiqalik':'soatcha')+'</span></p>'+
 '<div class="acts"><a class="btn" href="#o-'+id+'/'+(f?0:i)+'">'+(f?'Boshidan o\'qish':g?(i+1)+'-bobni o\'qish':'O\'qishni boshlash')+'</a><button class="link q" data-save="'+id+'" aria-pressed="'+!!d+'">'+IC.keep+(d?'Tokchamdan olish':'Tokchamga qo\'yish')+'</button></div><p class="note" id="bnote">'+bnote(b)+'</p>'+
 (b.b?'<h2>Nima haqida</h2><p>'+esc(b.b)+'</p>':'')+(b.q?'<h2>Nega o\'qishga arziydi</h2><p>'+esc(b.q)+'</p>':'')+'<div id="bmore">'+(b.n>1?'<h2>Boblar</h2><p class="note">Boblar ro\'yxati ochilmoqda.</p>':'')+'</div></div></div></div><div class="wrap wallgrid" style="padding-top:0"><section><div class="head"><h2>Yonida turgan kitoblar</h2>'+AR+'</div>'+fur(FA[near]?near:{sevgi:'ayol',ozini:'iliq',galati:'sirli'}[near]||'v1',nb)+'</section></div>'}
function bnote(b){return (K.isPro()?'':'1-bob bepul, qolgani Pro bilan ochiladi.')+(b.s?' Bu o\'quv nashri: asar o\'z so\'zimiz bilan qayta hikoya qilingan.':'')}
/* boblar, qahramonlar, muallif: asar sahifasi ochilgach keladi */
var BK={},allCh=0;
function partN(p){return typeof p==='string'&&p.trim()!==''&&isNaN(+p)?p:p==null||p===''?'':p+'-qism'}
function bobN(w,i){var c=w.toc[i];if(w.meta&&w.meta.bob_in_part&&c&&partN(c.part)===c.part)return w.toc.slice(0,i+1).filter(function(t){return t.part===c.part}).length;return i+1}
function chRow(w,c,now,D){var lk=!c.free&&!K.isPro(),dn=D.indexOf(c.idx)>=0;
 return '<a class="chp'+(dn?' dn':'')+(c.idx===now?' nw':'')+'" href="#o-'+w.id+'/'+c.idx+'"><i>'+(dn?CK:bobN(w,c.idx))+'</i><span><b lang="en">'+esc(c.title)+'</b><small>'+esc(c.title_uz||'')+'</small></span>'+(lk?'<em aria-label="Pro">'+LK+'</em>':'')+'</a>'}
function toc(w,full){var p=K.peek(w.id)||{},D=p.done||[],now=going(w.id)?nowCh(w.id):-1,L=w.toc,o='',last,a=0,z=L.length;
 if(!full&&z>8){a=Math.max(0,Math.min(z-6,(now<0?0:now)-1));z=a+6}
 for(var i=a;i<z;i++){var c=L[i],n=partN(c.part);if(n&&n!==last){o+='<h3 lang="'+(n===c.part?'en':'uz')+'">'+esc(n)+'</h3>';last=n}o+=chRow(w,c,now,D)}
 return '<div class="chl">'+o+'</div>'+(z-a<L.length?'<button class="btn two" data-allch>Hamma '+L.length+' bobni ko\'rsatish</button>':'')}
function clean(s){return String(s||'').replace(/\s*—\s*/g,', ').replace(/WordDrop'niki/g,'bizniki').replace(/WordDrop'ning/g,'bizning').replace(/WordDrop o'quv/g,'o\'quv').replace(/WordDrop jamoasi yozgan/g,'biz yozgan').replace(/WordDrop ularni/g,'biz ularni')}
function more(id){K.work(id,by[id].v).then(function(w){var e=document.getElementById('bmore');if(!e||cur!=='k-'+id)return;BK=w;var m1=w.meta||{},H='';allCh=0;
  H+='<h2>Boblar</h2><div id="btoc">'+toc(w,0)+'</div>';
  if(m1.characters&&m1.characters.length)H+='<h2>Qahramonlar</h2><ul class="who1">'+m1.characters.map(function(c){var u=clean(c.uz),k=String(c.uz).indexOf(' — '),a=k>0?String(c.uz).slice(0,k):c.name,t=k>0?clean(String(c.uz).slice(k+3)):u;return '<li><b>'+esc(clean(a))+'</b> '+esc(low1(t))+'</li>'}).join('')+'</ul>';
  if(m1.author_uz)H+='<h2>Muallif haqida</h2><p>'+esc(clean(m1.author_uz))+'</p>';
  if(m1.edition_uz)H+='<h2>Bu nashr haqida</h2><p class="sm">'+esc(clean(m1.edition_uz))+'</p>';
  e.innerHTML=H},function(){var e=document.getElementById('bmore');if(e&&cur==='k-'+id)e.innerHTML='<h2>Boblar</h2><p class="note">Ro\'yxat ochilmadi, internetni tekshiring.</p><button class="btn two" data-again>Qayta urinish</button>'})}
/* ---- Tokcham ---- */
function mine(){var L=myL().map(function(i){return by[i]}),R=reading().filter(function(i){return !my(i)}).map(function(i){return by[i]}),n=L.length,r=3-n%3,h='';
 L.forEach(function(b,i){var d=my(b.i);h+=(i%3?'':(i?'</div>':'')+'<div class="sh">')+'<a class="bk" href="#k-'+b.i+'"><span class="sl" aria-label="Olingan kuni '+d+'">'+d+'</span><span class="c">'+img(b)+'</span><span class="s"><span>'+esc(short(b))+'</span></span></a>'});
 if(r===3)h+=(n?'</div>':'')+'<div class="sh">';
 h+='<div class="ct a'+r+'"><div class="o">'+(r===3?art(['pot',92,78],66):'')+'<button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button>'+(r===3?art(['flower',92,120],62):r===2?art(['pot',92,78],58):'')+'</div><span class="s"></span></div></div>';
 return '<div class="wrap page"><h1>Mening tokcham</h1><p class="lead">'+(n?'Keyin o\'qiydigan kitoblaringiz. Varaqchasida olgan kuningiz yozilgan.':'Hali kitob yo\'q. Mushuk joyni band qilib turibdi.')+'</p><div class="arch tok"><div class="hole">'+h+'</div></div>'+
 '<div class="ask2"><a class="btn'+(n?' two':'')+'" href="#mushuk">'+(n?'Yana kitob topish':'Mushukdan kitob so\'rash')+'</a>'+(K.user()?'':'<p class="note">Hisobingizga kirsangiz, tokchangiz hamma qurilmada turadi.</p><a class="btn two" href="#hisob">Hisobga kirish</a>')+'</div>'+
 (R.length?'<h2 class="grp">O\'qib turganlaringiz</h2>'+'<div class="lst8">'+list(R)+'</div>':'')+'</div>'}
/* ---- Hisob ---- */
var TG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.900 4.200 18.700 19.300c-.24 1.070-.87 1.330-1.770.83l-4.880-3.600-2.350 2.270c-.26.26-.48.48-.98.48l.35-4.970L18.100 6.150c.39-.35-.09-.55-.61-.2L6.300 12.960l-4.800-1.500c-1.050-.33-1.070-1.050.22-1.550l18.800-7.250c.87-.32 1.630.21 1.380 1.540Z"/></svg>',
 GG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.300c0-.8-.1-1.600-.2-2.300H12v4.400h6.200a5.300 5.300 0 0 1-2.300 3.500v2.900h3.700c2.200-2 3.400-4.900 3.400-8.500Z"/><path fill="#34A853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.400 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3A11.500 11.500 0 0 0 12 23.500Z"/><path fill="#FBBC05" d="M5.600 14.200a7 7 0 0 1 0-4.400v-3H1.800a11.500 11.500 0 0 0 0 10.400l3.800-3Z"/><path fill="#EA4335" d="M12 5.100c1.700 0 3.200.6 4.400 1.700L19.700 3.500A11.500 11.500 0 0 0 1.800 6.800l3.800 3C6.500 7.100 9 5.100 12 5.100Z"/></svg>';
var L0={s:'choose'},plT=0;
function hisob(){var u=K.user();if(u)return '<div class="wrap page acc"><h1>'+esc(K.name()||'Hisobingiz')+'</h1><p class="lead">Kutubxona WordDrop hisobingiz bilan ishlaydi: tokchangiz, o\'qigan joyingiz va Pro ikkalasida bitta.</p>'+stat()+
  (K.isPro()?'<p class="pro1">'+CK+'Pro yoniq, hamma bob ochiq</p>':'<div class="ask2"><p>Har kitobning boshi bepul. Pro bilan hamma kitobning hamma bobi ochiladi.</p><a class="btn" href="'+PROU+'" target="_blank" rel="noopener">Pro\'ni ko\'rish</a></div>')+
  '<div class="ask2"><a class="btn two" href="https://worddrop.uz/app.html">WordDrop\'ni ochish</a><button class="link" data-exit>Hisobdan chiqish</button></div></div>';
 return '<div class="wrap page acc"><h1>Hisobga kirish</h1><p class="lead">WordDrop hisobingiz shu yerda ham ishlaydi. Qaysi usul bilan ochgan bo\'lsangiz, o\'shani tanlang.</p><div id="lg">'+lgn()+'</div></div>'}
function stat(){var P=K.all(),bk=0,ch=0,w=0;Object.keys(P).forEach(function(i){if(!by[i])return;var p=P[i];if(p.t)bk++;ch+=(p.done||[]).length;for(var j in p.k||{}){w+=(p.k[j].w||[]).length+(p.k[j].x||[]).length}});
 return bk?'<p class="fct st1"><span><b>'+bk+'</b>ta kitob ochilgan</span><span><b>'+ch+'</b>ta bob o\'qilgan</span><span><b>'+w+'</b>ta so\'z o\'rganilgan</span></p>':''}
function fld(t,n,l,v,ac){return '<label class="fl1">'+l+'<input type="'+t+'" name="'+n+'" value="'+esc(v||'')+'" autocomplete="'+ac+'" required></label>'}
function lgn(){var s=L0.s,e=L0.e?'<p class="er1" role="alert">'+esc(L0.e)+'</p>':'';
 if(s==='tg'){var r=L0.r||{},pl=String(r.url||'').split('?start=')[1]||'',A9=/Android/i.test(navigator.userAgent),it='intent://resolve?domain='+r.bot+'&start='+pl+'#Intent;scheme=tg;package=org.telegram.messenger;S.browser_fallback_url='+encodeURIComponent(r.url||'')+';end';
  if(!r.url)return '<p>Telegram tayyorlanmoqda.</p>'+e+'<button class="link" data-l="choose">Orqaga</button>';
  return '<ol class="stp"><li>Pastdagi tugma bilan botni oching.</li><li>Botda aynan shu raqamni tanlang:<b class="cod">'+esc(r.code)+'</b></li></ol><a class="btn tg1" href="'+esc(A9?it:r.url)+'"'+(A9?'':' target="_blank" rel="noopener"')+'>'+TG+'Telegram\'da tasdiqlash</a>'+(A9?'<a class="link" href="'+esc(r.url)+'" target="_blank" rel="noopener">Boshqa Telegram ilovasida ochish</a>':'')+'<p class="note" id="tgw">Tasdiqlagach, shu sahifaga qayting.</p>'+e+'<button class="link" data-l="choose">Bekor qilish</button>'}
 if(s==='email')return '<form class="frm" data-form="email">'+fld('email','e','Email',L0.m,'email')+fld('password','p','Parol','','current-password')+e+'<button class="btn"'+(L0.b?' disabled':'')+'>'+(L0.b?'Kirilmoqda':'Kirish')+'</button></form><button class="link" data-l="forgot">Parolni unutdim</button><button class="link" data-l="choose">Orqaga</button>';
 if(s==='forgot')return '<p>Emailingizni yozing. Yangi parol havolasi shu hisobga ulangan Telegram\'ga boradi.</p><form class="frm" data-form="forgot">'+fld('email','e','Email',L0.m,'email')+e+'<button class="btn"'+(L0.b?' disabled':'')+'>Havola yuborish</button></form><button class="link" data-l="email">Orqaga</button>';
 if(s==='sent')return '<p>Shu emailga Telegram ulangan bo\'lsa, bot sizga havola yubordi. Havola bir soat ishlaydi.</p><button class="btn" data-l="email">Kirishga qaytish</button>';
 return e+'<div class="lgb"><button class="btn tg1" data-l="tg">'+TG+'Telegram orqali</button><button class="btn two" data-l="google">'+GG+'Google orqali</button><button class="btn two" data-l="email">Email va parol bilan</button></div><p class="note">Hisobingiz bo\'lmasa, Telegram yoki Google orqali kirganingizda ochiladi. Davom etsangiz, <a href="https://worddrop.uz/terms.html" target="_blank" rel="noopener">foydalanish shartlari</a>ga rozi bo\'lasiz.</p>'}
function lgset(o){for(var k in o)L0[k]=o[k];var e=document.getElementById('lg');if(e)e.innerHTML=lgn()}
function lgo(s){clearTimeout(plT);if(s==='google'){lgset({e:''});K.google();return}if(s==='choose')K.tg.drop();lgset({s:s,e:'',b:0,r:s==='tg'?K.tg.left():null});
 if(s==='tg'){if(L0.r)poll();else K.tg.start().then(function(r){if(L0.s!=='tg')return;lgset({r:r});poll()},function(){lgset({s:'choose',e:'Telegram bilan bog\'lanib bo\'lmadi. Internetni tekshirib, qayta urinib ko\'ring.'})})}}
var pbz=0;
function poll(){clearTimeout(plT);if(L0.s!=='tg'||!L0.r||cur!=='hisob'&&cur.indexOf('o-'))return;var w=document.getElementById('tgw'),l=Math.max(0,Math.round((L0.r.end-Date.now())/1000));
 if(!l){K.tg.drop();lgset({s:'choose',e:'Vaqt tugadi. Qaytadan boshlang.'});return}
 if(w)w.textContent='Tasdiqlash kutilmoqda, '+Math.floor(l/60)+':'+('0'+l%60).slice(-2)+'. Tasdiqlagach, shu sahifaga qayting.';
 plT=setTimeout(poll,document.hidden?4000:1800);if(pbz)return;pbz=1;
 K.tg.poll(L0.r.token).then(function(j){pbz=0;if(L0.s!=='tg'||!j)return;var t=j.status;
  if(t==='ok'&&j.token_hash){clearTimeout(plT);K.tg.drop();if(w)w.textContent='Tasdiqlandi, kirilmoqda.';K.tg.end(j.token_hash).then(lgok,function(e){lgset({s:'choose',e:K.msg(e)})})}
  else if(t==='denied'||t==='expired'||t==='used'||t==='blocked'){K.tg.drop();lgset({s:'choose',e:{denied:'Botda rad etildi. Qaytadan urinib ko\'ring.',expired:'Vaqt tugadi. Qaytadan boshlang.',used:'Bu havola ishlatib bo\'lingan. Qaytadan boshlang.',blocked:'Bu hisob bilan kirish imkoni yo\'q.'}[t]})}},function(){pbz=0})}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&L0.s==='tg'&&L0.r)poll()});
function lgok(){L0={s:'choose'};toast('Xush kelibsiz'+(K.name()?', '+K.name():'')+'!');if(cur==='hisob'&&aft){var h=aft;aft='';location.replace('#'+h)}else if(cur==='hisob')draw()}
var aft=''; // kirgandan keyin qaytiladigan joy
function form(f){var k=f.getAttribute('data-form'),e=f.elements.e.value.trim();
 if(k==='email'){var p=f.elements.p.value;lgset({b:1,m:e,e:''});K.pass(e,p).then(lgok,function(x){lgset({b:0,e:K.msg(x)})})}
 else{lgset({b:1,m:e,e:''});K.reset(e).then(function(){lgset({b:0,s:'sent'})},function(x){lgset({b:0,e:K.msg(x)})})}}
