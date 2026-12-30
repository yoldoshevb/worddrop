/* Kitobxonlar ligasi. Tepada javon: darajalar oltita chiroq, yetganlari yonib turadi. Pastda har kitobxon ustma-ust taxlangan bitta kitob, ko'p o'qiganniki qalinroq.
   Mushuk javondagi yostig'ida o'tiradi, kitoblar taxlanib bo'lgach uyum ustiga sakrab tushadi va o'sha yerda qoladi */
var LP=(function(){
var d=null,er='',tab='hafta',at=0,who='',load=0,rw=-1,tush=0,sT=0;
/* charm rangi, zarhal rangi, yozuv, yorliq rangi, yorliq yozuvi. Birinchisi faqat o'zingizniki */
var RG=[['#9E2B40','#F3CF7A','#FFF0D2','#FFF3D8','#5A1428'],['#2F4A7A','#EBC977','#FFF3DC','#8E2F3C','#FFF0D2'],['#2E5E4A','#EBC977','#FFF3DC','#E9D3A0','#2B1B3D'],['#E6D2A4','#8A4B2A','#3A2033','#FFF8E6','#3A2033'],['#5E3B70','#EBC977','#FFF3DC','#2F6A66','#FFF3DC'],['#C98A4B','#4A1F2E','#2B1B3D','#4A2438','#FBE3AC'],['#2C6C70','#F0D08A','#FFF3DC','#F0DDB2','#23303F'],['#6B3E2E','#EBC977','#FFF0D2','#2F5A4C','#FFF0D2'],['#A9C2C4','#38586A','#26304A','#FFF8E6','#26304A'],['#5D6A3A','#F0D08A','#FFF6DE','#7A2F3A','#FFF0D2']];
function me(){return K.user()?K.user().id:''}
function get(){if(!me()||load)return;if(who!==me()){d=null;who=me();at=0;tush=0}if(d&&Date.now()-at<6e4&&rw===LG.raw())return;load=1;er='';
 K.liga().then(function(r){load=0;d=r||{};at=Date.now();rw=LG.raw();LG.ser(who,d.men);re()},function(e){load=0;er=e&&(e.status===404||e.status===400)?'yoq':'net';re()})}
function re(){var e=document.getElementById('lp-u');if(!e||cur!=='liga')return;var q=m.querySelector('.lp .lead'),j=m.querySelector('.lp-j'),b=!tush&&d&&bor();if(q)q.innerHTML=holat();if(j)j.outerHTML=javon();korsat(b?' yg':'');joy();if(b){TV.p('kitob');clearTimeout(sT);sT=setTimeout(sakra,RM?0:Math.min(10,royxat().length)*55+520)}}
function royxat(){return d&&d[tab]||[]}
function bor(){return !!K.user()&&royxat().length>0}
/* mushuk o'rni bitta tugma: uyum ustidagi joyi asosiy, javonda turganda surib qo'yiladi */
function joy(){if(cur!=='liga'||ac||act.length)return;lay();var s=m.querySelector('.lp-m'),y=m.querySelector('.lp-j .yos');if(!s||!y)return;s.classList.toggle('y0',!tush&&!bor());
 if(tush){sit0();W.x=0;W.d=-1;paint();return}
 var a=s.getBoundingClientRect(),b=y.getBoundingClientRect();sit0();W.d=-1;W.x=(b.left+b.width/2-a.left-a.width/2)/C.s+9;W.y=(b.top+4-a.bottom+PJ)/C.s;C.kb._x=null;paint();wake()}
var PJ=6;
/* yostiqdan uyumga: turadi, kerak bo'lsa javon chetigacha yuradi, mo'ljallab sakraydi, kitoblar og'irligidan biroz cho'kadi */
function sakra(){if(cur!=='liga'||tush||!m.querySelector('.lp-l'))return;joy();tush=1;if(RM||W.y>-215||W.y<-560){joy();return}
 var x=W.x,D=-W.y,J=Math.min(x,250);act=[{k:'up',d:-1}].concat(x>J+12?[{k:'w',x:J,q:1}]:[]).concat([{k:'jd',D:D,J:x>J+12?J:x,L:function(){var l=m.querySelector('.lp-l');if(l){l.classList.remove('yg');l.classList.add('zarb')}TV.p('kitob')}},{k:'sit'},{k:'do',f:function(){W.x=0;W.y=0}}]);go()}
/* javon: oltita chiroq, tagida o'yib yozilgan nomi. Hozirgisi jez taxtachada */
function javon(){var p=LG.jami(),D=LG.dar(p);return '<ol class="lp-j">'+LG.L.map(function(l,i){return '<li class="'+(i>D?'':'yo')+(i===D?' b':'')+'"'+(i===D?' aria-current="true"':'')+' style="flex-grow:'+LG.en[i]+'">'+LG.chiroq(i)+'<span><b>'+l[0]+'</b><small>'+LG.son(l[1])+'</small></span></li>'}).join('')+'</ol>'}
function holat(){var p=LG.jami(),D=LG.dar(p),k=LG.kerak(p);return 'Chirog\'ingiz hozir '+LG.L[D][0]+', '+LG.son(p)+' ball. '+(k?k[0]+' yana '+LG.son(k[1])+' ball.':'Bundan yorug\'i yo\'q.')}
/* yotgan kitobning yelkasi. Uch xil muqova: bo'rtma belbog'li charm (c), zarhal chiziqli mato (m), qog'oz yorliqli (q) */
function qat(r,i,mx){var n=r.n||'Kitobxon',s=HB.hs(n+i),c=RG[r.men?0:1+(i*4+2)%9],h=Math.round(54+26*Math.sqrt(r.p/mx)),w=[0,5,2,8,3,6,1,7][(i+s)%8],a=(s%7)-3,t=r.men?'c':'cmqcqm'.charAt(i%6),L=n.length,B='<i class="bn"></i>';
 return '<li class="lp-r '+t+(r.men?' men':'')+'" style="--c:'+c[0]+';--z:'+c[1]+';--t:'+c[2]+';--l:'+c[3]+';--lt:'+c[4]+';--h:'+h+'px;margin:0 '+Math.max(0,w+a)+'px 0 '+Math.max(0,w-a)+'px;--i:'+Math.min(i,9)+'"><span class="lp-o">'+r.o+'</span>'+B+
  '<span class="lp-y">'+(r.r&&/^data:image\/|^https:/.test(r.r)?'<img src="'+esc(r.r)+'" alt="">':'<i>'+esc(n.trim().charAt(0).toUpperCase())+'</i>')+'</span>'+B+
  '<span class="lp-n'+(L>22?' u3':L>13?' u2':'')+'"><b>'+esc(n)+'</b>'+(r.men?'<em>Siz</em>':'')+'</span>'+B+'<span class="lp-b">'+LG.son(r.p)+'</span></li>'}
function mush(){return '<div class="lp-m'+(tush||bor()?'':' y0')+'"><button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div>'}
function gap(s,b){return '<div class="lp-e"><p>'+s+'</p>'+(b||'')+'</div>'}
function davr(){return '<div class="lp-t" role="group" aria-label="Davr" data-t="'+tab+'"><i aria-hidden="true"></i>'+[['hafta','Bu hafta'],['umumiy','Umumiy']].map(function(q){return '<button data-lt="'+q[0]+'" aria-pressed="'+(tab===q[0])+'">'+q[1]+'</button>'}).join('')+'</div>'}
var QO='<p class="lp-q">Har tugatilgan bob ball beradi, uzun bob ko\'proq. Haftalik uyum dushanba kuni qaytadan taxlanadi.</p>';
function uyum(c){var u=K.user();
 if(!u)return stol(gap('Ligada qatnashish uchun hisobingiz bo\'lishi kerak. O\'qigan boblaringiz shu zahoti sanaladi.','<a class="btn" href="#hisob">Hisobga kirish</a>'));
 if(!d)return stol(er==='yoq'?gap('Umumiy reyting hali ochilmadi. Ballaringiz yig\'ilib turadi.'):er?gap('Reyting ochilmadi. Internetni tekshiring.','<button class="btn two" data-again>Qayta urinish</button>'):gap('Kitoblar taxlanmoqda.'));
 var l=royxat(),mx=l.length?l[0].p:1,o='',uz=0;
 if(!l.length)return stol(gap(tab==='hafta'?'Bu hafta hali hech kim bob tugatmadi. Birinchi kitob sizniki bo\'lishi mumkin.':'Hali hech kim bob tugatmadi. Birinchi kitob sizniki bo\'lishi mumkin.','<a class="btn" href="#xona">Kitob tanlash</a>')+QO);
 l.forEach(function(r,i){if(i&&r.o>l[i-1].o+1&&r.men&&!uz){uz=1;o+='<li class="lp-g" aria-hidden="true"></li>'}o+=qat(r,i,mx)});
 return '<ol class="lp-l'+(c||'')+'">'+o+'</ol>'+stol((d.jami?'<p class="lp-s">'+LG.son(d.jami)+' ta ro\'yxatdan o\'tgan kitobxon, '+LG.son(d.qatnash||0)+' tasi ball to\'plagan.</p>':'')+QO)}
function stol(s){return '<div class="lp-st"><i></i><div>'+s+'</div>'+HB.oyoq()+'</div>'}
/* faqat uyum almashadi, mushuk joyida qoladi */
function korsat(c){var e=m.querySelector('.lp-bd'),t=m.querySelector('.lp-t');if(e)e.innerHTML=uyum(c);if(t)t.hidden=!d}
function html(){return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><radialGradient id="lnu"><stop offset="0" stop-color="#FFE68A" stop-opacity=".95"/><stop offset=".45" stop-color="#FFDB73" stop-opacity=".42"/><stop offset="1" stop-color="#FFD466" stop-opacity="0"/></radialGradient></svg><div class="wrap page lp"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Kitobxonlar ligasi</h1><p class="lead">'+holat()+'</p>'+javon()+'<div id="lp-u" class="lp-u">'+davr().replace('<div','<div'+(d&&K.user()?'':' hidden'))+mush()+'<div class="lp-bd">'+uyum()+'</div></div></div><div class="hb-pl lp-pl"></div>'}
return{html:html,joy:joy,go:function(){if(who!==me())tush=0;joy();if(d&&!tush&&bor())re();get()},
 /* yonmagan chiroqqa tegilsa, bir lahza yonib ko'rsatadi */
 yoq:function(e){e.classList.remove('sn');void e.offsetWidth;e.classList.add('sn');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('sn')},1500)},
 tab:function(t){if(t===tab)return;tab=t;var g=m.querySelector('.lp-t');if(g){g.setAttribute('data-t',t);[].forEach.call(g.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lt')===t)})}
  if(!tush&&bor())re();else{korsat(' al');joy()}},fresh:function(){at=0}}})();
