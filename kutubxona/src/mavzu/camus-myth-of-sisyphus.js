/* Sizif afsonasi: qadimgi yunon ko'zasi uslubi, qora qomatlar va loy rang. Sizif tosh bilan qiyalikdan chiqadi, har so'z bitta gulni ochadi. Yakunda tosh cho'qqiga yetadi, pastga dumalaydi, Sizif esa kuladi */
KX.mavzu('camus-myth-of-sisyphus',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,I=X.i,LO='#E0915A',LT='#F0B27C',QO='#2B1B3D',OQ='#FFF3DC';
 /* gul: o'rtasi (0,0), 30 */
 function gul(on){var i,o='';for(i=0;i<8;i++)o+=g(0,0,p('M0 -5C-6 -9 -5 -15 0 -15S6 -9 0 -5Z',on?(i%2?OQ:'#B8402E'):null,on?2:1.700),i*45);return o+c(0,0,4,on?'#F2C14E':null,on?2:1.700)}
 function meandr(W,y,h,col){var o='',i,s=h*1.500;for(i=0;i*s<W+s;i++)o+='M'+(i*s)+' '+(y+h)+'V'+y+'H'+(i*s+s*.78)+'V'+(y+h*.68)+'H'+(i*s+s*.4)+'V'+(y+h*.36);return l(o+'M0 '+(y+h)+'H'+W,col,2.300)}
 /* qora qomat: tana (0,0) oyoq osti, o'ngga qaragan, qo'llar oldinda */
 function siz(ku){return k('sfg',l('M-4 -30L-14 -16L-24 0',QO,8)+l('M-24 0h7',QO,4.500)+l('M-1 -30L12 -17L6 0',QO,8)+l('M6 0h8',QO,4.500)+p('M-12 -34L-8 -46H6L9 -34L4 -24H-10Z',OQ,2.300)+l('M-6 -44L-8 -27M0 -44V-26',null,1.500)+p('M-8 -44C-6 -56 2 -66 12 -66L18 -58C14 -48 10 -44 6 -43Z',QO,2)+(ku?l('M10 -61L16 -47L13 -33',QO,6)+l('M2 -60L-8 -48L2 -40',QO,6):l('M12 -61L24 -55L36 -58',QO,6)+l('M11 -57L22 -46L36 -48',QO,6))
   +p('M12 -66C8 -72 8 -82 16 -85C24 -86 28 -80 27 -75L30 -71L27 -69L27 -65L21 -61C16 -61 14 -63 12 -66Z',QO,1.500)+p('M10 -70C5 -80 12 -90 21 -88C26 -87 29 -83 28 -80C22 -82 18 -78 17 -72Z',QO,1.500)+l('M11 -79C17 -82 23 -82 28 -80',LT,2.300)+c(23,-75,2.800,OQ,1)+c(24,-75,1.300,QO,0)+(ku?l('M21 -68C23 -65 26 -66 27 -68',OQ,1.800):l('M23 -67H27',OQ,1.700))+l('M-2 -58C2 -54 4 -50 4 -46M-10 -24L-14 -16M6 -23L11 -17',LT,1.500))}
 function tosh(R){return c(0,0,R,QO,0)+c(0,0,R-3,LT,2)+p('M'+(-R*.5)+' '+(-R*.2)+'l'+R*.3+' '+R*.2+'l-'+R*.1+' '+R*.3+'M'+R*.2+' '+(-R*.6)+'l'+R*.15+' '+R*.35+'M'+R*.1+' '+R*.35+'l'+R*.35+' '+R*.05,null,2)}
 function strip(W){var N=X.N,e=W/N,i,yy=function(x){return 100-46*x/W},o=r(0,0,W,112,'--s0',0)+meandr(W,4,9,'--s2');
  for(i=0;i<N;i++)o+=g(e*(i+.62),yy(e*(i+.62))-26,l('M0 6C-3 14 2 18 0 '+27,'--s2',2.300)+l('M0 16C-6 14 -8 10 -8 8M0 20C6 18 8 14 8 11','--s2',2.300)+gul(0),0,.86);
  o+=p('M-4 '+yy(-4)+'L'+(W+4)+' '+yy(W+4)+'V116H-4Z','--s1',2.500)+l('M'+W*.2+' '+(yy(W*.2)+10)+'l9 6M'+W*.45+' '+(yy(W*.45)+14)+'l12 4M'+W*.7+' '+(yy(W*.7)+16)+'l8 10M'+W*.88+' '+(yy(W*.88)+28)+'l12 3',LO,2.300);
  for(i=0;i<N;i++)o+=z.w(i,e*(i+.62),yy(e*(i+.62))-26,gul(1),0,.86);
  return{a:20,z:W-34,y:100,yy:yy,html:z.st(W,o)}}
 /* har bobning o'z belgisi: 0,0 atrofida ~70 */
 function belgi(){var B=function(s){return p(s,QO,0)},L=function(s,w){return l(s,LT,w||2)},t=function(s,w){return l(s,QO,w||5)};switch(I){
  case 0:return B('M-34 -20C-20 -26 -8 -24 0 -17C8 -24 20 -26 34 -20V20C20 14 8 16 0 23C-8 16 -20 14 -34 20Z')+L('M0 -15V20M-27 -12C-18 -15 -10 -14 -6 -11M-27 -3C-18 -6 -10 -5 -6 -2M27 -12C18 -15 10 -14 6 -11M27 -3C18 -6 10 -5 6 -2');
  case 1:return t('M-14 -16C-14 -32 16 -32 14 -14C13 -4 0 -3 0 10',9)+c(0,24,6,QO,0);
  case 2:return c(0,0,27,QO,0)+c(0,0,21,LT,0)+t('M0 -14V0L10 7',4)+t('M-18 -27L-27 -18M18 -27L27 -18M-14 24L-20 31M14 24L20 31',6);
  case 3:return B('M-34 28V-16H-22V-26H-10V-16H10V-26H22V-16H34V28Z')+L('M-34 -4H34M-34 10H34M-18 -16V-4M6 -16V-4M-6 -4V10M20 -4V10M-20 10V28M8 10V28');
  case 4:return B('M-36 30V8H-14V30ZM16 30V8H36V30Z')+c(6,-26,6,QO,0)+t('M4 -18L-2 -4L12 0L20 8M-2 -4L-14 -2L-20 -10M3 -14L18 -18M2 -14L-10 -18',5);
  case 5:return B('M-36 0C-18 -24 18 -24 36 0C18 24 -18 24 -36 0Z')+c(0,0,13,LT,0)+c(0,0,7,QO,0)+t('M0 -22V-32M-18 -18L-24 -27M18 -18L24 -27',4);
  case 6:return c(0,-6,13,QO,0)+t('M0 -26V-34M-15 -20L-21 -27M15 -20L21 -27M-21 -5H-30M21 -5H30',4)+g(-19,20,el(0,0,10,6,null,0)+'<ellipse rx="10" ry="6" fill="none" stroke="'+QO+'" stroke-width="4"/>')+g(19,20,'<ellipse rx="10" ry="6" fill="none" stroke="'+QO+'" stroke-width="4"/>')+t('M-6 16L-1 10M6 24L1 30M-2 24L-7 28M4 14L8 9',3);
  case 7:return t('M0 -26V24M-16 26H16M-28 -18H28',4.500)+B('M-40 4H-16C-18 14 -38 14 -40 4ZM16 -2H40C38 8 18 8 16 -2Z')+t('M-28 -18L-38 4M-28 -18L-18 4M28 -18L18 -2M28 -18L38 -2',2);
  case 8:return B('M-38 2C-30 -6 -16 -8 -14 -8L-10 -26H14L16 -8C24 -8 34 -4 38 2C24 10 -24 10 -38 2Z')+L('M-14 -10H16',3)+B('M12 -14C18 -34 34 -36 36 -32C32 -20 24 -12 14 -8Z')+t('M0 34C0 26 2 20 0 14M0 26L8 22',3)+c(0,16,5,QO,0);
  case 9:return g(-15,-2,B('M-18 -20H18V2C18 18 6 24 0 24S-18 18 -18 2Z')+L('M-10 -6h7M4 -6h7M-9 7C-4 15 5 15 10 7',3),-8)+g(17,6,B('M-18 -20H18V2C18 18 6 24 0 24S-18 18 -18 2Z')+L('M-10 -6h7M4 -6h7M-9 13C-4 6 5 6 10 13M-18 -20H18V2C18 18 6 24 0 24S-18 18 -18 2Z',2.500),10);
  case 10:return B('M-16 26V0C-18 -18 -4 -26 8 -24C22 -22 26 -10 24 2L12 0V10H22L18 26H8V8H-2V26Z')+B('M-24 8C-34 -20 -12 -42 16 -34L14 -28C-8 -32 -22 -16 -18 8Z')+L('M-20 -12L-27 -14M-14 -22L-20 -27M-4 -28L-6 -35M-10 2C-10 -10 0 -16 10 -14',2);
  case 11:return B('M-22 -30C-28 -6 -24 14 -12 20H12C24 14 28 -6 22 -30L15 -28C20 -8 17 6 9 10H-9C-17 6 -20 -8 -15 -28Z')+t('M-22 -20H22',4)+t('M-9 -18V12M-3 -18V12M3 -18V12M9 -18V12',1.800)+B('M-14 20H14V28H-14Z');
  case 12:return B('M-38 26V8C-30 -14 -8 -14 0 8C8 -14 30 -14 38 8V26H30C28 10 12 10 10 26H-10C-12 10 -28 10 -30 26Z')+t('M-38 -6H38',4)+t('M-28 -6V8M-14 -6V0M14 -6V0M28 -6V8',3)+c(0,-22,8,QO,0);
  case 13:return B('M-8 -30H8L6 -20C20 -16 22 6 8 16H-8C-22 6 -20 -16 -6 -20Z')+L('M-15 -6H15M-14 2H14M-10 -2l4 0',2.300)+B('M-28 18H28V24H-28ZM-4 24H4V32H-4Z');
  case 14:return c(0,0,26,QO,0)+c(0,0,21,LT,0)+t('M-10 -4l6 4l-2 7M5 -14l3 8M4 8l9 1',3)+t('M-38 31H38',4);
  case 15:return B('M-34 30V-2H-26V-10H-18V-2H-8V-22L0 -34L8 -22V-2H18V-10H26V-2H34V30H8V14C8 6 -8 6 -8 14V30Z')+L('M-24 8V16M24 8V16M0 -18V-10',4);
  default:return B('M-32 26V8H20V26ZM-24 6V-10H30V6ZM-30 -12V-28H16V-12Z')+L('M-32 13H20M-24 0H30M-30 -22H16',2.300)+t('M24 -20C24 -34 40 -32 37 -20C36 -15 31 -15 31 -9',4)+c(31,-2,2.800,QO,0)}}
 function end(){var i,N=X.N,B='',K='M116 26H244L238 44C234 60 232 72 240 82C306 104 338 160 330 224C324 288 268 342 214 372L220 392H140L146 372C92 342 36 288 30 224C22 160 54 104 120 82C128 72 126 60 122 44Z';
  var o=r(-6,0,372,440,'--sf',0)+r(-6,398,372,50,'--sg',3)+el(180,404,120,13,QO,0,' opacity=".18"')+r(132,388,96,18,QO,3)+r(118,14,124,16,QO,3);
  o+=l('M124 58C60 40 34 84 50 128',null,18)+l('M124 58C60 40 34 84 50 128',QO,13)+l('M236 58C300 40 326 84 310 128',null,18)+l('M236 58C300 40 326 84 310 128',QO,13);
  o+=p(K,LO,3.500)+p('M30 224C24 176 40 134 74 108C52 150 54 250 100 320C60 296 34 262 30 224Z','#F0B27C',0)+p('M330 224C336 176 320 134 286 108C308 150 306 250 260 320C300 296 326 262 330 224Z','#BD6E3E',0);
  o+='<svg x="100" y="34" width="160" height="22" viewBox="0 0 160 22" overflow="hidden">'+g(24,4,meandr(92,0,13,QO))+'</svg>';
  /* tepalik va Sizif */
  o+=p('M47 274C49 284 51 292 55 299H306C314 290 321 275 324 258L268 206L240 203Z',QO,0)+l('M78 287L104 277M126 274L150 264M180 262L212 248M226 278L262 262M276 236L298 256',LO,2.300);
  o+='<g transform="translate(104 258)">'+k('smv','<g transform="rotate(-16) scale(.76)">'+k('ssz','<g>'+siz(0)+'</g>')+'</g>')+'</g><g transform="translate(136 223)">'+k('smt',k('srl',tosh(20)))+'</g><g transform="translate(248 206) scale(-.8 .8)">'+k('skl',siz(1))+'</g>';
  o+=p('M54 298C64 311 78 324 92 334C140 330 220 330 268 334C282 324 296 311 306 298Z',LT,3)+p('M92 334C116 354 134 364 146 372H214C226 364 244 354 268 334C220 330 140 330 92 334Z',QO,2);
  o+=c(180,330,40,QO,0)+c(180,330,36,LT,0)+g(180,330,belgi(),0,.8);
  o+=g(104,316,gul(0),0,.6)+g(256,316,gul(0),0,.6);
  o+=p(K,null,3.500);
  for(i=0;i<N;i++){var a=(i-(N-1)/2)/((N-1)/2||1);B+=z.f(i,180+a*112,106+a*a*20,40,'-17 -17 34 34',k('gop',gul(0))+k('gcl',gul(1)),'Gul')}
  return z.sc(o)+B}
 var FN={0:'Kitob ochildi, tosh esa allaqachon yo\'lda',1:'Bitta savol qoldi, tosh yana pastda',2:'Ertaga soat yettida yana shu qiyalik',4:'Hamma sakradi, Sizif esa yurib tushdi',6:'Isyon, erkinlik, ehtiros: uchalasi ham shu qiyalikda',8:'Don Juan ham toshini sevardi',9:'Niqob almashadi, tosh o\'sha',10:'Istilochi cho\'qqini oldi, ikki soniyaga',11:'Ijodkor toshni chizib qo\'ydi',13:'Loydan yasalgan narsa ham sinadi. Baribir yasaydi',14:'Sizifni baxtli deb tasavvur qilish kerak',15:'Qasrga yo\'l bor, lekin u ham tepalikka chiqadi',16:'Tosh pastda. Demak, ish bor'};
 return{css:z.pal({ac:['#A83A22','#F5A585'],vu:['#8A4B1E','#F2BE7E'],vo:['#5A4A8A','#C9B8F5'],s0:['#F0B27C','#7A4A38'],s1:['#2B1B3D','#1E1430'],s2:['#2B1B3D','#F0B27C'],sf:['#FBE8CC','#4E3A40'],sg:['#D9A878','#3A2A34']})+
  '.swk{display:block;width:100%;height:100%;overflow:visible}.dc svg.scm{left:0;top:auto;bottom:0;width:1.500em}.gcl{opacity:0}.on .gcl{opacity:1}.on .gop{opacity:0}.oc .gcl{animation:sgu .6s cubic-bezier(.3,1.500,.5,1)}@keyframes sgu{from{transform:rotate(-120deg) scale(.2)}}'+
  '.wk .sfg{animation:sfg .5s ease-in-out infinite alternate;transform-origin:0 0}@keyframes sfg{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}.wk .srl{animation:srl 2.600s linear infinite}@keyframes srl{to{transform:rotate(360deg)}}'+
  '.skl{opacity:0;transition:opacity .3s 3.900s}.s1 .skl{opacity:1}.s1 .ssz{opacity:0;transition:opacity .2s 3.900s}'+
  '.s1 .smv{animation:smv 2.400s cubic-bezier(.4,0,.6,1) .1s forwards}@keyframes smv{to{transform:translate(100px,-39px)}}'+
  '.s1 .smt{animation:smv 2.400s cubic-bezier(.4,0,.6,1) .1s forwards,sdn 1.300s cubic-bezier(.6,0,.9,.6) 2.900s forwards}@keyframes sdn{0%{transform:translate(100px,-39px)}100%{transform:translate(-68px,27px)}}'+
  '.s1 .srl{animation:srr 2.400s cubic-bezier(.4,0,.6,1) .1s forwards,srb 1.300s cubic-bezier(.6,0,.9,.6) 2.900s forwards}@keyframes srr{to{transform:rotate(330deg)}}@keyframes srb{from{transform:rotate(330deg)}to{transform:rotate(-360deg)}}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-30 -92 104 96',siz(I===14)+g(60,-27,tosh(26)),'scm')},
  strip:strip,walk:{gait:'walk',w:66,h:61,cx:.28,cy:.955,v:34,html:z.wk('-30 -92 104 96',siz(0)+'<g transform="translate(55 -47)">'+k('srl',tosh(21))+'</g>','swk'),name:'Sizif'},
  tok:function(){return g(0,0,gul(1),0,1)},mark:function(){return gul(0)},fly:{r1:-60,r2:0},end:end,
  act:'Toshni cho\'qqiga chiqarish',steps:[['s1',0]],rest:4600,wait:500,
  count:function(n,N){return n<N?N+' guldan '+n+' tasi ochildi. Yopig\'ini bossangiz, so\'zi bilan ochiladi.':'Hamma gul ochildi, qiyalik endi bo\'sh emas.'},
  ask:'',fin:FN[I]||'Tosh cho\'qqida turdi, keyin yana pastga ketdi',finl:FN[16]}});
