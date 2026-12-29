/* Uzunoyoq dada: Judining xat varag'ida uzunoyoq yuradi, izidan siyoh yozuvlari chiqadi. Yakunda xat qutiga tashlanadi */
KX.mavzu('webster-daddy-long-legs',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,n1=z.n1,LT=X.last;
 var BG=['#F6C3CC','#BFE0D2','#F7DC94','#C6D3F2','#F4C6A0','#D9C9EE','#CFE3A8','#F2B8A8','#BDE3EC','#F3D3E3'];
 /* markadagi o'n xil rasm, markazi (0,0), 28x32 ichida */
 var MO=[function(){return p('M0 2C-9 2 -10 -9 -3 -10C-2 -14 6 -13 6 -8C11 -6 8 3 0 2Z','#E0587A',2)+l('M-4 -5C-1 -9 5 -7 3 -3C1 -1 -2 -2 -1 -5',null,1.700)+l('M0 2V13','#3E8A54',2.600)+p('M0 9C3 4 8 4 10 6C8 11 3 12 0 9Z','#5DB06E',1.800)},
  function(){return el(0,6,13,4.500,'#7A5BB0',2)+p('M-7 5C-8 -9 8 -9 7 5C3 8 -3 8 -7 5Z','#9A7BD0',2)+l('M-7 2C-3 5 3 5 7 2','#E0587A',3)+c(6,0,3,'#F7DC94',1.600)},
  function(){return p('M0 -8C-4 -11 -10 -11 -13 -9V8C-10 6 -4 6 0 9C4 6 10 6 13 8V-9C10 -11 4 -11 0 -8Z','#FFFDF6',2)+l('M0 -8V9M-10 -5C-8 -6 -5 -6 -3 -4M-10 0C-8 -1 -5 -1 -3 1M10 -5C8 -6 5 -6 3 -4M10 0C8 -1 5 -1 3 1',null,1.500)},
  function(){return p('M-9 -6C-14 -10 -14 -3 -9 -2M9 -6C14 -10 14 -3 9 -2','#FFFDF6',1.800)+p('M-9 -9H9C10 0 8 5 5 11H-5C-8 5 -10 0 -9 -9Z','#FFFDF6',2)+p('M-9 -9H-1C-1 -3 -5 -1 -9 -2Z','#6B4A3A',0)+p('M-9 -9H9C10 0 8 5 5 11H-5C-8 5 -10 0 -9 -9Z',null,2)+el(0,7.500,6.500,4.200,'#F2A6B4',1.800)+c(-2.500,7.500,1,'#2B1B3D',0)+c(2.500,7.500,1,'#2B1B3D',0)+c(-4,-2,1.500,'#2B1B3D',0)+c(4,-2,1.500,'#2B1B3D',0)},
  function(){return c(0,0,11,'#E58A3C',2)+l('M0 -11V11M-11 0H11M-8 -8C-3 -4 -3 4 -8 8M8 -8C3 -4 3 4 8 8',null,1.700)},
  function(){return p('M-9 -3H7V3C7 9 3 11 -1 11C-6 11 -9 8 -9 3Z','#FFFDF6',2)+l('M7 -1C13 -2 13 6 6 5',null,2)+l('M-5 -7C-7 -10 -3 -11 -5 -14M1 -7C-1 -10 3 -11 1 -14','#8A6A9A',1.800)+p('M-9 1H7V3C7 4 7 5 6.500 5.500H-8.500C-9 4.500 -9 4 -9 3Z','#C6566E',0)},
  function(){return p('M-3 12L-2 4L9 -13C12 -14 13 -11 11 -9L1 6Z','#4F6FB5',2)+p('M-3 12L-2 4L1 6Z','#F7DC94',1.600)+l('M-12 13C-9 10 -7 14 -4 12','#4F6FB5',1.800)},
  function(){return p('M0 -12C9 -12 13 -5 13 1C10 -2 7 -2 4.500 1C3 -2 -3 -2 -4.500 1C-7 -2 -10 -2 -13 1C-13 -5 -9 -12 0 -12Z','#D2485E',2)+l('M0 -1V9C0 13 5 13 5 9.500',null,2.200)+l('M0 -12V-14',null,2)},
  function(){return p('M-10 3C-10 -4 -4 -4 -1 -2C2 -9 6 -10 8 -7L12 -5L8.500 -3C9 5 4 9 -2 9C-7 9 -10 7 -10 3Z','#FFFDF6',2)+p('M4 -9C3 -13 6 -13 6.500 -11C8 -13 10 -11 8 -7.500','#D2485E',1.700)+c(6.500,-5.500,1,'#2B1B3D',0)+p('M-6 2C-3 0 0 1 1 3C-1 6 -5 6 -6 2Z','#EAD9B8',1.500)+l('M-2 9V13M2 9V13','#E58A3C',2)},
  function(){return c(-5,-5,5.500,null,3)+c(-5,-5,5.500,null,0)+l('M-1 -1L10 10M6 6L9 3M10 10L13 7','#E0A53C',3)+c(-5,-5,5.500,null,2)}];
 function stamp(i,W,H,cl){W=W||34;H=H||40;var w=W/2,h=H/2,k1=W/34;return r(-w+1,-h+1,W-2,H-2,null,6,0,'stroke-dasharray=".01 '+n1(5*k1)+'"')+r(-w+1,-h+1,W-2,H-2,'#FFFDF6',0)+l('M'+(-w+1)+' '+(-h+1)+'H'+(w-1)+'V'+(h-1)+'H'+(-w+1)+'Z','#FFFDF6',3,'stroke-dasharray=".01 '+n1(5*k1)+'"')+r(-w+4*k1,-h+4*k1,W-8*k1,H-8*k1,cl||BG[i%10],1.600,1)+g(0,0,MO[i%10](),0,k1*.94)}
 function leg(s,d,cl){return k(cl,'<path d="'+d+'" fill="none" stroke-width="2.900"/>')}
 function hat(){return p('M-8 -1L-7 -15H7L8 -1Z','#3A2A4C',2.600)+p('M-7.700 -5H7.700L8 -1H-8Z','#D2485E',0)+p('M-8 -1L-7 -15H7L8 -1Z',null,2.600)+l('M-13 -.5H13',null,4.200)}
 function walker(){var L=[['M-6 -30L-20 -58L-27 -1','M-7 -28L-30 -52L-40 -1'],['M6 -30L20 -58L27 -1','M7 -28L30 -52L40 -1'],['M-4 -28L-11 -53L-13 -1','M-7 -30L-37 -42L-50 -1'],['M4 -28L11 -53L13 -1','M7 -30L37 -42L50 -1']];
  function one(d,cl){return k(cl,l(d,null,2.900))}
  return z.wk('-54 -72 108 74',one(L[2][0],'dl2')+one(L[3][0],'dl1')+one(L[0][1],'dl2')+one(L[1][1],'dl1')+k('dbd',el(0,-29,13.500,10.500,'#C98A4B',2.900)+p('M8 -37C15 -33 15 -24 6 -20C10 -26 11 -32 8 -37Z','#A56A33',0)+el(0,-29,13.500,10.500,null,2.900)+g(1,-31,c(-5,0,4.200,'#FFFDF6',2)+c(5,0,4.200,'#FFFDF6',2)+k('dey',c(-3.800,.5,1.900,'#2B1B3D',0)+c(6.200,.5,1.900,'#2B1B3D',0)))+l('M-3 -23.500C0 -21.500 4 -21.500 6 -24',null,2)+g(-1,-38,k('dht',hat()),-6))+one(L[0][0],'dl1')+one(L[1][0],'dl2')+one(L[2][1],'dl1')+one(L[3][1],'dl2'),'dlw')}
 /* qo'lyozma: so'zga o'xshash uzluksiz siyoh izi */
 function hand(R,x0,x1,y,col){var x=x0,d='';while(x<x1){var n=3+R()*6|0,i;d+='M'+n1(x)+' '+n1(y);for(i=0;i<n;i++){var h=R()<.22?-10:R()<.15?6:-5;d+='q2.600 '+n1(h*1.300)+' 3.400 0t2.400 0';x+=5.800}x+=7}return l(d,col,1.700)}
 function doodle(j){return[
  l('M0 -22a5 5 0 1 0 .1 0M0 -12V2M0 2L-6 14M0 2L6 14M-9 -8L0 -6L9 -11','--in',2),
  l('M-14 8V-4H10V8M-8 -4V8M4 -4V8M10 -4L17 -10L20 -5L13 -1M15 -10L13 -14M18 -10L20 -14M-14 -4L-19 3','--in',2),
  l('M-16 0a5 5 0 1 0 .1 0M-7 0a5 5 0 1 0 .1 0M2 0a5 5 0 1 0 .1 0M11 -1a6 6 0 1 0 .1 0M-17 10V14M-8 10V14M1 10V14M9 11V15M14 11V15M9 -2L6 -8M14 -2L17 -8','--in',2),
  l('M-14 12V-4L0 -15L14 -4V12ZM-4 12V3H4V12M-10 -1H-6V3H-10ZM6 -1H10V3H6Z','--in',2),
  l('M0 -4C-6 -14 -16 -4 0 10C16 -4 6 -14 0 -4Z','--rd',2.200)][j%5]}
 function strip(W){var R=X.rng(31),i,o=r(0,0,W,112,'--le',0),N=X.N,y;for(y=20;y<112;y+=20)o+=l('M0 '+y+'H'+W,'--ln',1.600);
  o+=l('M26 0V112','--mg',2);
  /* uzun soya: kitob oxiriga yaqin uzayadi */
  var t=X.n>1?X.i/(X.n-1):1,q=.55+t*.45;o+='<g opacity=".16" transform="translate('+(W-34)+' 108) scale('+n1(q*10)/10+')"><path d="M-15 0L-3 -70L-8 -72L-9 -90C-6 -95 6 -95 9 -90L8 -72L3 -70L15 0H11L0 -66L-11 0Z M-7 -98a7 8 0 1 0 14 0a7 8 0 1 0 -14 0M-11 -103H11V-105H7V-116H-7V-105H-11Z" style="fill:var(--sh)" stroke="none"/></g>';
  var S='',st=X.i;for(i=0;i*58+40<W-60;i++){var x=40+i*58;S+=z.x(x+20,x,0,hand(X.rng(st*7+i),0,46,80,'--in')+(i%3===1?'':hand(X.rng(st*9+i+3),0,44,60,'--in')))+(i%3===1?z.x(x+30,x+24,57,g(0,-5,doodle(st+i),0,.62)):'')}
  o+=S;for(i=0;i<N;i++)o+=z.w(i,46+(W-104)*i/(N-1),24+(i%2?3:-1),stamp(i+st),(i*37%11)-5,.86);
  return{a:58,z:W-62,y:101,html:z.st(W,o+l('M0 110.500H'+W,null,3))}}
 function post(){return p('M-52 176V34C-52 6 -34 -6 0 -6S52 6 52 34V176Z','#D2485E',3.800)+p('M30 -1C46 5 52 16 52 34V176H34V34C34 16 34 6 30 -1Z','#A82F49',0)+p('M-52 176V34C-52 6 -34 -6 0 -6S52 6 52 34V176Z',null,3.800)+r(-60,26,120,14,'#E9677A',3.600,6)+r(-58,172,116,18,'#A82F49',3.600,5)+r(-34,54,68,15,'#2B1B3D',3)+l('M-34 72H34','#F7A6B0',3.400)+r(-26,92,52,46,'#FFFDF6',3,4)+l('M-17 104H17M-17 114H17M-17 124H6','#8A6A9A',3)}
 function man(){/* yakunda soyaning egasi: oddiy odam, qo'lida pushti gullar */
  return p('M-20 200L-17 96H17L20 200H4L0 120L-4 200Z','#5B6B8C',3.400)+p('M-22 206C-22 198 -14 196 -3 200V207H-22ZM22 206C22 198 14 196 3 200V207H22Z','#3A2A4C',3)+
  p('M-26 112L-24 46C-18 38 18 38 24 46L26 112C16 118 -16 118 -26 112Z','#6E80A6',3.400)+p('M-9 41L0 62L9 41Z','#FFFDF6',2.800)+p('M0 46L-4 52L0 68L4 52Z','#D2485E',2.200)+l('M-9 41L0 70L9 41M0 70V114',null,2.600)+
  p('M-24 47C-34 54 -36 78 -34 104H-24L-22 70Z','#6E80A6',3.200)+c(-29,108,6,'#F3BE98',2.800)+
  p('M-7 44V32H7V44C4 48 -4 48 -7 44Z','#E3A57E',2.800)+p('M-17 14C-17 -8 17 -8 17 14C17 28 9 37 0 37S-17 28 -17 14Z','#F3BE98',3.200)+p('M-18 12C-20 -10 4 -16 14 -8C20 -4 19 6 18 12C14 8 12 2 11 -1C4 3 -8 3 -12 0C-14 4 -14 9 -18 12Z','#6B4A3A',3)+c(-6,14,2.200,'#2B1B3D',0)+c(7,14,2.200,'#2B1B3D',0)+l('M-6 24C-2 29 4 29 8 24',null,2.600)+l('M1 15L3 20',null,2.200)+
  p('M-14 88L2 78L10 104Z','#FFFDF6',2.600)+g(-14,76,c(0,0,8,'#F2A6B4',2.400)+c(12,-6,8,'#E0587A',2.400)+c(14,6,8,'#F2A6B4',2.400)+c(-6,10,7,'#E0587A',2.400))+p('M24 47C36 56 34 84 20 98L-2 100L-2 90L14 86L18 68Z','#6E80A6',3.200)+c(-3,95,6,'#F3BE98',2.800)}
 function end(){var i,j,o=r(-6,0,372,440,'--br',0),d='',t=X.n>1?X.i/(X.n-1):1;for(j=0;j<17;j++){d+='M0 '+j*23+'H360';for(i=0;i<9;i++)d+='M'+((i*46)+(j%2?23:0))+' '+j*23+'V'+(j*23+23)}o+=l(d,'--br2',2);
  o+=p('M120 385L250 96L372 96V385Z','#FFE9A8',0,'opacity=".34"');
  /* devordagi soya: bobdan bobga uzayadi */
  var s=.62+.38*t;o+='<g class="dsh" transform="translate(274 388) scale(1 '+n1(s*10)/10+')"><path d="M-44 0L-9 -158L-17 -160L-19 -200C-12 -207 12 -207 19 -200L17 -160L9 -158L44 0H35L0 -150L-35 0ZM-14 -212a14 15 0 1 0 28 0a14 15 0 1 0 -28 0M-24 -224H24V-229H15V-250H-15V-229H-24Z" fill="#2B1B3D" stroke="none" opacity=".34"/></g>';
  o+=p('M-5 386H365V445H-5Z','--gd')+l('M0 404H360M70 386L52 445M190 386L200 445M300 386L330 445',null,2.400);
  if(LT)o+=g(272,196,k('dmn',man()));
  o+=el(100,392,74,8,'#2B1B3D',0,'opacity=".25"')+g(100,206,post());
  /* konvert */
  var W=318,E=r(-159,-96,318,192,'--ev',3.600,6)+l('M-156 -93L0 22L156 -93','--ev2',3)+'';
  var A='<svg class="oz" viewBox="0 0 360 440" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+r(27,24,318,192,'#2B1B3D',0,6,'opacity=".2"')+g(180,112,E)+'<text x="180" y="196" text-anchor="middle" stroke="none" style="font:700 19px Grandstander,sans-serif;fill:#3F55A0">Mr. Daddy-Long-Legs Smith</text></svg>',N=X.N,m=Math.ceil(N/2);
  for(i=0;i<N;i++){var ro=i<m?0:1,n=ro?N-m:m,q=ro?i-m:i;A+=z.f(i,180+(q-(n-1)/2)*58,ro?142:72,48,'-20 -23 40 46',k('dgh',r(-16,-19,32,38,'--ev2',2,2,'stroke-dasharray="4 5"'))+k('dst',stamp(i+X.i)),'Pochta markasi')}
  return z.sc(o)+'<div class="oz dev">'+A+'</div>'+z.ov('<g transform="translate(100 206)">'+k('dfl',p('M-34 47H34V56H-34Z','#A82F49',2.600))+'</g>')}
 return{css:z.pal({ac:['#C23B57','#FF9DB0'],vu:['#D9798E','#E89AAA'],vo:['#4A63A8','#9DB2EE'],le:['#FFF8E8','#574E80'],ln:['#C9D8EE','#7A74A8'],mg:['#EFA0AC','#B06A84'],in:['#3F55A0','#D3DDFF'],rd:['#D2485E','#FF8FA0'],sh:['#2B1B3D','#000000'],br:['#D98F78','#6A4550'],br2:['#B96F5C','#533443'],gd:['#C9BFCB','#4B4160'],ev:['#FFF3D6','#CDB9A4'],ev2:['#D9BE92','#9C846F']})+
  '.dlw{display:block;width:100%;height:100%;overflow:visible}.wk .dl1{animation:dst .36s ease-in-out infinite}.wk .dl2{animation:dst .36s ease-in-out infinite -.18s}.wk .dbd{animation:dbo .18s ease-in-out infinite alternate}@keyframes dst{0%,100%{transform:rotate(3.5deg)}50%{transform:rotate(-3.5deg) translateY(-2px)}}@keyframes dbo{to{transform:translateY(-1.6px)}}.dht{transition:transform .35s cubic-bezier(.3,1.600,.5,1)}.dht.up{transform:translate(9px,-13px) rotate(24deg)}'+
  '.dc svg.dcs{left:-.35em;top:-.5em;bottom:auto;width:3.800em}.dc{margin:.3em .7em .2em .2em;width:3em}.dc b{position:relative;z-index:1;text-align:center}'+
  '.dgh{opacity:.9}.dst{transform:scale(0) rotate(-18deg);transition:transform .4s cubic-bezier(.3,1.500,.5,1)}.on .dst{transform:none}.on .dgh{opacity:0}'+
  '.dev{transform-origin:27.800% 60.500%;transition:transform .9s cubic-bezier(.6,-.1,.5,1),opacity .15s linear .8s}.s1 .dev{transform:translate(0,0) scale(.19,.06);opacity:0}.dfl{transition:transform .16s ease}.s1 .dfl{transform:translateY(-9px)}.s2 .dfl{transform:none}.dmn{opacity:0;transform:translateX(90px);transition:transform .9s cubic-bezier(.2,.8,.3,1),opacity .4s}.s2 .dmn{opacity:1;transform:none}'+(LT?'.dsh{transition:opacity .6s}.s2 .dsh{opacity:0}':''),
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-26 -30 52 60',r(-23,-27,46,54,null,7,0,'stroke-dasharray=".01 6"')+r(-23,-27,46,54,'--stb',0)+l('M-23 -27H23V27H-23Z','--stb',4,'stroke-dasharray=".01 6"')+r(-17,-21,34,42,null,2,2),'dcs')},
  vig:X.i===1?{4:z.wk('0 0 300 60',g(150,40,hand(X.rng(5),-120,-30,6,'--in')+g(0,0,doodle(0),0,1.200)+g(70,0,doodle(3),0,1.200)))}:null,
  strip:strip,walk:{gait:'glide',w:88,h:60,cy:.973,v:66,html:walker(),name:'Uzunoyoq'},
  tok:function(i){return stamp((i||0)+X.i,26,31)},mark:function(i){return g(0,0,stamp((i||0)*3+X.i),0,.86)},fly:{r1:-120,r2:-6},end:end,
  act:'Xatni yuborish',steps:LT?[['s1',0],['s2',1150]]:[['s1',0],['s2',1100]],rest:LT?1300:700,wait:600,
  pet:function(){var h=X.$('.dht');if(h){h.classList.add('up');X.later(function(){h.classList.remove('up')},900)}},got:function(){},
  count:function(n,N){return n<N?'Konvertda '+N+' markadan '+n+' tasi yopishgan. Bo\'sh joyni bossangiz, so\'zi bilan yopishadi.':'Konvertdagi hamma marka yopishgan.'},
  ask:'',fin:'Xat qutiga tushdi',finl:'Soyaning egasi keldi, kitob tugadi'}});
