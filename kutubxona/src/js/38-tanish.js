/* Tanishuv oynasi: hisob ochilgach mushuk kitobxon kartasining ustiga chiqib, avval ismni, keyin yigit yoki qizligini so'raydi.
   Javob profil dunyosini tanlaydi (35-hisob.js dagi og()). Eski hisoblar ham bir marta ko'radi: hisob sahifasini ochganda.
   «Keyinroq» desa shu kirishda qayta chiqmaydi, profilda eslatma qatori qoladi. Oyna sahifadan tashqarida, <dialog> ichida turadi. */
var OY=(function(){
var e=null,q=0,ism='',band=0,xato='',qayt=null,SK='kx-tanish',so=0;
function toza(s){return String(s||'').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,40)}
function shu(){try{return sessionStorage.getItem(SK)===K.user().id}catch(x){return false}}
/* yangi: hozirgina kirdi. Avval hisobning o'zidan so'raladi, internet bo'lmasa oyna chiqmaydi */
function qara(yangi){var u=K.user();if(!u||e||so||K.jins()||!yangi&&shu())return;so=1;K.men().then(function(){so=0;if(!K.user()||K.user().id!==u.id||e)return;if(K.jins()){if(cur==='hisob')calm();return}if(yangi||cur==='hisob')och()},function(){so=0})}
function och(oz){if(e||!K.user()||XT.bor()||CQ.bor())return;ism=toza(K.name());q=1;band=0;xato='';qayt=document.activeElement;
 e=document.createElement('dialog');e.className='oy';e.setAttribute('aria-labelledby','oyh');e.innerHTML='<div class="oy-m"><button class="kb" type="button" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div><div class="oy-k"></div>';
 document.body.appendChild(e);e.addEventListener('cancel',function(x){x.preventDefault();keyin()});e.addEventListener('click',bos);e.addEventListener('submit',function(x){x.preventDefault();x.stopPropagation();davom()});
 chiz(oz);if(e.showModal)try{e.showModal()}catch(x){e.setAttribute('open','')}else e.setAttribute('open','');document.documentElement.classList.add('oy-on');bind('idle');TV.p('varaq');fok()}
function fok(){var f=e&&e.querySelector(q===1?'input':'h2');if(!f)return;if(q===1&&ism&&!matchMedia('(hover:hover)').matches)f=e.querySelector('h2');f.focus({preventScroll:true})}
function chiz(){var j=K.jins(),h='<svg class="oy-h" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="12" cy="12" r="9" fill="none" stroke-width="2.600" style="stroke:var(--brass)"/></svg>',s=xato?'<p class="er1" role="alert">'+esc(xato)+'</p>':'';
 e.querySelector('.oy-k').innerHTML=h+(q===1?
  '<form><h2 id="oyh" tabindex="-1">'+(j?'Ismingiz qanday yozilsin?':'Ismingiz nima?')+'</h2><p>Profilingiz uchun kerak: kartangizda va ligada shu ism turadi.</p><input name="ism" value="'+esc(ism)+'" maxlength="40" autocomplete="given-name" autocapitalize="words" spellcheck="false" enterkeyhint="next" aria-label="Ismingiz" required>'+s+'<button class="btn">Davom etish</button></form>':
  '<h2 id="oyh" tabindex="-1">'+esc(ism)+', yigitmisiz yoki qiz?</h2><p>Profilingiz shunga qarab bezatiladi. Javobingiz boshqalarga ko\'rinmaydi.</p>'+s+'<div class="oy-t'+(band?' bz':'')+'"><button type="button" data-j="o"'+(j==='o'?' aria-current="true"':'')+'><span>'+OG.samolyot()+'</span><b>Yigit</b></button><button type="button" data-j="q"'+(j==='q'?' aria-current="true"':'')+'><span>'+HB.koza()+'</span><b>Qiz</b></button></div>')+
  '<div class="oy-o">'+(q===2?'<button type="button" class="link" data-oq="1">Ismni o\'zgartirish</button>':'')+'<button type="button" class="link" data-oq="0">'+(j?'Yopish':'Keyinroq')+'</button></div>'}
function davom(){var i=e.querySelector('input'),n=toza(i.value);if(n.replace(/[^\p{L}]/gu,'').length<2){xato='Ismingizni harflar bilan yozing.';ism=n;chiz();fok();return}ism=n;xato='';q=2;chiz();fok();TV.p('varaq')}
function bos(x){var b=x.target.closest('button');if(x.target.closest('[data-cat]')){x.stopPropagation();poke(x);return}if(!b||!e)return;
 if(b.hasAttribute('data-oq')){if(b.getAttribute('data-oq')==='1'){q=1;xato='';chiz();fok()}else keyin()}else if(b.hasAttribute('data-j')&&!band)saqla(b.getAttribute('data-j'),b)}
function saqla(j,b){band=1;xato='';e.querySelector('.oy-t').classList.add('bz');b.classList.add('ol');b.setAttribute('aria-current','true');TV.p('muhr');var o=e;
 K.tanish(ism,j).then(function(){if(e===o)yop();LP.fresh();HB.yangi();if(cur==='hisob'){draw();window.scrollTo(0,0)}toast(ism+', profilingiz tayyor.')},function(y){band=0;if(e!==o)return;xato=y&&y.status===401?'Hisobingizga qaytadan kiring.':'Saqlanmadi. Internetni tekshirib, yana bosing.';chiz();fok()})}
function keyin(){if(band)return;try{sessionStorage.setItem(SK,K.user().id)}catch(x){}yop()}
function yop(){if(!e)return;var o=e;e=null;band=0;hush();try{o.close&&o.open&&o.close()}catch(x){}o.remove();document.documentElement.classList.remove('oy-on');bind('idle');if(qayt&&qayt.isConnected)qayt.focus({preventScroll:true});qayt=null;XT.yur()}
return{qara:qara,och:och,yop:yop,bor:function(){return !!e}}})();
