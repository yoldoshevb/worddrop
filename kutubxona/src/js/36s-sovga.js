/* Haftalik sovg'alar: o'zimiz chizgan besh sovg'a, tokcha va yulduzli banka.
   Haqiqiy sovg'aning Telegramdagi animatsiyasi bazadan olinadi (wd_lit_gift). U yuklanmaguncha yoki yuklanmasa, shu chizmalar turadi.
   Hammasi bosilganda yoki birinchi ko'ringanda bir marta jonlanadi, keyin tinch turadi: telefon qizimaydi */
var SG=(function(){
function p(d,f,w,x){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(x?' '+x:'')+'/>'}
function so(d,o){return p(d,'#1E0A28',0,'opacity="'+(o||.18)+'"')}
function nu(d,o,w){return '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+(w||3)+'" opacity="'+(o||.6)+'"/>'}
function yu(x,y,r,f,w){var o='',i,a,q;for(i=0;i<10;i++){a=(i*36-90)*Math.PI/180;q=i%2?r*.5:r;o+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return p(o+'Z',f||'#FFC94A',w||2.4)}
var YR='M60 105C38 88 18 71 18 47C18 31 29 21 42 21C50 21 56 25 60 32C64 25 70 21 78 21C91 21 102 31 102 47C102 71 82 88 60 105Z';
var R={
/* to'r hoshiyali yurak quti, tilla lentasi bilan */
yurak:function(){return p('M43 113C43 108 48 105 52 99H68C72 105 77 108 77 113Z','#D9962F',2.8)+so('M66 101C70 107 74 109 75.500 111.600H60C65 109 66 105 66 101Z')+
 '<g class="yk"><path d="'+YR+'" fill="none" stroke-width="17.500" stroke-dasharray="0 11.300"/><path d="'+YR+'" fill="none" stroke="#FFF3DC" stroke-width="12.500" stroke-dasharray="0 11.300"/>'+p(YR,'#E23B4E')+
 so('M60 103C82 86 100.500 70 100.500 47C100.500 38 97 31 91.500 27C97 52 84 74 48.500 94.500C52 97.500 56 100 60 103Z',.17)+
 p('M26.500 43.500C27 35.500 32 30 39 29.500C42 29.400 42.500 33.500 39.500 34.200C35 35.300 32.600 38.500 31.800 43.800C31.300 46.800 26.400 46.600 26.500 43.500Z','#fff',0,'opacity=".85"')+p('M28.300 53.500a2.700 2.700 0 1 1 .1 0Z','#fff',0,'opacity=".8"')+
 p('M54 34C54 56 53 78 49 95.500L60 104.500L71 95.500C67 78 66 56 66 34Z','#FFC94A',2.6)+so('M62 34C62 58 63 80 66 99.500L70 96C66.500 78 65 56 65 34Z',.14)+
 p('M57 33C46 21 30 20 28 27C26 35 42 41 57 37Z','#FFC94A',2.8)+p('M63 33C74 21 90 20 92 27C94 35 78 41 63 37Z','#FFC94A',2.8)+so('M54 34.500C44 32 36 29 33 26.500C33 33 43 37.500 55 36.500ZM66 34.500C76 32 84 29 87 26.500C87 33 77 37.500 65 36.500Z',.2)+p('M53.500 29.500C57 27.500 63 27.500 66.500 29.500C68 33 68 37 66.500 40.500C63 42.500 57 42.500 53.500 40.500C52 37 52 33 53.500 29.500Z','#FFD873',2.6)+'</g>'},
/* o'tirgan ayiqcha: qo'l siltaydi */
ayiq:function(){var c='#CB8A4C',l='#F6D7A8';return '<g class="ay">'+
 p('M31 72C31 54 44 49 60 49C76 49 89 54 89 72C89 96 80 110 60 110C40 110 31 96 31 72Z',c)+p('M43 78C43 66 50 61 60 61C70 61 77 66 77 78C77 94 71 103 60 103C49 103 43 94 43 78Z',l,2.4)+so('M78 55C86 60 87.500 66 87.500 72C87.500 95 79 108.500 60 108.500C75 102 82 80 78 55Z')+
 p('M36 63C26 65 19 74 19 83C19 90 27 93 32 87C36 82 39 77 41 72Z',c)+
 p('M34 114C24 114 17 107 18 99C19 91 27 88 34 91C42 94 47 101 46 107C45 112 40 114 34 114Z',c)+p('M31.500 108C26 108 22.500 104 23.500 99.500C24.500 95 29 94 32.500 96C36.500 98.500 38 102 37 105C36 107.500 34 108 31.500 108Z',l,2)+
 p('M86 114C96 114 103 107 102 99C101 91 93 88 86 91C78 94 73 101 74 107C75 112 80 114 86 114Z',c)+p('M88.500 108C94 108 97.500 104 96.500 99.500C95.500 95 91 94 87.500 96C83.500 98.500 82 102 83 105C84 107.500 86 108 88.500 108Z',l,2)+
 '<g class="ay-q">'+p('M80 70C82 62 87 55 92 47C96 40 105 42 105 50C105 60 97 71 88 78Z',c)+p('M95.500 47.500C97.500 44.800 101.500 46 101 50C100.500 53 97 55 95 53.500C93.500 52 94 49.500 95.500 47.500Z',l,0)+'</g>'+
 '<g class="ay-b">'+p('M30 28C22 25 21 12 31 10C39 8.500 44 14 43 21Z',c)+p('M32 23C28 21 28 15.500 32.500 15C36.500 14.700 38 18 37 21Z',l,0)+p('M90 28C98 25 99 12 89 10C81 8.500 76 14 77 21Z',c)+p('M88 23C92 21 92 15.500 87.500 15C83.500 14.700 82 18 83 21Z',l,0)+
 p('M60 11C80 11 93 21 93 36C93 51 79 59 60 59C41 59 27 51 27 36C27 21 40 11 60 11Z',c)+so('M84 19C90 24 91.500 30 91.500 36C91.500 50 78 57.500 60 57.500C76 53 88 40 84 19Z')+nu('M37 24C41 19.500 47 17 53 16.400',.45)+
 p('M60 34C69 34 75 38.500 75 45C75 52 68 55.500 60 55.500C52 55.500 45 52 45 45C45 38.500 51 34 60 34Z',l,2.2)+p('M53.500 39.500C54 36.800 66 36.800 66.500 39.500C67 42.500 63 45.500 60 45.500C57 45.500 53 42.500 53.500 39.500Z','#2B1B3D',0)+'<path d="M60 45V48.500M53.500 48C55.500 51.500 59 51 60 48.500C61 51 64.500 51.500 66.500 48" fill="none" stroke-width="2.300"/>'+
 '<g class="ay-k">'+p('M44.500 27C47.500 27 49 29.500 49 32.500C49 35.500 47.500 38 44.500 38C41.500 38 40 35.500 40 32.500C40 29.500 41.500 27 44.500 27ZM75.500 27C78.500 27 80 29.500 80 32.500C80 35.500 78.500 38 75.500 38C72.500 38 71 35.500 71 32.500C71 29.500 72.500 27 75.500 27Z','#2B1B3D',0)+p('M46.500 29.500a1.700 1.700 0 1 1 -.1 0ZM77.500 29.500a1.700 1.700 0 1 1 -.1 0Z','#fff',0)+'</g></g>'+
 p('M57 60C48 53 38 54 38 61C38 69 49 69 57 65Z','#2F5FD0',2.6)+p('M63 60C72 53 82 54 82 61C82 69 71 69 63 65Z','#2F5FD0',2.6)+p('M60 57C64 57 66 59.500 66 62.500C66 65.500 64 68 60 68C56 68 54 65.500 54 62.500C54 59.500 56 57 60 57Z','#5583E3',2.4)+'</g>'},
/* sovg'a qutisi: qopqog'i ko'tarilib, ichidan yulduz chiqadi */
quti:function(){return p('M28 57H92V66H28Z','#3D2470',2.6)+'<g class="qt-i">'+yu(42,74,9,'#F07F96')+yu(80,76,8,'#8FD0EE')+yu(60,72,14,'#FFC94A',2.8)+'</g>'+
 p('M25 60H95V108C95 111 93 113 90 113H30C27 113 25 111 25 108Z','#6F45C9')+so('M81 61.500H93.500V108C93.500 110.500 92.500 111.500 90 111.500H74C79 109 81 104 81 98ZM26.500 61.500H93.500V66.500H26.500Z',.2)+p('M50 60H70V113H50Z','#FFC94A',2.6)+so('M64.500 61.500H68.700V111.700H64.500Z',.14)+nu('M31 72V94',.45)+
 '<g class="qt-q">'+p('M59 28C50 11 32 9 30 18C28 28 44 33 59 32Z','#FFC94A',2.8)+p('M61 28C70 11 88 9 90 18C92 28 76 33 61 32Z','#FFC94A',2.8)+so('M56 29C47 26 40 21 37 15.500C35 23 44 29 57 30.500ZM64 29C73 26 80 21 83 15.500C85 23 76 29 63 30.500Z',.2)+
 p('M22 38C20 38 19 39.500 19 41V57C19 59 20 60 22 60H98C100 60 101 59 101 57V41C101 39.500 100 38 98 38Z','#8A63DE')+so('M20.500 52.500H99.500V57C99.500 58 99 58.500 98 58.500H22C21 58.500 20.500 58 20.500 57Z',.2)+p('M49 38H71V60H49Z','#FFD873',2.6)+so('M65 39.500H69.700V58.500H65Z',.14)+nu('M25 44H42',.5)+
 p('M53 27C56 24.500 64 24.500 67 27C68.500 30.500 68.500 35 67 38.500H53C51.500 35 51.500 30.500 53 27Z','#FFD873',2.6)+'</g>'},
/* o'yinchoq raketa: ko'tariladi, bir oz turib, joyiga qo'nadi */
raketa:function(){return '<g class="rk-t">'+p('M24 113C17 113 15 104 22 102C22 95 33 94 36 100C42 97 47 103 44 108C44 112 40 113 38 113ZM96 113C103 113 105 104 98 102C98 95 87 94 84 100C78 97 73 103 76 108C76 112 80 113 82 113Z','#FFF5DC',2.6)+'</g><g class="rk">'+
 '<g class="rk-o">'+p('M48 95C43 106 52 112 60 130C68 112 77 106 72 95Z','#F2762E',2.8)+p('M53.500 95C51 103 56 107 60 118C64 107 69 103 66.500 95Z','#FFD25A',0)+'</g>'+
 p('M42 62C26 70 18 86 21 109C28 101 35 97 44 96Z','#E23B4E')+so('M28 100C29 86 34 76 43 70V95C37 96 32 97.500 28 100Z')+p('M78 62C94 70 102 86 99 109C92 101 85 97 76 96Z','#E23B4E')+so('M84 97C84 86 82 76 78 66C92 74 98.500 88 97.500 105.500C93.500 101 89 98.500 84 97Z')+
 p('M47 90H73L70 99H50Z','#8D84A3',2.8)+p('M60 7C80 25 85 58 76 91H44C35 58 40 25 60 7Z','#FFF3DC')+so('M65 14C77 32 79 62 67 89.500H75C83 59 79 31 65 14Z',.15)+
 p('M60 7C70 16 76 28 78.800 41C67 46.500 53 46.500 41.200 41C44 28 50 16 60 7Z','#E23B4E')+so('M65 13.500C71.500 23 74 33 74 42.200L77.300 40.200C74.500 28.500 70.500 20.500 65 13.500Z',.2)+nu('M50 33C51.500 27 54 21.500 57.500 17.500',.6)+
 p('M41.500 78C53 82.500 67 82.500 78.500 78L76 91H44Z','#FFC94A',2.8)+so('M67 81.300C71 80.600 75 79.700 77 78.900L75 89.600H65.500Z',.14)+
 p('M60 48A12.500 12.500 0 1 1 60 73A12.500 12.500 0 1 1 60 48Z','#FFC94A',2.8)+p('M60 52.500A8 8 0 1 1 60 68.500A8 8 0 1 1 60 52.500Z','#59B6E8',2.4)+nu('M55.700 60C55.900 57.900 57.300 56.500 59.300 56.200',.95,2.6)+nu('M46.500 50C46 57 46 65 47.500 73',.8)+
 p('M60 88C63 88 64.500 90 64.500 93V108H55.500V93C55.500 90 57 88 60 88Z','#E23B4E',2.8)+'</g>'},
/* ikki qavatli tort: sham o'chib, qayta yonadi */
tort:function(){return p('M12 104H108C108 110 102 113 94 113H26C18 113 12 110 12 104Z','#8FD0EE',2.8)+so('M13.500 108H106.500C104.500 110.500 100 111.600 94 111.600H26C20 111.600 15.500 110.500 13.500 108Z',.2)+
 p('M22 74C22 71 24 69 27 69H93C96 69 98 71 98 74V104H22Z','#F4A3B5')+so('M84 70H93C95.500 70 96.500 71.500 96.500 74V102.500H76C83 99 85 84 84 70Z',.15)+
 p('M22 74C22 71 24 69 27 69H93C96 69 98 71 98 74V80C98 87 89 87 89 81C89 90 79 90 79 82C79 88 69 88 69 81C69 92 58 92 58 82C58 88 48 88 48 81C48 90 38 90 38 82C38 87 30 87 30 81C30 86 22 86 22 80Z','#FFF5DC',2.6)+
 p('M36 47C36 44 38 42 41 42H79C82 42 84 44 84 47V69H36Z','#F4A3B5')+so('M72 43H79C81.500 43 82.500 44.500 82.500 47V67.500H64C70.500 64 73 55 72 43Z',.15)+
 p('M36 47C36 44 38 42 41 42H79C82 42 84 44 84 47V52C84 58 76 58 76 53C76 61 67 61 67 54C67 59 59 59 59 53C59 62 49 62 49 54C49 59 43 59 43 53C43 57 36 57 36 52Z','#FFF5DC',2.6)+
 p('M43 98a4 4 0 1 1 .1 0ZM60 98a4 4 0 1 1 .1 0ZM77 98a4 4 0 1 1 .1 0Z','#E23B4E',2)+
 [[46,'C'],[74,'C']].map(function(q){var x=q[0];return '<path d="M'+x+' 34C'+(x+1)+' 28 '+(x+5)+' 25 '+(x+8)+' 24" fill="none" stroke="#2F7D46" stroke-width="2.600"/>'+p('M'+x+' 32C'+(x+6)+' 30 '+(x+8)+' 35 '+(x+7)+' 39C'+(x+6)+' 44 '+(x-6)+' 44 '+(x-7)+' 39C'+(x-8)+' 35 '+(x-6)+' 30 '+x+' 32Z','#E23B4E',2.6)+nu('M'+(x-3.5)+' 37.500V35.800',.9,2.4)}).join('')+
 p('M56 23H64V42H56Z','#fff',2.6)+p('M56.500 30L63.500 26V30.500L56.500 34.500ZM56.500 38.500L63.500 34.500V39L59 41H56.500Z','#2F5FD0',0)+'<path d="M56 23H64V42H56Z" fill="none" stroke-width="2.600"/><path d="M60 23V18" stroke-width="2.300"/>'+
 '<g class="tr-t">'+p('M60 14C56 10 60 7 58 3M65 13C62 9 66 6 64 2','none',2.4,'opacity=".75"')+'</g><g class="tr-o">'+p('M60 3C66 9 67 13 66 16C65 19.500 62.500 21 60 21C57.500 21 55 19.500 54 16C53 13 56 9 60 3Z','#F2762E',2.6)+p('M60 11C63 14 63 17 62.500 18.200C61.500 20 58.500 20 57.500 18.200C57 17 57 14 60 11Z','#FFE27A',0)+'</g>'}};
/* narxiga qarab: 15 yurak, 25 quti, 50 raketa. Namunada nomi bilan ham chaqiriladi */
function tur(g,s){return R[g]?g:s<20?'yurak':s<40?'quti':s<75?'raketa':'tort'}
function chiz(g,s){return '<svg class="sg-c" viewBox="0 0 120 120" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+R[tur(g,s)]()+'</svg>'}
/* sovg'aning joyi. g: Telegramdagi raqami yoki chizma nomi */
function html(g,s,c){return '<span class="sg'+(c?' '+c:'')+'" data-g="'+esc(g||'')+'" data-s="'+(+s||0)+'">'+chiz(g,s)+'</span>'}

/* ---- jonlantirish ---- */
var AN={},LP0=null,DR=/^data:(video\/webm|image\/webp);base64,[A-Za-z0-9+\/=]+$/;
function tinch(){return matchMedia('(prefers-reduced-motion:reduce)').matches}
function oyna(e){if(!e)return;if(e._l){if(!tinch()){e._l.stop();e._l.play()}return}var v=e.querySelector('video');if(v){if(!tinch()){v.currentTime=0;v.play().catch(function(){})}return}if(e.classList.contains('jo')||tinch())return;e.classList.add('jo');setTimeout(function(){e.classList.remove('jo')},2700)}
function lottie(){return LP0||(LP0=new Promise(function(f,g){if(window.lottie)return f(window.lottie);var s=document.createElement('script');s.src='l/lottie_light.5.12.2.js';s.onload=function(){f(window.lottie)};s.onerror=function(){LP0=null;g()};document.head.appendChild(s)}))}
/* haqiqiy sovg'aning animatsiyasi: bir marta olinadi, xotirada turadi */
function ol(g){return AN[g]||(AN[g]=SG.manba(g).then(function(r){return r&&(r.anim&&Array.isArray(r.anim.layers)||DR.test(r.fayl||''))?r:null},function(){delete AN[g];return null}))}
function jon(e,kech){var g=e.getAttribute('data-g');if(e._j)return;e._j=1;setTimeout(function(){if(e.isConnected&&(!g||R[g]))oyna(e)},kech||0);if(!g||R[g]){e.classList.remove('kut');return}
 ol(g).then(function(r){if(!r||!e.isConnected){e.classList.remove('kut');oyna(e);return}
  if(r.anim)return lottie().then(function(L){if(!e.isConnected)return;var b=document.createElement('span');b.className='sg-l';e.appendChild(b);var a=e._l=L.loadAnimation({container:b,renderer:'svg',loop:false,autoplay:false,animationData:JSON.parse(JSON.stringify(r.anim)),rendererSettings:{progressiveLoad:true}});e.classList.add('hq');if(tinch())a.goToAndStop(0,true);else setTimeout(function(){a.play()},kech||0)});
  var v=document.createElement(/^data:video/.test(r.fayl)?'video':'img');v.className='sg-l';v.src=r.fayl;v.alt='';if(v.tagName==='VIDEO'){v.muted=true;v.playsInline=true;v.setAttribute('playsinline','')}e.appendChild(v);e.classList.add('hq');oyna(e)}).catch(function(){e.classList.remove('kut');oyna(e)})}
/* ko'ringanda jonlanadi, sahifadan ketganda animatsiya o'chiriladi */
var kz=null,TI=[];
function boq(q){TI=TI.filter(function(e){if(e.isConnected)return 1;if(e._l){e._l.destroy();e._l=null}});var l=[].slice.call((q||document).querySelectorAll('.sg'));if(!l.length)return;
 if(!window.IntersectionObserver){l.forEach(function(e){TI.push(e);jon(e)});return}
 if(!kz)kz=new IntersectionObserver(function(x){var n=0;x.forEach(function(y){if(y.isIntersecting){kz.unobserve(y.target);jon(y.target,220+320*n++)}})},{threshold:.6});l.forEach(function(e){if(TI.indexOf(e)<0){TI.push(e);kz.observe(e)}})}

/* ---- tokcha: uch sovrin kitob ustida turadi, birinchi o'rin eng balandda ---- */
var JO=[[195,3,'#2F5FD0','#fff'],[75,2,'#2F8F86','#fff'],[315,1,'#C62F55','#fff']],KR=['#FFC94A','#F08A4B','#E8718C','#6F45C9'];
function kt(x,y,f,t,c,w,k){var a=x-w/2;return '<rect x="'+a+'" y="'+y+'" width="'+w+'" height="22" rx="4.500" fill="'+f+'" stroke-width="2.700"/>'+so('M'+(a+2)+' '+(y+16)+'h'+(w-4)+'v4.600h-'+(w-4)+'z',.17)+p('M'+(a+9)+' '+(y+1.4)+'h4v19.200h-4zM'+(a+w-13)+' '+(y+1.4)+'h4v19.200h-4z',k||'#FFE7A8',0)+(t?'<text x="'+x+'" y="'+(y+17)+'" text-anchor="middle" fill="'+c+'" class="sg-o">'+t+'</text>':'')}
function tokcha(S,o){o=o||{};var s=so('M22 218H368C376 223 372 226 362 226H28C18 226 14 223 22 218Z',.2),b='';
 s+=p('M34 188H54L50 220H40ZM336 188H356L350 220H340Z','#9A5A32',2.8);
 JO.forEach(function(j,i){var x=j[0],n=j[1],y=166,q;for(q=0;q<n-1;q++){y-=22;s+=kt(x+(q?-3:4),y,KR[(i+q*2)%4],'','',q?112:116,'#FFF5DC')}y-=22;s+=kt(x,y,j[2],(i+1)+'-o\'rin',j[3],106);b+=o.tugma?'<button class="sg-j j'+(i+1)+'" data-bq="'+i+'" aria-label="'+(i+1)+'-o\'rin sovg\'asini almashtirish, hozir '+S[i].stars+' Stars">'+html(S[i].g,S[i].stars)+'</button>':'<button class="sg-j j'+(i+1)+'" data-sg aria-label="'+(i+1)+'-o\'rin, '+S[i].stars+' Stars sovg\'a">'+html(S[i].g,S[i].stars)+'</button>'});
 s+='<rect x="8" y="166" width="374" height="31" rx="6" fill="#D98A45"/>'+so('M10 189H380V191C380 194 378 195.500 376 195.500H14C12 195.500 10 194 10 191Z',.2)+nu('M16 170.500H372',.4,2.4);
 S.forEach(function(q,i){var x=JO[i][0];s+='<rect x="'+(x-46)+'" y="171" width="92" height="21" rx="4" fill="#FFF3DC" stroke-width="2.300"/><text x="'+x+'" y="187.300" text-anchor="middle" fill="#2B1B3D" class="sg-n">'+q.stars+' Stars</text>'});
 return '<div class="sg-t"><svg viewBox="0 0 390 228" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'+b+'</div>'}

/* ---- banka: ichidagi yulduzlar botning Stars balansi. Chiziq bir haftaga keragini ko'rsatadi ---- */
function banka(b,k){var n=b===null?0:Math.min(22,Math.ceil(22*Math.min(1,b/(k*2||1)))),o='',i,r,q,c=['#FFC94A','#FFD873','#F7B733'];
 for(i=0;i<n;i++){r=Math.floor(i/4);q=i%4;o+='<g transform="rotate('+((i*47)%60-30)+' '+(33+q*17+(r%2?7:0))+' '+(101-r*13)+')">'+yu(33+q*17+(r%2?7:0),101-r*13,11,c[i%3],2.2)+'</g>'}
 var g='M29 28C29 36 17 40 17 54V104C17 111 21 114 28 114H92C99 114 103 111 103 104V54C103 40 91 36 91 28Z';
 return '<svg class="sg-b" viewBox="0 0 120 120" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+p(g,'#DDF0F2')+'<clipPath id="sgbk"><path d="'+g+'"/></clipPath><g clip-path="url(#sgbk)">'+o+'</g>'+so('M92 44C97 48 101.500 50 101.500 56V104C101.500 110 98 112.500 92 112.500H84C93 108 95 98 95 88V60Z',.12)+
 '<path d="'+g+'" fill="none"/>'+(k?'<path d="M17 71H31M89 71H103" fill="none" stroke="#C62F55" stroke-width="3.400"/>':'')+nu('M26 60C26 54 28 50 32 46',.95,4)+nu('M26 70V84',.8,4)+p('M27 13C27 10 29 9 32 9H88C91 9 93 10 93 13V25C93 28 91 29 88 29H32C29 29 27 28 27 25Z','#C62F55')+so('M28.500 22H91.500V25C91.500 27 90.500 27.600 88 27.600H32C29.500 27.600 28.500 27 28.500 25Z',.22)+nu('M34 14.500H66',.55)+'</svg>'}
return{manba:function(g){return K.sovga(g)},html:html,oyna:oyna,boq:boq,tokcha:tokcha,banka:banka,ol:ol,tur:function(){return Object.keys(R)}}})();
