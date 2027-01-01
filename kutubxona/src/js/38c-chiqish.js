/* Hisobdan chiqish: bir bosishda chiqib ketilmaydi. Mushukli oyna ikki marta so'raydi: avval chiqsa nima ko'rinmay qolishini,
   keyin nimalar saqlanib turishini va qaytish yo'lini aytadi. Yopilsa yoki «Qolaman» bosilsa, hisob ochiq qoladi.
   Chiqishdan oldin oxirgi o'qilganlar bazaga jo'natiladi: internet bo'lmasa ogohlantiriladi, chiqish shundan keyin ham o'z ixtiyorida. */
var CQ=(function(){
var e=null,q=0,t0=0,band=0,xato='',qayt=null;
function och(){if(e||!K.user()||OY.bor()||XT.bor())return;q=1;band=0;xato='';qayt=document.activeElement;
 e=document.createElement('dialog');e.className='oy cq';e.setAttribute('aria-labelledby','cqh');e.innerHTML='<div class="oy-m"><button class="kb" type="button" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div><div class="oy-k"></div>';
 document.body.appendChild(e);e.addEventListener('cancel',function(x){x.preventDefault();yop()});e.addEventListener('click',bos);
 chiz();if(e.showModal)try{e.showModal()}catch(x){e.setAttribute('open','')}else e.setAttribute('open','');document.documentElement.classList.add('oy-on');bind('idle');fok()}
function fok(){var h=e&&e.querySelector('h2');if(h)h.focus({preventScroll:true});t0=Date.now()}
/* hisob qaysi yo'l bilan ochilgan bo'lsa, qaytish ham shu yo'l bilan aytiladi */
function yol(){var u=K.user()||{},a=u.app_metadata||{},m=u.email||'',p=[a.provider].concat(a.providers||[]);
 if(document.documentElement.classList.contains('in-tg')&&String(K.ls('kutubxona-tg','')).split(':')[1]===u.id)return'Bookshelf\'ni Telegramdan qayta ochsangiz, hisobingizga o\'zi kiradi.';
 if(/@tg\./.test(m))return'Qaytish uchun yana Telegram orqali kirasiz.';
 if(p.indexOf('google')>=0)return'Qaytish uchun yana Google orqali kirasiz'+(m?': <b>'+esc(m)+'</b>':'.');
 return m?'Qaytish uchun parolingiz va shu email kerak bo\'ladi: <b>'+esc(m)+'</b>':'Qaytish uchun yana shu hisobingiz bilan kirasiz.'}
function chiz(){var s=xato?'<p class="er1" role="alert">'+xato+'</p>':'';
 e.querySelector('.oy-k').innerHTML='<svg class="oy-h" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="12" cy="12" r="9" fill="none" stroke-width="2.600" style="stroke:var(--brass)"/></svg>'+(q===1?
  '<h2 id="cqh" tabindex="-1">Hisobdan chiqasizmi?</h2><p>Chiqsangiz, tokchangiz va ligadagi o\'rningiz bu qurilmada ko\'rinmaydi'+(K.isPro()?', kitoblarning faqat bepul boblari ochiladi.':'.')+'</p><button type="button" class="btn" data-cq="qol">Yo\'q, qolaman</button><button type="button" class="btn two" data-cq="ikki">Ha, chiqmoqchiman</button>':
  '<h2 id="cqh" tabindex="-1">Rostdan ham chiqmoqchimisiz?</h2><p>O\'qigan boblaringiz, so\'zlaringiz va ballaringiz hisobingizda saqlanib turadi.</p><p>'+yol()+'</p>'+s+'<button type="button" class="btn" data-cq="qol"'+(band?' disabled':'')+'>Hisobda qolaman</button><button type="button" class="btn two" data-cq="ha"'+(band?' disabled':'')+'>'+(band?'Saqlanmoqda':xato?'Baribir chiqish':'Hisobdan chiqish')+'</button>')}
function bos(x){if(x.target.closest('[data-cat]')){x.stopPropagation();poke(x);return}var b=x.target.closest('[data-cq]'),v=b&&b.getAttribute('data-cq');if(!b||!e||band)return;
 if(v==='qol'){yop();return}
 /* ketma-ket ikki bosish ikkinchi savolni o'tkazib yubormasin */
 if(Date.now()-t0<450)return;
 if(v==='ikki'){q=2;chiz();fok();TV.p('varaq');return}
 if(xato){chiq();return}
 var o=e;band=1;chiz();K.saqla().then(function(r){band=0;if(e!==o)return;if(r){chiq();return}xato='Oxirgi o\'qiganlaringiz hali saqlanmadi. Internetni yoqib, qayta urinib ko\'ring. Hozir chiqsangiz, ular yo\'qoladi.';chiz();fok()})}
function chiq(){yop();OY.yop();XT.yop();K.out();TV.p('eshik');draw();window.scrollTo(0,0);toast('Hisobdan chiqdingiz.')}
function yop(){if(!e||band)return;var o=e;e=null;hush();try{o.close&&o.open&&o.close()}catch(x){}o.remove();document.documentElement.classList.remove('oy-on');bind('idle');if(qayt&&qayt.isConnected)qayt.focus({preventScroll:true});qayt=null}
return{och:och,yop:yop,bor:function(){return !!e}}})();
