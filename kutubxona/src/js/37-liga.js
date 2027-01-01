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
/* uy: rasm 390x684, mushuk uning ichida o'z xonasining polida */
function uy(){var p=LG.jami(),D=LG.dar(p),w=LG.oyna(D),x=LG.L[D][7],k=.3,f=function(n){return Math.round(n*1e3)/1e3+'%'};
 return '<div class="uy'+(och?' och':'')+(D===5?' eng':'')+'" data-uy data-p="'+p+'" style="--ot:'+f(-w[0]/LG.BA*100)+';--oh:'+w[1]+'"><div class="uy-i">'+LG.uy(p)+
  '<div class="lp-m" style="left:'+f((x-98*k)/3.9)+';top:'+f((LG.FL(D)-2-199*k)/LG.BA*100)+';width:'+f(194*k/3.9)+'"><button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div></div></div>'}
/* ochish va yig'ish: balandlik va siljish birga yuradi */
function uyBos(){var e=m.querySelector('.uy'),b=m.querySelector('.lp-k'),h=e.offsetHeight,H;och=och?0:1;e.style.height='';e.classList.toggle('och',!!och);H=e.offsetHeight;if(b){b.textContent=yoz();b.setAttribute('aria-expanded',!!och)}TV.p('eshik',.8);
 if(RM||h===H)return;e.style.height=h+'px';void e.offsetHeight;e.classList.add('yur');e.style.height=H+'px';clearTimeout(hT);hT=setTimeout(function(){e.classList.remove('yur');e.style.height=''},560)}
/* daftarning bitta qatori */
function qat(r,i,la){var n=(r.n||'Kitobxon').trim(),c=HB.hs(n)%7,L=n.length;if(c===la.c)c=(c+3)%7;la.c=c;c=RG[c];
 return '<li class="lp-r'+(r.men?' men':'')+(r.o<4?' uch':'')+'" style="--i:'+Math.min(i,9)+'"><span class="lp-o">'+r.o+'</span><span class="lp-y" style="background:'+c[0]+';color:'+c[1]+'">'+(r.r&&/^data:image\/|^https:/.test(r.r)?'<img src="'+esc(r.r)+'" alt="">':'<i>'+esc(n.charAt(0).toUpperCase())+'</i>')+'</span><span class="lp-n'+(L>18?' u2':'')+'"><b>'+esc(n)+'</b>'+(r.men?' <em>Siz</em>':'')+'</span><span class="lp-b">'+LG.son(r.p)+'</span></li>'}
function gap(s,b){return daftar('<div class="lp-e"><p>'+s+'</p>'+(b||'')+'</div>')}
function daftar(s,c){return '<div class="lp-d'+(c||'')+'"><div>'+s+'</div><i aria-hidden="true"></i></div>'}
function davr(){return '<div class="lp-t" role="group" aria-label="Davr"'+(d&&K.user()?'':' hidden')+'>'+[['hafta','Bu hafta'],['umumiy','Umumiy']].map(function(q){return '<button data-lt="'+q[0]+'" aria-pressed="'+(tab===q[0])+'">'+q[1]+'</button>'}).join('')+'</div>'}
/* haftalik sovg'alar: tokchada uch sovg'a, tagida shu odamning o'ziga tegishli bitta gap. O'chiq bo'lsa hech narsa ko'rinmaydi */
var tgu='';
function ula(){return tgu?'<a class="btn" href="'+esc(tgu)+'" target="_blank" rel="noopener" data-tg-h>Telegramda ochish</a>':'<button class="btn two" data-tgu>Telegramni ulash</button>'}
function sovq(s){var p=s.men&&s.men.p||0,j=s.men&&s.men.joy,b='',t;
 if(!s.men)t='Har hafta kamida '+LG.son(s.min)+' ball yig\'gan birinchi uch kitobxonga Telegram sovg\'asi beriladi.';
 else if(s.admin)t='Kutubxona egasi sovrinda qatnashmaydi.';
 else if(p<s.min)t='Sovg\'a uchun haftasiga kamida '+LG.son(s.min)+' ball kerak. Sizga yana '+LG.son(s.min-p)+' ball qoldi.';
 else{t=j&&j<4?'Hozir '+j+'-o\'rindasiz. Yakshanba oxirigacha saqlab qolsangiz, '+s.sov[j-1].stars+' Starslik sovg\'a sizniki.':'Hozir '+j+'-o\'rindasiz. Sovg\'a birinchi uch o\'ringa beriladi.';if(!s.tg&&!(s.yutuq||[]).some(function(y){return y.h==='kutmoqda'})){t+=' U Telegramga boradi, sizniki esa hali ulanmagan.';b=ula()}}
 return '<p>'+t+'</p>'+b}
function yutuq(s){return (s.yutuq||[]).filter(function(y){return y.h==='kutmoqda'||Date.now()-new Date(y.week)<16*864e5}).slice(0,2).map(function(y){return '<div class="sv-y">'+SG.html(y.g,y.stars)+'<div><h2>'+(y.h==='kutmoqda'?'Siz <span style="white-space:nowrap">'+y.o+'-o\'rinni</span> oldingiz':'Sovg\'angiz yuborildi')+'</h2><p>'+(y.h!=='kutmoqda'?y.o+'-o\'rin uchun. Telegramingizni oching, u o\'sha yerda.':s.tg?'Tabriklaymiz! Sovg\'angiz tasdiqlangach, Telegramingizga boradi.':'Tabriklaymiz! Sovg\'ani yuborishimiz uchun Telegramingizni ulang.')+'</p>'+(y.h==='kutmoqda'&&!s.tg?ula():'')+'</div></div>'}).join('')}
function sovrin(){var s=K.sov(),o=yutuq(s),g=s.otgan||[];if(s.yoq&&s.sov)o+='<h2>Haftalik sovg\'alar</h2>'+SG.tokcha(s.sov)+sovq(s)+(g.length?'<p class="lp-q">O\'tgan hafta: '+g.map(function(x){return x.men?'siz':esc(x.n||'Kitobxon')}).join(', ')+'.</p>':'');
 if(s.admin)o+='<p><a class="link" href="#boshqaruv">Sovrinlarni boshqarish</a></p>';return o}
var sv0='';
function sovY(f){K.sovrin(f).then(function(){if(cur!=='liga')return;var e=m.querySelector('.lp-so'),h=sovrin();if(e&&h!==sv0){e.innerHTML=sv0=h;SG.boq(e)}})}
function ulash(b){b.disabled=true;b.textContent='Havola olinyapti';K.tgUla().then(function(u){tgu=u;var h=ula();[].forEach.call(m.querySelectorAll('[data-tgu]'),function(x){x.outerHTML=h});sv0=''},function(){b.disabled=false;b.textContent='Telegramni ulash';toast('Havola kelmadi. Qayta bosib ko\'ring.')})}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&cur==='liga'&&tgu)sovY(1)});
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
function html(){if(cur!=='liga')och=0;sv0=sovrin();return '<div class="lp"><div class="wrap lp-w"><div class="lp-h"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Kitobxonlar ligasi</h1><p class="lead">'+holat()+'</p></div>'+uy()+'<ol class="lp-v">'+LG.L.map(function(l,i){return '<li'+(i===LG.dar(LG.jami())?' aria-current="true"':'')+'>'+l[0]+': '+l[2]+', '+LG.son(l[1])+' balldan'+(i<5?' '+LG.son(LG.L[i+1][1]-1)+' ballgacha':' yuqori')+'</li>'}).join('')+'</ol><div class="lp-u"><div class="lp-so">'+sv0+'</div>'+davr()+'<div class="lp-bd">'+reyting()+'</div></div></div></div>'}
return{html:html,go:function(){get();sovY();SG.boq(m)},uy:uyBos,ulash:ulash,
 tab:function(t){if(t===tab)return;tab=t;[].forEach.call(m.querySelectorAll('.lp-t button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lt')===t)});korsat(' al')},fresh:function(){at=0;tgu=''}}})();
