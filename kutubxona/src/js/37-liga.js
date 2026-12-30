/* Kitobxonlar ligasi: har kitobxon ustma-ust taxlangan bitta kitob, ko'p o'qiganining kitobi qalinroq, mushuk eng tepada o'tiradi */
var LP=(function(){
var d=null,er='',tab='hafta',at=0,who='',load=0,rw=-1;
/* muqova rangi, bezak rangi, yozuv rangi */
var RG=[['#B53145','#F2C14E','#FFF5DC'],['#2F6F6A','#F2C14E','#FFF5DC'],['#F0D9A6','#B4473A','#2B1B3D'],['#4C5FA8','#F7DDB2','#FFF5DC'],['#7A4FA3','#F2C14E','#FFF5DC'],['#E8889A','#8F2440','#2B1B3D'],['#4E8B57','#F7DDB2','#FFF5DC'],['#D9803F','#5B2A1E','#2B1B3D'],['#8FC3C9','#2B5C66','#2B1B3D'],['#5B2F45','#E9A8A0','#FFF5DC']];
var YR=['#2F8F83','#B8436A','#3F63A8','#8A4FA6','#A8562B','#4B7F3B'];
function me(){return K.user()?K.user().id:''}
function get(){if(!me()||load)return;if(who!==me()){d=null;who=me();at=0}if(d&&Date.now()-at<6e4&&rw===LG.raw())return;load=1;er='';
 K.liga().then(function(r){load=0;d=r||{};at=Date.now();rw=LG.raw();LG.ser(who,d.men);re()},function(e){load=0;er=e&&(e.status===404||e.status===400)?'yoq':'net';re()})}
function re(){var e=document.getElementById('lp-u');if(e&&cur==='liga'){var q=m.querySelector('.lp .lead'),j=m.querySelector('.lp-j');if(q)q.innerHTML=holat();if(j)j.outerHTML=javon();e.innerHTML=uyum();lay();bind('idle');TV.p('kitob')}}
/* oltita liga javonda: yetganlari rangli, hozirgisi xatcho'pli */
function javon(){var p=LG.jami(),D=LG.dar(p);return '<ol class="lp-j">'+LG.L.map(function(l,i){return '<li class="'+(i===D?'b':i>D?'k':'')+'"'+(i===D?' aria-current="true"':'')+'>'+LG.nish(i)+'<b>'+l[0]+'</b><small>'+(i?LG.son(l[1]):'boshi')+'</small></li>'}).join('')+'</ol>'}
function holat(){var p=LG.jami(),D=LG.dar(p),k=LG.kerak(p);return 'Siz '+LG.L[D][0]+' ligasidasiz, '+LG.son(p)+' ball.'+(k?' '+k[0]+' ligasigacha yana '+LG.son(k[1])+' ball.':' Bu eng yuqori liga.')}
function qat(r,i,mx){var c=RG[r.men&&(i*7+4)%RG.length===0?6:(i*7+4)%RG.length],s=HB.hs((r.n||'')+i),h=Math.round(50+30*Math.sqrt(r.p/mx)),w=[0,5,2,8,3,6,1,7][(i+s)%8],a=(s%7)-3,n=r.n||'Kitobxon';
 return '<li class="lp-r n'+(s%4)+(r.men?' men':'')+'" style="--c:'+c[0]+';--z:'+c[1]+';--t:'+c[2]+';--h:'+h+'px;margin:0 '+Math.max(0,w+a)+'px 0 '+Math.max(0,w-a)+'px;--i:'+Math.min(i,9)+'"><span class="lp-o">'+r.o+'</span><span class="lp-y" style="--y:'+YR[s%YR.length]+'">'+(r.r&&/^data:image\/|^https:/.test(r.r)?'<img src="'+esc(r.r)+'" alt="">':'<i>'+esc(n.trim().charAt(0).toUpperCase())+'</i>')+'</span><b>'+esc(n)+'</b><span class="lp-b">'+LG.son(r.p)+'</span>'+(r.men?'<em>Siz</em>':'')+'</li>'}
function mush(c){return '<div class="lp-m'+(c||'')+'"><button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div>'}
function gap(s,b){return '<div class="lp-e"><p>'+s+'</p>'+(b||'')+'</div>'}
function uyum(){var u=K.user();
 if(!u)return mush()+stol(gap('Ligada qatnashish uchun hisobingiz bo\'lishi kerak. O\'qigan boblaringiz shu zahoti sanaladi.','<a class="btn" href="#hisob">Hisobga kirish</a>'));
 if(!d)return mush()+stol(er==='yoq'?gap('Umumiy reyting hali ochilmadi. Ballaringiz yig\'ilib turadi.'):er?gap('Reyting ochilmadi. Internetni tekshiring.','<button class="btn two" data-again>Qayta urinish</button>'):gap('Kitoblar taxlanmoqda.'));
 var l=(d[tab]||[]).slice(),t='<div class="lp-t" role="group" aria-label="Davr">'+[['hafta','Bu hafta'],['umumiy','Umumiy']].map(function(q){return '<button data-lt="'+q[0]+'" aria-pressed="'+(tab===q[0])+'">'+q[1]+'</button>'}).join('')+'</div>',mx=l.length?l[0].p:1,o='',uz=0;
 if(!l.length)return t+mush()+stol(gap(tab==='hafta'?'Bu hafta hali hech kim bob tugatmadi. Birinchi kitob sizniki bo\'lishi mumkin.':'Hali hech kim bob tugatmadi. Birinchi kitob sizniki bo\'lishi mumkin.','<a class="btn" href="#xona">Kitob tanlash</a>'));
 l.forEach(function(r,i){if(i&&r.o>l[i-1].o+1&&r.men&&!uz){uz=1;o+='<li class="lp-g" aria-hidden="true"></li>'}o+=qat(r,i,mx)});
 return t+mush(' u')+'<ol class="lp-l">'+o+'</ol>'+stol('<p class="lp-s">'+(d.jami?LG.son(d.jami)+' ta ro\'yxatdan o\'tgan kitobxon, '+LG.son(d.qatnash||0)+' tasi ball to\'plagan.':'')+'</p>')}
function stol(s){return '<div class="lp-st"><i></i><div>'+s+'</div>'+HB.oyoq()+'</div>'}
function html(){return '<div class="wrap page lp"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Kitobxonlar ligasi</h1><p class="lead">'+holat()+'</p>'+javon()+'<p class="lp-q">Har tugatilgan bob ball beradi, uzun bob ko\'proq. Haftalik uyum dushanba kuni qaytadan taxlanadi.</p><div id="lp-u" class="lp-u">'+uyum()+'</div></div><div class="hb-pl lp-pl"></div>'}
return{html:html,go:get,tab:function(t){tab=t;var e=document.getElementById('lp-u');if(e){e.innerHTML=uyum();lay();bind('idle');var b=e.querySelector('[data-lt='+t+']');if(b)b.focus({preventScroll:true})}},fresh:function(){at=0}}})();
