/* Jarayon: tugamaydigan idora yo'lagi. So'z yig'ilsa, bitta qulf ochiladi. Yakunda eshik ochiladi, orqasida yana eshik */
KX.mavzu('kafka-the-trial',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,I=X.i,INK='#2B1B3D',GD='#E9B949';
 function lock(on){return(on?l('M-6 -4V-11A6 6 0 0 1 6 -13',null,6.500)+l('M-6 -4V-11A6 6 0 0 1 6 -13','#DDE2E8',2.400):l('M-6 -4V-8A6 6 0 0 1 6 -8V-4',null,6.500)+l('M-6 -4V-8A6 6 0 0 1 6 -8V-4','#DDE2E8',2.400))+r(-11,-5,22,18,on?GD:'#8A8296',2.600,4)+r(5,-3.700,4.700,15.400,on?'#C48F2C':'#6B6478',0,2)+c(-1,2.500,2.300,INK,0)+l('M-1 3V8',null,2)}
 var K={t:'#33303F',u:'#33303F',v:'#FFFDF6',tie:'#7A2E3A',h:'#2F2430',ha:'kot',hc:'#23202C'};
 function strip(W){var N=X.N,e=W/N,i,o=r(0,0,W,112,'--wl',0)+r(0,60,W,34,'--wd',0)+l('M0 60H'+W,null,2.500)+z.rep(W,18,function(x){return l('M'+x+' 64V92','--wd2',2)})+r(0,0,W,7,'--wd',2),dw=Math.min(36,e*.66);
  for(i=0;i<N;i++){var q=e*(i+.5);o+=r(q-dw/2-3,20,dw+6,74,'--fr',2.600)+r(q-dw/2+1,24,dw-2,10,'#FFE9A0',2)}
  for(i=0;i<N;i++){q=e*(i+.5);var x=q-dw/2,A=r(x,38,dw,56,'--dr',2.600)+r(x+5,43,dw-10,18,'--gl',2)+l('M'+(x+8)+' 57L'+(x+15)+' 46','#fff',2)+r(x+5,67,dw-10,20,'--dr2',2),
   B=r(x,38,dw,56,'#FFE9A0',2.600)+p('M'+x+' 38L'+(x+dw*.36)+' 33V101L'+x+' 94Z','--dr',2.600)+p('M'+(x+3.500)+' 45L'+(x+dw*.36-3.500)+' 42V60L'+(x+3.500)+' 61Z','--gl',1.800);
   o+=A+g(x+dw-8,69,lock(0),0,.5)+z.w(i,q,63,g(-q,-63,B,0,1)+g(dw*.2,8,lock(1),0,.62))}
  o+=r(-4,94,W+8,22,'--fl',2.500)+z.rep(W,44,function(x,j){return j%2?r(x-22,97,44,17,'--fl2',0):''})+l('M0 110.500H'+W,null,3);
  return{a:44,z:W-40,y:108,html:z.st(W,o)}}
 function P(o,x,s){return g(x||0,0,z.od(o),0,s||.86)}
 function lamp(x,y){return l('M'+x+' '+y+'v26',null,3)+p('M'+(x-15)+' '+(y+40)+'C'+(x-13)+' '+(y+28)+' '+(x-6)+' '+(y+25)+' '+x+' '+(y+25)+'S'+(x+13)+' '+(y+28)+' '+(x+15)+' '+(y+40)+'Z','#3F6B5C',2.700)+c(x,y+43,5,'#FFE06B',2)}
 function pile(x,n,s){var o='',i;for(i=0;i<n;i++)o+=r(x+(i%2?3:0),-9*(i+1),s,9,['#FFF6DC','#E3C48C','#C9D4DC'][i%3],2.200,1.500);return o+l('M'+(x+s*.6)+' 0V'+-9*n,'#B02F2A',2)}
 /* ikkinchi eshik orqasi: (0,0) pol o'rtasi, eni 108, bo'yi 192 */
 function SC(){switch(I){
  case 0:return P({t:'#3B3448',u:'#3B3448',belt:'#C48F2C',h:'#5A3A28',b:1,e:'s',R:'h',L:'p'})+g(-37,-2,r(-13,-46,26,46,'#A8683F',2.500)+el(0,-48,14,4,'#FFFDF6',2.300)+c(2,-52,5,'#C8372F',2.200)+l('M2 -57V-60',null,2));
  case 1:return P({t:'#4A3A34',u:'#4A3A34',v:'#FFFDF6',col:1,h:'#D9D2C4',hs:3,b:2,e:'n',R:'d',L:'u'})+r(-50,-44,100,44,'#8A5434',3)+r(-54,-50,108,8,'#A8683F',2.700)+g(-24,-50,pile(-12,1,26))+g(20,-50,p('M-12 0C-8 -5 -3 -5 0 -1C3 -5 8 -5 12 0V-3C8 -8 3 -8 0 -4C-3 -8 -8 -8 -12 -3Z','#FFF6DC',2));
  case 2:return r(-22,-78,44,56,'#8A5434',2.700)+r(-28,-86,56,9,'#A8683F',2.500)+g(4,-86,p('M-17 0C-11 -7 -4 -7 0 -2C4 -7 11 -7 17 0Z','#FFF6DC',2.300)+l('M0 -2V0',null,1.700))+g(-18,-86,r(-6,-16,6,16,'#A8283F',2)+r(0,-13,5,13,'#3F6B5C',2),0)+[0,1].map(function(j){return g(0,-20+j*21,l('M'+(-36-j*8)+' -9V5M'+(36+j*8)+' -9V5',null,3.200)+r(-42-j*8,-15,84+j*16,7,'#C08A50',2.600)+r(-42-j*8,-29,84+j*16,9,'#B97A4A',2.600)+l('M'+(-34-j*8)+' -20V-15M'+(34+j*8)+' -20V-15',null,3))}).join('')+lamp(0,-192);
  case 3:return P({fem:1,t:'#7A6A8C',u:'#5C4E6E',h:'#E0B86A',hs:1,col:'#FFFDF6',e:'x',R:'f',L:'f'})+l('M39 0V-62C39 -72 28 -72 28 -64',null,6)+l('M39 0V-62C39 -72 28 -72 28 -64','#A8683F',2.500);
  case 4:return pile(-50,8,38)+pile(8,11,36)+pile(-18,4,30)+g(-6,-36,r(-4,-18,8,18,'#FFFDF6',2.300)+k('tfl',p('M0 -32C6 -25 5 -19 0 -19S-6 -25 0 -32Z','#FFB23E',2.200)));
  case 5:return g(-31,-133,r(-4,-24,8,28,'#FFFDF6',2.300)+k('tfl',p('M0 -40C6 -32 5 -26 0 -26S-6 -32 0 -40Z','#FFB23E',2.200)))+P({fem:1,t:'#33303F',u:'#33303F',ap:'#FFFDF6',col:'#FFFDF6',h:'#2F2430',hs:2,e:'g',lx:-1,L:'u',R:'d'});
  case 6:return l('M-30 0L-14 -120M26 0L10 -120M-2 0V-120',null,7)+l('M-30 0L-14 -120M26 0L10 -120M-2 0V-120','#B97A4A',3)+r(-36,-128,66,82,'#5C4632',3)+g(-3,-50,p('M-24 0C-24 -26 -12 -32 0 -32S24 -26 24 0Z','#23202C',2.500)+c(0,-44,12,'#F2C7A2',2.500)+p('M-12 -48C-10 -62 10 -62 12 -48Z','#23202C',2.300)+p('M-7 -38C-7 -26 7 -26 7 -38C3 -41 -3 -41 -7 -38Z','#D9D2C4',2)+l('M-7 -46H-3M3 -46H7',null,2.600)+l('M-30 0H28',null,0))+l('M-36 -44H30',null,6)+g(40,-30,r(-7,-4,14,34,'#8A8296',2.500,2)+l('M-3 -4L-6 -24M3 -4L6 -26','#A8683F',3));
  case 7:return P({t:'#6B5A4A',u:'#4A3F38',h:'#2F2430',hs:3,b:2,e:'o',R:'c',L:'c'},0,.8)+pile(-52,4,24);
  case 8:return g(0,0,p('M-54 0V-192H54V0Z','#FFE48A',0)+k('tnu',l('M0 -96L-46 -184M0 -96L0 -186M0 -96L46 -184M0 -96L-49 -96M0 -96L49 -96M0 -96L-47 -14M0 -96L47 -14','#FFF6C8',9)))+P({t:'#7A5A3C',u:'#6B4A30',coat:2,col:'#C9B48A',h:'#23202C',b:3,ha:'rum',hc:'#5C4632',e:'x',R:'h',L:'h'},0,.98);
  default:return r(-54,-192,108,192,'#33415E',0)+[[-34,-170],[-6,-170],[22,-170],[-34,-132],[22,-132],[-34,-94],[-6,-94],[22,-94]].map(function(q){return r(q[0],q[1],20,26,'#222B42',2.300)}).join('')+r(-10,-136,28,32,'#FFE06B',2.700)+g(4,-104,k('tqo',p('M-7 0C-7 -9 -4 -11 0 -11S7 -9 7 0Z','#7A2E3A',2)+c(0,-16,5.500,'#F2C7A2',2)+l('M-5 -8L-15 -17M5 -8L15 -17',null,6)+l('M-5 -8L-15 -17M5 -8L15 -17','#F2C7A2',2.600)))}}
 function leaf(x,y,w,h,s){return r(x,y,w,h,'--dr',3.500*s)+r(x+w*.12,y+w*.13,w*.76,h*.4,'--gl',3*s)+l('M'+(x+w*.24)+' '+(y+h*.36)+'L'+(x+w*.48)+' '+(y+h*.12)+'M'+(x+w*.42)+' '+(y+h*.38)+'L'+(x+w*.6)+' '+(y+h*.2),'#fff',5*s)+r(x+w*.12,y+h*.58,w*.76,h*.33,'--dr2',3*s)+c(x+w*.92,y+h*.52,6.500*s,GD,2.600*s)}
 function end(){var i,N=X.N,B='',o=r(-6,0,372,440,'--wl',0)+r(0,214,360,118,'--wd',0)+l('M0 214H360',null,3.200)+z.rep(360,30,function(x){return l('M'+x+' 220V328','--wd2',3)})+
   r(-6,332,372,114,'--fl',3.500);for(i=0;i<4;i++)for(var j=0;j<2;j++)o+=p('M'+(i*104-30+j*52+(j?-6:0))+' '+(334+j*48)+'h52l'+(i<2?-8:8)+' 48h-56z','--fl2',0);
  o+=r(20,20,320,8,'#8A5434',3,4)+r(78,68,204,266,'--fr',3.600);
  /* birinchi eshik ichi */
  o+=r(90,80,180,252,'--in',3)+p('M90 332L106 308H254L270 332Z','--fl2',2.500)+l('M90 80L106 92M270 80L254 92',null,2.500)+r(106,92,148,216,'--in2',2.500)+r(117,104,126,206,'--fr',3)+r(126,113,108,195,'--rm',2.700)+
   p('M126 308V286H234V308Z','--fl',2.300)+g(180,304,SC())+k('td2',leaf(126,113,108,195,.8))+k('td1',leaf(90,80,180,252,1.150))+
   g(48,430,z.yu({t:K.t,u:K.u,v:K.v,tie:K.tie,h:K.h,ha:'kot',hc:K.hc,e:'n'}),0,.86);
  for(i=0;i<N;i++){var x=180+(i-(N-1)/2)*39.500;B+=z.f(i,x,46,37,'-18 -22 36 44',l('M0 -22V-14',null,3)+k('gop',g(0,3,lock(0)))+k('gcl',g(0,3,lock(1))),'Qulf')}
  return z.sc(o)+B}
 return{css:z.pal({ac:['#35695A','#9CCDB9'],vu:['#A97418','#E7BE6B'],vo:['#35695A','#9CCDB9'],wl:['#D9DDC4','#4A5148'],wd:['#7FA08F','#3C544B'],wd2:['#6A8B7B','#314740'],fr:['#5C4632','#33281F'],dr:['#C08A50','#6E4F32'],dr2:['#A8743E','#5C4128'],gl:['#D7E9E4','#5E7672'],fl:['#D9CBB0','#4F473E'],fl2:['#B9A585','#403932'],'in':['#8FA39A','#3A4742'],in2:['#AEBDB0','#46534D'],rm:['#F0E3C4','#6A6152']})+
  '.twk{display:block;width:100%;height:100%;overflow:visible}.dc svg.tcm{left:0;top:auto;bottom:-.05em;width:2em}'+
  '.gcl{opacity:0}.on .gcl{opacity:1}.on .gop{opacity:0}'+
  '.td1,.td2{transition:transform .85s cubic-bezier(.5,0,.25,1)}.td1{transform-origin:90px 80px}.td2{transform-origin:126px 113px;transition-delay:.8s}.s1 .td1{transform:scaleX(.075) skewY(10deg)}.s1 .td2{transform:scaleX(.06) skewY(9deg)}'+
  '.tfl{animation:tfl 1.300s ease-in-out infinite alternate}@keyframes tfl{to{transform:scale(1.080,.92)}}.tqo{animation:tfl 1.600s ease-in-out infinite alternate}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-22 -34 44 66',r(-20,-32,40,62,'#5C4632',2.700)+r(-15,-27,30,57,'#C08A50',2.300)+r(-10,-22,20,20,'#D7E9E4',2.300)+l('M-6 -7L3 -18','#fff',2.500)+r(-10,6,20,17,'#A8743E',2.200)+c(9,2,2.500,GD,1.800),'tcm')},
  strip:strip,walk:{gait:'walk',w:34,h:78,cy:.97,v:36,html:z.wk('-38 -184 76 188',z.yu({t:K.t,u:K.u,v:K.v,tie:K.tie,h:K.h,ha:'kot',hc:K.hc,e:'n'}),'twk'),name:'Yozef K.'},
  tok:function(){return g(0,2,lock(1),0,1.050)},mark:function(){return g(0,2,lock(0),0,1.100)},fly:{r1:-20,r2:0},end:end,
  act:'Eshikni ochish',steps:[['s1',0]],rest:2200,wait:500,
  count:function(n,N){return n<N?N+' qulfdan '+n+' tasi ochildi. Yopiq qulfni bossangiz, so\'zi bilan ochiladi.':'Hamma qulf ochildi.'},
  ask:'',fin:['Eshik orqasida soqchi, nonushtangiz esa uning qo\'lida','Eshik orqasida yana eshik, undan keyin sudya','Sud zali bo\'sh, stolda faqat kitob','Eshikda kutilgan odam emas, uning dugonasi','Tor xonada sham va qog\'ozlar','Eshikni Leni ochdi, qo\'lida sham','Eshik rassom Titorellining xonasiga olib chiqdi','Eshik orqasida Blok, u yillardan beri kutadi','Qonun eshigi ochiq, lekin oldida darvozabon turibdi','Uzoq derazada kimdir ikki qo\'lini cho\'zdi'][I],finl:'Eshiklar tugadi, kitob ham'}});
