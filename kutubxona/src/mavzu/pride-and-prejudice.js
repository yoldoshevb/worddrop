/* G'urur va andisha: Netherfield bali. Elizabet zal bo'ylab kitob o'qib yuradi, shamlar yonadi. Yakunda ikki qora qog'oz siluet:
   avval teskari qaraydi, kitob o'rtasidan bir-biriga buriladi, oxirida bitta romga tushadi */
KX.mavzu('pride-and-prejudice',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,n1=z.n1;
 var N1=X.n-1,ph=X.i>=57?3:X.i>=43?2:X.i>=34?1:0; /* 0 teskari, 1 xatdan keyin, 2 Pemberlidan keyin, 3 birga */
 function flame(s){return g(0,0,k('pfl',p('M0 0C-6 -3 -6 -10 0 -18C6 -10 6 -3 0 0Z','#FFC23F',2.200)+p('M0 -1.500C-2.500 -3 -2.500 -7 0 -10C2.500 -7 2.500 -3 0 -1.500Z','#FFF3B8',0)),0,s||1)}
 function sconce(i){/* devor shamdoni */return p('M0 2C-5 2 -6 7 -4 11C-2 15 2 15 4 11C6 7 5 2 0 2Z','#E6B04A',2.200)+l('M0 5V-3',null,4.400)+l('M0 5V-3','#E6B04A',1.700)+p('M-7 -4H7L4 0H-4Z','#E6B04A',2)+r(-3.200,-18,6.400,14,'#FFF6E2',2,1)}
 function lit(){return g(0,-19,flame(.82))}
 function lizzy(){/* oq ko'ylakli, kitob o'qib yuradi */
  return z.wk('-30 -92 62 96',k('pbd',
   k('ph2',p('M4 -3L11 -3C13 -3 14 0 13 1H3Z','#C9566E',2.200))+k('ph1',p('M-2 -3L6 -3C8 -3 9 0 8 1H-3Z','#C9566E',2.200))+
   k('pgw',p('M-6 -54C-10 -36 -20 -14 -22 -2C-10 2 8 2 15 -1C14 -18 10 -38 7 -54Z','#FFF8EA',2.700)+p('M-6 -54C-10 -36 -20 -14 -22 -2C-18 -.500 -14 0 -10 .3C-10 -16 -6 -38 -2 -54Z','#E9D7C2',0)+p('M-6 -54C-10 -36 -20 -14 -22 -2C-10 2 8 2 15 -1C14 -18 10 -38 7 -54Z',null,2.700)+l('M-21 -8C-10 -4 6 -4 14.500 -7','#8FB08C',2.600))+
   p('M-6 -53C-9 -58 -8 -66 -3 -68H4C9 -66 10 -59 7 -53Z','#FFF8EA',2.600)+l('M-7 -53.500H8','#8FB08C',4)+
   p('M-4 -67V-73H4V-67C2 -65 -2 -65 -4 -67Z','#EFB994',2.200)+
   /* bosh: yon tomondan */
   p('M-7 -80C-7 -89 7 -90 9 -82C9.500 -80 11 -78 11.500 -76.500C11.500 -75.500 10 -75.500 10 -75C10 -72 8 -70 4 -70.500C-3 -71 -7 -74 -7 -80Z','#F6C6A2',2.500)+
   p('M8 -86C3 -84 1 -80 1.500 -76C-1 -73 -5 -74 -7 -76C-12 -74 -17 -78 -15 -83C-13 -87 -9 -87 -8 -86C-5 -93 6 -93 8 -86Z','#6A3F33',2.500)+l('M-8 -86C-9 -83 -8 -79 -6 -77','#C9566E',2.400)+c(6.500,-79,1.200,'#2B1B3D',0)+l('M5.500 -73.500C6.500 -72.500 8 -72.500 8.500 -73.500',null,1.500)+
   /* qo'l va kitob */
   p('M-3 -65C-7 -61 -6 -53 -2 -50L10 -53L9 -57L2 -58L4 -63Z','#FFF8EA',2.400)+l('M3 -54L14 -57',null,6)+l('M3 -54L14 -57','#F6C6A2',2.800)+
   g(18,-61,p('M-6 6L-8 -6L0 -3L8 -8L9 4L1 8Z','#B4455C',2.400)+p('M-5 3L-6 -7L0 -4L7 -9L8 1L1 5Z','#FFFDF6',1.700)+l('M0 -4L1 5',null,1.500),0,.9)),'pzw')}
 function strip(W){var N=X.N,o=r(0,0,W,112,'--wa',0),i,m=N+1,d=(W-40)/m;
  o+=r(0,0,W,9,'--cr',2.600);for(i=0;i<W;i+=12)o+=c(i+6,9,3,'--cr',1.700);
  /* oynalar va ustunlar */
  for(i=0;i<m;i++){var x=20+d*(i+.5),e=n1(Math.min(15,d*.3));o+=g(x,20,p('M-'+e+' 60V'+e+'C-'+e+' -2 '+e+' -2 '+e+' '+e+'V60Z','--ny',2.600)+l('M0 4V60M-'+e+' 24H'+e+'M-'+e+' 43H'+e,'--fr',1.900)+p('M-'+n1(e+4)+' 0C-'+e+' 14 -4 9 0 3C4 9 '+e+' 14 '+n1(e+4)+' 0Z','--cu',2.300))}
  o+=r(-4,84,W+8,6,'--cr',2.400)+r(-4,90,W+8,26,'--fl',0)+l('M0 90H'+W,null,2.600);for(i=-20;i<W+20;i+=30)o+=l('M'+i+' 112L'+(i+18)+' 91M'+(i+18)+' 91L'+(i+36)+' 112','--fl2',1.700);
  for(i=0;i<N;i++){var q=20+d*(i+1);o+=g(q,52,sconce(i))+z.w(i,q,52,c(0,-26,15,'#FFD75E',0,'opacity=".34"')+lit())}
  /* qandillar aks etishi */
  return{a:46,z:W-44,y:106,html:z.st(W,o+l('M0 110.500H'+W,null,3))}}
 /* siluetlar: o'ngga qaragan, markazi bo'yin asosi (0,0) */
 function darcy(){return p('M-30 44C-32 18 -22 4 -10 -2C-12 -8 -14 -14 -14 -20C-22 -26 -24 -42 -16 -52C-8 -62 10 -62 17 -53C20 -49 19 -45 20 -41C21 -37 26 -31 26 -29C26 -27 22 -27 21.500 -26C21 -24 23 -23 22.500 -21C22 -19.500 21 -19.500 21 -18C22 -13 20 -10 13 -10C10 -10 8 -8 8 -4C9 -1 10 1 14 3C16 8 18 12 24 14C32 20 34 34 34 44Z','#2B1B3D',0)+l('M4 -8C-2 -4 -8 -4 -12 -6M10 4C4 12 6 22 12 30','#FFF3DD',2.200,'opacity=".9"')+l('M-13 -50C-8 -57 0 -58 6 -57','#5B4674',2.200)}
 function liz(){return p('M-26 44C-28 26 -22 12 -9 6C-5 3 -5 -4 -7 -10C-14 -12 -18 -20 -17 -28C-24 -26 -32 -32 -31 -41C-30 -49 -22 -52 -17 -48C-10 -58 6 -60 13 -51C16 -47 16 -43 16.500 -39C17 -35 22 -30 22 -28C22 -26 18.500 -26 18 -25C18 -23 19.500 -22 19 -20C18.500 -18.500 18 -18.500 18 -17C18.500 -12 16 -9 10 -9.500C7 -9.500 5 -7 5 -3C6 2 10 6 14 9C22 14 24 28 24 44Z','#2B1B3D',0)+l('M-19 -46C-20 -38 -18 -32 -14 -29','#FFF3DD',2.200,'opacity=".9"')+l('M10 -53C4 -50 0 -44 1 -37','#5B4674',2.200)+l('M-8 8C0 14 8 14 13 10','#FFF3DD',2,'opacity=".9"')}
 function oval(x,y,a,b){return el(x+4,y+7,a+11,b+11,'#1E0A28',0,'opacity=".2"')+el(x,y,a+11,b+11,'#E6B04A',3.400)+el(x,y,a+3,b+3,'#B97F2A',2.600)+el(x,y,a-1,b-1,'#FFF3DD',2.800)}
 function bow(x,y){return g(x,y,l('M0 0V-34','#C9566E',5)+p('M0 0C-8 -12 -22 -8 -20 0C-18 8 -8 6 0 0C8 6 18 8 20 0C22 -8 8 -12 0 0Z','#C9566E',2.700)+p('M-3 2L-12 20L-5 18L-1 24L2 3Z','#A63F57',2.400)+c(0,0,4.500,'#E9788E',2.200))}
 function end(){var i,o=r(-6,0,372,440,'--w2',0),N=X.N;for(i=0;i<7;i++)for(var j=0;j<6;j++)o+=g(26+i*52,34+j*52+(i%2?26:0),p('M0 -9C6 -4 6 4 0 9C-6 4 -6 -4 0 -9Z','--w3',0)+c(0,14,2,'--w3',0));
  o+=r(0,0,360,14,'--cr',3);
  if(ph<3){o+=bow(104,58)+bow(256,58)+oval(104,150,62,80)+oval(256,150,62,80);
   o+='<defs><clipPath id="po1"><ellipse cx="104" cy="150" rx="60" ry="78"/></clipPath><clipPath id="po2"><ellipse cx="256" cy="150" rx="60" ry="78"/></clipPath></defs>';
   o+='<g clip-path="url(#po1)">'+g(104,184,k('psa',g(0,0,liz(),0,1.280)))+'</g><g clip-path="url(#po2)">'+g(256,184,k('psb',g(0,0,darcy(),0,1.280)))+'</g>'}
  else{o+=bow(180,46)+oval(180,150,128,92)+'<defs><clipPath id="po1"><ellipse cx="180" cy="150" rx="126" ry="90"/></clipPath></defs><g clip-path="url(#po1)">'+g(134,190,k('psa',g(0,0,liz(),0,1.420)))+g(232,190,k('psb',g(0,0,darcy(),0,1.420)))+'</g>'}
  /* kamin tokchasi */
  o+=r(-6,336,372,20,'--mn',3.400)+r(-6,356,372,9,'--mn2',3)+r(14,365,58,80,'--mn',3.400)+r(288,365,58,80,'--mn',3.400)+r(72,365,216,80,'#3A2438',3.400)+p('M96 445C92 418 112 408 116 392C130 404 132 414 138 420C146 404 156 392 174 376C178 400 200 404 206 420C214 414 216 406 220 398C238 412 264 422 262 445Z','#F08A3C',3)+p('M132 445C132 428 150 424 158 408C176 420 178 430 188 434C194 428 196 424 200 420C214 430 224 436 222 445Z','#FFD75E',0)+g(43,398,c(0,0,13,'--mn2',2.600)+p('M0 -8C5 -3 5 3 0 8C-5 3 -5 -3 0 -8Z','#E6B04A',2))+g(317,398,c(0,0,13,'--mn2',2.600)+p('M0 -8C5 -3 5 3 0 8C-5 3 -5 -3 0 -8Z','#E6B04A',2));
  var B='',H=[30,40,34,46,34,40,30,36,32];for(i=0;i<N;i++){var h=H[i%9],x=180+(i-(N-1)/2)*(300/(N-.2));B+=z.f(i,x,300,40,'-20 -46 40 84',k('pgl',c(0,-h+12,24,'#FFD75E',0,'opacity=".3"'))+r(-6,-h+26,12,h,'#FFF6E2',2.800,2)+p('M-6 '+(-h+26)+'H6V'+(-h+34)+'C3 '+(-h+42)+' 1 '+(-h+36)+' -2 '+(-h+39)+'C-4 '+(-h+44)+' -6 '+(-h+40)+' -6 '+(-h+36)+'Z','#F2DFC0',0)+l('M0 '+(-h+26)+'V'+(-h+21),null,2.400)+k('plt',g(0,-h+24,flame(1.080)))+p('M-13 22H13L9 28H-9Z','#E6B04A',2.600)+p('M-4 28H4L6 36H-6Z','#E6B04A',2.600)+p('M-13 36H13V38H-13Z','#E6B04A',2.600),'Sham')}
  return z.sc(o)+B}
 var A=['Bir qarab qo\'yish','Bir qarab qo\'yish','Qaytib qarash','Birga qolish'][ph],T=['Qarashdi, keyin yana yuz o\'girishdi','Endi Elizabet boshqacha qaraydi','Ikkovi ham ko\'zini olmadi','Bitta romda, bitta hikoyada'][ph];
 var flip='scale(-1,1)';
 /* a = Elizabet (o'ngga qaragan chizilgan), b = Darsi (o'ngga chizilgan, chapga burish uchun flip) */
 var a0=ph===0?flip:ph===1?flip:'none',b0=ph===0?'none':flip,a1='none',b1=flip,a2=ph===0?flip:'none',b2=ph===0?'none':flip;if(ph===3){a0='none';b0=flip}
 return{css:z.pal({ac:['#B4455C','#F79AAE'],vu:['#D9A441','#E6B04A'],vo:['#5F8C62','#A5D3A2'],wa:['#CFE0CB','#4A5C5C'],cr:['#FFF8EA','#A99BB0'],ny:['#7C93C4','#343F6E'],fr:['#FFF8EA','#A99BB0'],cu:['#D9798A','#7E4257'],fl:['#D9A56C','#6B4A4A'],fl2:['#C08A52','#583B40'],w2:['#BFD5C0','#40544F'],w3:['#A9C4AC','#4C635B'],mn:['#FFF8EA','#A99BB0'],mn2:['#EAD9C4','#8C7F98']})+
  '.pzw{display:block;width:100%;height:100%;overflow:visible}.pfl{animation:pfk 1.700s ease-in-out infinite alternate}@keyframes pfk{0%{transform:scale(1,.94) rotate(-3deg)}50%{transform:scale(.94,1.060)}100%{transform:scale(1,.97) rotate(3deg)}}.wk .pbd{animation:pbb .3s ease-in-out infinite alternate}.wk .ph1{animation:pst .6s linear infinite}.wk .ph2{animation:pst .6s linear infinite -.3s}.wk .pgw{animation:pgs .6s ease-in-out infinite alternate;transform-origin:0 -54px}@keyframes pbb{to{transform:translateY(-1.8px)}}@keyframes pst{0%,100%{transform:translateX(5px)}50%{transform:translateX(-6px)}75%{transform:translate(0,-3px)}}@keyframes pgs{from{transform:skewX(-2deg)}to{transform:skewX(3deg)}}'+
  '.dc svg.pcm{left:-.2em;top:-.25em;bottom:auto;width:4em}.dc{width:3.600em;height:4.900em;margin:.25em .6em 0 0}.dc b{position:relative;z-index:1;text-align:center;padding-top:.14em;font-size:4.300em}'+
  '.plt{transform:scale(0);transform-origin:0 6px;transition:transform .45s cubic-bezier(.3,1.600,.5,1)}.on .plt{transform:none}.pgl{opacity:0;transition:opacity .5s}.on .pgl{opacity:1}'+
  '.psa,.psb{transition:transform .7s cubic-bezier(.5,0,.3,1)}.psa{transform:'+a0+'}.psb{transform:'+b0+'}.s1 .psa{transform:'+a1+'}.s1 .psb{transform:'+b1+';transition-delay:.12s}.s2 .psa{transform:'+(ph===3?'translate(7px,0)':a2)+'}.s2 .psb{transform:'+(ph===3?'translate(-7px,0) scale(-1,1)':b2)+'}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-36 -44 72 88',el(0,0,33,41,'#E6B04A',3)+el(0,0,27.500,35.500,'--pg',2.600),'pcm')},
  strip:strip,walk:{gait:'glide',w:51,h:79,cx:.48,cy:.965,v:44,html:lizzy(),name:'Elizabet'},
  tok:function(){return g(0,13,r(-5,-15,10,15,'#FFF6E2',2.600,1.500)+l('M0 -15V-18',null,2)+flameAt(-16)+p('M-11 0H11L8 4H-8Z','#E6B04A',2.400))},mark:function(){return g(0,15,r(-4.500,-17,9,17,'#FFF6E2',2.500,1.500)+flameAt(-18)+p('M-10 0H10L7 4H-7Z','#E6B04A',2.300))},fly:{r1:-20,r2:0},end:end,
  act:A,steps:[['s1',0],['s2',1500]],rest:900,wait:500,
  count:function(n,N){return n<N?'Kamin ustidagi '+N+' shamdan '+n+' tasi yonyapti. O\'chig\'ini bossangiz, so\'zi bilan yonadi.':'Kamin ustidagi hamma sham yonyapti.'},
  ask:'',fin:T,finl:'Bitta romda, kitob ham tugadi'};
 function flameAt(y){return g(0,y,p('M0 0C-6 -3 -6 -10 0 -18C6 -10 6 -3 0 0Z','#FFC23F',2.200)+p('M0 -1.500C-2.500 -3 -2.500 -7 0 -10C2.500 -7 2.500 -3 0 -1.500Z','#FFF3B8',0),0,.8)}});
