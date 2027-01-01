/* Bexruz bilan yozishuv. Foydalanuvchi tomoni: Bexruz yozgan xat ilova ichida o'zi ochiladi, shu yerda javob beradi,
   Telegram'ini ulaydi yoki Pro'ni hisobidan oladi. Admin tomoni: #xatlar (ro'yxat) va #xat-<hisob> (suhbat).
   Kim nimani ko'rishini va kimga yozishini baza hal qiladi (wd_xat_* funksiyalari), bu yerda faqat ko'rinish. */
var XT=(function(){
var OYT='yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' ');
var d=null,ega='',yuk=0,at=0,e=null,yop9=0,qayt=null,xato='',band=0,matn='',pan='',taklif=null;
/* sana har doim Toshkent vaqtida: telefon boshqa mintaqada bo'lsa ham muddat bir xil yoziladi */
function tosh(s){return new Date(new Date(s).getTime()+18e6)}
function kunO(s){var t=tosh(s);return t.getUTCDate()+'-'+OYT[t.getUTCMonth()]}
function vaqt(s){var t=tosh(s);return kunO(s)+', '+('0'+t.getUTCHours()).slice(-2)+':'+('0'+t.getUTCMinutes()).slice(-2)}
/* bepul Pro qaysi kungacha: '14-yanvar', aksiya bo'lmasa '' */
function muddat(){var b=K.bepul();return b?kunO(b):''}
function ism1(n){n=String(n||'').trim();return /@|\*/.test(n)?'':n.split(/\s+/)[0]}
/* xat pufagi: chapda boshqa odamniki, o'ngda o'zimizniki */
function pufak(x,adm){var b=esc(x.body).replace(/\d+-[a-z]+/g,'<span class="xt-n">$&</span>');if(adm&&!x.me)b=b.replace(/(^|\s)@([A-Za-z]\w{4,31})/g,'$1<a href="https://t.me/$2" target="_blank" rel="noopener">@$2</a>');
 return '<li class="xt-p'+(x.me?' men':'')+'"><p>'+b+'</p><small>'+vaqt(x.at)+(!x.me?'':!adm?', yuborildi':x.seen?', o\'qildi':', hali o\'qilmadi')+'</small></li>'}
function xatlar(l,adm){return '<ol class="xt-l">'+l.map(function(x){return pufak(x,adm)}).join('')+'</ol>'}
function nima(x){var m=String(x&&x.message||'');return m==='length'?'Matn juda uzun.':m==='limit'?'Bugun ko\'p yozdingiz, ertaga davom eting.':x&&x.status===401||m==='login'?'Hisobingizga qaytadan kiring.':'Yuborilmadi. Internetni tekshirib, yana bosing.'}

/* ---- foydalanuvchi ---- */
function uid(){var u=K.user();return u?u.id:''}
function ol(r){if(!r||!Array.isArray(r.list))return;var o=d;d=r;at=Date.now();if(!o||o.list.length!==r.list.length||o['new']!==r['new']||o.admin!==r.admin)if(cur==='hisob'&&!e)calm()}
/* kirganda va ilovaga qaytganda so'raladi. Yangi xat bo'lsa oyna o'zi ochiladi */
function qara(f){var i=uid();if(!i){d=null;ega='';return}if(ega!==i){d=null;ega=i;at=0;taklif=null}if(yuk||!f&&Date.now()-at<6e4){yur();return}yuk=1;
 K.rpc('wd_xat_mine').then(function(r){yuk=0;if(uid()!==i)return;ol(r);if(e)chiz();yur()},function(){yuk=0;at=Date.now()})}
/* kitob o'qiyotganda va boshqa oyna ochiq turganda xalaqit bermaydi */
function yur(){if(d&&d.unread&&!e&&!OY.bor()&&!CQ.bor()&&cur&&!/^(o-|xat)/.test(cur))och()}
function och(){if(e||!d||!d.list.length||OY.bor()||CQ.bor())return;xato='';pan='';qayt=document.activeElement;
 e=document.createElement('dialog');e.className='oy xt-o';e.setAttribute('aria-labelledby','xth');e.innerHTML='<div class="oy-m"><button class="kb" type="button" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div><div class="oy-k"></div>';
 document.body.appendChild(e);e.addEventListener('cancel',function(x){x.preventDefault();yop()});e.addEventListener('click',bos);e.addEventListener('input',function(x){if(x.target.name==='xt'){matn=x.target.value;osi(x.target)}});e.addEventListener('submit',function(x){x.preventDefault();x.stopPropagation();javob()});
 chiz();if(e.showModal)try{e.showModal()}catch(x){e.setAttribute('open','')}else e.setAttribute('open','');document.documentElement.classList.add('oy-on');bind('idle');TV.p('varaq');oxir();e.querySelector('h2').focus({preventScroll:true});
 if(d.unread){d.unread=0;K.rpc('wd_xat_read').catch(function(){})}}
/* bitta xat boshidan o'qiladi, suhbat uzaysa oxirgisi ko'rinadi */
function oxir(){if(!e)return;var l=e.querySelectorAll('.xt-p'),x=l[l.length-1];if(l.length>1&&x&&x.scrollIntoView)x.scrollIntoView({block:'nearest'});else e.scrollTop=0}
function osi(t){t.style.height='auto';t.style.height=Math.min(220,t.scrollHeight+4)+'px'}
function chiz(){var k=e.querySelector('.oy-k'),y=K.yopiq(),s=xato?'<p class="er1" role="alert">'+esc(xato)+'</p>':'',h;
 if(pan==='pro')h='<h2 id="xth" tabindex="-1">Pro\'ni hisobingizdan olish</h2><p>To\'lov Telegram Stars bilan qilinadi va shu hisobga yoziladi.'+(muddat()?' <span class="xt-n">'+muddat()+'</span> oxirigacha Pro bepul, to\'lagan kunlaringiz undan keyin boshlanadi.':'')+'</p>'+s+
  (taklif?'<div class="xt-t">'+taklif.map(function(p){return '<button type="button" data-xp="'+esc(p.id)+'"><b>'+esc(p.label)+'</b><span>'+p.stars+' Stars'+(p.sub?', har oy yangilanadi':', bir marta to\'lanadi')+'</span></button>'}).join('')+'</div>':s?'':'<p role="status">Narxlar ochilmoqda.</p>')+'<div class="oy-o"><button type="button" class="link" data-xo="">Xatga qaytish</button></div>';
 else h='<h2 id="xth" tabindex="-1">Bexruzdan xat</h2>'+xatlar(d.list)+'<form><label class="xt-j">Javobingiz<textarea name="xt" rows="1" maxlength="1000" placeholder="Masalan: @username" autocapitalize="off" enterkeyhint="enter">'+esc(matn)+'</textarea></label>'+s+'<button class="btn"'+(band?' disabled':'')+'>'+(band?'Yuborilmoqda':'Javob yuborish')+'</button></form>'+
  (y?'<p class="xt-y">Pro uchun to\'lov '+qachon()+' ochiladi.</p>':'')+(y&&d.linked?'':'<div class="xt-i">'+(d.linked?'':'<button type="button" class="btn two" data-xb>Telegram\'ni ulash</button>')+(y?'':'<button type="button" class="btn two" data-xo="pro">Pro olish</button>')+'</div>')+'<div class="oy-o"><button type="button" class="link" data-xq>Yopish</button></div>';
 k.innerHTML='<svg class="oy-h" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="12" cy="12" r="9" fill="none" stroke-width="2.600" style="stroke:var(--brass)"/></svg>'+h;var t=k.querySelector('textarea');if(t&&matn)osi(t)}
function javob(){var t=matn.trim(),o=e;if(!t||band)return;band=1;xato='';chiz();K.rpc('wd_xat_reply',{p_body:t}).then(function(r){band=0;matn='';ol(r);TV.p('muhr');if(e!==o)return;chiz();oxir()},function(x){band=0;xato=nima(x);if(e===o)chiz()})}
function bos(x){if(x.target.closest('[data-cat]')){x.stopPropagation();poke(x);return}var b=x.target.closest('button');if(!b||!e)return;
 if(b.hasAttribute('data-xq'))yop();
 else if(b.hasAttribute('data-xo')){pan=b.getAttribute('data-xo');xato='';chiz();e.scrollTop=0;e.querySelector('h2').focus({preventScroll:true});TV.p('varaq');if(pan&&!taklif)narx();if(!pan)oxir()}
 else if(b.hasAttribute('data-xb'))tashqi(K.fn('tg-bot',{action:'link_code'},{need:1}),b,'Telegram ochilmadi. Yana bosib ko\'ring.');
 else if(b.hasAttribute('data-xp'))tashqi(K.fn('tg-bot',{action:'pro_invoice',plan:b.getAttribute('data-xp')},{need:1,wait:30000}),b,'To\'lov oynasi ochilmadi. Yana bosib ko\'ring.')}
function narx(){K.fn('tg-bot',{action:'pro_status'},{need:1}).then(function(r){if(!r||!Array.isArray(r.plans)||!r.plans.length)throw new Error('x');taklif=r.plans;if(e&&pan)chiz()}).catch(function(){if(e&&pan){xato='Narxlar ochilmadi. Internetni tekshirib, qaytadan oching.';chiz()}})}
/* havola javobi kelguncha brauzer yangi oynani to'sib qo'ymasin: oyna bosilgan zahoti ochiladi. Faqat t.me manziliga boriladi */
function tashqi(p,b,m1){var E=e,W=window.Telegram&&window.Telegram.WebApp,tg=document.documentElement.classList.contains('in-tg')&&W&&W.openTelegramLink,w=null;b.disabled=true;if(!tg)try{w=window.open('','_blank');if(w)w.opener=null}catch(x){}
 p.then(function(r){b.disabled=false;var u=String(r&&(r.link||r.url)||'');if(!/^https:\/\/t\.me\//.test(u))throw new Error('x');if(tg){if(r.link&&W.openInvoice)W.openInvoice(u,function(){at=0;K.canRead(1)});else W.openTelegramLink(u)}else if(w)w.location.href=u;else location.href=u;at=0}).catch(function(){b.disabled=false;if(w)try{w.close()}catch(x){}/* oyna ochiq turganda pastdagi yozuv uning ostida qoladi, shuning uchun xato oynaning o'zida aytiladi */if(e&&e===E){xato=m1;chiz()}else toast(m1)})}
function yop(){if(!e||band)return;var o=e;e=null;hush();try{o.close&&o.open&&o.close()}catch(x){}o.remove();document.documentElement.classList.remove('oy-on');bind('idle');if(qayt&&qayt.isConnected)qayt.focus({preventScroll:true});qayt=null}

/* ---- admin ---- */
var L=null,T=null,ax='',ab=0,am='',ao='',so=0;
function tayyor(t){var n=ism1(t.name),b=muddat();return 'Assalomu alaykum'+(n?', '+n:'')+'! Men Bexruz, WordDrop va Bookshelf\'ni yasayapman. Ro\'yxatdan o\'tganingiz uchun rahmat.'+(b?' '+b+' oxirigacha Pro siz uchun bepul.':'')+
 '\n\nTelegram username\'ingizni shu yerga yozib yubora olasizmi? Savol va takliflaringizga shaxsan o\'zim javob beraman.\n\n'+(K.yopiq()?(b?'Keyin ham Pro bilan davom etmoqchi bo\'lsangiz':'Pro kerak bo\'lsa')+', to\'lov '+qachon()+' shu xat ostida ochiladi. Telegram\'ni esa hozir ham shu yerda ulab qo\'yishingiz mumkin.':
 (b?'Keyin ham Pro bilan davom etmoqchi bo\'lsangiz, uni':'Pro kerak bo\'lsa, uni')+' shu xat ostidan to\'g\'ridan-to\'g\'ri hisobingizga olishingiz mumkin. Telegram\'ni ham shu yerda ulasangiz, takrorlash eslatmalari botdan kelib turadi.')}
/* WordDrop yopiq paytda to'lov qachon ochilishi */
function qachon(){return HB.muddat()?HB.muddat()+'dan keyin':'ta\'mirdan keyin'}
function kir(h){return '<p class="lead">Xatlar faqat admin hisobida ochiladi.</p><a class="btn" href="#hisob" data-xk="'+h+'">Hisobga kirish</a>'}
function yoq(){return '<p class="lead">Bu sahifa bu hisob uchun yopiq.</p><a class="btn two" href="#xona">Kutubxonaga qaytish</a>'}
function xol(x){return ax==='yopiq'?yoq():ax?'<p class="lead">Ochilmadi. Internetni tekshiring.</p><button class="btn two" data-again>Qayta urinish</button>':'<p class="lead" role="status">'+x+'</p>'}
var RN=['#F2A65A','#8CC7B5','#E78FA0','#8FB2E3','#C9A6E4','#E9C75B'];
function yuz(p){return '<i style="background:'+RN[HB.hs(p.id)%6]+'">'+esc((String(p.name||'').trim().charAt(0)||'?').toUpperCase())+'</i>'}
function html(h){var i=h==='xatlar'?'':h.slice(4);return '<div class="wrap page xt">'+(i?'<button class="link back" data-back="xatlar">'+IC.back+'Xatlar</button>':'<button class="link back" data-back>'+IC.back+'Orqaga</button>')+'<div id="xt-u">'+ich(i,h)+'</div></div>'}
function ich(i,h){if(!uid())return '<h1>Xatlar</h1>'+kir(h);if(!i)return '<h1>Xatlar</h1>'+royxat();
 if(!T||T.id!==i)return '<h1>Xat</h1>'+xol('Ochilmoqda.');
 return '<h1>'+esc(T.name)+'</h1><p class="lead">'+(T.google?'Google':'Email')+' orqali '+vaqt(T.joined)+' da ro\'yxatdan o\'tgan. '+(T.tg?'Telegrami: <a href="https://t.me/'+esc(T.tg)+'" target="_blank" rel="noopener">@'+esc(T.tg)+'</a>.':T.linked?'Telegram ulangan.':'Telegram ulanmagan.')+'</p>'+(T.list.length?xatlar(T.list,1):'')+
  '<form class="xt-f"><label class="xt-j">'+(T.list.length?'Yangi xat':'Birinchi xat. O\'zingizga moslab o\'zgartiring')+'<textarea name="xa" rows="'+(T.list.length?3:12)+'" maxlength="2000">'+esc(am)+'</textarea></label>'+(ao?'<p class="er1" role="alert">'+esc(ao)+'</p>':'')+'<button class="btn"'+(ab?' disabled':'')+'>'+(ab?'Yuborilmoqda':'Yuborish')+'</button></form>'}
function royxat(){if(!L)return xol('Ochilmoqda.');if(!L.length)return '<p class="lead">Telegramini ulamagan foydalanuvchi yo\'q.</p>';var y=L.filter(function(p){return p['new']}).length;
 return '<p class="lead">Telegramini ulamagan foydalanuvchilar.'+(y?' '+y+' kishi javob yozdi.':'')+'</p><ul class="xt-r">'+L.map(function(p){return '<li><a href="#xat-'+esc(p.id)+'"'+(p['new']?' class="y"':'')+'>'+yuz(p)+'<span><b>'+esc(p.name)+'</b><small>'+(p.last?(p.last_me?'Siz: ':'')+esc(p.last.replace(/\s+/g,' ').slice(0,90)):(p.google?'Google':'Email')+' orqali kirgan, hali yozmagansiz')+'</small></span><em>'+kunO(p.last_at||p.joined)+(p['new']?'<b>'+p['new']+' ta yangi</b>':'')+'</em></a></li>'}).join('')+'</ul>'}
function re(){var q=document.getElementById('xt-u');if(q&&/^xat/.test(cur))q.innerHTML=ich(cur==='xatlar'?'':cur.slice(4),cur)}
/* sahifa ochilganda ma'lumot olinadi; yozilayotgan matn yo'qolmaydi */
function go(){var h=cur,i=h==='xatlar'?'':h.slice(4),n=++so;if(!uid())return;ax='';
 (i?K.rpc('wd_xat_thread',{p_user:i}):K.rpc('wd_xat_people')).then(function(r){if(n!==so||cur!==h)return;if(i){var b=!T||T.id!==i;T=r;if(b){am=r.list.length?'':tayyor(r);ao='';ab=0}if(d&&d['new'])at=0}else L=Array.isArray(r)?r:[];re();if(i&&r.list.length>1){var p=m.querySelectorAll('.xt-p');p[p.length-1].scrollIntoView&&p[p.length-1].scrollIntoView({block:'center'})}},function(x){if(n!==so||cur!==h)return;ax=x&&(x.status===403||x.status===401||/forbidden/.test(x.message))?'yopiq':'net';re()})}
function yubor(){var t=am.trim(),i=T&&T.id;if(!t||ab||!i)return;ab=1;ao='';re();K.rpc('wd_xat_write',{p_user:i,p_body:t}).then(function(r){ab=0;if(!T||T.id!==i)return;T=r;am='';re();TV.p('muhr');toast('Xat yuborildi. Ilovani ochganda ko\'radi.')},function(x){ab=0;ao=nima(x);re()})}
m.addEventListener('input',function(x){if(x.target.name==='xa')am=x.target.value});
m.addEventListener('submit',function(x){if(x.target.closest('.xt-f')){x.preventDefault();yubor()}});
m.addEventListener('click',function(x){var k=x.target.closest('[data-xk]');if(k)aft=k.getAttribute('data-xk');if(x.target.closest('[data-xt]')){x.preventDefault();och()}});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&uid()){if(/^xat/.test(cur)){if(!ab)go()}else qara()}});
/* hisob sahifasidagi g'aladon: adminga hamma xatlar, boshqalarga Bexruzning xati (kelgan bo'lsa) */
function qator(g){if(!d)return '';if(d.admin)return g('#xatlar','Xatlar',d['new']?d['new']+' ta yangi javob bor':'Telegramini ulamaganlarga yozish');
 return d.list.length?g('#hisob','Bexruzdan xat','Qayta o\'qish va javob yozish',' data-xt'):''}
return{qara:qara,yur:yur,och:och,yop:yop,bor:function(){return !!e},html:html,go:go,qator:qator,muddat:muddat,ichi:function(){return{d:d,T:T}}}})();
