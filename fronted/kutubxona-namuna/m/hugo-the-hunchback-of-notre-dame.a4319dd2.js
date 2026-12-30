/* Notr-Dam bukrisi: 1482-yil bahori, Parij soborining qo'ng'iroqxonasi. Qizil eshik, temir jimjima, tepasida oltmish bo'lakli gulderaza: har bobda bittasi yorishadi.
   So'zlar: o'nta vitraj oyna, shakli ham, naqshi ham, tagligi ham boshqa. Topilsa oynadan quyosh o'tadi.
   Matnda gulderaza, yog'och romdagi qo'ng'iroq va zarli shoxli Jali; tepada masxaraboz qalpog'idagi mushuk yuradi */
KX.mavzu('hugo-the-hunchback-of-notre-dame',function(X){var z=X.z,{p,c,el,r,l,g,v,R,O,D,L,k,kes,soya,nur}=z,I=X.i,n=X.n,OQ='#FFFDF6',IN='#2B1B3D',DZ=function(x,y,w,h,s,o){return z.drz(x,y,w,h,g(x-w/2,y-h,s),o)},RZ=function(x,y,w,h,f,s,o){return z.ramka(x,y,w,h,f,g(x-w/2,y-h/2,s),o)},n1=z.n1,JZ='#D9A347',JD='#8A5B22',JL='#FFEBBB',TS='#E6DACB',TD='#C4B4B4',TL='#F8F1E6',EM='#9C6C48',TM='#4C4460',BZ='#C98C3C',YR=n>1?I/(n-1):0;
 function kk(d,w0,f,w,e){return l(d,null,w0,e)+l(d,f,w,e)}
 function yon(m,s){return m<0?'<g transform="scale(-1 1)">'+s+'</g>':s}
 function yup(s,k){return s.replace(/stroke-width="([\d.]+)"/g,function(a,w){return'stroke-width="'+n1(w/k)+'"'})}
 function quv(d,w,f){f=f||JZ;return l(d,null,w+2.600)+l(d,f,w)+l(d,D(f,.26),n1(w*.32),'transform="translate('+n1(w*.22)+' '+n1(w*.2)+')"')+l(d,L(f,.5),n1(w*.22),'transform="translate('+n1(-w*.2)+' '+n1(-w*.18)+')"')}
 function shar(x,y,q,f){return v(O(x,y,q),f||JZ,{w:q>2.500?1.600:1.200,s:[-q*.32,-q*.32],q:.24})+c(n1(x-q*.34),n1(y-q*.38),n1(q*.26),'#FFFBEA',0)}
 function mtx(a,b,c0,d,e,f,s){return'<g transform="matrix('+[a,b,c0,d,e,f].map(n1).join(' ')+')">'+s+'</g>'}
 /* barg: tomirli, uchi qayrilgan */
 function barg(x,y,s,rot,f){f=f||'#6FA25A';return g(x,y,p('M0 0C-3.600 -2.800 -4 -8 .6 -12C4 -8 3.400 -2.800 0 0Z',f,(.4+s*.8)/s)+l('M0 -.5C-.4 -4 -.2 -7 .4 -9.500'+(s>.9?'M-.2 -3.500L-2 -5.200M-.2 -3.500L1.800 -5M0 -6.300L-1.700 -8M0 -6.300L1.700 -7.800':''),D(f,.34),.7),rot||0,s)}
 function gor(x,y,w,h,st){var i='ndg'+(z.ndg=(z.ndg||0)+1);return'<defs><linearGradient id="'+i+'" x1="0" x2="1" y1="0" y2="0">'+st.map(function(e){return'<stop offset="'+e[0]+'" stop-color="'+e[1]+'" stop-opacity="'+e[2]+'"/>'}).join('')+'</linearGradient></defs><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#'+i+')" stroke="none"/>'}
 function goth(x,y,w,h){return'M'+n1(x)+' '+n1(y)+'V'+n1(y-h+w*.86)+'C'+n1(x)+' '+n1(y-h+w*.46)+' '+n1(x+w*.26)+' '+n1(y-h+w*.16)+' '+n1(x+w/2)+' '+n1(y-h)+'C'+n1(x+w*.74)+' '+n1(y-h+w*.16)+' '+n1(x+w)+' '+n1(y-h+w*.46)+' '+n1(x+w)+' '+n1(y-h+w*.86)+'V'+n1(y)+'Z'}
 /* ==== vitraj oynalar: o'n shakl, o'n naqsh, o'n taglik ==== */
 var QZ='#DE3B52',KO='#3466CC',HV0='#74B8F0',SR='#F6B63A',ZR='#FFDC7E',YA='#3E9E68',OC='#A3CE5E',BF='#7A4CBC',NF='#BB9AEC',PU='#F391AC',OQ2='#FFF7E4',TQ='#EE8240',FZ='#37A5A8';
 function xira(f){var a=parseInt(f.slice(1),16),R0=a>>16,G0=a>>8&255,B0=a&255,y=.47+(.3*R0+.59*G0+.11*B0)/255*.4,h=function(k,q){return('0'+Math.round(Math.min(255,k*.17+y*q*.83*255)).toString(16)).slice(-2)};return'#'+h(R0,.97)+h(G0,.95)+h(B0,1.080)}
 function sh(o,f){return o?f:xira(f)}
 function rom(P,f,w,W){return l(P,null,w+W*2)+l(P,D(f,.2),w)+l(P,f,w-1.200,'transform="translate(-.4 -.5)"')+l(P,L(f,.45),w*.62)+l(P,f,w*.62-1.500)}
 /* ichi: s(q) shisha bo'laklarini chizadi, q(d,rang) bitta bo'lak */
 function shisha(P,o,s){function q(d,f,w){return p(d,sh(o,f),w===undefined?.9:w)}q.c=function(x,y,R0,f,w){return c(x,y,R0,sh(o,f),w===undefined?.9:w)};q.l=function(d,f,w,e){return l(d,sh(o,f),w,e)};q.o=o;
  return kes(P,s(q)+p('M-30 -14L10 -70H18L-30 -2ZM-18 -4L30 -70H34L-12 -2Z','#FFFFFF',0,'opacity="'+(o?.2:.17)+'"'))+l(P,null,1.500)}
 function aks(o,C,w){return o?C.map(function(f,i){return el(n1((i-(C.length-1)/2)*w/C.length),2.200,n1(w*.3),2.700,f,0,'opacity=".42"')}).join(''):''}
 function ay(a,s){return'<g transform="rotate('+n1(a)+')">'+s+'</g>'}
 function mrk(y,s){return'<g transform="translate(0 '+y+')">'+s+'</g>'}
 var DOI='M0 -22A22 22 0 1 1 -.01 -22Z';
 /* 0: g'ildirak gulderaza, temir ayri ustida */
 function w0(o,W){var i,P=DOI,s=(o?nur(0,-38,36,'#FFE7B0',.75):'')+aks(o,[QZ,KO,SR],40);
  s+=quv('M-11 -1C-15 -1 -17 -4 -15 -7S-10 -8 -10 -5M11 -1C15 -1 17 -4 15 -7S10 -8 10 -5M-11 -1H11',2,TM)+quv('M0 -1V-14',2.700,TM)+quv('M-15 -24C-12 -16 -6 -13 0 -13S12 -16 15 -24',2.500,TM)+shar(-15.500,-25,2,TM)+shar(15.500,-25,2,TM);
  s+=mrk(-38,rom(P,TS,7,W)+shisha(P,o,function(q){var a=q.c(0,0,23,BF,0),b='';for(i=0;i<12;i++){a+=ay(i*30,q('M0 -5C-3.600 -8 -3.800 -11.500 0 -15C3.800 -11.500 3.600 -8 0 -5Z',i%2?KO:QZ)+q('M0 -15.500L2.500 -18.800L0 -22L-2.500 -18.800Z',i%2?HV0:ZR,.8)+l('M0 -7V-12',i%2?sh(o,HV0):sh(o,PU),.9));b+=ay(i*30+15,q.c(0,-17.500,3.300,i%2?TQ:OC)+q.c(0,-17.500,1.200,OQ2,0)+q('M0 -7.500L1.700 -10.500L0 -13L-1.700 -10.500Z',NF,.7))}
   a+=b+q.c(0,0,5,SR);for(i=0;i<6;i++)a+=ay(i*60,q('M0 -.8C-1.700 -2 -1.400 -3.600 0 -4.200C1.400 -3.600 1.700 -2 0 -.8Z',OQ2,.5));return a+q.c(0,0,1.300,QZ,.6)}));return s}
 /* 1: uzun nayza oyna, uzum novdasi */
 function w1(o,W){var P=goth(-13,-7,26,56),i,s=(o?nur(0,-34,34,'#D8F2C0',.7):'')+aks(o,[YA,NF,HV0],28);
  s+=rom(P,EM,6.500,W)+shisha(P,o,function(q){var a=q(goth(-14,-6,28,58),QZ,0);a+=l(goth(-13,-7,26,56),sh(o,ZR),6.400,'stroke-dasharray="4 4.400" style="stroke-linecap:butt"')+q(goth(-9.600,-10.300,19.200,48.500),KO)+l('M-10 -22H10M-10 -35H10',null,.8);
   a+=q('M-9.600 -10.300V-15C-5 -18 5 -18 9.600 -15V-10.300Z',YA);
   a+=l('M0 -14C-9 -20 8 -27 0 -34C-7 -40 3 -45 0 -52',null,3)+l('M0 -14C-9 -20 8 -27 0 -34C-7 -40 3 -45 0 -52',sh(o,OC),1.500);
   [[-3,-20,-70],[3.500,-28,65],[-2.500,-36.500,-65],[.5,-44.500,60],[0,-50,-10]].forEach(function(e){a+=g(e[0],e[1],q('M0 0C-2.500 -.4 -3.700 -2.300 -2.700 -3.900C-3.700 -5.200 -2.300 -6.300 -1.500 -5.800C-1.500 -7.300 1.500 -7.300 1.500 -5.800C2.300 -6.300 3.700 -5.200 2.700 -3.900C3.700 -2.300 2.500 -.4 0 0Z',OC,.8)+l('M0 -.5V-5',D(sh(o,OC),.3),.6),e[2])});
   [[5,-20.500],[-5.500,-29.500],[5,-37.500]].forEach(function(e){a+=[[-1.500,0],[1.500,0],[0,0],[-.8,2.200],[.8,2.200],[0,4.200]].map(function(t){return q.c(n1(e[0]+t[0]),n1(e[1]+t[1]),1.450,(t[1]>1)?BF:NF,.6)}).join('')});return a});
  s+=v('M-19 -8H19L17 -4H-17Z',EM,{w:W,s:[0,-1.500]})+v(R(-17,-4,8,4,.5),D(EM,.12),{w:W,s:[-1,0]})+v(R(9,-4,8,4,.5),D(EM,.12),{w:W,s:[-1,0]});return s}
 /* 2: to'rt yaproqli oyna: quyosh va to'rt fasl bargi, jez oyoqda */
 function w2(o,W){var P='M-10.500 -10.500A10.500 10.500 0 1 1 10.500 -10.500A10.500 10.500 0 1 1 10.500 10.500A10.500 10.500 0 1 1 -10.500 10.500A10.500 10.500 0 1 1 -10.500 -10.500Z',i,s=(o?nur(0,-37,36,'#FFE7A0',.8):'')+aks(o,[OC,SR,HV0],38);
  s+=v('M-13 0C-13 -4 -7 -4 -4 -6C-2.500 -8 -2.500 -11 -4 -14H4C2.500 -11 2.500 -8 4 -6C7 -4 13 -4 13 0Z',JZ,{w:W,s:[-1.700,-.6],i:l('M-11 -1.800H11',JL,.9)})+v(O(0,-9,3.600,2),JZ,{w:W*.8,s:[-1,-.6]});
  s+=mrk(-37,rom(P,JZ,6,W)+shisha(P,o,function(q){var a=q('M-23 -23H23V23H-23Z',KO,0)+q('M-23 -23L0 0L23 -23Z',HV0)+q('M23 -23L0 0L23 23Z',YA)+q('M23 23L0 0L-23 23Z',BF)+q('M-23 23L0 0L-23 -23Z',FZ);
   for(i=0;i<16;i++)a+=ay(i*22.500,q(i%2?'M-1.700 -8L0 -11.700L1.700 -8Z':'M-2.200 -8C-1 -11 -1.500 -12.500 0 -14.500C1.500 -12.500 1 -11 2.200 -8Z',i%2?ZR:TQ,.7));
   a+=q.c(0,0,8.200,SR)+q.c(0,0,5.700,ZR,.7)+q.c(-1.300,-1.400,2.600,OQ2,0)+l('M-3.300 2C-1.500 3.500 1.500 3.500 3.300 2',sh(o,TQ),1);
   a+=g(0,-16.700,q('M0 3C-3 1 -3 -2 0 -4.500C3 -2 3 1 0 3Z',OC,.7)+q('M0 3C-4 3 -5 0 -5 -1.500C-2 -1.500 -.5 1 0 3ZM0 3C4 3 5 0 5 -1.500C2 -1.500 .5 1 0 3Z',PU,.7));
   a+=g(17,0,q('M-3.500 0C-2 -3.700 2 -3.700 4 0C2 3.700 -2 3.700 -3.500 0Z',OC,.7)+l('M-3.500 0H3',D(sh(o,OC),.32),.7)+q.c(1,-4.700,1.200,QZ,.5)+q.c(1,4.700,1.200,QZ,.5));
   a+=g(0,17,q('M0 -4L1.500 -1.500L4.500 -2.500L3 .5L4.500 2.500L1 2.300L0 5L-1 2.300L-4.500 2.500L-3 .5L-4.500 -2.500L-1.500 -1.500Z',TQ,.7)+l('M0 -3V3.500',D(sh(o,TQ),.3),.7));
   a+=g(-17,0,[0,60,120].map(function(t){return ay(t,l('M0 -4.500V4.500M-1.400 -3.600L0 -2.300L1.400 -3.600M-1.400 3.600L0 2.300L1.400 3.600',sh(o,OQ2),1.100))}).join(''));return a}));return s}
 /* 3: qo'shaloq nayza, tepasida ko'zcha, tosh o'ymada */
 function w3(o,W){var P=goth(-19,-6,38,55),A=goth(-16,-9,14,33),B=goth(2,-9,14,33),i,s=(o?nur(0,-32,36,'#FFE0C0',.7):'')+aks(o,[QZ,SR,KO],38);
  s+=rom(P,TS,4.600,W)+p(P,TS,1.100)+l('M-17.500 -30C-16.500 -42 -9 -51 0 -57',TL,1.200);
  s+=shisha(A,o,function(q){var a='',C=[QZ,ZR,KO,OQ2,YA,SR];for(i=0;i<9;i++){var y=-3-i*4.600;a+=q('M-17 '+n1(y)+'L-9 '+n1(y-5)+'L-1 '+n1(y)+'V'+n1(y-4.600)+'L-9 '+n1(y-9.600)+'L-17 '+n1(y-4.600)+'Z',C[i%6],.8)}return a});
  s+=shisha(B,o,function(q){var a=q('M0 0H18V-50H0Z',QZ,0);[-15,-24.500,-34].forEach(function(y,k){a+=q('M2 '+(y-4.800)+'H16',KO,.8)+q.c(9,y,4.700,[KO,YA,BF][k])+q('M9 '+(y-3.500)+'L10 '+(y-1)+'L12.500 '+y+'L10 '+(y+1)+'L9 '+(y+3.500)+'L8 '+(y+1)+'L5.500 '+y+'L8 '+(y-1)+'Z',[ZR,OQ2,SR][k],.6)+q('M2 '+(y-4.800)+'l3 0l-3 3ZM16 '+(y-4.800)+'l-3 0l3 3Z',SR,.6)});return a});
  s+=mrk(-48,'<g>'+shisha(O(0,0,5.600),o,function(q){return q.c(0,0,6,BF,0)+[0,90,180,270].map(function(t){return ay(t,q('M0 -.8C-2.500 -2 -2.500 -4.700 0 -5.200C2.500 -4.700 2.500 -2 0 -.8Z',t%180?PU:HV0,.7))}).join('')+q.c(0,0,1.200,ZR,.6)})+'</g>');
  s+=v('M-23 -7H23V-3.500L25 0H-25L-23 -3.500Z',TS,{w:W,s:[-1,-1.500],i:l('M-22 -5.300H21',TL,1)});return s}
 /* 4: uch yaproqli oyna, sebarga, temir uchoyoqda */
 function w4(o,W){var P='M-10.200 -5.900A11 11 0 1 1 10.200 -5.900A11 11 0 1 1 0 11.800A11 11 0 1 1 -10.200 -5.900Z',s=(o?nur(0,-36,34,'#E4F6B8',.75):'')+aks(o,[OC,ZR,YA],36);
  s+=quv('M0 -17L-13 -.8M0 -17L13 -.8M0 -17V-2.500',2.300,TM)+quv('M-7 -8.500C-3 -6.500 3 -6.500 7 -8.500',1.500,TM)+shar(-13.500,-1.200,1.700,TM)+shar(13.500,-1.200,1.700,TM)+shar(0,-2,1.600,TM);
  s+=mrk(-35,rom(P,TD,6.500,W)+shisha(P,o,function(q){var a=q('M-24 -24H24V24H-24Z',SR,0),i;for(i=0;i<3;i++)a+=ay(i*120,q('M0 0L-10.200 -5.900A11 11 0 1 1 10.200 -5.900Z',[ZR,PU,HV0][i]));
   for(i=0;i<3;i++)a+=ay(i*120,q('M0 -1C-4 -4 -8.500 -9 -6.500 -14C-5 -17 -1.500 -17 0 -14.500C1.500 -17 5 -17 6.500 -14C8.500 -9 4 -4 0 -1Z',YA)+q('M0 -3C-3 -6 -6 -10 -4.700 -13C-3.500 -15 -1 -14 0 -11.500C1 -14 3.500 -15 4.700 -13C6 -10 3 -6 0 -3Z',OC,0)+l('M0 -2V-11M0 -5.500L-3 -8.500M0 -5.500L3 -8.500',D(sh(o,YA),.2),.8)+q.c(-8.500,-17,1.300,QZ,.6)+q.c(8.500,-17,1.300,QZ,.6));
   return a+l('M0 0C1.500 4 1 8 -1 13',null,3)+l('M0 0C1.500 4 1 8 -1 13',sh(o,OC),1.500)+q.c(0,0,2,OQ2,.8)}));return s}
 /* 5: uchli tuxum oyna, uchayotgan qaldirg'och */
 function w5(o,W){var P='M0 -27C19 -14 19 14 0 27C-19 14 -19 -14 0 -27Z',s=(o?nur(0,-37,36,'#CFEAFF',.8):'')+aks(o,[HV0,OQ2,TQ],30);
  s+=v('M-15 0C-15 -4 -11 -5 -9 -9L-7 -14C-3 -9.500 3 -9.500 7 -14L9 -9C11 -5 15 -4 15 0Z',EM,{w:W,s:[-1.700,-.8],i:l('M-10 -5C-4 -2.500 4 -2.500 10 -5',D(EM,.24),.9)});
  s+=mrk(-38,rom(P,JZ,5.500,W)+shisha(P,o,function(q){var a=q('M-20 -30H20V30H-20Z',KO,0)+l(P,sh(o,SR),6,'stroke-dasharray="3 3.600" style="stroke-linecap:butt"'),K='M0 -22C14 -11 14 11 0 22C-14 11 -14 -11 0 -22Z';
   return a+p(K,sh(o,HV0),.9)+kes(K,q('M-14 6C-6 2 4 9 14 4V26H-14Z',YA,.8)+q('M-14 13C-6 9 4 15 14 11V26H-14Z',OC,.8)+q('M-14 -4C-7 -7 5 -1 14 -5V4C4 9 -6 2 -14 6Z',OQ2,.8)+q.c(5,-13,3.500,ZR,.8)+
    g(-.5,-2,q('M-1.500 3C-4 7 -6 10 -9.500 13C-6.500 9 -5 6 -4 3ZM0 3C-1 8 -1.500 11 -3 15.500C-3.500 11 -3 7 -2.700 3Z',KO,.7)+q('M-1 -1C-6 -3 -10 -8 -11.500 -14C-6 -12 -1 -8 1.500 -3Z',KO,.8)+q('M1.500 0C6 1 10.500 0 13 -4C9 -5.500 4.500 -5 1 -3Z',BF,.8)+q('M-3.500 4C-4.500 0 -1.500 -5 2 -7.500C4.500 -9 7 -8.500 7.500 -6.500C7 -2 2 3 -3.500 4Z',OQ2,.8)+q('M2 -7.500C4 -9 7 -8.700 7.500 -6.500L9.700 -6.200L7.300 -5.200C6.500 -4 5 -4.200 4 -5Z',QZ,.7)+q('M-3.500 3.500C-4 0 -1.500 -5 2 -7.500C3.500 -8.500 5.500 -8.800 6.700 -8C2.500 -6 -.5 -2 -3.500 3.500Z',KO,.7)+c(5.900,-7.100,.65,IN,0),8))}));return s}
 /* 6: qiya to'rtburchak, o'rtasida qo'ng'iroq, tosh ponada */
 function w6(o,W){var P='M0 -25L22 0L0 25L-22 0Z',s=(o?nur(0,-36,36,'#FFD6A8',.75):'')+aks(o,[QZ,SR,BF],36);
  s+=v('M-17 0L-14 -13L-8 -16L0 -7.500L8 -16L14 -13L17 0Z',TD,{w:W,s:[-2,-1.300],i:l('M-15 -4.500H15M-5 -4.500V0M6 -10V-4.500M-9 -12V-4.500',D(TD,.22),.9)});
  s+=mrk(-35,rom(P,BZ,6,W)+shisha(P,o,function(q){var a='',i;[[YA,OC],[BF,NF],[FZ,HV0],[KO,HV0]].forEach(function(C,k){a+=ay(k*90,q('M0 0V-27L24 0Z',C[0])+q('M0 -13V-25L6 -17.500Z',C[1],.8)+q('M13 0H22L16.500 6Z',C[1],.8))});
   for(i=0;i<16;i++)a+=ay(i*22.500,q('M-2.500 -12.500L0 -15.500L2.500 -12.500Z',i%2?ZR:TQ,.6));
   a+=q.c(0,0,12.500,QZ)+l(O(0,0,10.700),sh(o,ZR),.9);
   return a+q('M-2.200 -7.500C-2.200 -9.700 2.200 -9.700 2.200 -7.500L1 -6H-1Z',ZR,.7)+q.c(0,7.400,1.900,TQ,.8)+q('M-2.500 -6.200C-5 -5.700 -5 -1 -5.500 1.500C-6 4 -7.500 5 -8.300 6.800H8.300C7.500 5 6 4 5.500 1.500C5 -1 5 -5.700 2.500 -6.200Z',SR,.9)+l('M-5 -1.500H5M-6 3.600H6',D(sh(o,SR),.3),.8)+l('M-3 -4C-3.500 -1 -3.700 1 -4.300 2.500',sh(o,OQ2),1)}));return s}
 /* 7: yoysimon uchburchak, aylanma uch alanga */
 function w7(o,W){var P='M0 -24A41.600 41.600 0 0 1 20.800 12A41.600 41.600 0 0 1 -20.800 12A41.600 41.600 0 0 1 0 -24Z',s=(o?nur(0,-33,35,'#FFD9C0',.75):'')+aks(o,[FZ,TQ,NF],38);
  s+=v('M-20 0V-4H-15V-12H-9V-4H9V-12H15V-4H20V0Z',EM,{w:W,s:[-1,-1.300],i:l('M-18 -2H18',L(EM,.3),.8)});
  s+=mrk(-32,rom(P,TM,5.500,W)+shisha(P,o,function(q){var a=q('M-26 -28H26V24H-26Z',KO,0),i;
   for(i=0;i<3;i++)a+=ay(i*120,q('M0 0L-24 -14V-30H24V-14Z',[KO,BF,YA][i]));
   for(i=0;i<3;i++)a+=ay(i*120,q('M.5 -2.500C-6.500 -3.500 -12 -8 -9.500 -13.500C-6.500 -15 -2.500 -17.500 1 -21.500C6 -15.500 7 -7.500 .5 -2.500Z',[TQ,FZ,NF][i])+q('M0 -5C-4 -6 -7.500 -9 -6 -12.200C-3.700 -13.200 -1 -15 1 -17.500C3.700 -13.500 3.700 -8.500 0 -5Z',[ZR,OQ2,PU][i],.8)+q.c(-1,-10.500,2,[QZ,KO,BF][i],.7)+q.c(11.500,-9.500,2.200,[OC,SR,PU][i],.7));
   return a+q.c(0,0,3.500,SR)+q.c(0,0,1.400,QZ,.6)}));return s}
 /* 8: to'rtburchak oyna, zar nilufar, shatranj hoshiya, tosh oyoqda */
 function w8(o,W){var P='M-19 -19H19V19H-19Z',s=(o?nur(0,-34,36,'#D6DEFF',.75):'')+aks(o,[KO,ZR,QZ],38),i;
  s+=mrk(-34,rom(P,EM,6,W)+[-1,1].map(function(m){return[-1,1].map(function(t){return shar(m*20.700,t*20.700,1.700,JZ)}).join('')}).join('')+shisha(P,o,function(q){var a=q(P,OQ2,0);for(i=0;i<8;i++){var x=-19+i*4.750;a+=q('M'+n1(x)+' -19h4.750v5h-4.750Z',i%2?QZ:ZR,.6)+q('M'+n1(x)+' 14h4.750v5h-4.750Z',i%2?ZR:QZ,.6);if(i>0&&i<7)a+=q('M-19 '+n1(x)+'h5v4.750h-5Z',i%2?ZR:QZ,.6)+q('M14 '+n1(x)+'h5v4.750h-5Z',i%2?QZ:ZR,.6)}
   a+=q('M-14 -14H14V14H-14Z',KO)+q('M0 -14L14 0L0 14L-14 0Z',HV0,.8);
   a+=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(e){return q.c(e[0]*10.500,e[1]*10.500,1.500,ZR,.6)}).join('');
   function yp(m){return'M'+m*2+' 3C'+m*3+' -2 '+m*4+' -6 '+m*7.500+' -5.500C'+m*10.500+' -4.500 '+m*10+' 0 '+m*7+' .5C'+m*8+' -1.500 '+m*6.500+' -3 '+m*5.300+' -1C'+m*4.500+' .5 '+m*4+' 2 '+m*3.700+' 3Z'}
   a+=q(yp(-1),SR,.8)+q(yp(1),SR,.8)+q('M0 -11.500C-4.500 -6 -4 -2 -1.500 3H1.500C4 -2 4.500 -6 0 -11.500Z',ZR,.8)+q('M-1.500 5.500C-2.500 8 -4.500 9 -6.500 8.500M-1.500 5.500L0 11.500L1.500 5.500Z',SR,.8)+q('M1.500 5.500C2.500 9 5 10 6.500 7.500C5 7.800 3.700 7 3.500 5.500ZM-1.500 5.500C-2.500 9 -5 10 -6.500 7.500C-5 7.800 -3.700 7 -3.500 5.500Z',SR,.7)+q('M-5 2.700H5V5.500H-5Z',OQ2,.8);
   return a+l('M0 -8V0',sh(o,TQ),.8)}));
  s+=v('M-18 -11.500H-9L-11 -5L-8 0H-21L-17 -5ZM18 -11.500H9L11 -5L8 0H21L17 -5Z',TS,{w:W,s:[-1.300,-1]});return s}
 /* 9: yelpig'ich oyna, tovus, tosh ravoqchada */
 function w9(o,W){var P='M-23 0A23 23 0 0 1 23 0Z',s=(o?nur(0,-34,38,'#C8F4E0',.75):'')+aks(o,[FZ,YA,KO],42),i;
  s+=v(R(-24,-21,48,21,.5),TD,{w:W,s:[-1.500,0],i:[-15,0,15].map(function(x){return p(goth(x-5,1,10,15),'#6E6078',1.200)+l('M'+(x-3.500)+' -1V-8','#8D7E96',1)}).join('')});
  s+=mrk(-23.500,rom(P,TS,6,W)+shisha(P,o,function(q){var a=q('M-25 2H25V-26H-25Z',KO,0),F='M0 0L-4.200 -16C-4.200 -21.500 4.200 -21.500 4.200 -16Z';
   for(i=0;i<9;i++){var t=-80+i*20;a+=ay(t,q(F,i%2?YA:FZ)+l('M0 -5V-13',sh(o,OC),.7)+l('M-1.900 -9.500L0 -7.500L1.900 -9.500M-2.500 -12L0 -9.700L2.500 -12',sh(o,OC),.6)+q.c(0,-16,3,ZR,.7)+q.c(0,-16,1.900,KO,.6)+q.c(0,-15.500,.8,OQ2,0))}
   a+=q('M-7.500 1C-7.500 -6 -3 -8 0 -8S7.500 -6 7.500 1Z',BF);
   a+=l('M1 -14.500L0 -18M1.500 -14.500V-18.500M2 -14.500L3.200 -18',null,.8)+[[0,-18.200],[1.500,-18.900],[3.300,-18.200]].map(function(e){return q.c(e[0],e[1],.9,HV0,.5)}).join('');
   return a+q('M-4.500 1C-5 -3 -2.500 -5 -1.500 -8C-1 -10 -1.500 -14.500 1.500 -14.700C3.500 -14.700 4 -13 3.800 -12.300L5.800 -11.500L3.500 -11C3 -8 4.500 -4 4.500 1Z',HV0,.9)+c(2.200,-13,.65,IN,0)+l('M-2 -3.500L0 -2L2 -3.500M-2.500 -1L0 .5L2.500 -1',sh(o,KO),.8)}));
  s+=v(R(-26,-23.500,52,4,1),TS,{w:W,s:[0,-1.300],i:l('M-25 -22H24',TL,.9)});return s}
 var VT=[w0,w1,w2,w3,w4,w5,w6,w7,w8,w9];
 function idish(m,o,W){return soya(1,.6,m===1?18:23,3,.2)+VT[m](o,(W||2.100)*.85)}
 var J=z.qat([[354,38,322,5,.92],[431,42,318,5,1.020]]);
 function qay(k){return(k+I*3)%10}
 function quyosh(x,y,q){var o=nur(0,0,q*3.600,'#FFE6A0',.9),i,a='',b='';
  for(i=0;i<12;i++){a+=g(0,0,p('M-2.600 '+n1(-q-1.500)+'L0 '+n1(-q*1.950)+'L2.600 '+n1(-q-1.500)+'Z','#F3B948',1),i*30);b+=g(0,0,p('M-2 '+n1(-q-1.500)+'C-3.600 '+n1(-q*1.260)+' 2.400 '+n1(-q*1.350)+' -.6 '+n1(-q*1.640)+'C3.800 '+n1(-q*1.420)+' .2 '+n1(-q*1.250)+' 2.200 '+n1(-q-1.500)+'Z','#FFDD8C',.9),i*30+15)}
  o+=b+a+v(O(0,0,q),'#F8C552',{w:1.800,s:[-q*.2,-q*.2],q:.16,i:c(-q*.12,-q*.12,q*.74,'#FCD672',0)+c(-q*.22,-q*.24,q*.46,'#FFE698',0)+l('M'+n1(-q*.7)+' '+n1(-q*.18)+'C'+n1(-q*.62)+' '+n1(-q*.56)+' '+n1(-q*.36)+' '+n1(-q*.72)+' '+n1(-q*.08)+' '+n1(-q*.76),'#FFFBE6',1.500)})+l(O(0,0,q-2.200),'#D9942E',.7,'opacity=".7"');
  return g(x,y,o)}
 function bulut(x,y,s,f){f=f||'#FFFDFA';return g(x,y,p('M-34 6C-40 5 -39 -2 -32 -2.500C-32 -9 -23 -11 -19 -6.500C-17 -15 -4 -17 1 -9.500C6 -14.500 16 -12 16.500 -5C22 -8 30 -5 29 0C35 0 36 6 30 6.500Z',f,1.500/s)+p('M-33 5C-24 2 -14 6 -4 3C8 0 18 5 30 2.500C34 4 32 6 30 6H-34C-35 6 -35 5 -33 5Z',D(f,.1),0)+l('M-28 -2C-27 -6 -22 -7 -20 -4M-14 -8C-11 -12.500 -4 -12 -1.500 -8','#FFFFFF',1.200/s),0,s)}
 function tup(x,y,rx,ry,N,sd){var q=z.rng(sd),i,P=[],d;for(i=0;i<N;i++){var a=i/N*6.283+q()*.16,k=.93+q()*.14;P.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}
  d='M'+n1(P[0][0])+' '+n1(P[0][1]);for(i=0;i<N;i++){var A=P[i],B=P[(i+1)%N],u=Math.hypot(B[0]-A[0],B[1]-A[1])*.56;d+='A'+n1(u)+' '+n1(u)+' 0 0 1 '+n1(B[0])+' '+n1(B[1])}return d+'Z'}
 function mayda(x,y,s,a,f){return'<path d="M0 0C-2.600 -1.800 -2.400 -5.200 .4 -7.400C2.800 -5 2.500 -1.700 0 0Z" fill="'+f+'" transform="translate('+n1(x)+' '+n1(y)+') rotate('+Math.round(a)+') scale('+n1(s)+')"/>'}
 /* toj: soyali tagi, yorug' tepasi, ustida alohida barglar */
 function toj(E,F,sd,q){var o='',i,rn=z.rng(sd);
  o+=p(E.map(function(e,i){return tup(e[0],e[1],e[2],e[3],9+Math.round(e[2]/5),sd+i)}).join(''),F[2],4.200);
  E.forEach(function(e,i){var P=tup(e[0],e[1],e[2],e[3],9+Math.round(e[2]/5),sd+i);o+=p(P,F[1],0)+p(tup(e[0]-e[2]*.16,e[1]-e[3]*.2,e[2]*.72,e[3]*.66,8+Math.round(e[2]/6),sd+i+40),F[0],0)});
  var s='';E.forEach(function(e){var m=Math.round(e[2]*q);for(i=0;i<m;i++){var a=rn()*6.283,t=Math.sqrt(rn())*.9,X=e[0]+Math.cos(a)*e[2]*t,Y=e[1]+Math.sin(a)*e[3]*t,up=(X-e[0])*.5+(Y-e[1])<0;s+=mayda(X,Y+3,.72+rn()*.4,rn()*150-75,up?(rn()<.45?L(F[0],.42):F[1]):(rn()<.5?F[2]:F[0]))}});
  return o+'<g stroke="none">'+s+'</g>'}
 function devor(x,y,w,h,bh,sd,ff){var F=ff||'#DDD0C8',o=r(x,y,w,h,F,0),q=z.rng(sd||5),d='',i,k=0,Y,X,W,a='',b='';
  for(Y=y;Y<y+h-1;Y+=bh,k++){d+='M'+x+' '+n1(Y)+'H'+(x+w);for(X=x-(k%2?bh*.9:0);X<x+w;X+=W){W=bh*(1.500+q()*.9);if(X>x)d+='M'+n1(X)+' '+n1(Y)+'v'+n1(Math.min(bh,y+h-Y));var t=q();if(t<.2)a+=R(n1(X),n1(Y),n1(W),n1(Math.min(bh,y+h-Y)),0);else if(t>.8)b+=R(n1(X),n1(Y),n1(W),n1(Math.min(bh,y+h-Y)),0)}}
  return kes(R(x,y,w,h),o+p(a,D(F,.08),0)+p(b,L(F,.42),0)+l(d,D(F,.3),1.300)+l(d,'#FFFFFF',.8,'opacity=".7" transform="translate(1 1.200)"'))}
 /* ==== o'rta asr Pariji ==== */
 var DV=['#F7EAD0','#F1DBC2','#EFE2DC','#F4E5BC'],TB='#7A4E3A';
 function drch(x,y,w,h,T,lit){return v(R(n1(x-w/2),n1(y-h),w,h,.4),lit?'#FFD98A':'#8E9CC4',{w:.9,s:[.8,.8],q:.2,y:0})+l('M'+n1(x)+' '+n1(y-h)+'V'+n1(y)+'M'+n1(x-w/2)+' '+n1(y-h/2)+'H'+n1(x+w/2),D(T,.1),.7)}
 function quv2(x,y,h){return v(R(x-2.700,y-h,5.400,h),'#B9786A',{w:1.100,s:[-1.200,0],i:l('M'+(x-2)+' '+n1(y-h+4)+'h2M'+x+' '+n1(y-h+7)+'h2M'+(x-2)+' '+n1(y-h+10)+'h2','#8E5448',.7)})+v(R(x-3.700,y-h-1.700,7.400,2.200),'#D89A84',{w:1})}
 /* yog'och sinchli uy: qavatlari ko'chaga bo'rtib chiqadi */
 function uyA(x,y,w,N,f,T,k){var o='',i,hs=11.500,Y=y,W;o+=quv2(n1(x+w*.26),n1(y-N*hs-w*.32),n1(w*.5));
  for(i=0;i<N;i++){W=w+i*2;var a=x-W/2;o+=v(R(n1(a),n1(Y-hs),n1(W),hs),f,{w:1.300,s:[-1.700,0],q:.13,i:(i?l('M'+n1(a+W*.33)+' '+n1(Y-hs)+'V'+n1(Y)+'M'+n1(a+W*.67)+' '+n1(Y-hs)+'V'+n1(Y)+((i+k)%2?'M'+n1(a+1)+' '+n1(Y-1)+'L'+n1(a+W*.33)+' '+n1(Y-hs)+'M'+n1(a+W-1)+' '+n1(Y-1)+'L'+n1(a+W*.67)+' '+n1(Y-hs):'M'+n1(a+1)+' '+n1(Y-hs)+'L'+n1(a+W*.33)+' '+n1(Y-1)+'M'+n1(a+W-1)+' '+n1(Y-hs)+'L'+n1(a+W*.67)+' '+n1(Y-1)),TB,1.100):'')});
   o+=i?drch(x,Y-2,n1(W*.24),7,TB,(i+k)%3===0):p('M'+n1(x-2.500)+' '+Y+'v-6.500q2.500 -3 5 0V'+Y+'Z',D(TB,.12),1);
   if(i)o+=l('M'+n1(a-.5)+' '+n1(Y)+'H'+n1(a+W+.5),null,2.400)+l('M'+n1(a-.5)+' '+n1(Y)+'H'+n1(a+W+.5),TB,1.100);Y-=hs}
  W=w+(N-1)*2;var h=W*(k%2?.84:.7);
  o+=v('M'+n1(x-W/2)+' '+n1(Y)+'L'+n1(x)+' '+n1(Y-h)+'L'+n1(x+W/2)+' '+n1(Y)+'Z',f,{w:1.200,s:[-1.700,0],q:.13,i:l('M'+n1(x)+' '+n1(Y-h)+'V'+n1(Y)+'M'+n1(x-W*.27)+' '+n1(Y-h*.44)+'H'+n1(x+W*.27)+'M'+n1(x)+' '+n1(Y-h*.44)+'L'+n1(x-W*.24)+' '+n1(Y)+'M'+n1(x)+' '+n1(Y-h*.44)+'L'+n1(x+W*.24)+' '+n1(Y),TB,1)});
  var P='M'+n1(x-W/2-2.500)+' '+n1(Y+1.500)+'L'+n1(x)+' '+n1(Y-h-1)+'L'+n1(x+W/2+2.500)+' '+n1(Y+1.500);
  return o+l(P,null,4.800)+l(P,T,2.700)+l(P,L(T,.34),.8,'transform="translate(-.3 -.7)"')}
 /* tosh uy: tik cherepitsa tom, darchalar */
 function uyB(x,y,w,N,f,T,k){var hs=11,H=N*hs,Y=y-H,h=w*.62,o=quv2(n1(x-w*.3),n1(Y-h*.55),n1(w*.32)),i,j,d='',q=Math.round(w/9);
  o+=v(R(n1(x-w/2),n1(Y),w,H),f,{w:1.300,s:[-2,0],q:.13,i:l('M'+n1(x-w/2+2)+' '+n1(y-4)+'h4M'+n1(x+w/2-7)+' '+n1(Y+hs)+'h4M'+n1(x-w/2+3)+' '+n1(Y+hs*.6)+'h3',D(f,.24),.9)});
  for(i=0;i<N;i++)for(j=0;j<q;j++)o+=drch(n1(x+(j-(q-1)/2)*w/(q+.4)),y-i*hs-2.500,4.200,6.500,'#7A6A88',(i*2+j+k)%4===1);
  for(i=1;i<5;i++)d+='M'+n1(x-w/2)+' '+n1(Y-h*i/5)+'H'+n1(x+w/2);
  o+=v('M'+n1(x-w/2-2.500)+' '+n1(Y+1)+'L'+n1(x-w*.27)+' '+n1(Y-h)+'H'+n1(x+w*.27)+'L'+n1(x+w/2+2.500)+' '+n1(Y+1)+'Z',T,{w:1.300,s:[-2.500,0],q:.18,i:l(d,D(T,.22),.8)});
  if(k%2)o+=g(n1(x),n1(Y-h*.16),v(R(-3.500,-6,7,6),f,{w:1,s:[-.8,0]})+drch(0,-1,3,4,'#7A6A88',1)+v('M-5 -5.500L0 -11L5 -5.500Z',L(T,.14),{w:1,s:[-1,0]}));
  return o}
 /* minora: nayza tom, uchida shar */
 function uyC(x,y,w,H,f,T){var Y=y-H,h=w*1.500,i,d='';for(i=1;i<6;i++)d+='M'+n1(x-w)+' '+n1(Y-h*i/6)+'q'+w+' 3 '+w*2+' 0';
  return v(R(n1(x-w/2),Y,w,H),f,{w:1.300,s:[-w*.26,0],q:.17,i:l('M'+n1(x-w/2+1)+' '+n1(y-H*.3)+'h4M'+n1(x+1)+' '+n1(y-H*.18)+'h4M'+n1(x-1)+' '+n1(y-H*.84)+'h4',D(f,.24),.9)})+drch(x,n1(y-H*.42),3.600,7,'#7A6A88',1)+v(R(n1(x-w/2-1.300),Y-1,w+2.600,3),L(f,.2),{w:1.100})+v('M'+n1(x-w/2-2.700)+' '+(Y-1)+'L'+x+' '+n1(Y-h)+'L'+n1(x+w/2+2.700)+' '+(Y-1)+'Z',T,{w:1.300,s:[-w*.24,0],q:.2,i:l(d,D(T,.22),.8)})+l('M'+x+' '+n1(Y-h)+'v-5',null,1.300)+c(x,n1(Y-h-5.500),1.500,JZ,1)}
 /* gotik cherkov minorasi: gul panjarali, uchida xo'roz */
 function nayza(x,y,w,H,f,T){var Y=y-H,h=w*3.200,i,o='';o+=v(R(n1(x-w/2),Y,w,H),f,{w:1.200,s:[-w*.25,0],q:.15})+p(goth(x-w*.22,y-H*.12,w*.44,H*.62),'#7E8AB4',.9)+l('M'+x+' '+n1(y-H*.12)+'V'+n1(y-H*.6),f,.8);
  [-1,1].forEach(function(m){o+=p('M'+n1(x+m*w*.5-1.500)+' '+(Y+1)+'l1.500 -7l1.500 7Z',L(f,.12),1)});
  o+=v('M'+n1(x-w*.42)+' '+Y+'L'+x+' '+n1(Y-h)+'L'+n1(x+w*.42)+' '+Y+'Z',T,{w:1.200,s:[-w*.2,0],q:.2});for(i=1;i<5;i++){var t=i/5.500,b=w*.42*(1-t);o+=c(n1(x-b),n1(Y-h*t),.9,L(T,.3),.7)+c(n1(x+b),n1(Y-h*t),.9,L(T,.3),.7)}
  return o+l('M'+x+' '+n1(Y-h)+'v-6',null,1.200)+p('M'+x+' '+n1(Y-h-6)+'l6.500 1.900l-6.500 1.900Z','#D2574E',.8)+c(x,n1(Y-h-6.500),1.100,JZ,.8)}
 function osmon2(x,y,w,h){return z.grad(x,y,w,h,'#7DB9E6','#FFE8C4')}
 /* Sena ustidagi ko'prik, ustida uylar */
 function koprik(x,y){var o='',i;o+=v('M-46 -8C-20 -12 20 -12 46 -8V6H-46Z','#E4D3C2',{w:1.400,s:[0,-1.500],i:l('M-44 -5.500C-20 -9 20 -9 44 -5.500',L('#E4D3C2',.5),1)});
  for(i=-1;i<2;i++)o+=p('M'+(i*27-9)+' 7V3C'+(i*27-9)+' -6 '+(i*27+9)+' -6 '+(i*27+9)+' 3V7Z',i?'#5F93C4':'#6B9FCE',1.200)+l('M'+(i*27-7)+' 5.500h6M'+(i*27)+' 3.500h5','#CDE6F6',.8);
  o+=[-13.500,13.500].map(function(X){return v('M'+(X-3)+' 8V1L'+X+' -3L'+(X+3)+' 1V8Z','#D2BFB4',{w:1.100,s:[-1,0]})}).join('');return g(x,y,o)}
 function parij(){var o=osmon2(0,40,360,260),i,q=z.rng(12),d='M-4 214',X=-4;
  o+=quyosh(51,138,10)+bulut(76,164,.42)+bulut(122,108,.5)+bulut(236,124,.56)+bulut(306,150,.44);
  /* uzoq tepaliklar va xira shahar */
  o+=p('M-4 200C40 178 84 194 130 184S230 176 270 188S340 180 366 190V262H-4Z','#B9CBB0',0)+p('M-4 206C60 192 120 204 190 194S310 200 366 198V262H-4Z','#A9BFA8',0);
  for(i=0;X<366;i++){var w=5+q()*8,h=196+q()*9,t=q();d+=t<.3?'L'+n1(X)+' '+n1(h)+'L'+n1(X+w/2)+' '+n1(h-6)+'L'+n1(X+w)+' '+n1(h):t<.42?'V'+n1(h-5)+'L'+n1(X+w/4)+' '+n1(h-19)+'L'+n1(X+w/2)+' '+n1(h-5)+'V'+n1(h)+'H'+n1(X+w):'V'+n1(h)+'H'+n1(X+w);X+=w}
  o+=p(d+'V262H-4Z','#C9B6D2',.9)+p(d+'V262H-4Z','#BBA5C8',0,'transform="translate(4 7)"');
  /* Sena */
  o+=p('M-4 246C60 236 120 240 180 236S310 236 366 244V270H-4Z','#6FA6D4',1.200)+l('M20 250h16M66 246h12M108 252h10M150 258h14M216 257h12M262 246h14M306 252h16M126 262h9M240 262h10','#D3EAF8',1.100);
  /* narigi qirg'oq */
  o+=nayza(32,240,11,30,'#E9DDE2','#8E9CC4')+uyB(58,240,24,2,DV[1],'#C9674E',1)+uyA(79,241,15,2,DV[0],'#8C5A7E',2);
  o+=uyC(112,239,11,26,'#EADDD2','#6E84B4')+uyC(127,239,11,30,'#EADDD2','#6E84B4')+uyA(145,238,16,2,DV[3],'#D28A4E',1)+nayza(168,237,13,28,'#F1E6DC','#7FA48E')+uyB(192,237,26,2,DV[2],'#B25A6C',0)+uyA(214,237,15,2,DV[0],'#C9674E',3)+uyC(232,238,12,20,'#EADDD2','#A0567A')+uyB(251,239,22,2,DV[1],'#6E84B4',1);
  o+=uyA(286,240,16,2,DV[3],'#C9674E',1)+nayza(306,241,10,26,'#EFE3DC','#A0567A')+uyB(327,242,24,2,DV[0],'#7FA48E',0);
  o+=koprik(180,254);
  /* bu yoqdagi tomlar: har uyning bichimi boshqa */
  o+=toj([[96,282,12,10],[108,287,11,9]],['#A6CC78','#7FB062','#5E9152'],31,.6)+toj([[262,283,12,10],[250,288,10,8]],['#B4D184','#86B566','#5E9152'],37,.6);
  o+=uyA(36,304,22,3,DV[0],'#C9674E',1)+uyB(66,304,27,2,DV[2],'#6E84B4',1)+uyA(126,304,20,2,DV[1],'#8C5A7E',2)+uyB(153,304,26,2,DV[3],'#D28A4E',0)+uyC(177,304,14,27,'#EADDD2','#7FA48E')+uyA(200,304,22,2,DV[2],'#5E78A8',3)+uyB(229,304,26,2,DV[0],'#C9674E',1)+uyB(292,304,26,3,DV[1],'#A0567A',1)+uyA(320,304,22,2,DV[3],'#6E84B4',2);
  return o}
 /* ==== qo'ng'iroq: har halqasi bilan, yog'och va temirga osilgan ==== */
 function qong(ok){var P='M-24 30C-22 22 -12 19 0 19S22 22 24 30C27 46 29 66 35 84C39 95 45 103 54 111C57 114 56 119 52 120H-52C-56 119 -57 114 -54 111C-45 103 -39 95 -35 84C-29 66 -27 46 -24 30Z',i,o='',b='';
  /* til: noksimon, og'iz ostidan ko'rinadi */
  o+=v('M-3.500 108L-5.500 124C-9.500 126 -10.500 134 -5 137.500C-2 139.500 2 139.500 5 137.500C10.500 134 9.500 126 5.500 124L3.500 108Z',TM,{w:2.200,s:[-2,-1],q:.28})+l('M-5.500 129q.5 -2 2 -2.500',L(TM,.55),1.300);
  /* og'iz ichi */
  o+=v('M-53 116C-50 127 50 127 53 116Z','#6E4520',{w:2.200,s:[0,2],q:.3});
  /* halqalar (kanonlar) */
  o+=quv('M-13 21C-17 12 -15 5 -9 3M13 21C17 12 15 5 9 3M-4 20V4M4 20V4',4.200,BZ);
  for(i=0;i<16;i++){var a=-50+i*6.660;b+=(i%2?p('M'+n1(a)+' 109.500l2.600 -3.500l2.600 3.500l-2.600 3.500Z',L(BZ,.4),.7):c(n1(a+2.600),109.500,1.200,D(BZ,.3),0))}
  o+=v(P,BZ,{w:2.600,s:[-9,0],q:.24,i:p('M-24 30C-27 46 -29 66 -35 84C-39 95 -45 103 -54 111V120H-34C-26 100 -17 62 -15 24Z',L(BZ,.2),0)
   +l('M-27 38Q0 44 27 38M-28.500 43Q0 49 28.500 43',D(BZ,.4),1.300)+l('M-31 65Q0 72 31 65M-32 70Q0 77 32 70',D(BZ,.4),1.300)
   +l('M-46 104Q0 111 46 104',D(BZ,.4),1.300)+l('M-50 115Q0 121 50 115',D(BZ,.35),1.200)
   +l('M-27 36.500Q0 42.500 27 36.500M-31 63.500Q0 70.500 31 63.500M-46 102.500Q0 109.500 46 102.500',L(BZ,.5),.9)
   +[-22,-11,0,11,22].map(function(x,i){return g(x,57.500-Math.abs(i-2)*.7,p('M0 -6.500C2 -4 2 -1.500 .9 1.200H-.9C-2 -1.500 -2 -4 0 -6.500ZM1.400 1.200C1.600 -2 3.500 -3.600 5.200 -2.600C6.600 -1.600 6 .6 4.400 .2C3.600 1 3.200 1.800 3 2.600H-3C-3.200 1.800 -3.600 1 -4.400 .2C-6 .6 -6.600 -1.600 -5.200 -2.600C-3.500 -3.600 -1.600 -2 -1.400 1.200ZM-1 2.600H1L2 6H-2Z',L(BZ,.5),.8))}).join('')
   +g(0,88,c(0,0,8.500,L(BZ,.3),1.300)+[0,60,120,180,240,300].map(function(a){return'<g transform="rotate('+a+')">'+O2(0,-4.600,1.900,2.700,L(BZ,.6))+'</g>'}).join('')+c(0,0,2,D(BZ,.12),1))
   +p('M-17 27C-20 48 -24 70 -30 88L-26 90C-20 72 -15 50 -13 26Z','#FFF3CF',0,'opacity=".75"')+p('M-32 93L-37 101L-33 103L-28 95Z','#FFF3CF',0,'opacity=".7"')
   +p(b?'M0 0':'M0 0',BZ,0)});
  return o}
 function O2(x,y,a,b,f){return p('M'+(x-a)+' '+y+'C'+(x-a)+' '+n1(y-b*1.300)+' '+(x+a)+' '+n1(y-b*1.300)+' '+(x+a)+' '+y+'C'+(x+a)+' '+n1(y+b*1.300)+' '+(x-a)+' '+n1(y+b*1.300)+' '+(x-a)+' '+y+'Z',f,.8)}
 function osma(){var o='',i;/* g'ildirak, yog'och bosh va temir belbog'lar: o'qi (0,0) */
  o+=c(0,0,25,'none',0)+l('M-24 0A24 24 0 1 1 24 0A24 24 0 1 1 -24 0Z',null,6.600)+l('M-24 0A24 24 0 1 1 24 0A24 24 0 1 1 -24 0Z',EM,3.800)+l('M-24 0A24 24 0 1 1 24 0',L(EM,.32),1);
  for(i=0;i<8;i++)o+='<g transform="rotate('+(i*45+22)+')">'+l('M0 -6V-22',null,4.600)+l('M0 -6V-22',EM,2.200)+'</g>';
  o+=v('M-23 -9C-23 -14 -14 -17 0 -17S23 -14 23 -9V14C23 18 19 19 14 19H-14C-19 19 -23 18 -23 14Z',EM,{w:2.400,s:[-4,-3],q:.22,i:l('M-20 -5Q-8 -8 4 -5T22 -6M-21 9Q-10 6 0 9T21 8M-14 -12h12M6 13h11',D(EM,.24),1.100)});
  [-14,14].forEach(function(x){o+=v(R(x-3,-17.500,6,43,1.200),TM,{w:1.700,s:[-1.300,0],q:.28})+c(x,-11,1.500,L(TM,.5),.9)+c(x,14,1.500,L(TM,.5),.9)+c(x,22,1.300,L(TM,.5),.8)});
  return o}
 /* ==== kaptarlar: o'z holatida, oyoq va qanoti joyida ==== */
 function kap(k,f){f=f||'#A9B4CC';var B=k===1?'M-15 -9C-17 -13 -12 -17 -5 -17.500C2 -18 7 -16 10 -11C13 -8 15 -5 16 -1.500C16 1 13.500 1.500 12 -.5C9 -3.500 5 -4.500 1 -4.500C-5 -4 -11 -5 -15 -9Z':'M-15 -8C-13 -13 -7 -17 0 -18C4 -18.500 5.500 -21 5.500 -24C5.500 -28 9 -30 12 -28.500C15 -27 15.500 -23.500 14.500 -20C13.500 -15 12 -9 7 -6C1 -3 -9 -4 -15 -8Z',o='';
  o+=l('M-1 -5V-1.500M3.500 -5V-1.500',null,2.600)+l('M-1 -5V-1M3.500 -5V-1','#E07A6A',1.400)+l('M-3.500 -.2L-1 -1.400L1.800 -.2M1 -.2L3.500 -1.400L6.300 -.2',null,2.200)+l('M-3.500 -.2L-1 -1.400L1.800 -.2M1 -.2L3.500 -1.400L6.300 -.2','#E07A6A',1.100);
  o+=v('M-11 -11L-25 -6.500L-24 -3.500L-10 -5.500Z',D(f,.12),{w:1.500,s:[0,-1],i:l('M-25.500 -7.500L-22 -2',D(f,.45),2.600)});
  o+=v(B,f,{w:1.700,s:[-1.500,-2],q:.17,i:k===1?p('M8 -13C13 -10 16 -6 17 1H9C9 -3 7 -5 5 -5Z','#6FAE9A',0)+p('M12 -7C14 -5 16 -3 17 0H11C11 -2 10.500 -4 10 -5Z','#A98BC4',0):p('M4 -17C7 -14 12 -14 15.500 -16L15 -23H5Z','#6FAE9A',0)+p('M5 -17C8 -14.500 12 -14 14.500 -16V-18.500C11 -17 8 -17.500 5.200 -19.500Z','#A98BC4',0)});
  o+=v('M4 -15C-2 -17 -9 -14.500 -14 -9.500C-17 -7 -20 -6 -22 -5.500C-17 -4 -11 -4.500 -6 -6C0 -7.500 5 -10.500 4 -15Z',L(f,.22),{w:1.400,s:[-1,-1.500],i:l('M-7 -14L-4.500 -6M-12 -11.500L-9.500 -4.500','#56607E',2)});
  o+=k===1?p('M15.500 -2.500L19 2L13.500 .8Z','#5A5066',1.100)+c(13.400,-2.400,1,IN,0)+c(16,-1.400,.9,'#FFFFFF',.5):p('M14.500 -26L19.500 -23.800L14.600 -22.700Z','#5A5066',1.100)+c(14.800,-25.200,1,'#FFFFFF',.5)+c(11.300,-25.300,1.700,'#F2A24A',.8)+c(11.500,-25.300,.8,IN,0);
  return o}
 /* uchayotgan kaptar */
 function kapU(f){f=f||'#F4F0F4';var o='';
  o+=v('M2 -4C4 -12 10 -20 20 -25C19 -20 20 -17 18 -14C17 -10 14 -7 9 -3Z',D(f,.12),{w:1.300,s:[1,0]});
  o+=v('M-9 -1L-20 -1L-18.500 2.500L-20 6L-9 4Z',D(f,.05),{w:1.300,s:[0,-1],i:l('M-19 1.500H-11M-19 4H-11',D(f,.2),.7)});
  o+=v('M-11 1C-6 -4 3 -5 9 -4.500C12 -7 17 -6.500 18 -3C18 0 14 1 12 3C7 7 -4 7 -11 1Z',f,{w:1.400,s:[-1,-1.500]})+p('M17.500 -4L21.500 -2L17.300 -1Z','#D98A6A',1)+c(15,-3.800,1,IN,0);
  o+=v('M6 -2C3 -11 -4 -20 -15 -24C-14 -20 -16 -18 -14 -15C-15 -12 -12 -9 -8 -5C-5 -1 0 2 6 -2Z',L(f,.2),{w:1.400,s:[-1,-1],i:l('M-14 -20L-3 -8M-14.500 -15L-4 -5M-11 -9L-3 -3',D(f,.22),.9)});return o}
 /* ==== tosh qo'riqchi (ximera): qanotli, bahaybat emas, shaharga qarab o'tiradi ==== */
 function ximera(f){f=f||'#C2B6C6';var o='';
  o+=v('M20 0C30 -1 33 -8 29 -13C27 -16 23 -15 23 -12C23 -10 26 -9 27 -10.500',f,{w:1.700,s:[-1,-1]});
  /* uzoqdagi qanot */
  o+=v('M8 -30C10 -42 18 -52 30 -57C28 -50 30 -46 27 -42C28 -37 24 -33 24 -29C22 -24 16 -22 10 -22Z',D(f,.18),{w:1.700,s:[1,0]});
  /* gavda, son, oldingi oyoq */
  o+=v('M-13 -36C-4 -39 6 -35 12 -27C19 -22 24 -13 21 -4C20 0 16 0 12 0H-1C-3 -4 0 -7 3 -8C-1 -10 -4 -13 -5 -17L-7 -4C-7 -1 -8 0 -10 0H-19C-21 -2 -19 -5 -15 -5.500C-14 -12 -17 -19 -18 -26C-18 -30 -16 -34 -13 -36Z',f,{w:2,s:[-3,-2],q:.2,i:l('M-3 -14C2 -18 9 -17 13 -12C15 -9 14 -6 11 -4M-16 -22q3 2 6 0M-16 -17.500q3 2 5.500 0M-15.500 -13q2.500 2 5 0',D(f,.34),1.200)+l('M-17 -2.500v2M-14 -3v3M3 -3v3M6.500 -3v3',D(f,.4),1)});
  /* yaqin qanot */
  o+=v('M-5 -29C-3 -42 5 -53 18 -59C15 -52 17 -48 13 -44C15 -39 11 -36 11 -31C10 -26 6 -22 1 -20C-4 -21 -6 -25 -5 -29Z',L(f,.12),{w:1.800,s:[-1.500,0],i:l('M-2 -26C2 -36 7 -45 14 -53M1 -23C5 -31 8 -38 12 -44M3 -22C6 -27 8 -31 10 -34',D(f,.32),1.100)});
  /* bosh: shoxli, qush tumshuqli */
  o+=v('M-10 -52C-11 -58 -8 -63 -3 -65C-4 -60 -3 -57 -5 -53Z',L(f,.2),{w:1.500,s:[-1,0]})
   +v('M-5 -36C-2 -43 -3 -50 -8 -53C-13 -56 -20 -55 -23 -50C-28 -49 -32 -46 -32 -41C-30 -41.500 -28 -41 -26.500 -40C-28 -38.500 -29 -37 -29 -35.500C-24 -35 -21 -34 -18 -33C-13 -31 -8 -32 -5 -36Z',f,{w:1.900,s:[-2,-2],q:.18,i:l('M-26.500 -40C-23 -39.500 -20 -40.500 -18 -42.500',D(f,.5),1.300)+l('M-13 -37q3 2.500 6 .5M-12 -41q3 2 6 0',D(f,.3),1)})
   +c(-18.500,-47,2.300,L(f,.5),1.200)+c(-19,-46.900,1,IN,0)+l('M-22.500 -50.500L-15.500 -49.500',null,1.700)
   +v('M-9 -48C-6 -54 0 -57 5 -57C3 -53 2 -48 -4 -45Z',f,{w:1.600,s:[-1,0]});
  return o}
 /* ==== qo'ng'iroqxona ==== */
 function ustun(x,y1,y2,f){var o='';o+=v(R(x-7,y1,14,y2-y1),f,{w:2,s:[-3,0],q:.17,i:p(R(x-5,y1,2.600,y2-y1),L(f,.55),0)+l('M'+(x+1.500)+' '+y1+'V'+y2,D(f,.24),1.200)});
  o+=v('M'+(x-7.500)+' '+(y1+8)+'C'+(x-8)+' '+(y1+2)+' '+(x-11)+' '+(y1-2)+' '+(x-12)+' '+(y1-6)+'H'+(x+12)+'C'+(x+11)+' '+(y1-2)+' '+(x+8)+' '+(y1+2)+' '+(x+7.500)+' '+(y1+8)+'Z',L(f,.12),{w:1.800,s:[-2,0],i:l('M'+(x-6)+' '+(y1+7)+'C'+(x-6)+' '+(y1+2)+' '+(x-8)+' '+(y1-1)+' '+(x-9)+' '+(y1-3)+'M'+x+' '+(y1+7)+'V'+(y1-3)+'M'+(x+6)+' '+(y1+7)+'C'+(x+6)+' '+(y1+2)+' '+(x+8)+' '+(y1-1)+' '+(x+9)+' '+(y1-3),D(f,.3),1.200)});
  return o+v(R(x-13,y1-10,26,5,1),L(f,.3),{w:1.800,s:[-2,0]})+v(R(x-9,y1+7,18,3.600,1.500),L(f,.2),{w:1.500,s:[-1,0]})}
 function pol2(){var o=p('M0 328H360V440H0Z','#D2A06E',0),k,q=z.rng(8),d='',d2='',t='',u='';function X(a,y){return n1(180+a*(y-196)/132)}
  for(k=-8;k<8;k++){var a=k*25,b=a+25,f=q();if(f<.3)t+='M'+X(a,328)+' 328L'+X(b,328)+' 328L'+X(b,440)+' 440L'+X(a,440)+' 440Z';else if(f>.74)u+='M'+X(a,328)+' 328L'+X(b,328)+' 328L'+X(b,440)+' 440L'+X(a,440)+' 440Z';
   d+='M'+X(a,328)+' 328L'+X(a,440)+' 440';var y=n1(338+q()*30),y3=n1(388+q()*44);d+='M'+X(a,y)+' '+y+'H'+X(b,y)+'M'+X(a,y3)+' '+y3+'H'+X(b,y3);
   [y,y3].forEach(function(y){d2+='M'+X(a+4,y+3)+' '+n1(+y+3)+'h.1M'+X(b-4,y+3)+' '+n1(+y+3)+'h.1M'+X(a+4,y-3)+' '+n1(y-3)+'h.1M'+X(b-4,y-3)+' '+n1(y-3)+'h.1'});
   d+='M'+X(a+9,y3+9)+' '+n1(y3+9)+'L'+X(a+9.500,y3+26)+' '+n1(y3+26)}
  o+=p(t,'#C08C5C',0)+p(u,'#DDB07E',0)+l(d,'#8E5F3E',1.300)+l(d2,'#6E4630',2);
  /* ravoqdan tushgan oftob */
  o+=p('M66 336L176 336L128 440H-30Z','#FFE9A8',0,'opacity=".24"')+p('M84 336L164 336L110 440H-2Z','#FFF0C0',0,'opacity=".28"');
  return o+p('M0 328H360V332H0Z','#4A2A3A',0,'opacity=".3"')+p('M0 328H360V337H0Z','#4A2A3A',0,'opacity=".2"')}
 function xona(){var o='',W=TS,q,i;o+=kes(R(0,40,360,262),parij());
  o+=g(116,168,kapU('#FBF7F6'),0,.72)+(YR>.2?g(222,206,yon(-1,kapU('#C9D0E0')),0,.62):'')+(YR>.5?g(306,196,kapU('#E9DDE6'),0,.5):'');
  /* devor va uchta ravoq */
  var M='M96 330V138C96 100 134 74 180 58C226 74 264 100 264 138V330Z',A='M22 330V148C22 126 36 112 51 102C66 112 80 126 80 148V330Z',C='M280 330V148C280 126 294 112 309 102C324 112 338 126 338 148V330Z';
  var id='ndw'+I;o+='<defs><clipPath id="'+id+'"><path d="M0 0H360V330H338V148C338 126 324 112 309 102C294 112 280 126 280 148V330H264V138C264 100 226 74 180 58C134 74 96 100 96 138V330H80V148C80 126 66 112 51 102C36 112 22 126 22 148V330H0Z"/></clipPath></defs><g clip-path="url(#'+id+')">'+devor(0,0,360,330,17,14,TS)+z.grad(0,0,360,60,'#8E7C92','#E6DACB').replace('<rect','<rect opacity=".5"')+'</g>';
  [M,A,C].forEach(function(P,i){P=P.replace(/330/g,'290').replace('Z','');o+=l(P,null,i?8:10)+l(P,L(TS,.36),i?4.600:6.200)+l(P,D(TS,.2),1.100)});
  o+=l('M0 0',TS,1);
  /* ravoqlar orasidagi o'yma gullar */
  [88,272].forEach(function(x){o+=g(x,92,c(0,0,9.500,L(TS,.3),1.900)+[0,90,180,270].map(function(a){return'<g transform="rotate('+(a+45)+')">'+O2(0,-4.300,2.600,2.900,D(TS,.13))+'</g>'}).join('')+c(0,0,1.800,JZ,1))});
  o+=ustun(88,142,290,TS)+ustun(272,142,290,TS);
  /* panjara devor */
  o+=devor(0,290,360,42,14,23,TD)+l('M0 332H360',null,2.200)+v(R(-4,283,368,9,1.500),L(TS,.25),{w:2.200,s:[0,-2.500],q:.15});
  /* jonivorlar */
  o+=soya(309,284,24,2.400,.24)+g(311,284,ximera(),0,.98);
  o+=g(40,284,kap(0),0,.74)+(YR>.12?g(68,284,yon(-1,kap(1,'#C9A9A0')),0,.7):'')+(YR>.7?g(118,284,kap(0,'#E9E2E6'),0,.66):'');
  /* to'sin */
  [22,338].forEach(function(x){o+=v('M'+(x-13)+' 50H'+(x+13)+'V55C'+(x+13)+' 63 '+(x+6)+' 64 '+(x+4)+' 72H'+(x-4)+'C'+(x-6)+' 64 '+(x-13)+' 63 '+(x-13)+' 55Z',D(TS,.07),{w:2,s:[-2.500,0]})});
  o+=v(R(-6,26,372,25,1.500),EM,{w:2.600,s:[0,-6],q:.22,i:l('M-6 33Q40 30 90 34T190 32T290 35T366 32M10 42Q60 39 110 43T210 41T310 44',D(EM,.22),1.300)+l('M-6 28.500H366',L(EM,.3),1.700)+l('M44 38q4 -3 8 0q-4 3 -8 0M288 39q4 -3 8 0q-4 3 -8 0',D(EM,.35),1.200)});
  [66,294].forEach(function(x){o+=v(R(x-5,23,10,31,1),TM,{w:1.900,s:[-1.500,0],q:.28})+c(x,30,1.700,L(TM,.5),1)+c(x,46,1.700,L(TM,.5),1)});
  /* arqon: g'ildirakdan g'altak orqali tushadi */
  var rp=function(d){return l(d,null,4.200)+l(d,'#E2C08A',2.200)+l(d,'#A67A44',2.200,'stroke-dasharray="1 3"')};
  o+=rp('M180 45H246C250 45 253 47.500 253 52V268')+g(180,69,'<g class="jsw" style="transform-origin:0px 0px">'+g(0,8.500,qong())+osma()+'</g>');
  /* podshipnik */
  o+=v('M171 49H189L187 66C187 76 173 76 173 66Z',TM,{w:2,s:[-2,0],q:.28})+c(180,68,4,L(TM,.35),1.500)+c(180,68,1.500,JZ,.9)+c(175.500,54,1.400,L(TM,.5),.8)+c(184.500,54,1.400,L(TM,.5),.8);
  o+=v('M241 49H255V54L251 61H245L241 54Z',TM,{w:1.700,s:[-1.500,0],q:.28})+c(247.500,51,6.500,EM,1.900)+c(247.500,51,3.800,L(EM,.2),1)+c(247.500,51,1.400,JZ,.8);
  /* jun tutqich */
  o+=v('M249.500 218C247 222 247 246 249.500 250H256.500C259 246 259 222 256.500 218Z','#C8433F',{w:1.700,s:[-1.500,0],i:l('M246 224l14 -5M246 236l14 -5M246 248l14 -5','#F6E6C8',2.600)+l('M246 230l14 -5M246 242l14 -5','#3F6FC0',2.600)})+c(253,269,2.600,'#E2C08A',1.300)+l('M251.500 271L250 277M253 272V278M254.500 271L256 277',null,2.200)+l('M251.500 271L250 276.500M253 272V277.500M254.500 271L256 276.500','#E2C08A',1);
  return o+pol2()}
 /* ==== gulderaza: 60 bo'lak, har bobda bittasi yorishadi ==== */
 var GR=[QZ,ZR,KO,LIM1(),BF,HV0],GQ=[KO,QZ,YA,ZR],GT=[SR,BF,HV0,PU,YA,ZR];
 function LIM1(){return OC}
 function guld(R0,yoq){var o='',i,k=0,s=R0/48;function gl(d,f,C){var on=k++<yoq,t=on?L(f,.12):D(f,.44);return(C?c(0,C,4.500,t,0):p(d,t,0))+(on?(C?c(-1.200,C-1.400,1.500,'#FFFFFF',0):p(d,'#FFFFFF',0,'transform="translate(0 '+(d.charAt(3)==='9'?-2:-4)+') scale(.5 .86)" opacity=".34"')):'')}
  o+=c(0,0,48,IN,0);
  for(i=0;i<12;i++)o+='<g transform="rotate('+i*30+')">'+gl('M0 -9.500C-3 -14 -5 -18 -4.200 -20.500C-3 -23 3 -23 4.200 -20.500C5 -18 3 -14 0 -9.500Z',GR[i%2?2:0])+'</g>';
  for(i=0;i<24;i++)o+='<g transform="rotate('+n1(i*15+7.500)+')">'+gl('M-2.500 -25.500L-3.300 -32C-3.300 -34.500 -1.500 -36 0 -37C1.500 -36 3.300 -34.500 3.300 -32L2.500 -25.500Z',GQ[i%4])+'</g>';
  for(i=0;i<24;i++)o+='<g transform="rotate('+(i*15)+')">'+gl('',GT[i%6],-42.200)+'</g>';
  var d='';for(i=0;i<12;i++){var a=(i*30+15)*Math.PI/180;d+='M'+n1(Math.sin(a)*9)+' '+n1(-Math.cos(a)*9)+'L'+n1(Math.sin(a)*24)+' '+n1(-Math.cos(a)*24)}
  o+=l(d,L(TS,.2),1.500)+l('M-24 0A24 24 0 1 1 24 0A24 24 0 1 1 -24 0Z',L(TS,.2),1.700);
  d='';for(i=0;i<24;i++)d+='M'+n1(Math.sin(i*15*Math.PI/180)*25)+' '+n1(-Math.cos(i*15*Math.PI/180)*25)+'L'+n1(Math.sin(i*15*Math.PI/180)*36.500)+' '+n1(-Math.cos(i*15*Math.PI/180)*36.500);o+=l(d,L(TS,.2),1.200);
  o+=c(0,0,8.500,L(TS,.3),1.300)+[0,60,120,180,240,300].map(function(a){return'<g transform="rotate('+a+')">'+O2(0,-4.300,1.900,2.600,a%120?QZ:'#FFFDF6')+'</g>'}).join('')+c(0,0,2,ZR,.9);
  return'<g transform="scale('+n1(s)+')">'+o+'</g>'}
 function gulr(x,y,R0,yoq){return c(x,y,R0+7,L(TS,.3),2.600)+c(x,y,R0+4,D(TS,.1),1.300)+l('M'+n1(x-R0-2)+' '+n1(y+12)+'A'+(R0+5)+' '+(R0+5)+' 0 0 1 '+n1(x+14)+' '+n1(y-R0-4),'#FFFFFF',1.200)+c(x,y,R0+1,IN,0)+g(x,y,guld(R0,yoq))}
 /* ==== yon derazalar: o'ng va chapi har xil ==== */
 function darch(x,y,w,h,k,j){var P=goth(x,y,w,h),o='',i,a=x+w/2,F=k?'#2F8F6A':'#2F63C8',M=k?ZR:QZ;
  if(!k){var d='';for(i=-3;i<16;i++)d+='M'+(x-2)+' '+(y-h+i*9)+'l'+(w+4)+' '+n1((w+4)*.8)+'M'+(x+w+2)+' '+(y-h+i*9)+'l-'+(w+4)+' '+n1((w+4)*.8);o+=l(d,'#7DB4F4',1.100);for(i=0;i<4;i++){var Y=n1(y-13-i*26);o+=c(a,Y,8.600,ZR,1.400)+c(a,Y,6.400,[QZ,YA,BF,FZ][(i+j)%4],1)+g(a,Y,[mrkG(),mrkS(),mrkB(),mrkQ()][(i+j)%4])}}
  else{var q='M'+a+' '+y;for(i=0;i<5;i++)q+='q'+((i+j)%2?6:-6)+' -10.500 0 -21';o+=l(q,null,3.600)+l(q,'#B9E07A',2);for(i=0;i<9;i++){var m=(i+j)%2?1:-1,Y=y-9-i*11;o+=barg(a+m*1.500,Y,.66,m*62,['#D6EC8A','#FFD46A','#F0708A'][i%3])}for(i=0;i<4;i++)o+=c(n1(a+((i+j)%2?-5.500:5.500)),y-15-i*22,1.900,'#F0405A',.9)}
  var id='ndd'+(z.ndd=(z.ndd||0)+1);return p(P,F,2)+kes(P,o+p('M'+(x-2)+' '+(y-h+12)+'L'+(x+w)+' '+(y-h-10)+'V'+(y-h+30)+'L'+(x-2)+' '+(y-h+56)+'Z','#FFFFFF',0,'opacity=".17"'))+l(P,null,3.400)+l(P,TL,1.300)}
 function mrkG(){return[0,60,120,180,240,300].map(function(a){return'<g transform="rotate('+a+')">'+O2(0,-2.900,1.300,1.700,'#FFF3D2')+'</g>'}).join('')+c(0,0,1.400,SR,.7)}
 function mrkQ(){return p('M0 -5C1.300 -2 2 -1.300 5 0C2 1.300 1.300 2 0 5C-1.300 2 -2 1.300 -5 0C-2 -1.300 -1.300 -2 0 -5Z','#FFFDF6',.8)+c(0,0,1.500,KO,.6)}
 function mrkS(){return[0,45,90,135,180,225,270,315].map(function(a){return'<g transform="rotate('+a+')">'+p('M-1 -2.600L0 -5.400L1 -2.600Z',ZR,.6)+'</g>'}).join('')+c(0,0,2.500,ZR,.9)}
 function mrkB(){return p('M0 -4.500C2.600 -4 2.600 -1 3 .8L4.300 2.800H-4.300L-3 .8C-2.600 -1 -2.600 -4 0 -4.500Z',ZR,.9)+c(0,3.700,1,ZR,.7)}
 function oyn(x,k){var o='',P=goth(x-31,296,62,158);o+=l(P,null,11)+l(P,L(TS,.36),7.200)+l(P,D(TS,.2),1.300);
  o+=v(P,L(TS,.14),{w:1.700,s:[-3,-2]});
  o+=darch(x-25,290,22,106,k,0)+darch(x+3,290,22,106,k,k?1:2);
  o+=c(x,168,13,L(TS,.4),1.700)+c(x,168,10.500,IN,0)+(k?[0,120,240].map(function(a){return'<g transform="translate('+x+' 168) rotate('+a+')">'+c(0,-4.700,4.700,[QZ,KO,ZR][a/120],1)+'</g>'}).join('')+c(x,168,1.900,TL,.9):[0,90,180,270].map(function(a){return'<g transform="translate('+x+' 168) rotate('+(a+45)+')">'+O2(0,-5.200,3.700,4,[ZR,BF,ZR,BF][a/90])+'</g>'}).join('')+c(x,168,2.200,QZ,.9));
  o+=v(R(x-39,294,78,9,1.300),L(TS,.3),{w:2,s:[0,-2.500]});return o}
 /* ==== minoracha va uchma ravoq ==== */
 function pinak(x,y,H,w){var o='',i,h=w*2.600,Y=y-H;o+=v(R(n1(x-w/2),Y,w,H),TS,{w:1.900,s:[-w*.2,0],q:.17})+p(goth(x-w*.22,y-6,w*.44,H-14),D(TS,.3),1.200)+v('M'+n1(x-w/2-2)+' '+Y+'L'+x+' '+n1(Y-w*.9)+'L'+n1(x+w/2+2)+' '+Y+'Z',L(TS,.25),{w:1.700,s:[-1.500,0]});
  o+=v('M'+n1(x-w*.36)+' '+n1(Y-w*.42)+'L'+x+' '+n1(Y-h-6)+'L'+n1(x+w*.36)+' '+n1(Y-w*.42)+'Z',L(TS,.1),{w:1.700,s:[-w*.13,0]});for(i=1;i<4;i++){var t=i/4.300,b=w*.36*(1-t),yy=n1(Y-w*.42-(h+6-w*.42)*t);o+=c(n1(x-b-.6),yy,1.900,L(TS,.35),1.100)+c(n1(x+b+.6),yy,1.900,L(TS,.35),1.100)}
  return o+shar(x,n1(Y-h-8),2.600,TL)}
 /* boyo'g'li tosh qo'riqchi */
 function boyq(f){f=f||'#B9BCCB';var o='';
  o+=v('M-9 -3C-12 0 -11 2 -8 2H8C11 2 12 0 9 -3Z',D(f,.1),{w:1.700,s:[0,0]});
  o+=v('M-17 -24C-18 -40 -10 -46 0 -46S18 -40 17 -24C16 -9 9 -2 0 -2S-16 -9 -17 -24Z',f,{w:2,s:[-3,-2],q:.2,i:l([[-6,-24],[0,-24],[6,-24],[-3,-19],[3,-19],[-6,-14],[0,-14],[6,-14],[-3,-9],[3,-9]].map(function(e){return'M'+(e[0]-2.300)+' '+e[1]+'q2.300 3.400 4.600 0'}).join(''),D(f,.34),1.200)});
  o+=v('M-14 -34C-21 -26 -21 -12 -13 -4C-10 -10 -9 -24 -14 -34Z',L(f,.14),{w:1.700,s:[-1,-1],i:l('M-17 -22L-12 -9M-14.500 -27L-11 -16',D(f,.3),1)})+yon(-1,v('M-14 -34C-21 -26 -21 -12 -13 -4C-10 -10 -9 -24 -14 -34Z',D(f,.08),{w:1.700,s:[1,-1],i:l('M-17 -22L-12 -9M-14.500 -27L-11 -16',D(f,.36),1)}));
  o+=v('M-15 -40L-14 -53C-9 -51 -6 -49 -4 -47H4C6 -49 9 -51 14 -53L15 -40C15 -32 8 -28 0 -28S-15 -32 -15 -40Z',f,{w:2,s:[-2,-2],q:.18});
  o+=c(-6.200,-39,5.400,L(f,.5),1.500)+c(6.200,-39,5.400,L(f,.5),1.500)+c(-5.500,-39,2.100,IN,0)+c(6.900,-39,2.100,IN,0)+p('M-2 -37.500L0 -39L2 -37.500L0 -32.500Z',D(f,.3),1.300);
  o+=l('M-6 0v3M-3 0v3M3 0v3M6 0v3',null,1.500);return o}
 /* ==== kursi ustida doira, sopol ko'za va billur guldon ==== */
 function daf(){var o='',i,q='';o+=v(O(0,0,21),EM,{w:2.300,s:[-3,-3],q:.22});o+=l('M-19.500 0A19.500 19.500 0 0 1 0 -19.500',L(EM,.4),1.200);
  for(i=0;i<8;i++)q+='<g transform="rotate('+(i*45+22)+')">'+p(R(-3.600,-21.200,7.200,4.600,1),D(EM,.42),1)+v(O(-1.300,-18.900,2.200),JZ,{w:1,s:[-.6,-.6]})+v(O(1.300,-18.900,2.200),L(JZ,.2),{w:1,s:[-.6,-.6]})+'</g>';
  o+=q+v(O(0,0,15.200),'#F8EAD0',{w:1.800,s:[-2,-2],q:.1,i:l('M-12.500 0A12.500 12.500 0 1 1 12.500 0A12.500 12.500 0 1 1 -12.500 0Z','#C8433F',1.300)});
  for(i=0;i<8;i++)o+='<g transform="rotate('+i*45+')">'+O2(0,-6.500,2,3.200,i%2?'#E9A23B':'#C8433F')+'</g>';return o+c(0,0,2.700,'#3F6FC0',1)}
 function kursi(){var o=soya(0,1,30,4,.22);o+=[-1,1].map(function(m){return v('M'+m*13+' -30L'+m*23+' 0H'+m*17+'L'+m*8+' -30Z',EM,{w:2,s:[-1.500,0]})}).join('')+v('M-3 -30L-2.700 -4H2.700L3 -30Z',D(EM,.18),{w:1.700,s:[-1,0]})+v(R(-18,-15,36,4,1.500),D(EM,.06),{w:1.700,s:[0,-1]});
  o+=v('M-25 -36H25C27 -36 27 -29.500 25 -29.500H-25C-27 -29.500 -27 -36 -25 -36Z',EM,{w:2.100,s:[0,-2],i:l('M-22 -34H18',L(EM,.35),1.200)+l('M-12 -31.500H6',D(EM,.25),1)});
  /* tasmalar */
  o+=g(2,-57,quv('M17 12C24 16 20 24 26 30C29 33 26 38 29 43',3.400,'#C8433F')+quv('M15 14C19 20 14 26 18 33C20 37 16 40 18 45',3.200,'#3F6FC0')+quv('M12 17C13 24 7 28 10 36',3.100,'#E9A23B')+daf());return o}
 function gulcha(x,y,f,s){return g(x,y,[0,72,144,216,288].map(function(a){return'<g transform="rotate('+a+')">'+O2(0,-3.500,2.200,2.700,f)+'</g>'}).join('')+c(0,0,1.900,'#FFD46A',.9),0,s||1)}
 function koza2(){var o='',S=[[-9,-60,'#F0708A'],[2,-67,'#FFFDF6'],[12,-59,'#7D8FE0'],[-1,-55,'#F2A24A']];S.forEach(function(e){o+=l('M'+n1(e[0]*.3)+' -36Q'+n1(e[0]*.5)+' -48 '+e[0]+' '+(e[1]+2),null,3)+l('M'+n1(e[0]*.3)+' -36Q'+n1(e[0]*.5)+' -48 '+e[0]+' '+(e[1]+2),'#6FA25A',1.500)});
  o+=barg(-4,-40,1,-52,'#7FB062')+barg(5,-41,1.050,48,'#6FA25A')+barg(-2,-44,.8,-18,'#A6CC78');S.forEach(function(e,i){o+=gulcha(e[0],e[1],e[2],1.150)});
  var f='#C4734A';o+=l('M11 -33C22 -34 23 -19 13 -15',null,6.200)+l('M11 -33C22 -34 23 -19 13 -15',f,3.400)+l('M12 -34C20 -34 21 -26 19 -22',L(f,.35),1);
  o+=v('M-8 -41C-6 -37 -7 -34 -9 -31C-16 -26 -18 -19 -16 -12C-14 -5 -11 -1 -9 0H9C11 -1 14 -5 16 -12C18 -19 16 -26 9 -31C7 -34 6 -37 8 -41Z',f,{w:2.200,s:[-4,-2],q:.22,i:p('M-20 -22H20V-13H-20Z',L(f,.4),1.100)+l('M-18 -17.500l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3l3 3l3 -3',D(f,.35),1.300)+l('M-13 -24C-12 -28 -10 -29 -8 -30.500',L(f,.6),2)});
  return o+v(R(-10,-43.500,20,4.500,2),L(f,.16),{w:1.900,s:[-1,-1]})}
 function billur(){var o='',f='#DCEBF6',i;
  /* so'ligan gullar */
  [[-15,-37,'#B7899A',-1],[14,-40,'#A9977E',1],[-4,-50,'#9C86A4',-1]].forEach(function(e){var d='M0 -26C'+n1(e[0]*.2)+' -46 '+n1(e[0]*.9)+' '+(e[1]-15)+' '+e[0]+' '+(e[1]-4);o+=l(d,null,2.800)+l(d,'#8A9060',1.400)+g(e[0],e[1],p('M-3.500 -3C-5 2 -4 6 -2 7L0 4L2 7C4 6 5 2 3.500 -3C2 -5 -2 -5 -3.500 -3Z',e[2],1.300)+l('M-1.500 -2L-1.500 3M1.500 -2L1.500 3',D(e[2],.25),.8))});
  o+=v('M-11 -34L-8 -13C-7 -8 -4 -6 -2 -5.500V-3H2V-5.500C4 -6 7 -8 8 -13L11 -34C6 -32 -6 -32 -11 -34Z',f,{w:2,s:[-2.500,0],q:.13,i:p('M-9 -16C-5 -14.500 5 -14.500 9 -16L6 -5H-6Z','#A9CBE4',0)+l('M-10 -30L-3 -13M-4 -32L4 -13M3 -32L9 -20M10 -30L3 -13M4 -32L-4 -13M-3 -32L-9 -20','#A3BFD6',1)+l('M-8 -29L-6.500 -17','#FFFFFF',1.900)});
  /* yoriq va tomchilar */
  o+=l('M3 -33L.5 -27.500L4.500 -23L1.500 -18.500L4 -14.500',IN,1.200);
  o+=v('M-9 0C-9 -3.500 -4 -4 0 -4S9 -3.500 9 0Z',f,{w:1.800,s:[-1,0]});return o}
 /* ==== old devor ==== */
 function toshyol(){var o=p('M-4 352H364V444H-4Z','#CDBFC0',0),k,q=z.rng(5),d='',a='',b='',Y=[352,364,380,402,432,446];function X(u,y){return n1(180+u*(y-250)/102)}
  for(k=0;k<5;k++){var y1=Y[k],y2=Y[k+1],u=-190-(k%2?22:0);d+='M-4 '+y1+'H364';while(u<190){var w=30+q()*18,t=q();d+='M'+X(u,y1)+' '+y1+'L'+X(u,y2)+' '+y2;var P='M'+X(u,y1)+' '+y1+'L'+X(u+w,y1)+' '+y1+'L'+X(u+w,y2)+' '+y2+'L'+X(u,y2)+' '+y2+'Z';if(t<.24)a+=P;else if(t>.74)b+=P;u+=w}}
  return o+p(a,'#BBABB2',0)+p(b,'#DDD1CC',0)+l(d,'#8F7F8E',1.300)+l(d,'#F1E8E2',.8,'transform="translate(.8 1.300)" opacity=".7"')}
 function dev(){var o='',i,y;
  o+=z.grad(0,0,360,120,'#7DB9E6','#FFE8C4')+bulut(30,30,.5)+bulut(330,22,.52)+bulut(92,14,.34)+bulut(284,50,.34);
  o+=p('M30 112V96L36 88L42 96H50V100L54 78L58 100H64L71 91L78 100H86V94H96L102 86L108 94H124V112ZM236 112V92L243 84L250 92H262V98L266 76L270 98H282L290 89L298 98H308V94L314 86L320 94H330V112Z','#C9B6D2',1)+p('M34 112V102H60L66 97L72 102H90V98H120V112ZM240 112V98H258V102H284L290 96L296 102H326V112Z','#BBA5C8',0);
  /* uchma ravoqlar va minorachalar */
  [-1,1].forEach(function(m){function U(x){return m<0?x:360-x}
   var P='M'+U(26)+' 62L'+U(122)+' 14V32C'+U(92)+' 36 '+U(56)+' 58 '+U(42)+' 96H'+U(26)+'Z';
   o+=v(P,L(TS,.06),{w:2.200,s:[-2,0],q:.14,i:l('M'+U(28)+' 66L'+U(122)+' 19',L(TS,.6),1.600)+l('M'+U(28)+' 70L'+U(122)+' 23.500',D(TS,.22),1.100)+l('M'+U(52)+' 52l'+m*-5+' 14M'+U(72)+' 42l'+m*-4+' 11M'+U(94)+' 31l'+m*-3+' 10',D(TS,.24),1.100)});
   o+=pinak(U(20),112,46,18)});
  /* o'rta devor va gulderaza */
  o+=devor(120,-6,120,122,15,9)+l('M120 -6V112M240 -6V112',null,2.200)+[123,237].map(function(x){return v(R(x-5,-6,10,118,1),L(TS,.2),{w:1.900,s:[-2.500,0],i:l('M'+(x-2)+' -6V112','#FFFFFF',1.200)})}).join('');
  o+=p(O(182,57,52),'#2B1B3D',0,'opacity=".14"')+gulr(180,55,43.500,I+1);
  /* pastki devor */
  o+=devor(-4,112,368,242,18,7)+gor(-4,112,368,242,[[0,'#5E4A70',.2],[.2,'#5E4A70',0],[.8,'#5E4A70',0],[1,'#5E4A70',.24]]);
  o+=v(R(-6,108,372,9,1),L(TS,.3),{w:2.200,s:[0,-3],i:l('M-6 110H366','#FFFFFF',1.200)});
  for(i=0;i<18;i++)if(i<8||i>9)o+=v('M'+(i*20.400+1)+' 117H'+n1(i*20.400+12)+'V120C'+n1(i*20.400+12)+' 125 '+(i*20.400+1)+' 125 '+(i*20.400+1)+' 120Z',D(TS,.06),{w:1.300,s:[-1.500,0]});
  /* tosh qo'riqchilar */
  o+=g(76,108,yon(-1,ximera()),0,.72)+g(284,107,boyq(),0,.74);
  o+=oyn(53,0)+oyn(307,1);
  o+=v(R(-6,334,372,20,.5),D(TS,.05),{w:2,s:[0,-3],i:l('M-6 337H366',L(TS,.55),1.300)+l('M34 334V354M70 334V354M290 334V354M326 334V354',D(TS,.32),1.300)});
  o+=toshyol();
  /* peshtoq: ichma-ich ravoqlar */
  var A='M119 336V238C119 193.200 154.400 160.200 180 146C205.600 160.200 241 193.200 241 238V336';
  o+=[[IN,48],[L(TS,.2),43.500],[D(TS,.24),33],[L(TS,.08),30.500],[D(TS,.28),18.500],[L(TS,.3),15.500],[IN,5]].map(function(e){return l(A,e[0],e[1],'style="stroke-linecap:butt"')}).join('')+l('M119 330V352M241 330V352',null,5);
  /* ravoqdagi o'yma gullar */
  (function(){var T=[[.12,1],[.3,1],[.48,1],[.66,1],[.84,1]];function bz(t,m){var u=1-t,x=u*u*u*119+3*u*u*t*119+3*u*t*t*154.400+t*t*t*180,yy=u*u*u*238+3*u*u*t*193.200+3*u*t*t*160.200+t*t*t*146,dx=3*u*u*0+6*u*t*35.400+3*t*t*25.600,dy=3*u*u*-44.800+6*u*t*-33+3*t*t*-14.200,q=Math.sqrt(dx*dx+dy*dy),nx=dy/q*17.600,ny=-dx/q*17.600;x+=nx;yy+=ny;return[n1(m<0?x:360-x),n1(yy)]}
   T.forEach(function(e,i){[-1,1].forEach(function(m){var b=bz(e[0],m);o+=g(b[0],b[1],i%2?barg(0,3.400,.6,0,D(TS,.14)):[0,90,180,270].map(function(a){return'<g transform="rotate('+(a+45)+')">'+O2(0,-1.900,1.300,1.500,D(TS,.14))+'</g>'}).join(''))})})})();
  /* yon ustunchalar */
  [[104,8.500],[256,8.500],[114,7],[246,7]].forEach(function(e){var x=e[0],w=e[1];o+=v(R(n1(x-w/2),246,w,104),L(TS,.16),{w:1.800,s:[-w*.28,0],q:.18,i:l('M'+n1(x-w*.2)+' 246V350','#FFFFFF',1.200)})+v('M'+n1(x-w/2)+' 249C'+n1(x-w/2)+' 243 '+n1(x-w*.8)+' 241 '+n1(x-w*.8)+' 237H'+n1(x+w*.8)+'C'+n1(x+w*.8)+' 241 '+n1(x+w/2)+' 243 '+n1(x+w/2)+' 249Z',L(TS,.3),{w:1.700,s:[-1.200,0],i:l('M'+x+' 249V238M'+n1(x-w*.3)+' 248q-1 -5 -3 -8M'+n1(x+w*.3)+' 248q1 -5 3 -8',D(TS,.3),1)})+v(R(n1(x-w*.72),344,n1(w*1.440),9,1),L(TS,.2),{w:1.700,s:[-1,0]})});
  /* zinapoya */
  o+=p('M74 374H286L292 380H68Z','#2B1B3D',0,'opacity=".18"')+v(R(80,362,200,13,1),L(TS,.1),{w:2.200,s:[0,-4],i:l('M80 364.500H280','#FFFFFF',1.300)+l('M128 362V375M206 362V375',D(TS,.25),1.200)})+v(R(91,351.500,178,11.500,1),L(TS,.24),{w:2.200,s:[0,-3.500],i:l('M91 354H269','#FFFFFF',1.300)+l('M150 352V363M228 352V363',D(TS,.22),1.200)});
  o+=g(44,398,kursi())+soya(312,399,40,4.500,.22)+v('M276 384H350L354 398H272Z',L(TS,.12),{w:2.200,s:[-3,-4],i:l('M277 386.500H348','#FFFFFF',1.300)})+v('M280 398H292V405H280ZM334 398H346V405H334Z',D(TS,.1),{w:1.800,s:[-2,0]})+g(296,388,koza2(),0,.94)+g(333,388,billur());
  return o}

 /* ==== qizil eshik: temir jimjima, halqa, qulf va kalit ==== */
 function qizil(){return'#B23A42'}
 function tem(d,w){return l(d,null,w+2.200)+l(d,TM,w)+l(d,L(TM,.42),n1(w*.3),'transform="translate(-.3 -.5)"')}
 function yapr(x,y,rot,s){return g(x,y,v('M0 1.500C-3 0 -4.500 -4 -2.500 -7C-1.500 -8.500 -.8 -9.500 0 -11.500C.8 -9.500 1.500 -8.500 2.500 -7C4.500 -4 3 0 0 1.500Z',TM,{w:1.500,s:[-.8,0],q:.25}),rot,s||1)}
 function ilgak(y,w,m){var o='',e=w-36;/* oshiq-moshiq: to'g'ri tasma va undan o'sgan burama novdalar */
  o+=tem('M14 0C18 -12 30 -20 38 -14C43 -9 37 -3 32.500 -7M14 0C18 12 30 20 38 14C43 9 37 3 32.500 7',2.500)+tem('M42 0C46 -11 57 -18 64 -12C68.500 -7 62.500 -2 59 -5.500M42 0C46 11 57 18 64 12C68.500 7 62.500 2 59 5.500',2.300);
  o+=yapr(27,-15.500,-22,.62)+yapr(27,15.500,202,.62)+yapr(53.500,-13.500,-22,.56)+yapr(53.500,13.500,202,.56);
  o+=v('M-2 -4.200H'+e+'L'+(e+3)+' 0L'+e+' 4.200H-2Z',TM,{w:1.900,s:[0,-1.500],q:.28,i:l('M0 -2.500H'+(e-1),L(TM,.42),1)})+yapr(e+2,0,90,.95);
  [6,20,34,48,62,76].forEach(function(x){if(x<e-2)o+=c(x,0,1.500,L(TM,.5),.9)});return g(0,y,o)}
 function tavaqa(w,h,f){var a=w/2,i,o='',d='',d2='',F=qizil();
  o+=v(R(0,0,w,h,.5),F,{w:2.200,s:[-3,0],q:.14});
  for(i=1;i<6;i++)d+='M'+n1(i*w/6)+' 0V'+h;
  o+=l(d,D(F,.42),2)+l(d,L(F,.2),1,'transform="translate(1.600 0)"');
  for(i=0;i<6;i++){var x=n1(i*w/6+w/12);d2+='M'+n1(x-4)+' '+(60+i*13%40)+'c2 14 -1 26 1 40M'+n1(x+3)+' '+(130+i*17%30)+'c-2 12 1 22 0 36'}
  o+=l(d2,D(F,.2),1);
  /* tepadagi gulli darcha */
  o+=c(a,42,19,TM,2)+c(a,42,19,TM,0)+l('M'+(a-16)+' 37A17 17 0 0 1 '+(a+4)+' 25.500',L(TM,.4),1.200)+c(a,42,14.500,IN,0)+[0,60,120,180,240,300].map(function(q,i){return'<g transform="translate('+a+' 42) rotate('+q+')">'+c(0,-8.700,4.300,i%2?'#FFD98A':'#F7A95C',1)+c(-1.200,-10,1.200,'#FFFFFF',0)+'</g>'}).join('')+c(a,42,3.600,'#FFF0C0',1.100);
  for(i=0;i<8;i++){var q=(i*45+22.500)*Math.PI/180;o+=c(n1(a+Math.cos(q)*16.900),n1(42+Math.sin(q)*16.900),1.100,L(TM,.5),.6)}
  o+=ilgak(87,w,1)+ilgak(172,w,1);
  /* tortadigan halqa */
  o+=g(w-20,104,v('M-7 -7L0 -10L7 -7L10 0L7 7L0 10L-7 7L-10 0Z',TM,{w:1.800,s:[-1.700,-1.500],q:.26})+quv('M0 1C-7.500 2 -8.500 11 -4 14.500C-1.500 16.300 1.500 16.300 4 14.500C8.500 11 7.500 2 0 1',2.500,JZ)+shar(0,0,3.300));
  /* qulf */
  o+=g(w-20,134,v('M-10.500 -10C-7 -11 -4 -12 0 -15C4 -12 7 -11 10.500 -10V11C7 12 4 14 0 17.500C-4 14 -7 12 -10.500 11Z',TM,{w:2,s:[-2,-2],q:.26,i:l('M-8 -8C-5 -8.700 -3 -9.500 0 -11.700C3 -9.500 5 -8.700 8 -8',L(TM,.42),1)})+c(-7.500,-6.500,1.200,JZ,.8)+c(7.500,-6.500,1.200,JZ,.8)+c(-7.500,8,1.200,JZ,.8)+c(7.500,8,1.200,JZ,.8)+c(0,0,5.600,L(TM,.24),1.200)+p('M0 -3.700A2.700 2.700 0 0 1 1.600 1L2.600 6.500H-2.600L-1.600 1A2.700 2.700 0 0 1 0 -3.700Z',IN,0));
  /* past temir tunuka */
  o+=v(R(-1,h-13,w+2,14),TM,{w:1.900,s:[0,-2],q:.26,i:l('M0 '+(h-11)+'H'+w,L(TM,.4),1)});for(i=0;i<9;i++)o+=c(n1(7+i*13),h-6.500,1.500,L(TM,.5),.8);
  return o}
 /* kalit: dastasi to'rt bargli gotik darcha, popugi ko'k */
 function kalit(){var f='#E0B75C',o=quv('M-2 0H22',3.200,f)+v(R(5,-3.300,3.400,6.600,1),f,{w:1.500,s:[-.6,-1.200]})+v(R(17.500,-4,4,8,1.300),f,{w:1.500,s:[-.6,-1.300]});
  var P='M-5.500 -5.500A6.300 6.300 0 1 1 5.500 -5.500A6.300 6.300 0 1 1 5.500 5.500A6.300 6.300 0 1 1 -5.500 5.500A6.300 6.300 0 1 1 -5.500 -5.500Z';
  o+=g(35,0,l(P,null,6.200)+l(P,f,3.600)+l(P,L(f,.55),1,'transform="translate(-.6 -.7)"')+quv('M0 -4.500V4.500M-4.500 0H4.500',1.700,f)+v(O(0,0,3.400),'#3F6FC0',{w:1.400,s:[-.8,-.8]})+c(-1,-1.100,.9,'#FFFFFF',0));
  o+=g(48.500,.5,l('M0 -1C-2 3 1 6 0 10',null,3.200)+l('M0 -1C-2 3 1 6 0 10','#3F6FC0',1.500)+shar(0,11.500,2.300)+v('M-2.700 13.500H2.700L4 25C2 26.500 -2 26.500 -4 25Z','#3F6FC0',{w:1.500,s:[-1.200,0],i:l('M-1.500 15L-2 25M1.500 15L2 25','#2A4C8E',.9)}),-128);
  return o}
 function kalsoya(){return p('M2 2H20C20 -8 27 -17 36 -14C47 -13 51 -4 48 2C50 12 42 19 34 16C25 16 21 12 21 6H2Z','#1C0F28',0,'opacity=".2"')}
 /* ---- mushuk: uch shoxli masxaraboz qalpog'i, qo'ng'iroqchali yoqa, ikki rangli kalta plash ---- */
 var MB='#7746B0',MS='#F2B63C',MQ='#D9404F';
 function qch(x,y,s){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><circle r="8" fill="'+JZ+'" stroke-width="3.200"/><path d="M-7 1.500C-3 4 3 4 7 1.500M0 3.200V7.500" fill="none" stroke-width="2"/><circle cx="0" cy="3" r="1.700" fill="'+IN+'" stroke="none"/><path d="M-4.500 -2.500C-3.500 -4.500 -2 -5.300 0 -5.400" fill="none" stroke="#FFF3CF" stroke-width="2.200"/></g>'}
 var LB={L:25,yeng:MS,
  ch:'<g stroke-width="3.600"><path d="M70 2C72 -14 82 -26 97 -28C108 -29 113 -20 109 -14C101 -17 95 -10 95 4Z" fill="'+MQ+'"/><path d="M88 0C89 -10 94 -19 104 -20" fill="none" stroke="#F58A8A" stroke-width="2.600"/>'+
   '<path d="M40 30C40 10 48 -10 30 -20C22 -24 14 -20 11 -11C9 -5 10 1 12 5C16 -3 22 -5 25 2C28 10 30 20 34 33Z" fill="'+MB+'"/><path d="M120 30C120 10 112 -10 130 -20C138 -24 146 -20 149 -11C151 -5 150 1 148 5C144 -3 138 -5 135 2C132 10 130 20 126 33Z" fill="'+MS+'"/>'+
   '<path d="M32 33C34 12 52 -3 80 -4C108 -3 126 12 128 33C112 25 96 22 80 22S48 25 32 33Z" fill="'+MB+'"/><path d="M80 -4C108 -3 126 12 128 33C112 25 96 22 80 22Z" fill="'+MS+'" stroke="none"/><path d="M108 6C118 13 126 22 128 33C122 30 116 27.500 110 26C113 18 112 11 108 6Z" fill="'+D(MS,.2)+'" stroke="none"/><path d="M42 20C47 10 57 4 68 1.500" fill="none" stroke="#B48BE0" stroke-width="3"/><path d="M32 33C34 12 52 -3 80 -4C108 -3 126 12 128 33C112 25 96 22 80 22S48 25 32 33Z" fill="none"/><path d="M80 -4V22" fill="none" stroke-width="2.400"/>'+
   '<path d="M19 -12C23 -15 28 -14 31 -10" fill="none" stroke="#B48BE0" stroke-width="2.600"/><path d="M129 -10C132 -14 137 -15 141 -12" fill="none" stroke="#FFE09A" stroke-width="2.600"/>'+
   '<path d="M29 38C44 28 62 24.500 80 24.500S116 28 131 38L129 27C113 18 97 14.500 80 14.500S47 18 31 27Z" fill="'+MQ+'"/>'+[[46,25.500],[63,21],[80,19.500],[97,21],[114,25.500]].map(function(e){return'<path d="M'+(e[0]-4)+' '+e[1]+'l4 -4l4 4l-4 4Z" fill="#FFE9B0" stroke="none"/>'}).join('')+
   qch(12,10,.92)+qch(148,10,.92)+qch(110,-9,.92)+'</g>',
  cf:'',
  cn:(function(){var o='',i,T=[[44,104,38,128],[56,109,54,136],[69,112,69,141],[80,112.500,84,142],[92,112,99,139],[104,109,113,133]],q='';
   for(i=0;i<6;i++){var a=43+i*12.400,b=a+12.400,ya=104+Math.sin((i)/6*3.140)*9,yb=104+Math.sin((i+1)/6*3.140)*9,tx=(a+b)/2,ty=125+Math.sin((i+.5)/6*3.140)*13;o+='<path d="M'+n1(a)+' '+n1(ya)+'L'+n1(a-.6)+' '+n1(ya+9)+'L'+n1(tx)+' '+n1(ty)+'L'+n1(b+.6)+' '+n1(yb+9)+'L'+n1(b)+' '+n1(yb)+'Z" fill="'+(i%2?MB:MS)+'" stroke-width="3"/>';q+=qch(n1(tx),n1(ty+3),.5)}
   return o+q+'<path d="M48 101C60 111 100 111 112 101C116 104 117 107 116 110C100 121 60 121 44 110C43 107 44 104 48 101Z" fill="'+MQ+'" stroke-width="3.400"/><path d="M48.500 107C62 116 98 116 111.500 107" fill="none" stroke="#FFE9B0" stroke-width="2.200" stroke-dasharray="1 6"/>'})(),
  cs:'<path d="M57 90C46 99 38 112 37 127C36.500 142 40 153 40 164L50 160L58 169L68 160L76 165L88 161L98 172L110 163L124 173L136 163L150 167C146 148 134 134 121 118C112 106 105 98 101 90Z" fill="'+MB+'"/><path d="M57 90C46 99 38 112 37 127C36.500 142 40 153 40 164L50 160L58 169L68 160L76 165C78 140 79 114 79 90Z" fill="'+MS+'" stroke="none"/><path d="M121 118C134 134 146 148 150 167L136 163L124 173L119 169C121 152 117 132 108 117C112 113 117 113 121 118Z" fill="#1E0A28" stroke="none" opacity=".2"/><path d="M52 122C48 136 49 146 50 155M64 126C62 140 63 148 65 156" fill="none" stroke="#C98A1E" stroke-width="2.600"/><path d="M92 126C97 140 98 148 97 158M108 124C115 138 119 148 119 158M124 128C131 138 135 146 137 155" fill="none" stroke="#A47CD6" stroke-width="2.600"/>'+
   '<path d="M78.500 126C78 140 77 152 76 163" fill="none" stroke-width="2.600"/><path d="M57 90C46 99 38 112 37 127C36.500 142 40 153 40 164L50 160L58 169L68 160L76 165L88 161L98 172L110 163L124 173L136 163L150 167C146 148 134 134 121 118C112 106 105 98 101 90" fill="none"/>'+qch(58,171,.46)+qch(98,174,.46)+qch(124,175,.46),
  cw:'<path data-p="bl" fill="'+MB+'"/><path data-p="bt" fill="none" stroke="#A47CD6" stroke-width="2.600"/><path data-p="bf" fill="none" stroke="'+MS+'" stroke-width="3.400"/><g data-p="sl"><path d="M40 -12C28 -9 8 -5 -10 -6C-28 -6 -42 0 -48 12C-52 24 -52 32 -58 42L-46 41L-42 54L-29 42L-17 53L-8 38L8 45L14 30L30 32L40 20C46 12 46 0 40 -12Z" fill="'+MS+'"/><path d="M-48 12C-52 24 -52 32 -58 42L-46 41L-42 54L-32 45C-34 34 -34 24 -32 14C-36 8 -44 7 -48 12Z" fill="#1E0A28" stroke="none" opacity=".16"/><path d="M26 -6C24 8 20 20 14 30M8 -4C4 12 -2 26 -8 38M-10 -4C-16 12 -22 28 -29 42" fill="none" stroke="#C98A1E" stroke-width="2.600"/><path d="M40 -12C28 -9 8 -5 -10 -6C-28 -6 -42 0 -48 12C-52 24 -52 32 -58 42L-46 41L-42 54L-29 42L-17 53L-8 38L8 45L14 30L30 32L40 20C46 12 46 0 40 -12Z" fill="none"/>'+qch(-42,57,.5)+qch(-17,56,.5)+qch(8,48,.5)+'</g><path data-p="y1c" fill="'+MQ+'" stroke-width="3.500"/><path data-p="y1" fill="'+MS+'"/>'};
 /* ==== tepadagi yo'lak: sobor ayvoni, panjarasi to'rt bargli o'yma ==== */
 function eshikcha(x,y){var o='',i,A='M-12 -5V-24C-12 -34 -5 -42 0 -46C5 -42 12 -34 12 -24V-5';
  o+=v('M-25 0V-49L0 -73L25 -49V0Z',L(TS,.2),{w:1.900,s:[-2,0],q:.13})+quv('M-27 -47L0 -73L27 -47',3,L(TS,.34));
  [[-19.500,-54.500],[-10,-64],[10,-64],[19.500,-54.500]].forEach(function(e){o+=c(e[0],e[1]-1,2,L(TS,.4),1)});
  o+=l(A,null,9,'style="stroke-linecap:butt"')+l(A,D(TS,.16),6.200,'style="stroke-linecap:butt"')+l(A,L(TS,.5),1.200,'style="stroke-linecap:butt"');
  o+=v('M-10 0V-24C-10 -32.500 -4.500 -39.500 0 -43C4.500 -39.500 10 -32.500 10 -24V0Z',qizil(),{w:1.500,s:[-1.200,0],i:l('M-5 0V-40M0 0V-44M5 0V-40',D(qizil(),.4),1.100)});
  o+=c(0,-30,4,TM,1)+c(0,-30,2.300,ZR,.7)+l('M-10 -21H5M-10 -6H5',null,2.900)+l('M-10 -21H5M-10 -6H5',L(TM,.18),1.500)+l('M-4 -21q3 -5 6 -2M-4 -21q3 5 6 2M-4 -6q3 -4 6 -1.500',L(TM,.05),1.100)+c(6.500,-14,1.900,JZ,.9);
  o+=c(0,-55,5.600,L(TS,.4),1.500)+c(0,-55,3.900,IN,0)+[0,90,180,270].map(function(a){return'<g transform="translate(0 -55) rotate('+a+')">'+c(0,-1.900,1.500,[QZ,ZR,KO,YA][a/90],0)+'</g>'}).join('');
  o+=v(R(-29,-1.500,58,4,.8),L(TS,.3),{w:1.500,s:[0,-1]})+shar(0,-75.500,2.300);
  return g(x,y,soya(0,2.500,30,2,.2)+o+'<path class="jtn" d="M-29.800 3.200V-2.200H-25.800V-45.500L-29.500 -45L-29.800 -49L-13 -65.500L-2.600 -75.500V-77.500H2.600V-75.500L13 -65.500L29.800 -49L29.500 -45L25.800 -45.500V-2.200H29.800V3.200Z" fill="#1A1238" stroke="none"/>')}
 function tasma(W){var b=W-106,o='',i,q=z.rng(23),X=-6,d='M-6 40',T=['#C9674E','#6E84B4','#8C5A7E','#7FA48E','#D28A4E'],m;
  o+=z.grad(0,-6,W,72,'#8CC4EC','#FFEBCB');
  while(X<W+6){var w=6+q()*9,h=36+q()*8,t=q();d+=t<.34?'L'+n1(X)+' '+n1(h)+'L'+n1(X+w/2)+' '+n1(h-7)+'L'+n1(X+w)+' '+n1(h):t<.5?'V'+n1(h-6)+'L'+n1(X+w/2)+' '+n1(h-19)+'L'+n1(X+w)+' '+n1(h-6):'V'+n1(h)+'H'+n1(X+w);X+=w}
  o+=p(d+'V66H-6Z','#CDBBD6',.8);
  m=Math.max(5,Math.round(W/46));for(i=0;i<=m;i++){var x=n1(W*i/m+(q()-.5)*12),k=i%5;o+=k===2?uyC(x,66,9,18,'#EADDD2',T[i%5]):k===4?nayza(x,66,9,16,'#EFE3DC',T[(i+2)%5]):k%2?uyB(x,66,21,1,DV[i%4],T[i%5],i%2):uyA(x,66,16,1,DV[i%4],T[i%5],i)}
  o+=r(0,-6,W,68,'#FFF3EA',0,0,'opacity=".5"');
  o+=quyosh(n1(W*.16),11.500,5.400)+bulut(n1(W*.3),12,.3)+bulut(n1(W*.52),8,.26)+bulut(n1(W*.06),25,.24)+g(n1(W*.42),20,kapU('#FBF7F6'),0,.34);
  /* o'ymakor panjara */
  o+=r(0,60,b,33,D(TS,.2),0);var N=Math.max(6,Math.round(b/27)),s=b/N;
  for(i=0;i<N;i++){var cx=n1(s*(i+.5));o+=v(R(n1(s*i+1.200),61,n1(s-2.400),30,1),L(TS,.12),{w:1.300,s:[-1.500,-1.200]})+c(cx,76,11.500,D(TS,.13),1.300)+[45,135,225,315].map(function(a){return'<g transform="translate('+cx+' 76) rotate('+a+')">'+c(0,-5.200,3.700,'#8E7F98',1)+'</g>'}).join('')+c(cx,76,2.600,i%3===1?JZ:L(TS,.3),1.100)}
  o+=p(R(2,60,b-2,4),'#1E0A28',0,'opacity=".16"')+v(R(-3,53,b+5,7,1),L(TS,.3),{w:1.900,s:[0,-2.300],i:l('M0 54.800H'+n1(b-2),'#FFFFFF',1.200)});
  /* minora devori va pol */
  o+=devor(b,-6,110,99,14,9)+l('M'+b+' -6V93',null,2);
  o+=v(R(-4,92,W+8,22,.5),'#D2C4C2',{w:2,s:[0,-3],i:(function(){var d='M-4 102H'+(W+4),x=6;while(x<W){d+='M'+n1(x)+' 92V102M'+n1(x+18)+' 102V114';x+=36}return l(d,'#9A8A98',1.200)+l('M-4 94H'+(W+4),'#F6EEE8',1.200)})()});
  return o}
 /* ==== bosh harf tagidagi o'yma ustun boshi ==== */
 function harf(f){var o=soya(50,31.500,50,2.300,.2),i;
  o+=v('M4 14H96C94 21 90 25 86 31H14C10 25 6 21 4 14Z',TS,{w:2.200,s:[-3,-1.500]});
  for(i=0;i<7;i++){var x=14+i*12;o+=i===3?'':g(x,30,barg(0,0,1.080,(x-50)*.34,i%2?'#A9C08A':'#C7D3A0'))}
  o+=g(50,22.500,c(0,0,6.600,JZ,1.500)+c(0,0,4.700,IN,0)+[0,90,180,270].map(function(a){return'<g transform="rotate('+a+')">'+c(0,-2.300,1.800,[QZ,ZR,KO,YA][(a/90+I)%4],0)+'</g>'}).join(''));
  o+=v('M-3 7H103L100.500 15.500H-.5Z',L(TS,.3),{w:2.200,s:[-2,-2.500],i:l('M0 9.300H99','#FFFFFF',1.300)});
  return'<b>'+f+'</b>'+z.wk('-3 -4 106 38',o,'jbu')}
 /* ==== matn ichidagi rasmlar ==== */
 /* 1: gotik tosh romdagi gulderaza, ostiga rangli yorug'lik tushadi */
 function vig1(){var o=soya(0,1,64,4,.2),i;
  o+=v('M-52 0V-70C-52 -108 -22 -130 0 -146C22 -130 52 -108 52 -70V0Z',TS,{w:2.800,s:[-4,0],q:.13,i:devor(-54,-150,108,152,15,31,TS)})+l('M-47 -2V-70C-47 -104 -20 -125 0 -139.500C20 -125 47 -104 47 -70V-2',L(TS,.6),2);
  [[-46,-101],[-33,-118],[-18,-132],[18,-132],[33,-118],[46,-101]].forEach(function(e){o+=c(e[0]*1.040,e[1]-1,3.200,L(TS,.4),1.600)});
  o+=yup(gulr(0,-76,36,60),.9);
  o+=[-30,0,30].map(function(x,i){var P=goth(x-8,-8,16,22);return l(P,null,5.500)+l(P,L(TS,.4),3)+p(P,[KO,QZ,YA][i],0)+c(x,-17,4.200,ZR,1)+c(x,-17,1.900,[QZ,KO,BF][i],.8)}).join('');
  o+=v(R(-58,-5,116,8,1.500),L(TS,.25),{w:2.400,s:[0,-2.500]});
  return o+shar(0,-148.500,2.800)}
 /* 2: eman romga osilgan qo'ng'iroq */
 function vig2(){var o=soya(0,1,68,4,.2);
  [-1,1].forEach(function(m){o+=v(R(m*60-6,-138,12,136,1),EM,{w:2.500,s:[-2.500,0],i:l('M'+(m*60-2)+' -120c1 20 -1 40 0 60M'+(m*60+2)+' -70c1 20 -1 30 0 50',D(EM,.26),1.200)})+v('M'+m*54+' -34L'+m*38+' -4H'+m*47+'L'+m*54+' -17Z',D(EM,.06),{w:2.200,s:[-1.500,0]})+v('M'+m*54+' -104L'+m*36+' -134H'+m*45+'L'+m*54+' -119Z',D(EM,.06),{w:2.200,s:[-1.500,0]})});
  o+=v(R(-74,-6,148,9,1.500),EM,{w:2.500,s:[0,-2.500]})+v(R(-74,-147,148,13,1.500),EM,{w:2.500,s:[0,-3.500],i:l('M-74 -144.500H74',L(EM,.35),1.500)+l('M-60 -139q30 -3 60 0t60 -1',D(EM,.25),1.200)});
  [-1,1].forEach(function(m){o+=c(m*60,-140.500,2.200,TM,1.100)+c(m*60,-1.500,2,TM,1.100)});
  o+='<g transform="translate(0 -122) scale(.76)">'+yup('<g class="jsw">'+g(0,8.500,qong())+osma()+'</g>'+v('M-9 -17H9L7 -2C7 8 -7 8 -7 -2Z',TM,{w:2,s:[-2,0],q:.28})+c(0,0,4,L(TM,.35),1.500)+c(0,0,1.500,JZ,.9),.84)+'</g>';
  return o}
 /* 3: Jali: zarli ikki shoxli oq echki, tuyog'i bilan doira chaladi */
 function vig3(){var F='#FBF7F2',S='#D9CEDA',H=JZ,o=soya(4,1,62,4,.2);
  function tuyoq(x,y,r0){return g(x,y,v('M-4 -7L-5.200 0H5.500C6 -2 4.500 -5 3.800 -7Z',H,{w:1.800,s:[-1,0],i:l('M1.200 0L.8 -4.500',D(H,.4),1.200)}),r0||0)}
  /* uzoqdagi oyoqlar */
  o+=v('M-30 -40C-24 -36 -22 -30 -26 -24C-28 -21 -28 -18 -27 -14L-26 -6H-33L-34 -15C-35 -20 -36 -23 -34 -27C-32 -32 -35 -36 -30 -40Z',S,{w:2.200,s:[-1.500,0]})+tuyoq(-29.500,0);
  /* ko'tarilgan oldingi oyoq tuyog'i bilan doirani uradi */
  o+=g(53,-14.500,'<g transform="scale(.7)">'+yup(daf(),.8)+'</g>')+v('M20 -48C28 -56 40 -60 48 -59C53 -58 54.500 -54 54 -50L54.500 -37.500H48.500L47.500 -48C47 -51 45 -51.500 41 -50C35 -47 28 -41 22 -37Z',S,{w:2.200,s:[-1,-1]})+tuyoq(51.500,-30.500,4);
  /* dum */
  o+=v('M-44 -58C-52 -60 -56 -68 -53 -75C-49 -74 -47 -71 -46 -68C-44 -70 -42 -70 -41 -68C-39 -64 -40 -60 -40 -57Z',F,{w:2.100,s:[-1.500,0]});
  /* gavda va bo'yin */
  o+=v('M-40 -61C-28 -67 -14 -62 0 -63C10 -64 15 -70 18 -80C20 -88 24 -95 31 -98L46 -88C45 -78 43 -68 40 -59C38 -49 33 -41 26 -37C12 -32 -8 -32 -20 -35C-26 -36 -36 -34 -43 -42C-48 -49 -46 -58 -40 -61Z',F,{w:2.600,s:[-4,-4],q:.12,i:l('M-10 -40q3 4 6 0q3 4 6 0M4 -39q3 4 6 0M20 -72q3 4 5 0M23 -64q3 4 5 0M26 -55q3 4 5 0M-24 -58q3 3 6 0',D(F,.24),1.500)});
  /* yaqin orqa oyoq: son, tizza, tirsakli to'piq, tuyoq */
  o+=v('M-43 -52C-36 -58 -25 -55 -21 -46C-19 -40 -22 -34 -28 -30C-32 -27 -35 -24 -35.500 -20L-36 -6H-43.500L-44.500 -18C-46.500 -21 -47.500 -24 -46 -27C-43 -32 -47 -44 -43 -52Z',F,{w:2.300,s:[-2.500,0],q:.12})+tuyoq(-39.500,0);
  /* yaqin old oyoq */
  o+=v('M12 -46C18 -49 26 -47 27 -41C27 -36 24 -31 23.500 -26C24.500 -23 24 -20 23 -17L22 -6H15L15 -18C14 -21 14 -24 15 -27C14 -34 9 -40 12 -46Z',F,{w:2.300,s:[-2,0],q:.12})+tuyoq(18.500,0);
  /* bo'yinbog' */
  o+=quv('M20.500 -83C27 -76 36 -73 44 -76',4.400,'#C8433F')+g(35,-68,yup(c(0,0,4.300,JZ,1.700)+l('M-3.700 1H3.700M0 2V4',null,1.200)+c(-1.200,-1.700,1.100,'#FFF3CF',0),1));
  /* shoxlar: orqaga egilgan, halqali */
  function shox(f){return v('M-3 2C-6 -8 -13 -17 -26 -20C-29 -20.500 -29 -23 -26 -23.500C-12 -24 0 -15 4 0Z',f,{w:2,s:[0,-2],q:.2,i:l('M-7 -6L-1 -11M-11.500 -11L-6.500 -17M-17 -15.500L-14 -21.500',D(f,.36),1.400)+l('M1 -3C-3 -13 -12 -20 -22 -22',L(f,.6),1.200)})}
  o+=g(41,-105,shox(D(H,.14)),14)+g(34,-104,shox(H));
  /* bosh */
  o+=v('M27 -101C30 -108 39 -110 46 -106C53 -102 61 -95 67 -90C71 -87 71 -82 67 -80C62 -78 56 -79 50 -81C42 -82 34 -84 29 -90C26 -94 25 -97 27 -101Z',F,{w:2.500,s:[-2,-3],q:.12,i:p('M62 -93C67 -90 72 -87 71 -82C69 -79 65 -79 61 -80C64 -84 64 -89 62 -93Z','#F1C9C4',0)+l('M67 -88.500q-1.700 0 -2 1.700',null,1.500)+l('M68 -83C64 -81.500 60 -82.500 57.500 -85',null,1.500)});
  o+=v('M50 -80C50 -74 52 -69 56 -64C59 -69 60 -74 60 -78.500C56 -78 53 -79 50 -80Z',F,{w:1.900,s:[-1,0],i:l('M54 -78L55.500 -69',D(F,.24),1.100)});
  o+=v('M46.500 -98.500C50 -100.500 54 -98.500 54.500 -95C51 -93.500 47.500 -94.500 46.500 -98.500Z','#F0C24A',{w:1.700,s:[0,0]})+p('M49 -97.800H53V-96H49Z',IN,0)+l('M45.500 -102C48.500 -103.500 52 -103 54.500 -100.500',null,1.500);
  o+=v('M31 -99C23 -101 14 -98 10 -91C16 -87 26 -88 33 -93C35 -96 34 -98 31 -99Z',F,{w:2.100,s:[0,-1.500],q:.14,i:p('M28 -96.500C22 -97.500 17 -95.500 14 -91.500C19 -90 25 -91 29 -93.500Z','#F1C9C4',0)});
  return o+l('M61.500 -34l2 -4.500M67.500 -29.500l4.500 -3M41 -33l-2.500 -4',null,1.800)}
 var FN=['Katta zalda shovqin tindi, sahna endi sizniki','Grenguar pyesasi oxirigacha o\'qildi, hech bo\'lmasa siz o\'qidingiz','Kardinal kechikdi, siz esa vaqtida yetib keldingiz','Usta Koppenol bu bobga qo\'l siqib rozi bo\'ldi','Kvazimodo jilmaydi, qo\'ng\'iroqlar buni birinchi sezdi','Esmeralda o\'tdi, maydon biroz yorishdi','Ikki balo orasidan eson-omon chiqdingiz','Grev maydonida gulxan so\'ndi, cho\'g\'i iliq','Yaxshilik ham aks sado beradi','Kechki ko\'chalar chalkash, siz esa adashmadingiz','Boshi berk ko\'chadan ham yo\'l topildi','Ko\'za sindi, bob butun chiqdi','To\'y kechasi g\'alati o\'tdi, non va pishloq esa yaxshi edi','Notr-Dam tosh kitob ekan, siz bir betini ochdingiz','Parij kaftdek ko\'rindi, qushlar ham rozi','Yaxshi yurak eshikni birinchi ochadi','Klod Frollo kitobni yopdi, siz endi ochdingiz','Suruv sochildi, cho\'pon esa sabrli','Sodiqlik ovozsiz ham eshitiladi','Kutubxonada sham kech o\'chdi','Ikkisini ko\'cha yoqtirmadi, minora esa bag\'riga oldi','Abbat savol bilan keldi, savol bilan ketdi','Kitob toshdan yengil, lekin uzoqroq yashaydi','Sudya uxlab qoldi, siz uyg\'oq edingiz','Tor derazadan ham quyosh tushadi','Kulcha hidi bobning oxirigacha keldi','Bir qultum suv butun maydonni jim qildi','Kulcha tugadi, hikoya ta\'mi qoldi','Sirni echkiga aytmang, Jali harflarni biladi','Faylasuf maslahat berdi, ruhoniy eshitmadi','Qo\'ng\'iroqlar jaranglab, kaptarlar ko\'tarildi','Devordagi bitta so\'z butun kitobni boshladi','Qora kiyimli ikki kishi soyaga singdi','Yetti marta so\'kindi, bir marta ham yordam bermadi','Rohib ko\'rindi va g\'oyib bo\'ldi, faqat plash shitirladi','Daryoga qaragan deraza bu gal ish berdi','Tilla tanga quruq bargga aylandi, bob esa haqiqiy','Barg hali ham barg, hikoya davom etadi','Oxirgi varaq shitirladi, barg tinchidi','Zindon qorong\'i edi, sahifa esa yorug\'','Kichkina boshmoq hammasini eslaydi','Uch yurak uch xil urdi, siz hammasini eshitdingiz','Isitma tushdi, tong otdi','Kvazimodo eng baland joydan pastga qaradi, bu safar jilmayib','Eshitmasa ham, tushunadi','Sopol ko\'zadagi gullar hali ham tirik','Qizil eshikning kaliti topildi','Qizil eshik yopildi, minora yana jim','Grenguarning fikri ko\'p, reja esa bitta','Daydilar qo\'shiq boshladi, siz ritmni ushladingiz','Shovqin baland, lekin bob tugadi','Kvazimodo do\'stini tanimadi, afsus','Qirol hisob-kitob qildi, shamlar kamaydi','Kichkina qilich cho\'ntakda jim yotdi','Yordam yetib keldi, tuyoq ovozi tindi','Kichkina boshmoq o\'z juftini topdi','Oq libos tong nurida ko\'rindi','Febus uylandi, hayot shunaqa davom etadi','Qo\'ng\'iroqlar oxirgi marta sekin jarangladi','Muallif qalamini qo\'ydi, sobor joyida turibdi'];
 return z.joy(X,{ac:['#6A3E9A','#CDA8F2'],vu:['#8A5E1E','#F2C678'],nb:'-35 -70 70 78',nom:'Vitraj',css:'.ppt{display:none}body[data-pp=tun] .ppt{display:inline}.dc svg.jbu{left:0;top:auto;bottom:.1em;width:2.900em}.dc b{display:block;width:100%;text-align:center;padding:0;position:relative;top:.062em;left:-.040em}',cap:harf,
 dev:dev,esh:{t:tavaqa,f:qizil()},tesh:{t:'goth',w:118,h:206,y:352,toza:1},kal:[219,280],kalit:[kalit(),128,kalsoya()],
 ich:xona,nurlar:function(){return'<g class="ppt">'+nur(180,230,90,'#FFE0A0',.4)+'</g>'},
 oldi:function(){return'<g class="ppt">'+nur(180,190,30,'#FFD890',.7)+nur(53,230,46,'#9CC4FF',.4)+nur(307,230,46,'#A8F0C0',.36)+nur(180,55,58,'#E0A8FF',.4)+'</g>'},
 joy:J,nar:function(k){var m=qay(k);return{y:idish(m,0,2.100),o:idish(m,1,2.100)}},yor:1,bosh:1,
 lenta:{ny:53,nh:32,x0:12,x1:-121,dy:7,or:tasma,och:function(i){return idish(qay(i),1,2.300)},yop:function(i){return idish(qay(i),0,2.300)},eshik:function(W){return eshikcha(W-68,93)}},
 yol:{gait:'mushuk',name:'Masxaraboz qalpog\'idagi mushuk sobor yo\'lagida yuribdi',libos:LB},
 vig:[['-78 -156 156 164',vig1()],['-80 -152 160 160',vig2()],['-62 -134 142 142',vig3()]],
 act:'Sobor eshigini ochish',fin:FN[I]||FN[0],finl:'Qo\'ng\'iroq jim, lekin aks sadosi qoldi',count:function(a,N){return a<N?N+' vitrajdan '+a+' tasi yorishdi.':'Hamma vitraj quyoshda yondi.'}})});
