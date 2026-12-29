/* Vabo: Oran shahri. Har so'z bitta darchani ochib, chirog'ini yoqadi. Kalamush sakrab yuradi. Shahar darvozasi 2-bobda yopiladi, oxirgi bobda dengizga ochiladi */
KX.mavzu('camus-the-plague',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,I=X.i,OQ='#FFFDF6',GD='#E8B84A',DR='#4F7F78',YOP=I===1,OCH=I===9,KAL=I===0||I===8;
 function kal(){return p('M-26 -5C-40 -2 -46 -10 -56 -6',null,3.500)+p('M-26 -5C-28 -18 -16 -26 -2 -25C10 -25 18 -22 26 -15C31 -12 34 -9 33 -7C31 -4 22 -3 14 -3H-20C-24 -3 -26 -4 -26 -5Z','#8D8794',3)+p('M-26 -5C-27 -12 -23 -18 -17 -21C-19 -12 -12 -8 -2 -7H20L14 -3H-20C-24 -3 -26 -4 -26 -5Z','#6E6878',0)+c(13,-24,6.500,'#C98F94',2.700)+c(23,-15,2,'#2B1B3D',0)+c(33.500,-9,2.300,'#E58A8A',1.500)+l('M27 -8L35 -3M26 -7L31 -1',null,1.300)+k('vy1',l('M10 -4L13 1H18',null,3))+k('vy2',l('M-14 -4C-18 -2 -17 1 -8 1',null,3.500))}
 /* darcha: markaz (0,0), 24x30 */
 function dar(on){return on?p('M-10 15V-6C-10 -19 10 -19 10 -6V15Z','#FFD979',2.500)+p('M-10 15V-6C-10 -10 -8 -13 -5 -14.500C-4 -4 -3 4 -3 15Z','#FFEDB5',0)+l('M0 -16V15M-10 0H10',null,1.800)+p('M-10 -8L-19 -12V14L-10 15ZM10 -8L19 -12V14L10 15Z',DR,2.300)+l('M-17 -4L-12 -2M-17 3L-12 4M-17 9L-12 10M17 -4L12 -2M17 3L12 4M17 9L12 10',null,1.500)+p('M-13 15H13V19H-13Z','#C9805A',2)
  :p('M-10 15V-6C-10 -19 10 -19 10 -6V15Z','--v0',2.500)+l('M0 -16V15M-7 -6H-3M-7 0H-3M-7 6H-3M3 -6H7M3 0H7M3 6H7',null,1.700)+p('M-13 15H13V19H-13Z','#C9805A',2)}
 function strip(W){var N=X.N,e=W/N,i,sp=[],o=r(0,0,W,112,'--vs',0),x,h;
  for(i=0;i<N;i++){x=e*i;h=[18,8,22,12,6,20,10,16][i%8];o+=p('M'+(x-1)+' 92V'+h+'H'+(x+e+1)+'V92Z',i%2?'--va':'--vb',2.500)+(i%3===0?p('M'+(x+e*.3)+' '+h+'c0 -12 '+e*.4+' -12 '+e*.4+' 0Z',i%2?'--vb':'--va',2.300):l('M'+(x+4)+' '+(h+6)+'h'+(e-8),null,1.700))}
  for(i=0;i<N;i++)o+=g(e*(i+.5),54,dar(0));
  o+=r(-4,90,W+8,26,'--vy',2.500);for(i=0;i*34<W;i++)o+=l('M'+(i*34+6)+' 101h16',null,1.700,' opacity=".4"');
  for(i=0;i<N;i++){o+=z.w(i,e*(i+.5),54,dar(1));sp.push(e*(i+.5))}
  return{sp:sp,y:107,html:z.st(W,o)}}
 function riy(o){o.t=OQ;o.u='#5A6B8A';o.coat=1;o.v='#8FB8C4';o.h='#2B2430';return z.od(o)}
 function taru(o){o.t='#8A6A4E';o.u='#5C4A3E';o.v=OQ;o.h='#6A4A34';return z.od(o)}
 function ramb(o){o.t='#C9A86A';o.u='#4A4658';o.coat=1;o.v=OQ;o.h='#8A4A2E';o.hs=5;return z.od(o)}
 function gran(o){o.t='#6A6E7C';o.u='#4F5262';o.v=OQ;o.tie='#3E6E8A';o.h='#B9B2AC';o.b=1;return z.od(o)}
 function kisi(){var Y=426;switch(I){
  case 0:return g(76,Y,riy({e:'o',L:'d',R:'o',lx:1}),0,.84)+g(300,Y,z.od({t:'#5C6B8A',u:'#4A4658',h:'#B9B2AC',b:1,ha:'kep',hc:'#3E4A66',e:'a',L:'h',R:'d',lx:-1}),0,.8);
  case 1:return g(84,Y,riy({e:'x',L:'d',R:'c',lx:1}),0,.84)+g(288,Y,z.od({t:'#7A8A6E',u:'#5A5468',coat:1,v:OQ,tie:'#7A3E34',h:'#E4DED2',b:2,gl:1,e:'x',L:'o',R:'d',lx:-1}),0,.8);
  case 2:return g(74,Y,riy({e:'x',L:'d',R:'d',lx:1}),0,.82)+g(150,Y,z.od({fem:1,t:'#B5728A',u:'#B5728A',h:'#4A3A32',hs:4,e:'x',L:'d',R:'c',lx:1}),0,.74)+g(296,Y,ramb({e:'a',L:'o',R:'d',lx:-1}),0,.82);
  case 3:return g(70,Y,riy({e:'s',L:'d',R:'p',lx:1}),0,.8)+g(180,Y,gran({e:'n',L:'d',R:'d'}),0,.76)+g(292,Y,taru({e:'g',L:'p',R:'d',lx:-1}),0,.84)+[180,292,70].map(function(x){return p('M'+(x+(x===180?-19:x===70?13:-29))+' '+(Y-80)+'h12v9h-12z',OQ,1.800)}).join('');
  case 4:return g(180,Y,r(-104,-62,196,44,'#E8D9B4',3)+r(-104,-34,196,16,'#A8553F',0)+r(-104,-62,196,44,null,3)+[-84,-48,-12,24,60].map(function(x){return r(x,-55,24,18,'#8FB8C4',2.300)}).join('')+p('M-110 -62H98L88 -74H-100Z','#C9A05A',3)+[-62,50].map(function(x){return c(x,-14,12,'#5A5468',3)+c(x,-14,4,GD,1.500)}).join('')+l('M-10 -74L10 -96M-6 -96H26',null,3))+g(322,Y,riy({e:'x',L:'d',R:'d',lx:-1}),0,.74);
  case 5:return g(96,Y,ramb({e:'n',L:'d',R:'p',lx:1}),0,.86)+g(262,Y,riy({e:'s',L:'p',R:'d',lx:-1}),0,.86)+g(26,Y,r(-16,-30,40,28,'#A8683F',2.800)+p('M-4 -30V-38H12V-30',null,2.800)+l('M-16 -18H24',null,2));
  case 6:return g(90,Y,riy({e:'x',L:'d',R:'d',lx:1}),0,.84)+g(278,Y,z.od({t:'#33293E',u:'#33293E',coat:2,h:'#4A3A32',gl:1,e:'x',L:'c',R:'c',lx:-1}),0,.84)+g(184,Y,l('M0 0V-52',null,3.500)+[0,1,2,3].map(function(a){return g(0,-54,p('M0 0C2 -12 12 -16 18 -12L6 0Z',a%2?'#E8A84A':'#D8685A',2.300),a*90)}).join('')+c(0,-54,3,OQ,1.800));
  case 7:return g(96,Y,taru({e:'s',L:'d',R:'p',lx:1}),0,.86)+g(262,Y,riy({e:'s',L:'c',R:'d',lx:-1}),0,.84);
  case 8:return g(92,Y,gran({e:'g',L:'d',R:'o',lx:1}),0,.82)+g(290,Y,riy({e:'g',L:'d',R:'d',lx:-1}),0,.84);
  default:return g(94,Y,ramb({e:'g',L:'d',R:'p',lx:1}),0,.84)+g(152,Y,z.od({fem:1,t:'#D8685A',u:'#D8685A',h:'#5A3A2A',hs:2,e:'g',L:'p',R:'d',lx:-1}),0,.78)+g(300,Y,riy({e:'s',L:'d',R:'d',lx:-1}),0,.82)}}
 function end(){var i,N=X.N,B='',o=r(-6,0,372,440,'--vs',0),n2=Math.ceil(N/2),xs,lf='M0 0H54V120H0Z';
  o+=c(292,58,24,'--vq',2.800)+p('M-6 170V64H56V44H104V170ZM256 170V52H306V76H366V170Z','--vc',2.800);
  o+=p('M-6 330V112H112V330ZM248 330V112H366V330Z','--va',3.200)+l('M-6 126H112M248 126H366',null,2.500)+p('M104 330V104C104 84 134 66 180 66S256 84 256 104V330Z','--vb',3.500)+p('M124 330V176C124 140 150 122 180 122S236 140 236 176V330Z','--vh',3.200)
   +'<g>'+p('M124 246H236V286H124Z','#4FA3C4',0)+l('M124 246H236',null,2.500)+l('M136 258h22M178 264h26M206 252h18','#CDEBF2',2.500)+g(186,246,p('M-16 -2H16L11 6H-11Z','#8A5434',2.300)+p('M0 -4V-34L16 -7ZM-3 -4V-28L-14 -7Z',OQ,2.300))+p('M124 286H236V330H124Z','#E3CB98',0)+p('M124 330V176C124 140 150 122 180 122S236 140 236 176V330Z',null,3.200)+'</g>'
   +l('M180 84V96M160 90l4 9M200 90l-4 9M142 98l6 8M218 98l-6 8',null,2.300);
  function leaf(s){return p('M0 330V122C'+(-s*30)+' 122 '+(-s*56)+' 140 '+(-s*56)+' 176V330Z','#8A5A3C',3)+l('M'+(-s*18)+' 126V330M'+(-s*37)+' 134V330',null,2)+p('M0 204H'+(-s*56)+'V216H0ZM0 282H'+(-s*56)+'V294H0Z','#5A5468',2.300)+c(-s*8,250,5,GD,2.300)}
  o+='<g transform="translate(180 0)">'+k('vl1','<g>'+leaf(1)+'</g>')+k('vl2','<g>'+leaf(-1)+'</g>')+'</g>';
  o+=r(-6,328,372,118,'--vy',3.200)+[0,1,2,3,4,5,6].map(function(a){return l('M'+(a*56+(a%2)*20)+' '+(350+(a%3)*30)+'h26',null,2,' opacity=".35"')}).join('');
  o+=kisi();
  if(KAL)o+=[0,1,2].map(function(a){return '<g transform="translate('+(150+a*44)+' '+(352+a*24)+')">'+k('vkl vk'+a,g(0,0,kal(),0,.72))+'</g>'}).join('');
  if(OCH)o+=[[40,24],[96,54],[150,30],[214,40],[250,16],[330,36]].map(function(q,j){return p('M'+q[0]+' '+q[1]+'c-7 -9 -16 -8 -20 -2c7 -2 13 1 20 8c7 -7 13 -10 20 -8c-4 -6 -13 -7 -20 2z',OQ,2.300)}).slice(0,5).map(function(s,j){return k('vch',s)}).join('');
  o=k('vsn',o)+k('vky',r(-6,0,372,440,'#2E2450',0))+g(YOP||OCH||KAL?142:180,YOP||OCH||KAL?196:108,k('vlm',c(0,8,26,'#FFE08A',0))+l('M-14 -10H0V-2',null,3)+k('vl0',p('M-6 0H6L8 16H-8Z','#7A7684',2.300))+k('vlo',p('M-6 0H6L8 16H-8Z','#FFD23E',2.300))+p('M-8 0L0 -6L8 0Z','#4A4658',2.300));
  for(i=0;i<N;i++){var a=i%n2,s=i<n2?0:1,x=s?278+(a%2)*52:30+(a%2)*52,y=(I===1||1?166:0)+((a/2)|0)*70;B+=z.f(i,x,y,48,'-21 -20 42 42',k('gop',dar(0))+k('gcl',dar(1)),'Darcha')}
  return z.sc(o)+B}
 var ACT=KAL?(I?'Tirik kalamushni kutib olish':'Kechki shovqinga quloq solish'):YOP?'Darvozani yopish':OCH?'Darvozani ochish':'Kechki chiroqni yoqish',
  FN=['Zinadan bitta emas, uchta kalamush chiqdi','Telegramma keldi: shahar yopildi','Xatlar to\'xtadi, darvoza ortida sevganlar qoldi','Guruh tayyor: hech kim o\'zini qahramon demadi','Tungi tramvay o\'tib ketdi','Rambert chamadonini qo\'yib, qoldi','Bugun hech kim gapirmadi, chiroq esa yondi','Taru hammasini aytib berdi','Tirik kalamush! Gran bunga juda quvondi','Darvoza ochildi: dengiz o\'sha joyida ekan'];
 return{css:z.pal({ac:['#8A4B1E','#F2BE7E'],vu:['#2E6E66','#8FD6C8'],vo:['#A8432E','#F5A590'],v0:['#B9C4BE','#4E5A60'],vs:I<2||I>7?['#CFE6EE','#46546A']:I===4?['#F4CF9A','#5E4A4E']:['#E2D8C4','#4E4A5A'],va:['#F6EBD2','#6E6670'],vb:['#EBCFA2','#625660'],vc:['#DDBE94','#544A58'],vy:['#D9BE92','#5A4E54'],vh:['#CFE6EE','#5A6E88'],vq:['#FFD45E','#E8CE8A']})+
  '.vwk{display:block;width:100%;height:100%;overflow:visible}.dc svg.vcm{left:-.05em;top:auto;bottom:0;width:1.900em}.gcl{opacity:0}.on .gcl{opacity:1}.on .gop{opacity:0}.oc .gcl{animation:vop .5s ease-out}@keyframes vop{0%{transform:scaleX(.55);opacity:.4}60%{transform:scaleX(1.080)}}'+
  '.vky{opacity:0;transition:opacity 1.200s}.vlo,.vlm{opacity:0;transition:opacity .5s .9s}.vlm{opacity:0}'+(OCH||KAL&&I?'':'.s1 .vky{opacity:.26}')+'.s1 .vlo{opacity:1}.s1 .vlm{opacity:.55}'+
  '.vl1{transform-origin:-56px 0}.vl2{transform-origin:56px 0}.vl1,.vl2{transition:transform 1.500s cubic-bezier(.5,0,.3,1) .2s;transform:'+(I<1||YOP?'scaleX(.2)':'none')+'}'+(YOP?'.s1 .vl1,.s1 .vl2{transform:none}':OCH?'.s1 .vl1,.s1 .vl2{transform:scaleX(.16)}':'')+
  '.vkl{opacity:0;transform:translate(-20px,-44px) scale(.5)}'+[0,1,2].map(function(a){return '.s1 .vk'+a+'{animation:vkl 1.100s ease-out '+(.4+a*.4)+'s forwards}'}).join('')+'@keyframes vkl{0%{opacity:0;transform:translate(-20px,-44px) scale(.5)}15%{opacity:1}35%{transform:translate(-14px,-46px) scale(.62)}55%{transform:translate(-8px,-14px) scale(.8)}75%{transform:translate(-3px,-20px) scale(.9)}100%{opacity:1;transform:none}}'+
  '.vch{opacity:0;transform:translateY(60px)}.s1 .vch{opacity:1;transform:none;transition:transform 1.600s ease-out 1s,opacity .5s 1s}'+
  '.jp .vy1,.wk.hop .vy1{animation:none}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-58 -34 96 38',kal(),'vcm')},
  strip:strip,walk:{gait:'hop',w:66,h:28,cx:.55,cy:.94,v:80,jump:13,html:z.wk('-58 -34 96 38',kal(),'vwk'),name:'Kalamush'},
  tok:function(){return g(0,0,dar(1),0,.86)},mark:function(){return dar(0)},fly:{r1:0,r2:0},end:end,
  act:ACT,steps:[['s1',0]],rest:2600,wait:500,
  count:function(n,N){return n<N?N+' darchadan '+n+' tasi ochildi. Yopig\'ini bossangiz, so\'zi bilan ochiladi.':'Hamma darcha ochildi, shahar uyg\'oq.'},
  ask:'',fin:FN[I]||'Chiroq yondi',finl:FN[9]}});
