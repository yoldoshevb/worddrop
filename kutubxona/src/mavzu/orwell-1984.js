/* 1984: ko'cha bo'ylab ko'z plakatlari. So'z yig'ilsa, bitta ko'z yumiladi. Yakunda ekran, marjonli shisha yoki o'chmaydigan ekran */
KX.mavzu('orwell-1984',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,n1=z.n1,I=X.i,INK='#2B1B3D',RD='#C8372F';
 var ph=I<9?0:I<18?1:I===18?2:I<25?3:4;
 var AL='M-14 0C-8 -11 8 -11 14 0C8 10 -8 10 -14 0Z';
 function eye(on){return on?p(AL,'#F2C7A2',2.500)+l('M-14 0C-8 10 8 10 14 0',null,2.600)+l('M-9 6L-12 11M-3 8L-4 13M3 8L4 13M9 6L12 11',null,2.200):p(AL,'#FFFDF6',2.500)+c(0,0,5.600,'#4F6FA3',2)+c(0,0,2.300,INK,0)+c(1.600,-1.600,1,'#fff',0)}
 function win(){return p('M-40 0V-178H36V0Z','none',0)+z.yu({t:'#4F6FA3',u:'#4F6FA3',h:'#D9B36A',hs:0,ha0:7,e:I>18?'x':'n',sh:'#2F2347',A:I<9?[8,24,20,8,-70]:null})+(I<9?g(20,-104,p('M-7 -11H7V11H-7Z','#A8283F',2.300)+l('M-4 -11V11',null,1.700),14):'')}
 function strip(W){var N=X.N,e=W/N,i,o='',R=X.rng(I+7),cty=I===9||I===10;
  if(cty){o+=r(0,0,W,112,'--sk',0)+p('M0 60C'+W*.2+' 40 '+W*.3+' 66 '+W*.5+' 54S'+W*.8+' 44 '+W+' 60V112H0Z','--hl',2.500);o+=z.rep(W,74,function(x){return g(x+R()*20-10,92,r(-4,-34,8,34,'#8A5A3C',2.500)+p('M0 -78C-24 -78 -26 -52 -20 -42C-14 -30 14 -30 20 -42C26 -52 24 -78 0 -78Z','--le',2.700)+p('M6 -77C24 -74 25 -52 20 -42C17 -34 6 -32 0 -33C16 -42 16 -66 6 -77Z','--le2',0),0,.9+R()*.12)})+z.rep(W,26,function(x){return g(x,98,l('M0 0V-10','#5C8F4A',2)+p('M-4 -14C-4 -20 4 -20 4 -14L2 -10H-2Z','#6E86D6',1.700))})}
  else if(ph===3){o+=r(0,0,W,112,'--ti',0);for(i=0;i<=W/28;i++)o+=l('M'+i*28+' 0V94','--tl',2);o+=l('M0 22H'+W+'M0 46H'+W+'M0 70H'+W,'--tl',2)}
  else{o+=r(0,0,W,112,'--sk',0);var x=0,j=0;while(x<W){var w=62+R()*46,h=14+R()*30;o+=r(x,h,w,90-h,j%2?'--c1':'--c2',2.500);for(var a=x+9;a<x+w-14;a+=17)for(var b=h+8;b<34;b+=15)o+=r(a,b,8,8,R()<.25?'#FFD978':'--wi',1.500);x+=w;j++}o+=l('M0 64H'+W,'--c3',2)}
  for(i=0;i<N;i++){var q=e*(i+.5);o+=g(q,48,(cty?l('M0 14V44',null,5)+l('M0 14V44','#8A8FA0',2):'')+r(-20,-20,40,40,ph===3?'#3A3F55':RD,2.700,ph===3?4:0)+(ph===3?'':r(-20,12,40,8,'#8E2330',2.300))+g(0,-3,eye(0)))+z.w(i,q,45,eye(1))}
  o+=r(-4,92,W+8,24,'--fl',2.500)+l('M0 101H'+W,'--fl2',2);
  return{a:44,z:W-40,y:108,html:z.st(W,o+l('M0 110.500H'+W,null,3))}}
 /* marjonli shisha: tagi (0,0), kengligi 2*R */
 function coral(){return l('M0 0V-26M0 -8L-15 -24V-38M0 -14L14 -28V-42M-15 -28L-24 -36M14 -32L23 -40M0 -26L-6 -44M0 -26L7 -50','#2B1B3D',9)+l('M0 0V-26M0 -8L-15 -24V-38M0 -14L14 -28V-42M-15 -28L-24 -36M14 -32L23 -40M0 -26L-6 -44M0 -26L7 -50','#F0788A',4.600)}
 function dome(){return p('M-60 0C-70 -36 -44 -84 0 -84S70 -36 60 0C40 9 -40 9 -60 0Z','#CDEAF2',3.500,'fill-opacity=".72"')}
 function shine(){return p('M-46 -26C-46 -48 -32 -64 -18 -70C-10 -73 -8 -67 -15 -62C-28 -54 -34 -42 -36 -24C-37 -17 -46 -18 -46 -26Z','#fff',0,'opacity=".9"')+c(-42,-10,4,'#fff',0)}
 function big(){/* katta ekran 50..310 x 30..190 */return r(46,26,268,172,'#4A4F66',3.800,12)+r(60,40,240,144,'--sc',3.200,6)+g(180,112,p('M-92 0C-52 -66 52 -66 92 0C52 60 -52 60 -92 0Z','#FFFDF6',3.600)+k('gir',c(0,-2,37,'#4F6FA3',3.400)+c(0,-2,25,'#6E8FC4',0)+c(0,-2,16,INK,0)+c(10,-13,6,'#fff',0))+k('gld',p('M-92 0C-52 -66 52 -66 92 0C52 60 -52 60 -92 0Z','#E8B48E',3.600)+l('M-92 0C-52 60 52 60 92 0',null,5)+l('M-64 26L-74 40M-36 40L-42 56M0 45V62M36 40L42 56M64 26L74 40',null,4))+l('M-92 0C-52 -66 52 -66 92 0',null,6))+c(290,191,3,RD,0)}
 function end(){var i,N=X.N,B='',o='',y=234;
  if(ph===3){o=r(-6,0,372,440,'--ti',0);for(i=0;i<10;i++)o+=l('M'+i*40+' 0V392','--tl',3);for(i=1;i<10;i++)o+=l('M0 '+i*40+'H360','--tl',3)}else o=r(-6,0,372,440,'--rm',0)+r(0,0,360,20,'--rm2',0)+l('M0 20H360','--rm3',3);
  if(ph===0||ph===3)o+=big();
  if(ph===1||ph===2){/* xona: oyna, parda va katta shisha */
   o+=r(98,28,164,150,'#BFE3F0',3.600)+c(214,70,17,'#FFD75E',3)+l('M98 128C130 140 230 140 262 126',null,2.500)+[[120,'#fff'],[160,'#F4B6C6'],[204,'#fff']].map(function(q){return p('M'+q[0]+' 133H'+(q[0]+26)+'V164H'+q[0]+'Z',q[1],2.600)}).join('')+l('M180 28V178M98 100H262',null,3.400)+p('M80 18H128C126 80 110 130 84 184H74Z','--cu',3.500)+p('M280 18H232C234 80 250 130 276 184H286Z','--cu',3.500)+l('M66 18H294','#8A5A3C',7)}
  if(ph===4){o+=r(70,24,220,166,'--rm2',3.500,4)+l('M92 56H268M92 88H268M92 120H268M92 152H210','--rm3',4)+[[100,56,70],[190,56,60],[96,88,44],[156,88,90],[92,120,120],[130,152,60]].map(function(q){return l('M'+q[0]+' '+q[1]+'h'+q[2],RD,7)}).join('')}
  o+=ph===3&&I!==24?r(-6,392,372,54,'--tl',3.600):r(-6,330,372,20,'--tb',3.600)+r(-6,350,372,96,'--tb2',0)+l('M0 350H360',null,3);
  if(ph===0){/* kundalik: muqova ochiladi */
   o+=el(180,340,118,10,'#1E1530',0,'opacity=".22"')+p('M182 270H284L298 338H182Z','#FFF6DC',3.400)+k('gwr',l('M198 288H272M199 302H276M200 316H262','#4F6FA3',3.200))+k('gco',p('M182 268H286L300 340H182Z',RD,3.600)+p('M182 268H194V340H182Z','#8E2330',3)+l('M212 288H270','#F0B84A',3))+g(76,336,dome()+g(0,-6,coral(),0,1)+shine(),0,.72)+g(316,328,l('M0 0L22 -64',null,8)+l('M2 -6L22 -64','#E6B04A',4)+p('M-1 3L-3 -8L6 -5Z','#FFFDF6',2.300))}
  if(ph===1){o+=el(180,342,150,12,'#1E1530',0,'opacity=".24"')+g(180,340,dome()+k('gcr',coral())+k('gpp',g(-17,-4,z.od({t:'#4F6FA3',u:'#4F6FA3',h:'#D9B36A',e:'s',R:'d',L:'d',lx:1}),0,.32)+g(12,-4,z.od({t:'#4F6FA3',u:'#4F6FA3',belt:RD,h:'#3A2A30',hs:4,e:'s',L:'d',R:'d',lx:-1}),0,.3))+shine(),0,1.080)}
  if(ph===2){var S=[[-34,-10,-22],[-8,-16,10],[22,-8,30],[46,-14,-14],[4,-46,4]];o+=el(180,342,150,12,'#1E1530',0,'opacity=".24"')+k('gwh',g(180,340,dome()+coral()+shine(),0,1.150))+k('gbr',S.map(function(q,j){return g(180+q[0]*1.700,336+q[1]*.6,p(['M-22 4L-10 -20L14 -14L20 5Z','M-16 5L-4 -26L15 4Z','M-18 4L6 -18L20 2Z','M-12 4L-6 -16L14 -6L12 5Z','M-20 2L0 -14L18 4Z'][j],'#CDEAF2',3),q[2]*.5)}).join('')+g(178,344,l('M0 0L10 -9L20 -8M10 -9L12 -18','#2B1B3D',9)+l('M0 0L10 -9L20 -8M10 -9L12 -18','#F0788A',4.600)))}
  if(ph===3&&I===24)o+=g(96,334,z.ot('#FFFDF6'),0,1.100)+g(262,332,p('M-20 -52H20L13 0H-13Z','#E9F4F8',3.200)+p('M-17 -30H17L13 0H-13Z','#F0D9A0',2.600)+p('M20 -52L28 -62L34 -52L26 -46Z','#7DA653',2.500));
  if(ph===3&&I!==24)o+=g(180,434,z.od({t:'#8A8FA0',u:'#8A8FA0',h:'#C9B48A',hs:3,e:I===23?'o':'x',ly:-1,L:'d',R:'d'}),0,.78);
  if(ph===4)o+=k('gb1',[0,1,2,3].map(function(j){return r(76+j*4,318-j*16,190-j*8,16,['#4F6FA3','#FFF6DC','#4F6FA3','#FFF6DC'][j],3.200,2)}).join(''))+k('gb2',r(96,300,168,30,RD,3.600,3)+l('M112 315H200','#F0B84A',4)+l('M112 324H170','#F0B84A',2.500));
  for(i=0;i<N;i++){var w=Math.min(46,336/N),x=180+(i-(N-1)/2)*w;B+=z.f(i,x,y,w-3,'-23 -23 46 46',r(-20,-20,40,40,ph===3?'#3A3F55':RD,2.900,ph===3?4:0)+k('gop',eye(0))+k('gcl',eye(1)),'Ko\'z plakati')}
  return z.sc(o)+B}
 var F=['Ekran uxladi, kundalik ochildi','Shisha ichida ikki kishilik xona bor','Marjonli shisha sindi',I===24?'Ekran o\'chmadi, shaxmat donasi yolg\'iz qoldi':'Bu yerda ekran o\'chmaydi',''][ph];
 return{css:z.pal({ac:['#B02F2A','#FF9C90'],vu:['#C8372F','#F08A7E'],vo:['#4F6FA3','#A9C2EC'],sk:['#CBD6DA','#3E4356'],hl:['#A9CC7E','#5C7050'],le:['#7DB45C','#4E6E48'],le2:['#5F9448','#3E5A3C'],ti:['#E9EDEA','#5E6272'],tl:['#C6CFCD','#4A4E5E'],c1:['#A7ADB5','#565B6E'],c2:['#8F96A2','#4A4F62'],c3:['#737A88','#3E4254'],wi:['#5E6678','#2E3244'],fl:['#7A8090','#3E4254'],fl2:['#5E6474','#2F3344'],sc:['#8FB3C4','#4C6272'],rm:['#C9C3AE','#524E4C'],rm2:['#B3AD98','#454240'],rm3:['#938D7A','#3A3736'],cu:['#C98A5A','#7A5442'],tb:['#A8683F','#6A4634'],tb2:['#8A5434','#523628']})+
  '.gwk{display:block;width:100%;height:100%;overflow:visible}.dc svg.gcm{left:0;top:auto;bottom:-.05em;width:2.500em}'+
  '.gcl{opacity:0}.on .gcl{opacity:1}.on .gop{opacity:0}.gir{animation:gir 5s ease-in-out infinite}@keyframes gir{0%,18%{transform:translateX(-24px)}32%,52%{transform:translateX(22px)}66%,82%{transform:none}100%{transform:translateX(-24px)}}'+
  '.gld{transform:scaleY(0);transform-origin:0 -50px}'+
  (ph===3?'.s1 .gld{animation:gln 2.300s ease-in-out both}@keyframes gln{0%{transform:scaleY(0)}30%,55%{transform:none}66%,100%{transform:scaleY(0)}}':'.s1 .gld{transform:none;transition:transform .8s cubic-bezier(.5,0,.2,1)}')+
  '.gwr{opacity:0;transition:opacity .5s ease 1.500s}.s1 .gwr{opacity:1}.gco{transform-origin:182px 300px;transition:transform .9s cubic-bezier(.45,0,.25,1) .75s}.s1 .gco{transform:scaleX(-.98)}'+
  '.gcr{transition:transform .8s ease,opacity .8s}.s1 .gcr{opacity:.28}.gpp{opacity:0;transition:opacity .9s ease .5s}.s1 .gpp{opacity:1}'+
  '.gbr{opacity:0}.s1 .gbr{opacity:1;transition:opacity .05s .5s}.s1 .gwh{transform:translateY(16px);opacity:0;transition:transform .45s cubic-bezier(.6,0,1,.7),opacity .05s .48s}'+
  '.gb1{transition:transform .7s ease;transform-origin:180px 334px}.s1 .gb1{transform:scaleY(.12)}.gb2{transform:translateY(-46px);transition:transform .7s ease}.s1 .gb2{transform:none}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-22 -22 44 44',r(-20,-20,40,40,RD,2.700)+r(-20,12,40,8,'#8E2330',2.300)+g(0,-3,eye(0)),'gcm')},
  strip:strip,walk:{gait:'walk',w:32,h:76,cy:.97,v:40,html:z.wk('-38 -178 76 182',win(),'gwk'),name:'Uinston'},
  tok:function(){return g(0,0,eye(1),0,1.150)},mark:function(){return g(0,0,r(-16,-16,32,32,RD,2.600)+eye(0),0,1)},fly:{r1:-14,r2:0},end:end,
  act:['Ekranni uxlatish','Shishaga qarash','Eshik taqilladi','Ekranni o\'chirish','Lug\'atni yopish'][ph],steps:[['s1',0]],rest:ph===3?2400:1900,wait:500,
  count:function(n,N){return n<N?N+' ko\'zdan '+n+' tasi yumildi. Ochiq ko\'zni bossangiz, so\'zi bilan yumiladi.':'Hamma ko\'z yumildi.'},
  ask:'',fin:F,finl:'Lug\'at yupqalashdi, kitob tugadi'}});
