/* Haftalik sovg'alar: Telegramning asl animatsiyalari (l/tg, manbasi o'sha yerda), ular turadigan vitrina va yulduzli banka.
   Ro'yxatda yo'q yangi sovg'aning animatsiyasi bazadan olinadi (wd_lit_gift).
   Ko'rinib turgan sovg'alar navbat bilan, bittadan jonlanadi; telefon ulgurmasa kadrlar siyraklashadi, ekranda bo'lmasa hech narsa ishlamaydi */
var SG=(function(){
/* raqami: nomi, narxi. Raqamlar 2^53 dan katta, shuning uchun doim matn */
var TG={'5170145012310081615':['Yurak',15],'5170233102089322756':['Ayiqcha',15],'5170250947678437525':['Sovg\'a qutisi',25],'5168103777563050263':['Atirgul',25],'5170564780938756245':['Raketa',50],'5170144170496491616':['Tort',50],'5170314324215857265':['Guldasta',50],'6028601630662853006':['Shampan',50],'5868290979907241513':['Farishta ayiqcha',50],'5884084605446784134':['Qorbobo ayiqcha',50],'5168043875654172773':['Kubok',100],'5170690322832818290':['Uzuk',100],'5170521118301225164':['Olmos',100]};
function p(d,f,w,x){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(x?' '+x:'')+'/>'}
function so(d,o){return p(d,'#1E0A28',0,'opacity="'+(o||.18)+'"')}
function nu(d,o,w){return '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+(w||3)+'" opacity="'+(o||.6)+'"/>'}
function yu(x,y,r,f,w){var o='',i,a,q;for(i=0;i<10;i++){a=(i*36-90)*Math.PI/180;q=i%2?r*.5:r;o+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return p(o+'Z',f||'#FFC94A',w||2.4)}
function nom(g){return TG[g]?TG[g][0]:''}
/* sovg'aning joyi. Animatsiya yuklanguncha asl qimirlamas rasmi turadi; noma'lum sovg'a o'rniga boshqasi ko'rsatilmaydi */
function html(g,s,c){g=''+(g||'');return '<span class="sg'+(c?' '+c:'')+(TG[g]?'':' yoq')+'" data-g="'+esc(g)+'" data-s="'+(+s||0)+'">'+(TG[g]?'<img class="sg-c" src="l/tg/'+g+'.webp" alt="" width="256" height="256" decoding="async">':'<svg class="sg-c" viewBox="0 0 120 120" aria-hidden="true"><path d="M24 56H96V100C96 104 94 106 90 106H30C26 106 24 104 24 100ZM19 38H101V52H19ZM58 34C48 14 28 14 30 25C31 33 46 35 58 34ZM62 34C72 14 92 14 90 25C89 33 74 35 62 34Z" fill="currentColor"/></svg>')+'</span>'}

/* ---- animatsiya ---- */
var AN={},LP0=null,DR=/^data:(video\/webm|image\/webp);base64,[A-Za-z0-9+\/=]+$/;
function tinch(){return matchMedia('(prefers-reduced-motion:reduce)').matches}
function lottie(){return LP0||(LP0=new Promise(function(f,g){if(window.lottie)return f(window.lottie);var s=document.createElement('script');s.src='l/lottie_light.5.12.2.js';s.onload=function(){f(window.lottie)};s.onerror=function(){LP0=null;g()};document.head.appendChild(s)}))}
/* bir marta olinadi, xotirada turadi */
function ol(g){return AN[g]||(AN[g]=(TG[g]?fetch('l/tg/'+g+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return {anim:j}}):SG.manba(g)).then(function(r){return r&&(r.anim&&Array.isArray(r.anim.layers)||DR.test(r.fayl||''))?r:null}).catch(function(){delete AN[g];return null}))}
/* e ichiga animatsiyani qo'yadi: birinchi kadr tayyor bo'lgach qimirlamas rasm yashirinadi */
function qoy(e){if(e._l||e._v)return Promise.resolve(1);if(e._q)return e._q;var g=e.getAttribute('data-g');if(!g)return Promise.resolve(0);
 return e._q=Promise.all([ol(g),lottie()]).then(function(z){var r=z[0],L=z[1];e._q=null;if(!r||!e.isConnected)return 0;var b;
  if(r.anim){b=document.createElement('span');b.className='sg-l';e.appendChild(b);var a=e._l=L.loadAnimation({container:b,renderer:'svg',loop:false,autoplay:false,animationData:JSON.parse(JSON.stringify(r.anim)),rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});a.setSubframe(false);a.goToAndStop(0,true)}
  else{b=e._v=document.createElement(/^data:video/.test(r.fayl)?'video':'img');b.className='sg-l';b.src=r.fayl;b.alt='';if(b.tagName==='VIDEO'){b.muted=true;b.playsInline=true;b.setAttribute('playsinline','')}e.appendChild(b)}
  e.classList.add('hq');return 1}).catch(function(){e._q=null;return 0})}
function och(e){if(e._l){e._l.destroy();e._l=null}else if(e._v)e._v=null;else return;var b=e.querySelector('.sg-l');b&&b.remove();e.classList.remove('hq')}
/* navbat: bir vaqtda faqat bitta sovg'a. qad: necha millisekundda bir kadr */
var TI=[],hoz=null,kut=0,raf=0,qad=0,TIR=[];
function to(e){return e.isConnected&&e._k}
function saf(){TI=TI.filter(function(e){if(e.isConnected)return 1;och(e);kz&&kz.unobserve(e)});TIR=TIR.filter(function(e){return e.isConnected});var l=TI.filter(to),d=[].slice.call(document.querySelectorAll('dialog[open]')).pop();return d?l.filter(function(e){return d.contains(e)}):l}
function kadr(h){raf=0;var e=hoz;if(!e)return;if(!to(e)||!e._l||document.hidden){tuga(200);return}var a=e._l,n=a.totalFrames,f=Math.floor((h-e._b)*a.frameRate/1000);
 if(f>=n){a.goToAndStop(0,true);tuga();return}
 if(f>=0&&h-e._h>=qad-3){var v=performance.now();a.goToAndStop(f,true);v=performance.now()-v;e._o=e._o*.85+(v+Math.max(0,h-e._h-Math.max(qad,17))*.6)*.15;e._h=h;
  if(++e._n>12){if(e._o>13&&qad<49){qad=qad?50:33;e._n=0;e._o=5}else if(qad&&e._o<3.500&&e._n>50){qad=qad>40?33:0;e._n=0;e._o=5}}}
 raf=requestAnimationFrame(kadr)}
function tuga(k){hoz=null;clearTimeout(kut);kut=setTimeout(nav,k||650)}
function boshla(e){clearTimeout(kut);if(hoz&&hoz!==e){if(hoz._l)hoz._l.goToAndStop(0,true);hoz=null}
 return qoy(e).then(function(k){if(!k||!to(e)){if(!hoz)tuga(400);return}if(hoz&&hoz!==e)return;TIR=TIR.filter(function(x){return x!==e});TIR.push(e);while(TIR.length>4)och(TIR.shift());
  if(e._v){hoz=null;if(e._v.play){e._v.currentTime=0;e._v.play().catch(function(){})}tuga(3200);return}
  hoz=e;e._b=performance.now()+30;e._h=0;e._n=0;e._o=5;if(!raf)raf=requestAnimationFrame(kadr)})}
/* keyingisi: shu davrada hali jonlanmagani. Hammasi bir martadan jonlangach, biroz tin oladi */
function nav(k){clearTimeout(kut);kut=0;if(hoz)return;var l=saf();if(!l.length||document.hidden)return;
 if(tinch()){l.forEach(function(e){if(!e._t){e._t=1;qoy(e)}});return}
 var e=l[0],M=0;l.forEach(function(x){if((x._t||0)<(e._t||0))e=x;M=Math.max(M,x._t||0)});
 if(M&&e._t===M&&!k){kut=setTimeout(function(){nav(1)},2600);return}
 e._t=e._t===M?M+1:M;boshla(e).then(function(){var y=l.filter(function(x){return !x._l&&x!==e})[0];if(y&&TG[y.getAttribute('data-g')])ol(y.getAttribute('data-g'))})}
function oyna(e){if(!e||tinch())return;boshla(e)}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&!hoz)tuga(300)});
var kz=null;
function boq(q){saf();var l=[].slice.call((q||document).querySelectorAll('.sg'));if(!l.length)return;
 if(!window.IntersectionObserver){l.forEach(function(e){if(TI.indexOf(e)<0){e._k=1;TI.push(e)}});if(!hoz)tuga(250);return}
 if(!kz)kz=new IntersectionObserver(function(x){x.forEach(function(y){y.target._k=y.isIntersecting});if(!hoz&&!kut)tuga(250)},{threshold:.6});
 l.forEach(function(e){if(TI.indexOf(e)<0){TI.push(e);kz.observe(e)}})}

/* ---- vitrina: uch ravoqli yog'och javon. Ravoq ichi chig'anoq bo'lib taralgan baxmal, ustidan iliq yorug' tushadi. O'rta ravoq balandroq ---- */
var RV=[[195,84,65,'1'],[68,122,50,'2'],[322,122,50,'3']],KO='#3B1630';
function rv(x,y,r,b){return 'M'+(x-r)+' '+b+'V'+y+'A'+r+' '+r+' 0 0 1 '+(x+r)+' '+y+'V'+b+'Z'}
function gr(i,c,h){return '<linearGradient id="'+i+'" x2="'+(h?1:0)+'" y2="'+(h?0:1)+'">'+c.map(function(q){return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'"/>'}).join('')+'</linearGradient>'}
function yulduz(x,y,r){var o='',i,a,q;for(i=0;i<10;i++){a=(i*36-90)*Math.PI/180;q=i%2?r*.54:r;o+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}
 return '<path d="'+o+'Z" fill="url(#vzt)" stroke="#8A4A12" stroke-width="'+(r*.17).toFixed(1)+'" stroke-linejoin="round"/><path d="M'+(x-r*.42).toFixed(1)+' '+(y-r*.08).toFixed(1)+'L'+(x-r*.1).toFixed(1)+' '+(y-r*.16).toFixed(1)+'L'+(x+.2)+' '+(y-r*.5).toFixed(1)+'" fill="none" stroke="#FFF6CF" stroke-width="'+(r*.15).toFixed(1)+'" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>'}
/* bitta ravoq ichi: devor, chig'anoq qirralari, yorug'lik, taglik */
function ravoq(q){var x=q[0],y=q[1],r=q[2],k=q[3],b=224,n=7,i,s='<radialGradient id="vzq'+k+'" gradientUnits="userSpaceOnUse" cx="'+x+'" cy="'+(y+4)+'" r="'+r*1.1+'"><stop offset=".2" stop-color="#4A2890"/><stop offset=".75" stop-color="#7D4FCB"/><stop offset="1" stop-color="#9A6CE4"/></radialGradient><clipPath id="vzk'+k+'"><path d="'+rv(x,y,r,b)+'"/></clipPath><g clip-path="url(#vzk'+k+')"><path d="M'+(x-r)+' '+(y-r)+'h'+2*r+'V'+b+'h-'+2*r+'z" fill="url(#vzd)"/>',cy=y+4,R=r*.9;function P(t,u){return (x+u*Math.cos(t)).toFixed(1)+' '+(cy+u*Math.sin(t)).toFixed(1)}
 for(i=0;i<n;i++){var a=Math.PI*(1+i/n),c=Math.PI*(1+(i+1)/n),m=(a+c)/2,h=(R*Math.sin((c-a)/2)).toFixed(1);
  s+='<path d="M'+x+' '+cy+'L'+P(a,R)+'A'+h+' '+h+' 0 0 1 '+P(c,R)+'Z" fill="url(#vzq'+k+')" stroke="#3A1A74" stroke-width="1.5" stroke-linejoin="round"/><path d="M'+P(m+.05,R*.5)+'L'+P(m+.05,R*1.02)+'" stroke="#D9BEFF" stroke-width="'+(r*.075).toFixed(1)+'" stroke-linecap="round" opacity=".34"/>'}
 s+='<path d="M'+(x-r)+' '+(cy-3)+'h'+2*r+'v7h-'+2*r+'z" fill="#6B3FBE" stroke="#2C1260" stroke-width="1.4"/><path d="M'+(x-r)+' '+(cy-1.2)+'h'+2*r+'" stroke="#C9A6FF" stroke-width="1.3" opacity=".7"/>';
 s+='<path d="M'+(x-r)+' '+(y-r)+'h'+2*r+'V'+b+'h-'+2*r+'z" fill="url(#vzs)"/><ellipse cx="'+x+'" cy="'+(y+r*(k==='1'?1.05:.85))+'" rx="'+r*1.02+'" ry="'+r*1.02+'" fill="url(#vzn)"/>'+
 '<path d="M'+(x-r)+' '+b+'V'+(b-10)+'Q'+x+' '+(b-25)+' '+(x+r)+' '+(b-10)+'V'+b+'Z" fill="url(#vzp)"/><path d="M'+(x-r)+' '+(b-10)+'Q'+x+' '+(b-25)+' '+(x+r)+' '+(b-10)+'" fill="none" stroke="#FFE9B8" stroke-width="1.3" opacity=".75"/><ellipse cx="'+x+'" cy="'+(b-8)+'" rx="'+r*.62+'" ry="5" fill="#3B1630" opacity=".4"/>'+
 '<path d="'+rv(x,y,r,b)+'" fill="none" stroke="#1B0833" stroke-width="13" opacity=".28"/><path d="'+rv(x,y,r,b)+'" fill="none" stroke="#1B0833" stroke-width="6" opacity=".34"/></g>';
 /* tilla hoshiya */
 return s+'<path d="'+rv(x,y,r+3,b)+'" fill="none" stroke="'+KO+'" stroke-width="8.6"/><path d="'+rv(x,y,r+3,b)+'" fill="none" stroke="url(#vzg)" stroke-width="5"/><path d="M'+(x-r-4.3)+' '+(b-3)+'V'+y+'A'+(r+4.3)+' '+(r+4.3)+' 0 0 1 '+(x+r*.5).toFixed(1)+' '+(y-r*.93).toFixed(1)+'" fill="none" stroke="#FFF4C9" stroke-width="1.2" opacity=".9"/>'}
function joy(q,j,o){var n=nom(q.g),b=(j+1)+'-o\'rin';return '<button type="button" class="sg-j j'+(j+1)+'" '+(o.tugma?'data-bq="'+j+'" aria-label="'+b+' sovg\'asini almashtirish, hozir '+(n?n+', ':'')+q.stars+' Stars"':'data-sg aria-label="'+b+', '+(n?n+', ':'')+q.stars+' Stars sovg\'a"')+'>'+html(q.g,q.stars)+'</button>'}
function tokcha(S,o){o=o||{};var i,s='<defs>'+gr('vzd',[[0,'#7A48C8'],[.55,'#55309C'],[1,'#35196B']])+gr('vzg',[[0,'#FFE394'],[.35,'#F0B53C'],[.7,'#C97F1E'],[1,'#F2BE4C']])+gr('vzt',[[0,'#FFE27A'],[.5,'#FFC02E'],[1,'#F08A1C']])+gr('vzw',[[0,'#A85A34'],[.45,'#84402A'],[1,'#5F2822']])+gr('vzb',[[0,'#B4653A'],[.18,'#8D4630'],[1,'#642A25']])+gr('vzp',[[0,'#FFDFA0'],[1,'#C47A35']])+gr('vzl',[[0,'#FFFBEA'],[.5,'#FFEBC0'],[1,'#EFC98A']])+
  '<linearGradient id="vzs" x2="1" y2="0"><stop offset="0" stop-color="#1B0833" stop-opacity=".5"/><stop offset=".22" stop-color="#1B0833" stop-opacity="0"/><stop offset=".78" stop-color="#1B0833" stop-opacity="0"/><stop offset="1" stop-color="#1B0833" stop-opacity=".42"/></linearGradient>'+
  '<radialGradient id="vzn"><stop offset="0" stop-color="#FFE3B0" stop-opacity=".62"/><stop offset=".45" stop-color="#FFC48A" stop-opacity=".3"/><stop offset="1" stop-color="#FFB27A" stop-opacity="0"/></radialGradient></defs>',b='';
 s+='<ellipse cx="195" cy="303" rx="186" ry="7" fill="#1E0A28" opacity=".2"/>';
 /* oyoqlar */
 s+=[38,195,352].map(function(x){return '<path d="M'+(x-17)+' 286H'+(x+17)+'C'+(x+17)+' 294 '+(x+12)+' 302 '+x+' 302C'+(x-12)+' 302 '+(x-17)+' 294 '+(x-17)+' 286Z" fill="url(#vzw)" stroke="'+KO+'" stroke-width="2.4"/>'}).join('');
 /* tana: uch ravoqning umumiy tashqi chizig'i */
 var T='M8 232V122A60 60 0 0 1 120 92.1V84A75 75 0 0 1 270 84V92.1A60 60 0 0 1 382 122V232Z';
 s+='<path d="'+T+'" fill="url(#vzw)" stroke="'+KO+'" stroke-width="2.8" stroke-linejoin="round"/><path d="M11.5 226V122A56.5 56.5 0 0 1 108 81.7M123.5 90V84A71.5 71.5 0 0 1 246 34" fill="none" stroke="#E09A62" stroke-width="2" stroke-linecap="round" opacity=".75"/>'+
  '<path d="M382 122V232H376V122C376 100 362 80 340 72C366 76 382 96 382 122ZM270 84V88L264 90V84C264 58 250 36 226 26C254 34 270 56 270 84Z" fill="#2E0F1E" opacity=".28"/>';
 s+=RV.map(ravoq).join('');
 /* o'rta ravoq tepasidagi yulduz */
 s+='<path d="M181 8H209L205 28C203 31 187 31 185 28Z" fill="url(#vzg)" stroke="'+KO+'" stroke-width="2.2" stroke-linejoin="round"/>'+yulduz(195,13,14);
 s+='<g transform="translate(0 -20)">';
 /* tagkursi */
 s+='<path d="M6 252H384V304C384 307 382 309 379 309H11C8 309 6 307 6 304Z" fill="url(#vzb)" stroke="'+KO+'" stroke-width="2.8"/><path d="M8 300H382V304C382 306 381 307.5 379 307.5H11C9 307.5 8 306 8 304Z" fill="#2E0F1E" opacity=".3"/><rect x="1.5" y="243" width="387" height="12.5" rx="5" fill="url(#vzg)" stroke="'+KO+'" stroke-width="2.4"/><path d="M8 246.3H372" stroke="#FFF7D8" stroke-width="1.7" stroke-linecap="round" opacity=".95"/>';
 RV.forEach(function(q,j){var x=q[0],w=j?50:60,z=S[j].stars,l=String(z).length*9.4+62,f=x-l/2;
  s+='<path d="M'+(x-w+7)+' 262H'+(x+w-7)+'C'+(x+w-7)+' 266 '+(x+w-4)+' 269 '+(x+w)+' 269V296C'+(x+w-4)+' 296 '+(x+w-7)+' 299 '+(x+w-7)+' 303H'+(x-w+7)+'C'+(x-w+7)+' 299 '+(x-w+4)+' 296 '+(x-w)+' 296V269C'+(x-w+4)+' 269 '+(x-w+7)+' 266 '+(x-w+7)+' 262Z" fill="url(#vzl)" stroke="'+KO+'" stroke-width="2"/>'+
  '<text x="'+x+'" y="280" text-anchor="middle" fill="#5B2A1E" class="sg-o">'+(j+1)+'-o\'rin</text>'+yulduz(f+7,291.5,8)+'<text x="'+(f+19)+'" y="297" fill="#3B1630" class="sg-n">'+z+' Stars</text>';
  b+=joy(S[j],j,o)});s+='</g>';
 return '<div class="sg-t"><svg viewBox="0 0 390 312" aria-hidden="true">'+s+'</svg>'+b+'</div>'}

/* ---- banka: ichidagi yulduzlar botning Stars balansi. Chiziq bir haftaga keragini ko'rsatadi ---- */
function banka(b,k){var n=b===null?0:Math.min(22,Math.ceil(22*Math.min(1,b/(k*2||1)))),o='',i,r,q,c=['#FFC94A','#FFD873','#F7B733'];
 for(i=0;i<n;i++){r=Math.floor(i/4);q=i%4;o+='<g transform="rotate('+((i*47)%60-30)+' '+(33+q*17+(r%2?7:0))+' '+(101-r*13)+')">'+yu(33+q*17+(r%2?7:0),101-r*13,11,c[i%3],2.2)+'</g>'}
 var g='M29 28C29 36 17 40 17 54V104C17 111 21 114 28 114H92C99 114 103 111 103 104V54C103 40 91 36 91 28Z';
 return '<svg class="sg-b" viewBox="0 0 120 120" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+p(g,'#DDF0F2')+'<clipPath id="sgbk"><path d="'+g+'"/></clipPath><g clip-path="url(#sgbk)">'+o+'</g>'+so('M92 44C97 48 101.500 50 101.500 56V104C101.500 110 98 112.500 92 112.500H84C93 108 95 98 95 88V60Z',.12)+
 '<path d="'+g+'" fill="none"/>'+(k?'<path d="M17 71H31M89 71H103" fill="none" stroke="#C62F55" stroke-width="3.400"/>':'')+nu('M26 60C26 54 28 50 32 46',.95,4)+nu('M26 70V84',.8,4)+p('M27 13C27 10 29 9 32 9H88C91 9 93 10 93 13V25C93 28 91 29 88 29H32C29 29 27 28 27 25Z','#C62F55')+so('M28.500 22H91.500V25C91.500 27 90.500 27.600 88 27.600H32C29.500 27.600 28.500 27 28.500 25Z',.22)+nu('M34 14.500H66',.55)+'</svg>'}
return{manba:function(g){return K.sovga(g)},html:html,oyna:oyna,boq:boq,tokcha:tokcha,banka:banka,ol:ol,nom:nom,bor:TG}})();
