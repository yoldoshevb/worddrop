/* Kitobxonlar ligasi. Tepada kitobxonning uyi: avval faqat o'z xonasi va keyingisining bir chekkasi ko'rinadi, bosilsa uy to'liq ochiladi.
   Pastda reyting: ochiq daftar, har qatorda bitta kitobxon. Mushuk doim o'sha xonada o'tiradi, hech qayerdan tushmaydi */
var LP=(function(){
var d=null,er='',tab='hafta',at=0,who='',load=0,rw=-1,och=0,hT=0;
var RG=[['#E23B4E','#fff'],['#2F5FD0','#fff'],['#FFC94A','#2B1B3D'],['#2F8F86','#fff'],['#F07F96','#2B1B3D'],['#6F45C9','#fff'],['#F08A4B','#2B1B3D']];
function me(){return K.user()?K.user().id:''}
function get(){if(!me()||load)return;if(who!==me()){d=null;who=me();at=0}if(d&&Date.now()-at<6e4&&rw===LG.jami())return;load=1;er='';
 K.liga().then(function(r){load=0;d=r||{};at=Date.now();LG.ser(who,d.men);rw=LG.jami();re()},function(e){load=0;er=e&&(e.status===404||e.status===400)?'yoq':'net';re()})}
/* ball server javobida o'zgargan bo'lsagina uy qayta chiziladi */
function re(){var e=m.querySelector('.uy');if(!e||cur!=='liga')return;if(+e.getAttribute('data-p')!==LG.jami()){e.outerHTML=uy();m.querySelector('.lp .lead').innerHTML=holat();bind('idle');lay()}korsat(' yg')}
function royxat(){return d&&d[tab]||[]}
function holat(){var p=LG.jami(),D=LG.dar(p),k=LG.kerak(p),n=LG.L[D][0];return 'Siz '+n+'dasiz'+(k?'. Yana '+LG.son(k[1])+' ball bo\'lsa, zina bitadi va '+k[0]+' ochiladi. ':', bu eng yuqori xona. Jami '+LG.son(p)+' ball. ')+'<button class="lp-k" data-uy aria-expanded="'+!!och+'">'+yoz()+'</button>'}
function yoz(){return och?'Uyni yig\'ish':'Butun uyni ko\'rish'}
/* uy: rasm 390x612, mushuk uning ichida o'z xonasining polida */
function uy(){var p=LG.jami(),D=LG.dar(p),w=LG.oyna(D),x=LG.L[D][7],k=.3,f=function(n){return Math.round(n*1e3)/1e3+'%'};
 return '<div class="uy'+(och?' och':'')+(D===5?' eng':'')+'" data-uy data-p="'+p+'" style="--ot:'+f(-w[0]/LG.BA*100)+';--oh:'+w[1]+'"><div class="uy-i">'+LG.uy(p)+
  '<div class="lp-m" style="left:'+f((x-98*k)/3.9)+';top:'+f((LG.FL(D)-2-199*k)/LG.BA*100)+';width:'+f(194*k/3.9)+'"><button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div></div></div>'}
/* ochish va yig'ish: balandlik va siljish birga yuradi */
function uyBos(){var e=m.querySelector('.uy'),b=m.querySelector('.lp-k'),h=e.offsetHeight,H;och=och?0:1;e.style.height='';e.classList.toggle('och',!!och);H=e.offsetHeight;if(b){b.textContent=yoz();b.setAttribute('aria-expanded',!!och)}TV.p('kitob');
 if(RM||h===H)return;e.style.height=h+'px';void e.offsetHeight;e.classList.add('yur');e.style.height=H+'px';clearTimeout(hT);hT=setTimeout(function(){e.classList.remove('yur');e.style.height=''},560)}
/* daftarning bitta qatori */
function qat(r,i,la){var n=(r.n||'Kitobxon').trim(),c=HB.hs(n)%7,L=n.length;if(c===la.c)c=(c+3)%7;la.c=c;c=RG[c];
 return '<li class="lp-r'+(r.men?' men':'')+(r.o<4?' uch':'')+'" style="--i:'+Math.min(i,9)+'"><span class="lp-o">'+r.o+'</span><span class="lp-y" style="background:'+c[0]+';color:'+c[1]+'">'+(r.r&&/^data:image\/|^https:/.test(r.r)?'<img src="'+esc(r.r)+'" alt="">':'<i>'+esc(n.charAt(0).toUpperCase())+'</i>')+'</span><span class="lp-n'+(L>18?' u2':'')+'"><b>'+esc(n)+'</b>'+(r.men?' <em>Siz</em>':'')+'</span><span class="lp-b">'+LG.son(r.p)+'</span></li>'}
function gap(s,b){return daftar('<div class="lp-e"><p>'+s+'</p>'+(b||'')+'</div>')}
function daftar(s,c){return '<div class="lp-d'+(c||'')+'"><div>'+s+'</div><i aria-hidden="true"></i></div>'}
function davr(){return '<div class="lp-t" role="group" aria-label="Davr"'+(d&&K.user()?'':' hidden')+'>'+[['hafta','Bu hafta'],['umumiy','Umumiy']].map(function(q){return '<button data-lt="'+q[0]+'" aria-pressed="'+(tab===q[0])+'">'+q[1]+'</button>'}).join('')+'</div>'}
var QO='<p class="lp-q">Ball faqat haqiqatan o\'qilgan bob uchun yoziladi, uzun bob ko\'proq beradi. Haftalik daftar dushanba kuni yangi varaqdan boshlanadi.</p><p class="lp-q"><a class="link" href="#qoidalar">O\'qish va ball qoidalari</a></p>';
function reyting(c){var u=K.user(),la={};
 if(!u)return gap('Ligada qatnashish uchun hisobingiz bo\'lishi kerak. Hisobsiz o\'qiganlaringiz shu qurilmada turadi, kirganingizdan keyin ball bo\'lib qo\'shila boshlaydi.','<a class="btn" href="#hisob">Hisobga kirish</a>')+QO;
 if(!d)return er==='yoq'?gap('Umumiy reyting hali ochilmadi. Ballaringiz yig\'ilib turadi.'):er?gap('Reyting ochilmadi. Internetni tekshiring.','<button class="btn two" data-again>Qayta urinish</button>'):gap('Daftar ochilmoqda.');
 var l=royxat(),o='',uz=0;
 if(!l.length)return gap(tab==='hafta'?'Bu hafta hali hech kim ball olmadi. Birinchi qator sizniki bo\'lishi mumkin.':'Hali hech kim ball olmadi. Birinchi qator sizniki bo\'lishi mumkin.','<a class="btn" href="#xona">Kitob tanlash</a>')+QO;
 l.forEach(function(r,i){if(i&&r.o>l[i-1].o+1&&r.men&&!uz){uz=1;o+='<li class="lp-g" aria-hidden="true"></li>'}o+=qat(r,i,la)});
 return daftar('<ol class="lp-l">'+o+'</ol>',c)+(d.jami?'<p class="lp-q">'+LG.son(d.jami)+' ta ro\'yxatdan o\'tgan kitobxon, '+LG.son(d.qatnash||0)+' tasi ball to\'plagan.</p>':'')+QO}
/* faqat reyting almashadi, uy va mushuk joyida qoladi */
function korsat(c){var e=m.querySelector('.lp-bd'),t=m.querySelector('.lp-t');if(e)e.innerHTML=reyting(c);if(t)t.hidden=!(d&&K.user())}
function html(){if(cur!=='liga')och=0;return '<div class="lp"><div class="wrap lp-w"><div class="lp-h"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Kitobxonlar ligasi</h1><p class="lead">'+holat()+'</p></div>'+uy()+'<ol class="lp-v">'+LG.L.map(function(l,i){return '<li'+(i===LG.dar(LG.jami())?' aria-current="true"':'')+'>'+l[0]+': '+l[2]+', '+LG.son(l[1])+' balldan</li>'}).join('')+'</ol><div class="lp-u">'+davr()+'<div class="lp-bd">'+reyting()+'</div></div></div></div>'}
return{html:html,go:get,uy:uyBos,
 tab:function(t){if(t===tab)return;tab=t;[].forEach.call(m.querySelectorAll('.lp-t button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lt')===t)});korsat(' al')},fresh:function(){at=0}}})();
