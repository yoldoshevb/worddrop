/* Kitob so'rash (#sorov). Kitobxon o'z so'zi bilan yozadi, serverdagi AI (lit-sorov) haqiqiy asarni topadi.
   Hammaga ko'rinadigan ro'yxat yotqizilgan kitoblar ustuni: eng ko'p so'ralgani tepada, ustida mushuk. Kitob bosilsa, «men ham xohlayman».
   Kim so'ragani va yozgan matni serverda saqlanmaydi va hech kimga ko'rinmaydi */
var KSR=(function(){
var LS='kutubxona-sorov',KUT='kutubxona-sorov-kut',D=K.ls(LS,null),q='',H='',band=0,xt=0,olingan=0,yon=0,kop=0;
var BEL='<svg viewBox="0 0 34 34" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="17" cy="17" r="14.500"/><path class="nk-q" d="M17 10.500V23.500M10.500 17H23.500"/><path class="nk-h" d="M10 17.500L15 22.500L24.500 12"/></svg>';
var KRON='<svg viewBox="0 0 34 40" aria-hidden="true"><path d="M4 2H31C31 11 26 15 19 18C13 21 12 27 12 37H4Z"/><path class="nk-o" d="M8 6V33"/></svg>';
function K0(){return K.ls(KUT,null)||{}}
function kut(o){K.lsSet(KUT,o?Object.assign(o,{t:Date.now()}):null)}
function nomi(w){return '«'+esc(w.t)+'»'}
/* yotgan kitob: rangi, kengligi va surilgani id'dan chiqadi, shuning uchun joyi o'zgarsa ham o'zi o'zgarmaydi */
function kitob(w,x){var r=(w.id*7919)%97;return '<li'+(yon===w.id?' class="nk-y"':'')+'><button class="nk-k nk-z'+w.id%3+'" type="button" data-ks="'+w.id+'"'+(x||'')+' aria-pressed="'+!!w.men+'" style="--c:var(--k'+(w.id*5%7)+');--l:'+r%17+'px;--r:'+(r*5)%13+'px;--h:'+(62+r%4*4)+'px" aria-label="'+esc(w.t)+(w.a?', '+esc(w.a):'')+'. '+w.n+' kishi so\'ragan. Men ham xohlayman"><span class="nk-n"><b>'+esc(w.t)+'</b>'+(w.a?'<i>'+esc(w.a)+'</i>':'')+'</span><span class="nk-s"><b>'+w.n+'</b>kishi</span>'+BEL+'</button></li>'}
function ustun(l){return '<ol class="nk-l">'+l.map(function(w){return kitob(w)}).join('')+'</ol>'}
function royxat(){var l=D&&D.list;if(!l)return '<p class="nk-b0">'+(xt?'Ro\'yxat hozir ochilmadi. <button class="link" data-ksq>Qayta ochish</button>':'Ro\'yxat ochilyapti…')+'</p>';
 var n=kop?200:12;return '<div class="nk-m"><button class="kb" data-cat aria-label="Mushuk">'+kat()+'</button></div>'+(l.length?ustun(l.slice(0,n)):'')}
function izoh(){return D&&!(D.list||[]).length?'Hali hech kim so\'ramagan. Birinchi kitobni siz yozing.':'Sizga ham kerak bo\'lsa, kitobni bosing.'}
function ost(){var l=D&&D.list||[];return (l.length>12&&!kop?'<button class="btn two" data-ksk>Yana '+(l.length-12)+' ta kitob</button>':'')+
 '<p>Eng ko\'p so\'ralganini birinchi ko\'rib chiqamiz. Mualliflik huquqi yopiq kitoblarni qo\'sha olmasligimiz mumkin.</p>'+admin()}
/* faqat adminga: hamma yozuv, sababi va bitta amal */
var SB={din:'diniy, hech kimga ko\'rinmaydi',tekshir:'AI tanimagan nom',admin:'siz olib tashlagansiz'};
function admin(){if(!D||!D.admin)return'';var y=D.yopiq||[];return '<details class="nk-a"'+(olingan?' open':'')+'><summary>Boshqarish: faqat sizga ko\'rinadi'+(y.length?', yashirin '+y.length+' ta':'')+'</summary>'+y.concat(D.list).map(function(w){return '<div><span><b>'+esc(w.t)+'</b>'+[esc(w.a),w.n+' kishi',w.y?SB[w.y]:''].filter(Boolean).join(', ')+'</span>'+(w.y==='din'?'':'<button class="link" data-ksa="'+w.id+'" data-on="'+(w.y?0:1)+'">'+(w.y?'Ro\'yxatga chiqarish':'Olib tashlash')+'</button>')+'</div>'}).join('')+'</details>'}
function html(){return '<div class="lp nk"><div class="wrap nk-w"><div class="nk-c"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Qaysi kitobni qo\'shaylik?</h1><p class="lead">Nomini yozing. Esingizda bo\'lmasa, nima haqida ekanini ayting.</p>'+
 '<form class="nk-f" data-ksf><textarea id="ksq" rows="2" maxlength="300" enterkeyhint="send" autocomplete="off" aria-label="Qaysi kitobni qo\'shaylik" placeholder="Masalan: tulki bilan do\'stlashgan kichkina bola haqidagi kitob">'+esc(q)+'</textarea><button class="btn">So\'rash</button></form><div id="ksr" aria-live="polite">'+H+'</div></div>'+
 '<div class="nk-u"><h2>Eng ko\'p so\'ralganlar</h2><p class="nk-i" id="ksi">'+izoh()+'</p><div id="ksl">'+royxat()+'</div></div><div class="nk-p" id="kso">'+ost()+'</div></div></div>'}
/* bosh sahifadagi javon: eng ko'p so'ralgan uchta kitob */
function uy(){return '<section class="nk nk-uy"><div class="head"><h2><a href="#sorov" style="text-decoration:none">Qaysi kitobni qo\'shaylik?</a></h2></div><div id="ksu">'+uyi()+'</div><a class="btn two" href="#sorov">Kitob so\'rash</a></section>'}
function uyi(){var l=D&&D.list||[];return (l.length?ustun(l.slice(0,3)):'<p>Kutubxonada yo\'q kitobni so\'rang. Eng ko\'p so\'ralganini birinchi ko\'rib chiqamiz.</p>')+'<div class="nk-t">'+KRON+KRON+'</div>'}
function $(i){return document.getElementById(i)}
function chiz(){if($('ksl')){$('ksl').innerHTML=royxat();$('kso').innerHTML=ost();$('ksi').innerHTML=izoh();bind('idle')}if($('ksu'))$('ksu').innerHTML=uyi()}
function ol(){return K.rpc('wd_lit_wish_list').then(function(r){if(!r||!Array.isArray(r.list))throw 0;xt=0;D=r;K.lsSet(LS,{list:r.list.slice(0,40)});chiz()}).catch(function(){xt=1;if(!D)chiz()})}
function javob(h){H=h;var e=$('ksr');if(e)e.innerHTML=h}
var MT={din:'Diniy kitoblar bu ro\'yxatda ko\'rsatilmaydi. So\'rovingizni faqat biz ko\'ramiz.',tekshir:'Bu kitobni hali taniy olmadik. Tekshirib ko\'ramiz, topilsa ro\'yxatga chiqadi.',admin:'Bu kitobni ro\'yxatga qo\'sha olmaymiz.',yoq:'Yozganingizdan kitobni topa olmadik. Muallifini yoki voqeasini ham qo\'shib ko\'ring.',
 toldi:'Siz 60 ta kitob so\'ragansiz. Yangisini qo\'shish uchun eskilaridan birini qaytarib oling.',limit:'Bugun 10 marta so\'radingiz. Ertaga yana yozishingiz mumkin.',band:'Bugun so\'rovlar juda ko\'p tushdi. Ertaga yana yozib ko\'ring.',ai:'Hozir qidira olmadik. Birozdan keyin yana bosib ko\'ring.'};
function gap(r){if(r.k==='qoshildi')return '<p><b>'+nomi(r)+'</b> '+(r.yangi===false?'ro\'yxatda bor, uni avval ham so\'ragansiz.':r.n>1?'ro\'yxatda bor ekan. Endi uni '+r.n+' kishi so\'ragan.':'ro\'yxatga qo\'shildi.')+(r.yangi===false?'':' <button class="link" type="button" data-ksb="'+r.id+'">Bu kitob emasdi</button>')+'</p>';
 if(r.k==='bor'){var b=by[r.work];return '<p>Bu kitob kutubxonamizda bor.</p>'+(b?'<div class="list">'+item(b)+'</div>':'')}return '<p>'+(MT[r.k==='limit'?'toldi':r.k]||MT.yoq)+'</p>'}
function natija(j){if(j.why){javob('<p>'+(MT[j.why]||MT.ai)+'</p>');return}
 var r=j.r||[],t=j.tanla||[],h=r.map(gap).join('');
 if(t.length)h+='<p>'+(t.length>1?'Qaysi birini aytdingiz?':'Shu kitobni aytdingizmi?')+'</p><div class="nk-v">'+t.map(function(w,i){return '<button type="button" class="nk-k" data-kst="'+i+'" data-ask="'+j.ask+'" style="--c:var(--k'+(i*2+1)+');--l:0px;--r:0px"><span class="nk-n"><b>'+esc(w.t)+'</b><i>'+[esc(w.a),w.o&&esc(w.o)].filter(Boolean).join(', ')+'</i></span></button>'}).join('')+'</div><button type="button" class="link" data-ksn>Hech qaysisi</button>';
 if(!h)h='<p>'+MT.yoq+'</p>';var a=r.filter(function(x){return x.k==='qoshildi'});
 if(r.length&&!t.length){q='';if($('ksq'))$('ksq').value=''}
 javob(h);if(a.length)korsat(a[0].id)}
/* ro'yxat yangilanadi, qo'shilgan kitob ustunda bir sakrab o'zini ko'rsatadi */
function korsat(i){TV.p('kitob');yon=i;var o=(D&&D.list||[]).map(function(w){return w.id}).indexOf(i);if(o>=12)kop=1;ol().then(function(){yon=0})}
function kir(){aft='sorov';location.hash='#hisob'}
function yubor(){q=($('ksq')?$('ksq').value:q).trim();if(band)return;if(q.length<2){if($('ksq'))$('ksq').focus();return}
 var n=norm(q),b=B.filter(function(x){return norm(x.t)===n||norm(x.e)===n})[0];if(b){natija({r:[{k:'bor',work:b.i}]});return}
 if(!K.user()){kut({q:q});kir();return}
 kut(null);band=1;var f=document.querySelector('[data-ksf] .btn');if(f){f.disabled=true;f.textContent='Izlayapmiz…'}javob('');
 K.fn('lit-sorov',{q:q},{need:1,wait:60000}).then(function(j){return j&&(j.r||j.why)?j:{why:'ai'}},function(e){return e&&e.status===401?null:{why:'ai'}}).then(function(j){band=0;var f=document.querySelector('[data-ksf] .btn');if(f){f.disabled=false;f.textContent='So\'rash'}if(!j){kut({q:q});kir();return}natija(j)})}
function ovoz(b){var i=+b.getAttribute('data-ks'),w=(D.list||[]).filter(function(x){return x.id===i})[0],on;if(!w||b.disabled)return;if(!K.user()){kut({v:i});kir();return}
 on=!w.men;w.men=on;w.n+=on?1:-1;b.setAttribute('aria-pressed',on);b.querySelector('.nk-s b').textContent=w.n;TV.p('olish');b.disabled=true;
 K.rpc('wd_lit_wish_vote',{p_id:i,p_on:on}).then(function(r){b.disabled=false;if(r&&r.limit){throw{limit:1}}if(r&&typeof r.n==='number'){w.n=r.n;w.men=r.men;b.querySelector('.nk-s b').textContent=r.n}},null).catch(function(e){b.disabled=false;w.men=!on;w.n+=on?-1:1;b.setAttribute('aria-pressed',!on);b.querySelector('.nk-s b').textContent=w.n;toast(e&&e.limit?MT.toldi:'Internet uzildi. Yana bosib ko\'ring.')})}
function bos(b){var v=function(k){return b.getAttribute(k)};
 if(v('data-ks')!==null)ovoz(b);
 else if(v('data-kst')!==null){[].forEach.call(document.querySelectorAll('[data-kst]'),function(x){x.disabled=true});K.rpc('wd_lit_wish_pick',{p_ask:+v('data-ask'),p_n:+v('data-kst')}).then(function(r){natija({r:[r]})},function(){natija({why:'ai'})})}
 else if(v('data-ksn')!==null){javob('<p>'+MT.yoq+'</p>');if($('ksq'))$('ksq').focus()}
 else if(v('data-ksb')!==null){b.disabled=true;K.rpc('wd_lit_wish_vote',{p_id:+v('data-ksb'),p_on:false}).then(function(){javob('<p>Ro\'yxatdan qaytarib oldik. Boshqacharoq yozib ko\'ring.</p>');if($('ksq'))$('ksq').focus();ol()},function(){b.disabled=false;toast('Internet uzildi. Yana bosib ko\'ring.')})}
 else if(v('data-ksk')!==null){kop=1;chiz()}
 else if(v('data-ksq')!==null){xt=0;chiz();ol()}
 else if(v('data-ksa')!==null){olingan=1;b.disabled=true;K.rpc('wd_lit_wish_hide',{p_id:+v('data-ksa'),p_on:v('data-on')==='1'}).then(ol,function(){b.disabled=false;toast('Bo\'lmadi. Yana bosib ko\'ring.')})}
 else return false;return true}
/* kirishdan oldin boshlangan ish kirgach o'zi davom etadi (yarim soat ichida) */
function davom(){var k=K0();if(!K.user()||!k.t)return;kut(null);if(Date.now()-k.t>18e5)return;if(k.q){q=k.q;if($('ksq'))$('ksq').value=q;yubor()}else if(k.v)K.rpc('wd_lit_wish_vote',{p_id:k.v,p_on:true}).then(ol,function(){})}
function go(){ol();davom()}
m.addEventListener('submit',function(e){if(e.target.closest('[data-ksf]')){e.preventDefault();yubor()}});
m.addEventListener('keydown',function(e){if(e.target.id==='ksq'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();yubor()}});
return{html:html,uy:uy,go:go,ol:ol,bos:bos,kir:function(v){q=v},yoz:function(v){q=v.slice(0,300);H=''},ses:function(){if(cur==='sorov'){D=D&&{list:D.list};go()}else if(cur==='xona')ol()}}})();
