/* Sirni oshkor qilgan yurak: tunda chiroq bilan oyoq uchida yurish, pol tagida yuraklar uradi. Har bobda polning yana bitta taxtasi ko'tariladi */
KX.mavzu('poe-the-tell-tale-heart',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,n1=z.n1,LT=X.last;
 function hrt(col,q){/* kichik yurak */return p('M0 10C-14 1 -13 -11 -5.500 -11C-2 -11 0 -8.500 0 -6.500C0 -8.500 2 -11 5.500 -11C13 -11 14 1 0 10Z',col||'#E0364C',2.600)+(q?'':l('M-8 -5C-7.500 -7.500 -6 -8 -5 -8','#FFB3B0',2.200))}
 function walker(){/* oyoq uchida yurgan kishi, qo'lida tuynukli fonar */
  function lg(cl,f){return g(-2,-24,k(cl,p('M-4.500 -3H5L4 12L9 19L5 21L-2 14Z',f,2.500)+p('M2 17L9 16L14 21C15 23 13 24 11 24H5Z','#2B1B3D',1.500)))}
  return z.wk('-34 -76 92 80',p('M31 -41L62 -52V-14L31 -33Z','#FFE08A',0,'opacity=".5"')+k('tbd',lg('tl2','#4A3A62')+lg('tl1','#5C4A78')+
   p('M-10 -52C-18 -44 -20 -26 -21 -14C-12 -10 2 -12 8 -17C10 -30 10 -44 4 -53Z','#7A4A8C',2.800)+p('M-10 -52C-18 -44 -20 -26 -21 -14C-17 -12 -13 -11.500 -9 -11.500C-11 -26 -8 -42 -3 -53Z','#5B3570',0)+p('M-10 -52C-18 -44 -20 -26 -21 -14C-12 -10 2 -12 8 -17C10 -30 10 -44 4 -53Z',null,2.800)+
   g(1,-56,k('thd',p('M-9 -2C-12 -14 -3 -20 5 -18C12 -16 12 -10 12 -7L15.500 -3C16 -2 14.500 -1 13 -1C13 4 9 6 4 5C-2 5 -8 3 -9 -2Z','#F2CBA8',2.600)+p('M-10 -1C-16 -6 -14 -15 -9 -17C-10 -20 -5 -23 -2 -21C1 -25 7 -23 8 -20C12 -20 13 -16 11 -14C6 -15 4 -14 2 -11C1 -8 -1 -6 -3 -6C-5 -5 -7 -2 -10 -1Z','#2F2440',2.300)+c(7.500,-8,3.900,'#FFFDF6',1.900)+c(9,-8,1.500,'#2B1B3D',0)+l('M4 -14.500L10 -13.500',null,2)+l('M8 2.300H11.500',null,1.700)))+
   /* orqadagi qo'l labda, oldingisi fonarda */
   p('M-6 -49C-9 -43 -4 -36 4 -36L22 -40L21 -46L6 -44L2 -50Z','#7A4A8C',2.600)+c(23,-43,3.700,'#F2CBA8',2.300)+
   g(25,-37,k('tln',l('M0 -5V-1',null,2.300)+p('M-6 0H6L4 -4H-4Z','#C9A24B',2.200)+r(-6,0,12,14,'#3A2F4E',2.500,1.500)+r(1,3,4.500,8,'#FFE08A',1.700)+p('M-7 14H7V17H-7Z','#C9A24B',2.200)))),'tzw')}
 function strip(W){var o=r(0,0,W,112,'--wa',0),i,N=X.N,d=(W-26)/N,x;for(i=0;i<W;i+=22)o+=r(i,0,10,72,'--wb',0);
  o+=p('M0 0H'+W+'V7H0Z','--tr',2.500);
  /* soat */
  o+=g(24,78,p('M-13 0V-9H13V0ZM-10 -9V-42H10V-9Z','--wd',2.600)+p('M-13 -42V-60C-10 -69 10 -69 13 -60V-42Z','--wd',2.600)+c(0,-52,8,'#FFF3DD',2.300)+l('M0 -52V-57M0 -52L'+n1(5*Math.sin((X.i+8)*.52))+' '+n1(-52-5*Math.cos((X.i+8)*.52)),null,2)+r(-5,-38,10,24,'--gl',2.200)+g(0,-37,k('tpd',l('M0 0V14','#E6B04A',2)+c(0,16,3.500,'#E6B04A',1.900))));
  /* eshik tirqishi */
  o+=g(W*.42,78,p('M-17 0V-58H17V0Z','--wd',2.700)+p('M-17 0V-58H-11L-13 0Z','#1A1228',2.300)+l('M-7 -51H12V-32H-7ZM-7 -25H12V-6H-7Z',null,2)+c(-8,-28,1.900,'#E6B04A',1.600));
  /* karavot */
  o+=g(W-44,78,p('M-42 0V-22H-37V0ZM34 0V-46H40V0Z','--wd',2.500)+p('M-38 -8V-22C-24 -32 4 -30 20 -25L34 -24V-8Z','#C4576A',2.700)+p('M-38 -8V-22C-24 -32 4 -30 20 -25C8 -20 -20 -20 -38 -12Z','#E07C8A',0)+p('M-38 -8V-22C-24 -32 4 -30 20 -25L34 -24V-8Z',null,2.700)+p('M12 -26C14 -34 34 -36 34 -28V-22H14Z','#FFF3DD',2.300)+
   (X.i<3?p('M10 -28C8 -36 18 -40 24 -36C28 -33 27 -27 24 -26H14Z','#F2CBA8',2.300)+p('M14 -37C18 -46 28 -44 27 -34C24 -37 19 -38 14 -37Z','#7FA0C8',2.300)+l('M12 -32H16',null,1.700):''));
  o+=r(-4,78,W+8,7,'--fl',2.700);for(i=0;i<W;i+=44)o+=l('M'+(i+18)+' 78V85',null,2);
  o+=r(-4,86,W+8,30,'--un',0);for(i=0;i<=N;i++)o+=r(13+d*i-2.500,85,5,30,'--jo',2);
  for(i=0;i<N;i++){x=13+d*(i+.5);o+=g(x,99,g(0,0,hrt('--hx',1),0,.72))+z.w(i,x,99,c(0,0,14,'#FF5A4A',0,'opacity=".28"')+k('tbt',hrt(),'animation-delay:-'+(i%3)*.07+'s'),0,.8)}
  return{a:56,z:W-92,y:77,html:z.st(W,o+l('M0 110.500H'+W,null,3))}}
 function big(){/* katta yurak */return l('M-22 -84C-26 -104 -18 -112 -14 -120M30 -80C44 -92 54 -92 64 -96','#2B1B3D',26)+l('M-22 -84C-26 -104 -18 -112 -14 -120','#6F8FD0',18)+l('M30 -80C44 -92 54 -92 64 -96','#6F8FD0',18)+l('M6 -78C0 -112 22 -128 40 -116C52 -108 48 -94 44 -84','#2B1B3D',32)+l('M6 -78C0 -112 22 -128 40 -116C52 -108 48 -94 44 -84','#E9596A',24)+
   p('M-8 96C-60 74 -92 26 -84 -26C-78 -66 -42 -84 -14 -72C6 -92 54 -92 72 -56C92 -14 66 54 28 86C16 96 4 100 -8 96Z','#D5334A',5)+p('M72 -56C92 -14 66 54 28 86C16 96 4 100 -8 96C40 70 62 18 48 -40C46 -52 40 -66 30 -74C48 -78 64 -72 72 -56Z','#A31F3B',0)+p('M-8 96C-60 74 -92 26 -84 -26C-78 -66 -42 -84 -14 -72C6 -92 54 -92 72 -56C92 -14 66 54 28 86C16 96 4 100 -8 96Z',null,5)+
   l('M-14 -72C-2 -48 6 -20 -2 10C-8 34 -4 56 8 72M-2 2C-20 6 -38 -4 -50 -20M-4 34C-22 38 -36 30 -44 18M4 -20C20 -12 34 -16 42 -28','#F58A8E',5)+l('M-66 -34C-64 -48 -54 -58 -44 -60','#FFC2BE',7)}
 var nP=5,Hp=66,Y0=54;function py(j){return Y0+j*Hp}
 var OUT=[[2],[1,2],[1,2,3],[1,2,3,4],[0,1,2,3,4]][Math.min(4,X.i)];
 function grain(j){var R=X.rng(60+j),s='',i;for(i=0;i<3;i++){var x=20+R()*200,y=14+i*17+R()*6;s+='M'+n1(x)+' '+n1(y)+'q30 '+n1(R()*6-3)+' 70 0t60 0'}return l(s,'--gr',2.400)+(j%2?el(250-j*20,34,13,7,null,2,'style="stroke:var(--gr)"')+el(250-j*20,34,5,2.500,'--gr',0):'')}
 function end(){var i,o=r(-6,0,372,440,'--un',0),N=X.N,B='';
  for(i=0;i<3;i++)o+=r(22+i*146,0,24,440,'--jo',3);
  o+=c(180,212,150,'#FF5A4A',0,'opacity=".16"')+c(180,212,112,'#FF7A4A',0,'opacity=".22"')+g(180,214,k('tbg',g(0,0,big(),8,1.160)));
  for(i=0;i<2;i++)o+=r(-6,i?py(nP):-12,372,Hp,'--fl',3.600)+g(0,i?py(nP):-12,grain(i+7));
  /* pastki chap burchakda fonar */
  for(i=0;i<nP;i++){var s='<svg class="oz" viewBox="0 0 360 440" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+r(-6,py(i),372,Hp,'--fl',3.600)+l('M-6 '+(py(i)+5)+'H366','--fh',3.400)+g(0,py(i),grain(i))+'</svg>',a;
   for(a=i;a<N;a+=nP){var q=(a/nP|0),m=Math.ceil((N-i)/nP);s+=z.f(a,m===1?180:44+q*(272/(m-1)),py(i)+Hp/2,42,'-21 -21 42 42',c(0,0,11,'#8D8699',3)+l('M-4 -4L4 4','#5E586C',2.600)+k('tnl',c(0,0,18,'#FF5A4A',0,'opacity=".3"')+k('tbt',g(0,0,hrt(),0,1.250),'animation-delay:-'+(a%3)*.07+'s')),'Mix')}
   B+='<div class="oz tpk'+(OUT.indexOf(i)>=0?' tp'+(i%2?'b':'a'):'')+'">'+s+'</div>'}
  return z.sc(o)+B}
 var DU=[1.150,1,.85,.7,.55][Math.min(4,X.i)];
 return{css:z.pal({ac:['#B32940','#FF8A92'],vu:['#D9465C','#F0707E'],vo:['#7A4A8C','#C9A0E0'],wa:['#6B4A78','#3A2A4C'],wb:['#785488','#443258'],tr:['#C9A24B','#8A7040'],wd:['#8A5236','#593A38'],gl:['#3A2F4E','#241C34'],fl:['#C98B52','#75503F'],fh:['#E0A86C','#8C6450'],gr:['#A86E3C','#5A3C34'],un:['#3A2233','#1C1222'],jo:['#6B4330','#402A2C'],hx:['#5A3444','#33202E']})+
  '.tzw{display:block;width:100%;height:100%;overflow:visible}.tbt{animation:tbe '+DU+'s ease-in-out infinite}.tbg{animation:tbe '+DU+'s ease-in-out infinite}@keyframes tbe{0%,42%,100%{transform:none}12%{transform:scale(1.120)}22%{transform:scale(.98)}30%{transform:scale(1.070)}}'+
  '.wk .tl1{animation:tsp 1s ease-in-out infinite}.wk .tl2{animation:tsp 1s ease-in-out infinite -.5s}@keyframes tsp{0%,100%{transform:translate(9px,0)}40%{transform:translate(-9px,0)}70%{transform:translate(2px,-8px) rotate(-14deg)}}.wk .tbd{animation:tbb .5s ease-in-out infinite alternate}@keyframes tbb{to{transform:translateY(1.6px) rotate(1.500deg)}}.tln{animation:tsw 2.200s ease-in-out infinite alternate}@keyframes tsw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}.tpd{animation:tsw 1s ease-in-out infinite alternate}.thd{transition:transform .25s}.thd.up{transform:rotate(-24deg)}'+
  '.dc svg.tcp{left:-.35em;top:auto;bottom:0;width:3.900em}'+
  '.tnl{transform:scale(0);transition:transform .4s cubic-bezier(.3,1.700,.5,1)}.on .tnl{transform:none}'+
  '.tpk{transition:transform .9s cubic-bezier(.6,-.15,.4,1)}.s1 .tpa{transform:translate(4%,-2%) rotate(-1.500deg)}.s1 .tpb{transform:translate(-4%,2%) rotate(1.500deg)}.s2 .tpa{transform:translate(112%,-6%) rotate(9deg)}.s2 .tpb{transform:translate(-112%,6%) rotate(-9deg)}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-40 -14 80 22',r(-36,-9,72,14,'--fl',2.800)+c(-28,-2,2.300,'#8D8699',1.500)+c(28,-2,2.300,'#8D8699',1.500)+g(0,-2,k('tbt',hrt()),0,.9),'tcp')},
  strip:strip,walk:{gait:'glide',w:78,h:68,cx:.32,cy:.955,v:34,html:walker(),name:'Oyoq uchida yurgan kishi'},
  tok:function(){return k('tbt',g(0,1,hrt(),0,1.120))},mark:function(){return g(0,2,hrt(),0,1.200)},fly:{r1:-16,r2:0},end:end,
  act:X.i?'Taxtalarni ko\'tarish':'Taxtani ko\'tarish',steps:[['s1',0],['s2',620]],rest:1100,wait:500,
  pet:function(){var h=X.$('.thd');if(h){h.classList.add('up');X.later(function(){h.classList.remove('up')},700)}},
  count:function(n,N){return n<N?N+' mixdan '+n+' tasi ostida yurak uryapti. Jim turganini bossangiz, so\'zi bilan ura boshlaydi.':'Har mixning ostida yurak uryapti.'},
  ask:'',fin:['Pol tagida nimadir uryapti','U yana balandroq','Endi aniq eshitilyapti','Uni yashirib bo\'lmaydi','Balandroq! Balandroq!'][Math.min(4,X.i)],finl:'Balandroq! Balandroq! Yurak hammasini aytib qo\'ydi'}});
