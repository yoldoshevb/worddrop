/* Burun: Nevskiy ko'chasida mundirli burun sayr qiladi. Yakunda uni yuzga qo'yib ko'riladi, lekin u faqat oxirgi bobda turib qoladi */
KX.mavzu('gogol-the-nose',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,n1=z.n1;
 var SK='#F6B48F',SD='#DE8A66',GD='#F0B53C';
 /* burunning o'zi: yon tomondan, uchi o'ngda. o'lchami 34x40, asosi (0,0) da */
 function nose(){return p('M-9 -40C-2 -41 1 -33 5 -27C11 -20 21 -17 21 -8C21 0 13 3 7 0C3 5 -8 5 -11 -1C-15 -12 -14 -32 -9 -40Z',SK)+p('M-9 -40C-14 -32 -15 -12 -11 -1C-8 5 3 5 7 0C-1 1 -7 -3 -8 -12C-9 -22 -8 -32 -5 -39C-6 -40 -8 -40 -9 -40Z',SD,0)+p('M-9 -40C-2 -41 1 -33 5 -27C11 -20 21 -17 21 -8C21 0 13 3 7 0C3 5 -8 5 -11 -1C-15 -12 -14 -32 -9 -40Z')+l('M-6 0C-9 -9 2 -14 6 -6')+el(12,-2.600,3.200,1.900,'#5B2430',0)+c(13,-15,1.700,'#D2344A',0)+l('M4 -23C8 -18 12 -16 15 -14.500','#FFD9BF',2.200)}
 function hat(){return p('M-22 2C-18 -14 14 -20 25 -7C27 -4 25 -1 22 -1C8 0 -8 1 -22 2Z','#2F3E7C')+l('M-19 -2C-6 -5 10 -6 23 -5',GD,2.600)+p('M2 -12C-6 -20 -8 -30 0 -36C3 -28 12 -28 17 -34C20 -24 14 -14 6 -10Z','#FFFDF6',2.600)+l('M3 -14C3 -20 4 -24 6 -28',null,1.800)+c(3,-8,3.600,GD,2)}
 function walker(){var leg=function(cl){return g(0,0,k(cl,p('M-5 -1H5L4 13H-4Z','#F2DDB4',2.600)+p('M-5 11H5V20H12C14 20 15 24 14 25H-5Z','#3A2A4C',2.600)))};
  return z.wk('-32 -88 74 118',k('nbd',g(-5,4,leg('nl1'))+g(6,4,leg('nl2'))+l('M-10 -6L-24 12','#D7DCE6',4)+l('M-14 -9L-6 -2',GD,4)+
   p('M-12 -32H14L18 6C6 11 -8 11 -16 6Z','#3E7A5A')+p('M8 -32H14L18 6C15 7.500 11 8.500 8 9Z','#2C5C46',0)+p('M-12 -32H14L18 6C6 11 -8 11 -16 6Z')+l('M4 -30V8',GD,3)+c(-3,-20,1.800,GD,1.400)+c(-3,-11,1.800,GD,1.400)+c(-3,-2,1.800,GD,1.400)+
   p('M-13 -38H15V-29H-13Z',GD,2.600)+g(-6,-24,k('nar',p('M-5 -3H5V16H-5Z','#3E7A5A',2.600)+l('M-5 13H5',GD,3)+c(0,19,4.600,'#FFFDF6',2.400)))+g(0,-37,nose())+g(-4,-75,k('nht',hat()))),'nzw')}
 var P=[['--h1','--h1d'],['--h2','--h2d'],['--h3','--h3d'],['--h4','--h4d'],['--h5','--h5d']];
 function strip(W){var R=X.rng(77),o=r(0,0,W,112,'--sk',0),x=-24,i=0,B=[],F='',N=X.N,wn=[];
  while(x<W+10){var w=74+R()*40,h=60+R()*17;B.push([x,w,h]);x+=w}
  B.forEach(function(b,j){var q=P[(j*2+(X.i%5))%5],y=98-b[2],m=Math.max(2,Math.round(b[1]/27)),d=b[1]/m,a,yy,s='';
   s+=r(b[0],y,b[1],b[2],q[0]);s+=r(b[0]+b[1]-9,y,9,b[2],q[1],0);s+=p('M'+n1(b[0]-3)+' '+n1(y)+'H'+n1(b[0]+b[1]+3)+'V'+n1(y-6)+'H'+n1(b[0]-3)+'Z','--tr');if(j%2)s+=p('M'+n1(b[0]+b[1]/2-22)+' '+n1(y-6)+'L'+n1(b[0]+b[1]/2)+' '+n1(y-17)+'L'+n1(b[0]+b[1]/2+22)+' '+n1(y-6)+'Z',q[0]);
   s+=p('M'+n1(b[0])+' '+n1(y+b[2]*.5)+'H'+n1(b[0]+b[1]),null,2.400);
   for(yy=0;yy<2;yy++)for(a=0;a<m;a++){var cx=b[0]+d*(a+.5),cy=y+(yy?b[2]*.76:b[2]*.27);if(cx<8||cx>W-8)continue;if(yy===0)wn.push([cx,cy]);s+=r(cx-6.500,cy-9,13,18,'--gl',2.400,yy?0:3)+l('M'+n1(cx)+' '+n1(cy-9)+'v18',null,1.600)}
   o+=s;o+=p('M'+n1(b[0])+' '+n1(y)+'V98M'+n1(b[0]+b[1])+' '+n1(y)+'V98')});
  wn=wn.filter(function(v){return v[0]>58&&v[0]<W-54||N>wn.length-6});
  for(i=0;i<N;i++){var v=wn[Math.min(wn.length-1,Math.round((i+.5)*wn.length/N-.5))];F+=z.w(i,v[0]+(i&&wn.length<N?(i%2)*4:0),v[1],r(-6.500,-9,13,18,'#FFD75E',2.400,3)+p('M-6.500 -9H-1C-1 -3 -3 1 -6.500 3ZM6.500 -9H1C1 -3 3 1 6.500 3Z','#D2344A',1.600)+c(0,4,3,'#F6B48F',1.600)+p('M-3 7H3V9H-3Z','#5C6FB5',0))}
  o+=F+r(-4,98,W+8,18,'--st')+l('M0 105.500H'+W,'--st2',2,'stroke-dasharray="16 9"');
  o+=z.rep(W,150,function(q,j){return g(q+30,98,p('M-2.500 0L-1.500 -40H1.500L2.500 0Z','#3A2A4C',2)+z.k('sg','','')+p('M-6 -40H6L4 -52H-4Z','--gl',2.400)+p('M-6 -52H6L0 -59Z','#3A2A4C',2)+'<g class="sg" data-x="'+n1(q+30)+'"><g class="pop">'+p('M-6 -40H6L4 -52H-4Z','#FFD75E',2.400)+'</g></g>')});
  return{a:48,z:W-46,y:111,html:z.st(W,o+p('M0 110.500H'+W))}}
 /* ko'zgudagi mayor */
 function end(){var o=r(-6,0,372,440,'--wl',0),i,G='',N=X.N;for(i=0;i<9;i++)o+=r(i*42-8,0,18,440,'--wl2',0);
  o+=p('M-5 392H365V445H-5Z','--wd')+l('M0 404H360',null,2.400);
  o+='<defs><clipPath id="nmr"><ellipse cx="180" cy="200" rx="133" ry="168"/></clipPath></defs>'+el(186,207,160,196,'#1E0A28',0,'opacity=".18"')+el(180,200,158,193,'#E9A93A',4)+el(180,200,146,181,'#C98327',3)+el(180,200,133,168,'--mr',3.600);
  o+='<g clip-path="url(#nmr)">'+p('M70 60L130 20H170L60 150ZM290 330L210 400H250L310 350Z','#fff',0,'opacity=".35"')+
   p('M44 420C48 340 96 312 140 306H220C264 312 312 340 316 420Z','#3E7A5A',3.600)+p('M250 318C290 332 312 360 316 420H270C274 380 268 344 250 318Z','#2C5C46',0)+p('M44 420C48 340 96 312 140 306H220C264 312 312 340 316 420Z',null,3.600)+
   p('M140 262H220V312C200 330 160 330 140 312Z',SD,3.600)+p('M128 296C140 306 160 316 180 330C200 316 220 306 232 296L238 336L180 360L122 336Z','#FFFDF6',3.600)+p('M180 330L158 344L164 372L180 360L196 372L202 344Z','#D2344A',3.200)+
   /* bosh */
   p('M98 176C86 172 82 188 86 204C89 218 98 222 104 218ZM262 176C274 172 278 188 274 204C271 218 262 222 256 218Z',SK,3.400)+
   p('M102 160C100 96 136 66 180 66S260 96 258 160C258 180 260 206 254 232C246 266 214 292 180 292S114 266 106 232C100 206 102 180 102 160Z',SK,3.800)+p('M258 160C258 180 260 206 254 232C246 266 214 292 180 292C172 292 164 290.500 156 288C196 284 228 260 236 226C242 196 240 166 238 130C250 138 257 148 258 160Z',SD,0)+p('M102 160C100 96 136 66 180 66S260 96 258 160C258 180 260 206 254 232C246 266 214 292 180 292S114 266 106 232C100 206 102 180 102 160Z',null,3.800)+
   p('M96 184C88 120 108 66 158 52C204 38 262 62 266 118C268 142 266 164 262 184C256 176 254 164 254 150C252 128 240 116 226 108C196 118 158 112 138 100C120 110 108 128 106 150C106 164 102 176 96 184Z','#5B3A33',3.600)+l('M150 66C166 58 190 56 206 62M132 84C126 92 122 100 120 108','#8A5C4C',3)+
   p('M100 172C104 196 106 222 118 240C130 246 136 236 132 226C120 214 112 196 110 172ZM260 172C256 196 254 222 242 240C230 246 224 236 228 226C240 214 248 196 250 172Z','#5B3A33',3.200)+
   /* ko'zlar */
   g(148,176,el(0,0,17,20,'#FFFDF6',3.400)+k('mey',c(0,3,8.500,'#2B1B3D',0)+c(3,0,2.800,'#fff',0)))+g(212,176,el(0,0,17,20,'#FFFDF6',3.400)+k('mey',c(0,3,8.500,'#2B1B3D',0)+c(3,0,2.800,'#fff',0)))+
   k('mb0',l('M128 150C136 138 152 138 162 146M232 150C224 138 208 138 198 146','#5B3A33',6))+
   k('m0',p('M166 262C168 250 192 250 194 262C190 266 170 266 166 262Z','#8E2F3D',3.200))+k('m1',p('M148 250C164 260 196 260 212 250C208 276 152 276 148 250Z','#8E2F3D',3.400)+p('M156 255C170 260 190 260 204 255L202 261C190 264 170 264 158 261Z','#FFFDF6',0))+
   k('msp',el(180,214,19,13,'#FFCBAA',0)+l('M168 208q5 -5 11 -5','#fff',2.600))+'</g>';
  for(i=0;i<N;i++){var a=-Math.PI/2+(i+.5)*2*Math.PI/N,x=180+152*Math.cos(a),y=200+187*Math.sin(a);G+=z.f(i,x,y,30,'-15 -15 30 30',gem(i),'Mundir tugmasi','ngm')}
  /* tashrif buyurgan burun */
  var v=z.ov(g(176,232,k('nin',g(0,0,nose(),0,1.400)+k('nh2',g(0,-54,hat(),0,1.150)))));
  return z.sc(o)+G+v}
 function gem(i){return c(0,0,11,'#8D6A2C',3)+k('gm1',c(0,0,11,GD,3)+c(0,0,7,'#FFE08A',1.800)+p('M0 -4.600L1.400 -1.500L4.700 -1.300L2.200 .9L3 4.200L0 2.400L-3 4.200L-2.200 .9L-4.700 -1.300L-1.400 -1.500Z','#C98327',0))}
 var LT=X.last;
 return{css:z.pal({ac:['#C2452D','#FF9C7A'],vu:['#D98B1E','#F0B53C'],vo:['#3E7A5A','#7CC79E'],sk:['#DCE6F2','#2C3458'],h1:['#F7D98B','#8C7549'],h1d:['#E3BC62','#725C36'],h2:['#F3B0A2','#8A5A5C'],h2d:['#DB8C7E','#6E4349'],h3:['#A9D3C4','#4F7A74'],h3d:['#83B6A5','#3B605C'],h4:['#F6EAD0','#8B7F78'],h4d:['#DDCBA6','#6E635F'],h5:['#C3BEE6','#655F93'],h5d:['#A19BCF','#4D4877'],tr:['#FFFDF6','#A79CB4'],gl:['#7E95B8','#39456B'],st:['#C9C1CF','#4B4160'],st2:['#A79CB4','#6A5F82'],wl:['#8FBFB3','#3D5F63'],wl2:['#A3CFC3','#476D70'],wd:['#A8623C','#5E3A34'],mr:['#DDEFF2','#5B7390']})+
  '.nzw{display:block;width:100%;height:100%;overflow:visible}.wk .nl1{animation:nst .5s linear infinite}.wk .nl2{animation:nst .5s linear infinite -.25s}.wk .nar{animation:nst .5s linear infinite -.25s}.wk .nbd{animation:nbb .25s ease-in-out infinite alternate}@keyframes nst{0%,100%{transform:rotate(26deg)}50%{transform:rotate(-26deg)}}@keyframes nbb{to{transform:translateY(-2.5px)}}.nht{transition:transform .3s cubic-bezier(.3,1.6,.5,1)}.nht.up{transform:translate(6px,-20px) rotate(16deg)}'+
  '.dc svg.nhc{left:.2em;bottom:auto;top:-1.150em;width:2.300em}.dc{margin-top:.6em}'+
  '.gm1{transform:scale(0);transition:transform .4s cubic-bezier(.3,1.700,.5,1)}.on .gm1{transform:none}'+
  '.mey{transition:transform .5s ease}.s1 .mey{transform:translate(5px,-9px)}.s2 .mey{transform:translate(0px,7px)}'+(LT?'.s3 .mey{transform:none}':'.s3 .mey{transform:translate(6px,9px)}')+'.m1{opacity:0}.mb0{transition:transform .4s cubic-bezier(.3,1.600,.5,1)}.s2 .mb0{transform:translate(0px,-9px)}.s2 .m0{opacity:0}.s2 .m1{opacity:1}'+(LT?'':'.s3 .mb0{transform:translate(0px,4px)}.s3 .m0{opacity:1}.s3 .m1{opacity:0}')+'.s2 .msp{opacity:0}'+(LT?'':'.s3 .msp{opacity:1}')+
  '.nin{transform:translate(118px,190px);opacity:0;transition:transform .75s cubic-bezier(.3,1.250,.5,1)}.s1 .nin{opacity:1;transform:translate(118px,172px)}.nh2{transition:transform .4s cubic-bezier(.3,1.500,.5,1),opacity .2s}.s2 .nin{transform:none}.s2 .nh2{transform:translate(80px,-130px) rotate(50deg);opacity:0}'+(LT?'':'.s3 .nin{transform:translate(118px,172px);transition-timing-function:cubic-bezier(.5,-.2,.7,1)}.s3 .nh2{opacity:1;transform:none}'),
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-26 -40 56 46',hat(),'nhc')},
  strip:strip,walk:{gait:'glide',w:49,h:78,cy:.98,v:62,html:walker(),name:'Mundirli burun'},
  tok:function(){return g(0,0,gem(0).replace('gm1','gmx'),0,1.150)},mark:function(){return g(-2,17,nose(),0,.8)},fly:{r1:-180,r2:0},end:end,
  act:'Burunni joyiga qo\'yish',steps:LT?[['s2',0]]:[['s2',0],['s3',1250]],rest:LT?900:1500,wait:900,
  pet:function(){var h=X.$('.nht');if(h){h.classList.add('up');X.later(function(){h.classList.remove('up')},900)}},got:function(){var h=X.$('.nht');if(h&&!X.busy()){h.classList.add('up');X.later(function(){h.classList.remove('up')},500)}},
  count:function(n,N){return n<N?'Ko\'zgu romidagi '+N+' tugmadan '+n+' tasi yaltirayapti. Xirasini bossangiz, so\'zi bilan yonadi.':'Ko\'zgu romidagi hamma tugma yaltirayapti.'},
  ask:'',fin:LT?'Burun joyiga qaytdi':'Burun yuzda turmadi',finl:'Burun joyiga qaytdi, kitob tugadi'}});
