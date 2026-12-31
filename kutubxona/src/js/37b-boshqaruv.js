/* Haftalik sovrinlar paneli (#boshqaruv). Faqat server admin deb tanigan hisobga ochiladi: bu yerdagi hech bir tugma tekshiruv emas,
   har so'rovda adminlikni baza (wd_lit_prize_admin) va lit-sovga funksiyasi o'zi tekshiradi.
   Sovg'a faqat oynadagi «Yuborish» bosilganda ketadi. Javobi kelmagan yuborish hech qachon o'zi takrorlanmaydi */
var BP=(function(){
var A=null,H=null,er='',load=0,D=null,band=0,o=null,O={},qayt=null,at=0;
var OYB=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
/* sana Toshkent vaqtida ko'rsatiladi */
function kun(t,s){var d=new Date(new Date(t).getTime()+5*36e5+(s||0)*864e5);return d.getUTCDate()+'-'+OYB[d.getUTCMonth()]}
function soat(t){var d=new Date(new Date(t).getTime()+5*36e5);return('0'+d.getUTCHours()).slice(-2)+':'+('0'+d.getUTCMinutes()).slice(-2)}
function muddat(s){s=Math.round((s||0)/60);var h=Math.floor(s/60),q=s%60;return(h?h+' soat'+(q?' ':''):'')+(q||!h?q+' daqiqa':'')}
function p2(n){return LG.son(n)}
function jami(S){return S.reduce(function(a,q){return a+q.stars},0)}

/* ---- ma'lumot ---- */
function go(f){if(load||!K.user())return;if(!f&&A&&H&&Date.now()-at<3e4){SG.boq(m);return}load=1;er='';var i=K.user().id;
 Promise.all([K.sovAdmin(),K.sovFn({action:'holat'},45000).then(function(r){return r&&r.ok!==false?r:{balans:null,gifts:null}},function(){return{balans:null,gifts:null}})]).then(function(r){load=0;if(!K.user()||K.user().id!==i)return;A=r[0];H=r[1];at=Date.now();if(!D)D=boshl();re()},
  function(e){load=0;er=e.status===403||e.status===401||/admin/.test(e.message)?'admin':e.status===404?'yoq':'net';A=null;re()})}
function re(){if(cur==='boshqaruv'){var y=window.pageYOffset;m.querySelector('.bq-w').innerHTML=ich();SG.boq(m);window.scrollTo(0,y)}}
/* boshlang'ich taklif: 50, 25 va 15 Stars, kamida 100 ball */
function boshl(){var l=H.gifts||[],S=A.sov&&A.sov.length===3?A.sov.map(function(q){return{g:q.g,stars:q.stars}}):[50,25,15].map(function(n){var x=l.filter(function(g){return g.stars===n})[0]||l.filter(function(g){return g.stars<n}).pop();return x?{g:x.g,stars:x.stars}:{g:'',stars:n}});return{min:A.min||100,S:S}}
function ozgar(){return !A.yoq||A.min!==D.min||D.S.some(function(q,i){return !A.sov[i]||A.sov[i].g!==q.g})}
function kutgan(){return A.golib.filter(function(w){return w.h!=='yuborildi'&&w.h!=='bekor'})}

/* ---- matnlar ---- */
function sabab(s){s=s||'';return s==='balans'?'Bot balansi yetmadi. To\'ldirib, qayta yuboring.':s==='tugagan'?'Bu sovg\'a Telegramda tugagan. Boshqasini tanlang.':s==='qabul'?'Kitobxon Telegramda sovg\'a qabul qilishni o\'chirib qo\'ygan. Yoqsa, qayta yuborasiz.':s==='topilmadi'?'Telegram hisobi topilmadi. Kitobxon Telegramini qayta ulashi kerak.':s==='band'?'Telegram biroz kutishni so\'radi. Bir necha daqiqadan keyin qayta yuboring.':s==='yetmagan'?'Tekshirildi: sovg\'a ketmagan. Qayta yuborish mumkin.':'Telegram sovg\'ani qabul qilmadi. Qayta urinib ko\'ring.'}
function javob(r){var h=r&&r.h;return h==='balans'?'Bot balansida '+p2(r.balans)+' Stars bor, '+p2(r.kerak)+' kerak. Avval balansni to\'ldiring.':h==='telegram'?'Telegram javob bermadi, hech narsa yuborilmadi. Birozdan keyin qayta bosing.':h==='tgsiz'?'Kitobxonning Telegrami hali ulanmagan.':h==='takror'||h==='yoq'?'Bu sovg\'a allaqachon yuborilgan yoki holati o\'zgargan. Ro\'yxat yangilandi.':h==='tugagan'?(r.o?r.o+'-o\'rin sovg\'asi':'Bu sovg\'a')+' Telegramda tugagan. Boshqasini tanlang.':h==='xato'?sabab(r.izoh):h==='erta'?'Hali erta. Yuborilganiga ikki daqiqa bo\'lgach tekshiriladi.':h==='sozlama'?'Uchala sovg\'a va eng kam ball tanlangan bo\'lishi kerak.':h==='admin'||h==='kirish'?'Hisobingizga qaytadan kiring.':'Bajarilmadi. Qayta urinib ko\'ring.'}

/* ---- sahifa ---- */
function golib(w){var t='',b='',y=w.o+'-o\'rin, '+p2(w.p)+' ball';
 if(w.h==='kutmoqda'){t='Telegrami: '+(w.tn||'ulangan');b='<button class="btn" data-bq-yu="'+w.id+'">Yuborish</button><button class="link" data-bq-ot="'+w.id+'">O\'tkazib yuborish</button>'}
 else if(w.h==='tgsiz'){t='Telegrami ulanmagan. Liga sahifasida unga ulash tugmasi ko\'rinib turibdi, ulagach shu yerda «Yuborish» chiqadi.';b='<button class="link" data-bq-ot="'+w.id+'">O\'tkazib yuborish</button>'}
 else if(w.h==='xato'){t='<em>'+sabab(w.izoh)+'</em>';b=(w.izoh==='tugagan'?'<button class="btn" data-bq-al="'+w.id+'">Boshqa sovg\'a tanlash</button>':'<button class="btn" data-bq-yu="'+w.id+'">Qayta yuborish</button>')+'<button class="link" data-bq-ot="'+w.id+'">O\'tkazib yuborish</button>'}
 else if(w.h==='yuborilmoqda')t='Yuborilmoqda.';
 else if(w.h==='noaniq'){t='<em>Telegramdan javob kelmadi. Sovg\'a yetib borgan bo\'lishi ham mumkin, shuning uchun o\'zi qayta yuborilmaydi.</em>';b='<button class="btn" data-bq-te="'+w.id+'">Tekshirish</button>'}
 else if(w.h==='yuborildi')t='Yuborildi'+(w.sent?', '+kun(w.sent)+', '+soat(w.sent):'')+'.';
 else{t='O\'tkazib yuborilgan.';b='<button class="link" data-bq-qa="'+w.id+'">Qaytarish</button>'}
 return '<li class="bq-g '+w.h+'">'+SG.html(w.g,w.stars)+'<div><b>'+esc(w.n||'Kitobxon')+'</b><span>'+y+', '+w.stars+' Stars</span><span>'+w.bob+' ta bob, '+muddat(w.sek)+'</span><p>'+(w.h==='kutmoqda'?esc(t):t)+'</p></div>'+(b?'<div class="bq-t">'+b+'</div>':'')+'</li>'}
function daftar(s,c){return '<div class="lp-d '+(c||'')+'"><div>'+s+'</div><i aria-hidden="true"></i></div>'}
function hafta(k){return kun(k)+'dan '+kun(k,6)+'gacha'}
function haftalar(){var w=[],o={};A.golib.forEach(function(g){if(!o[g.week]){o[g.week]=[];w.push(g.week)}o[g.week].push(g)});
 var q=w.filter(function(k,i){return i===0||o[k].some(function(g){return g.h!=='yuborildi'&&g.h!=='bekor'})}),z=w.filter(function(k){return q.indexOf(k)<0}),n=kutgan().length;
 function r(k){return '<h3>'+hafta(k)+'</h3><ul>'+o[k].map(golib).join('')+'</ul>'}
 return{y:q.length?'<section class="bq-y"><h2>'+(n?'Tasdiqlashingizni kutyapti':'O\'tgan hafta g\'oliblari')+'</h2>'+daftar(q.map(r).join(''))+'</section>':'',e:z.length?'<details class="bq-e"><summary>Oldingi haftalar</summary>'+daftar(z.map(r).join(''),'b')+'</details>':''}}
function oq(n){return n?'Taxminan '+p2(n*100)+' so\'z, ya\'ni haftasiga '+muddat(n*30)+'cha o\'qish.':'1 dan 20 000 gacha son yozing.'}
function sozla(){var l=H.gifts;return '<section class="bq-s"><h2>Uch sovg\'a</h2><p>'+(l?'Almashtirish uchun sovg\'aning ustiga bosing.':'Telegram javob bermadi, sovg\'alar ro\'yxati hozir ochilmaydi.')+'</p>'+SG.tokcha(D.S,{tugma:1})+
 '<label class="bq-m"><span>Eng kam ball</span><input inputmode="numeric" maxlength="5" data-bq-min value="'+D.min+'" aria-describedby="bqm"></label><p id="bqm">'+oq(D.min)+'</p><div class="bq-t">'+saqT()+'</div></section>'}
function saqT(){var t=ozgar()?'<button class="btn" data-bq-sa'+(band?' disabled':'')+'>'+(band?'Saqlanyapti':A.yoq?'Saqlash':'Sovrinlarni yoqish')+'</button>':'<p>Saqlangan.</p>';return t+(A.yoq&&!band?'<button class="link" data-bq-of>O\'chirib qo\'yish</button>':'')}
function hamyon(){var b=H.balans,k=jami(D.S),w=kutgan().reduce(function(a,q){return a+(q.h==='noaniq'||q.h==='yuborilmoqda'?0:q.stars)},0),z=Math.max(k,w);
 return '<section class="bq-b">'+SG.banka(b,z)+'<div><h2>'+(b===null?'Balans ko\'rinmadi':p2(b)+' Stars')+'</h2><p>'+(b===null?'Telegram javob bermadi. Birozdan keyin sahifani qayta oching.':'Drop AI botining balansi. '+(w?'Kutayotgan g\'oliblarga '+p2(w)+' Stars kerak'+(b<w?', hozircha yetmaydi.':'.'):'Bir haftaga '+p2(k)+' Stars ketadi'+(b<k?', hozircha yetmaydi.':'.')))+'</p><button class="btn two" data-bq-to>To\'ldirish</button></div></section>'}
function shu(){var l=A.hozir,q=0,s='';l.forEach(function(r){if(!q&&r.p<A.min){q=1;s+=chiziq()}s+='<li class="lp-r'+(r.o<4&&r.p>=A.min?' uch':'')+'"><span class="lp-o">'+r.o+'</span><span class="lp-n"><b>'+esc(r.n||'Kitobxon')+'</b>'+(r.tg?'':'<small>Telegrami ulanmagan</small>')+'</span><span class="lp-b">'+p2(r.p)+'</span></li>'});if(l.length&&!q)s+=chiziq();
 function chiziq(){return '<li class="bq-c">Sovg\'a '+p2(A.min)+' balldan beriladi</li>'}
 return '<section class="bq-h"><h2>Shu hafta oldinda</h2>'+daftar(l.length?'<ol class="lp-l">'+s+'</ol>':'<div class="lp-e"><p>Bu hafta hali hech kim ball olmadi.</p></div>','c')+'</section>'}
function ich(){if(!K.user())return xabar('Bu sahifani ochish uchun hisobingizga kiring.','<a class="btn" href="#hisob">Hisobga kirish</a>');
 if(er)return er==='admin'?xabar('Bu sahifa faqat kutubxona egasiga ochiladi.','<a class="btn" href="#liga">Ligaga o\'tish</a>'):er==='yoq'?xabar('Sovrinlar bazada hali ochilmagan.'):xabar('Ma\'lumot kelmadi. Internetni tekshiring.','<button class="btn two" data-again>Qayta urinish</button>');
 if(!A||!H||!D)return xabar('Panel ochilmoqda.');var h=haftalar();
 return '<p class="lead bq-l">'+(A.yoq?'Yoniq. '+kun(A.tugash,-1)+', yarim tunda hisob yopiladi va g\'oliblar shu yerga chiqadi. Siz tasdiqlamaguncha sovg\'a ketmaydi.':'Hozir o\'chiq, kitobxonlar sovrinlarni ko\'rmaydi. Yoqsangiz, shu haftaning o\'zi hisobga kiradi.')+'</p><div class="bq-1">'+h.y+shu()+h.e+'</div><div class="bq-2">'+sozla()+hamyon()+'</div>'}
function xabar(s,b){return '<div class="bq-x">'+daftar('<div class="lp-e"><p>'+s+'</p>'+(b||'')+'</div>')+'</div>'}
function html(){return '<div class="lp bq"><div class="wrap"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Haftalik sovrinlar</h1><div class="bq-w">'+ich()+'</div></div></div>'}

/* ---- oyna: tasdiqlash, sovg'a tanlash, to'ldirish ---- */
function och(x){if(o)return;O=x;qayt=document.activeElement;o=document.createElement('dialog');o.className='oy bq-o';o.setAttribute('aria-labelledby','bqh');document.body.appendChild(o);o.addEventListener('cancel',function(e){e.preventDefault();yop()});o.addEventListener('click',bos);o.addEventListener('submit',function(e){e.preventDefault();e.stopPropagation();O.ha&&O.ha()});
 chiz();if(o.showModal)try{o.showModal()}catch(e){o.setAttribute('open','')}else o.setAttribute('open','');document.documentElement.classList.add('oy-on');var h=o.querySelector('h2');if(h)h.focus({preventScroll:true})}
function chiz(){if(!o)return;o.innerHTML=(O.g?'<div class="oy-m">'+SG.html(O.g,O.s,'kt')+'</div>':'')+'<form class="oy-k'+(O.l?' ke':'')+'"><h2 id="bqh" tabindex="-1">'+O.t+'</h2>'+(O.m?'<p>'+O.m+'</p>':'')+(O.x||'')+(O.er?'<p class="er1" role="alert">'+O.er+'</p>':'')+(O.u?'<a class="btn" href="'+esc(O.u)+'" target="_blank" rel="noopener" data-tg-h>'+O.b+'</a>':O.b?'<button class="btn"'+(O.w?' disabled':'')+'>'+(O.w||O.b)+'</button>':'')+(O.w?'':'<div class="oy-o"><button type="button" class="link" data-yop>'+(O.y||'Bekor qilish')+'</button></div>')+'</form>';SG.boq(o);if(!o.contains(document.activeElement)||document.activeElement===o){var h=o.querySelector('h2');h&&h.focus({preventScroll:true})}}
function yop(){if(!o||O.w)return;var e=o;o=null;try{e.close&&e.open&&e.close()}catch(x){}e.remove();document.documentElement.classList.remove('oy-on');if(qayt&&qayt.isConnected)qayt.focus({preventScroll:true});qayt=null}
function bos(e){if(e.target===o){yop();return}var b=e.target.closest('button,a');if(!b)return;if(b.hasAttribute('data-yop'))yop();else if(b.hasAttribute('data-gg')&&!O.w)O.tan(b.getAttribute('data-gg'),+b.getAttribute('data-ss'));else if(b.hasAttribute('data-tg-h'))TGH(e,b)}
/* server bilan ish: natija kelguncha oyna qulflanadi */
function ish(b,w,f){O.w=w;O.er='';chiz();return K.sovFn(b,60000).then(function(r){O.w='';f(r||{})},function(){O.w='';f({h:b.action==='yubor'?'uzildi':'net'})})}
function top(i){return A.golib.filter(function(w){return w.id===i})[0]}
function yuborO(i){var w=top(i);if(!w)return;och({g:w.g,s:w.stars,t:esc(w.n||'Kitobxon')+'ga yuborilsinmi?',m:w.stars+' Stars bot balansidan ketadi. Yuborilgan sovg\'ani qaytarib bo\'lmaydi.',b:'Ha, yuborilsin',ha:function(){if(O.w)return;
 ish({action:'yubor',id:i},'Yuborilyapti',function(r){if(r.ok){TV.p('gul');O={g:w.g,s:w.stars,t:'Sovg\'a yuborildi',m:esc(w.n||'Kitobxon')+' uni Telegramida ko\'radi.',y:'Yopish'}}
  else if(r.h==='noaniq'||r.h==='uzildi')O={g:w.g,s:w.stars,t:'Javob kelmadi',m:'Sovg\'a yetib borgan bo\'lishi ham mumkin, shuning uchun qayta yubormang. Ikki daqiqadan keyin ro\'yxatdagi «Tekshirish» tugmasini bosing.',y:'Tushunarli'};
  else{O.er=javob(r);if(r.h!=='telegram'){O.b='';O.ha=null;O.y='Yopish'}}chiz();go(1)})}})}
function tekshir(i,b){b.disabled=true;b.textContent='Tekshirilyapti';K.sovFn({action:'tekshir',id:i},60000).catch(function(){return{h:'net'}}).then(function(r){toast(r.ok?r.h==='yuborildi'?'Sovg\'a yetib borgan.':'Sovg\'a ketmagan, qayta yuborish mumkin.':r.h==='noaniq'?'Hali aniqlanmadi. Keyinroq yana tekshiring.':javob(r));go(1)})}
function otkaz(i,q){K.sovOt(i,q).then(function(){if(q)toast('O\'tkazib yuborildi. Istasangiz, qaytarasiz.');go(1)},function(){toast('Bajarilmadi. Internetni tekshiring.')})}
/* sovg'a tanlash: Telegram hozir sotayotganlarining hammasi, narxi bo'yicha */
function tanla(i,id){var l=H.gifts;if(!l||!l.length){toast('Sovg\'alar ro\'yxati Telegramdan kelmadi. Birozdan keyin qayta oching.');return}
 var c=id?'':D.S[i].g;och({l:1,t:id?'Boshqa sovg\'a tanlang':(i+1)+'-o\'ringa qaysi sovg\'a?',y:'Yopish',x:'<div class="bq-gg">'+l.map(function(g){return '<button type="button" data-gg="'+esc(g.g)+'" data-ss="'+g.stars+'"'+(g.g===c?' aria-current="true"':'')+'>'+SG.html(g.g,g.stars)+'<b>'+(SG.nom(g.g)||'Yangi sovg\'a')+'</b><small>'+g.stars+' Stars</small>'+(g.qoldi?'<small>'+p2(g.qoldi)+' ta qoldi</small>':'')+'</button>'}).join('')+'</div>',
  tan:function(g,s){if(id){ish({action:'almash',id:id,g:g},'...',function(r){if(r.ok){yop();go(1)}else{O.er=javob(r);chiz()}});return}D.S[i]={g:g,stars:s};TV.p('kitob');yop();re()}})}
function saqla(){if(band)return;if(!D.min||D.S.some(function(q){return !q.g})){toast(javob({h:'sozlama'}));return}var y=A.yoq;
 function b(f){band=1;if(!o)re();return K.sovFn({action:'saqla',yoq:true,min:D.min,g:D.S.map(function(q){return q.g})},60000).catch(function(){return{h:'net'}}).then(function(r){band=0;if(r.ok){A.yoq=true;K.sovrin(1)}f(r)})}
 if(y){b(function(r){toast(r.ok?'Saqlandi. Ligada ham yangilandi.':javob(r));if(r.ok){D=null;go(1)}else re()});return}
 och({g:D.S[0].g,s:D.S[0].stars,t:'Sovrinlar yoqilsinmi?',m:'Kitobxonlar ligada shu uch sovg\'ani va eng kam '+p2(D.min)+' ballni ko\'radi. Har hafta '+p2(jami(D.S))+' Stars kerak bo\'ladi.',b:'Ha, yoqilsin',ha:function(){if(O.w)return;O.w='Yoqilyapti';O.er='';chiz();b(function(r){O.w='';if(r.ok){yop();toast('Sovrinlar yoqildi.');D=null;go(1)}else{O.er=javob(r);chiz()}})}})}
function ochir(){och({t:'O\'chirib qo\'yilsinmi?',m:'Kitobxonlar sovrinlarni ko\'rmay qoladi va shu hafta g\'olib aniqlanmaydi. Oldingi haftalarning g\'oliblari ro\'yxatda qoladi.',b:'Ha, o\'chirilsin',ha:function(){if(O.w)return;ish({action:'saqla',yoq:false},'O\'chirilyapti',function(r){if(r.ok){yop();K.sovrin(1);go(1)}else{O.er=javob(r);chiz()}})}})}
function toldir(){var k=jami(D.S),b=H.balans||0,n=Math.max(15,b<k?k-b:k);och({t:'Balansni to\'ldirish',m:'Stars Telegram hisobingizdan Drop AI botiga o\'tadi. Birinchi safar ozroq, masalan 15 Stars bilan sinab ko\'ring: yangi tushgan Starsni bot darhol ishlata olishi Telegram qoidasida aniq yozilmagan.',x:'<label class="bq-m"><input inputmode="numeric" maxlength="5" name="n" value="'+n+'" aria-label="Necha Stars"><span>Stars</span></label>',b:'Davom etish',ha:function(){if(O.w)return;var v=+o.querySelector('[name=n]').value.replace(/\D/g,'');if(!(v>=1&&v<=10000)){O.er='1 dan 10 000 gacha son yozing.';chiz();return}O.x='';
 ish({action:'toldir',stars:v},'Tayyorlanyapti',function(r){if(r.ok&&/^https:\/\/t\.me\//.test(r.url||'')){O={t:p2(v)+' Stars',m:'To\'lovni Telegramda o\'zingiz tasdiqlaysiz. Qaytganingizda balans yangilanadi.',u:r.url,b:'Telegramda to\'lash',y:'Yopish'};at=0}else{O.er=javob(r);O.b='';O.ha=null;O.y='Yopish'}chiz()})}})}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&cur==='boshqaruv'&&A&&at===0)go(1)});
/* saytda yo'q sovg'a animatsiyasi Telegramdan bittalab olib kelinadi */
var nav0=Promise.resolve();SG.manba=function(g){return K.sovga(g).then(function(r){if(r||cur!=='boshqaruv')return r;return nav0=nav0.catch(function(){}).then(function(){return K.sovFn({action:'rasm',g:g},45000)}).then(function(x){return x&&x.ok?K.sovga(g):null})})};
return{html:html,go:function(){go()},fresh:function(){A=H=D=null;er='';at=0;if(o){O.w='';yop()}},
 kir:function(e){D.min=+e.value.replace(/\D/g,'')||0;if(D.min>20000)D.min=0;var p=document.getElementById('bqm');p.textContent=oq(D.min);m.querySelector('.bq-s .bq-t').innerHTML=saqT()},
 bos:function(b){var i;if((i=b.getAttribute('data-bq'))!==null)tanla(+i);else if(i=b.getAttribute('data-bq-yu'))yuborO(i);else if(i=b.getAttribute('data-bq-ot'))otkaz(i,true);else if(i=b.getAttribute('data-bq-qa'))otkaz(i,false);else if(i=b.getAttribute('data-bq-te'))tekshir(i,b);else if(i=b.getAttribute('data-bq-al'))tanla(0,i);else if(b.hasAttribute('data-bq-sa'))saqla();else if(b.hasAttribute('data-bq-of'))ochir();else if(b.hasAttribute('data-bq-to'))toldir();else return false;return true}}})();
/* Telegram havolasi: Telegram ichida o'z oynasida ochiladi */
function TGH(e,a){var W=window.Telegram&&window.Telegram.WebApp;if(W&&W.openTelegramLink&&document.documentElement.classList.contains('in-tg')){e.preventDefault();W.openTelegramLink(a.href)}}
