/* Notr-Dam bukrisi: ibodatxona galereyasi, Jali echki. So'z yig'ilsa, kichik qo'ng'iroq oltinlanadi. Yakunda Kvazimodo katta qo'ng'iroqni chaladi */
KX.mavzu('hugo-the-hunchback-of-notre-dame',function(X){var z=X.z,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,k=z.k,el=z.el,I=X.i,INK='#2B1B3D',GD='#EDB93E',
 WHO='GGCG-EGEGEGEG--FF-FFFFFGSSESEF-FFPPEEEEESEF--EFFGGGGLEPSFPNB'.charAt(I);
 /* qo'ng'iroq: osilgan joyi (0,0), bo'yi 30 */
 function bell(on,a){var f=on?GD:'#9AA0AA',d=on?'#C8912B':'#777D8A';return l('M0 -4V2',null,3)+g(0,0,c(0,24,4,d,2)+p('M-14 22C-10 18 -10 12 -9 8C-8 0 8 0 9 8C10 12 10 18 14 22Z',f,2.600)+p('M4 3C10 5 9 16 14 22H7C8 16 8 8 4 3Z',d,0)+l('M-6 9C-7 13 -7 15 -8 17',on?'#FFF0B0':'#D5D9DF',2.300)+l('M-14 22H14',null,3),a||0)}
 function goat(){function lg(x,cl,f){return g(x,-24,k(cl,p('M-3.500 -3H4L3 18H-2.500Z',f,2.500)+p('M-3.500 17H3.500L4.500 24H-3.500Z',GD,2)))}
  var W='#FFFDF6',D='#DAD3DC';return lg(-13,'yt2',D)+lg(17,'yt1',D)+p('M-25 -38C-32 -46 -38 -44 -36 -39C-34 -34 -28 -32 -24 -32Z',W,2.400)+
   p('M-27 -33C-28 -45 -12 -44 2 -43C10 -44 13 -52 18 -60L32 -52C29 -42 28 -32 24 -26C14 -19 -14 -19 -22 -21C-26 -23 -27 -28 -27 -33Z',W,2.900)+p('M-26 -28C-12 -23 10 -24 25 -31C27 -28 25 -26 24 -26C14 -19 -14 -19 -22 -21C-25 -23 -26 -25 -26 -28Z',D,0)+
   lg(-19,'yt1',W)+lg(12,'yt2',W)+l('M17 -47L30 -41','#C2335A',4.500)+c(25,-40,3.500,GD,2)+
   g(27,-60,p('M-3 -8C-5 -20 -13 -24 -20 -21C-13 -18 -11 -12 -9 -5Z',GD,2.300)+p('M-8 -5L-20 -1C-18 3 -12 3 -6 1Z',W,2.300)+p('M-9 -6C-2 -13 7 -9 12 -1L17 6C17 11 11 11 6 9C-2 8 -9 4 -9 -6Z',W,2.800)+p('M4 9L4 19L11 10Z',W,2.200)+c(4,-2,1.900,INK,0)+l('M12 6.500L16 6',null,1.700))}
 function arch(x,w,t,b,f,s){return p('M'+(x-w)+' '+b+'V'+(t+w*1.250)+'C'+(x-w)+' '+(t+w*.5)+' '+(x-w*.4)+' '+(t+w*.2)+' '+x+' '+t+'C'+(x+w*.4)+' '+(t+w*.2)+' '+(x+w)+' '+(t+w*.5)+' '+(x+w)+' '+(t+w*1.250)+'V'+b+'Z',f,s)}
 function roofs(W,y,R){var o='',x=-10,j=0;while(x<W){var w=26+R()*24,h=12+R()*18,t=j%3===1;o+=r(x,y-h,w,60,'--p1',2.200)+(t?p('M'+(x-2)+' '+(y-h)+'L'+(x+w/2)+' '+(y-h-26)+'L'+(x+w+2)+' '+(y-h)+'Z','--p2',2.200):p('M'+(x-2)+' '+(y-h)+'L'+(x+7)+' '+(y-h-14)+'H'+(x+w-7)+'L'+(x+w+2)+' '+(y-h)+'Z','--p2',2.200)+r(x+w*.6,y-h-22,6,12,'--p1',2))+r(x+w*.3,y-h+7,5,7,'--p3',1.500);x+=w;j++}return o}
 function strip(W){var N=X.N,e=W/N,i,o='',R=X.rng(I+3);
  o+=r(0,0,W,112,'--sk',0)+roofs(W,66,R)+r(0,0,W,12,'--s1',2.500);
  var P='M0 0H'+W+'V80H0Z';for(i=0;i<N;i++){var q=e*(i+.5),w=e*.39;P+='M'+(q-w)+' 80V'+(14+w*1.200)+'C'+(q-w)+' '+(14+w*.45)+' '+(q-w*.35)+' '+(14+w*.15)+' '+q+' 12C'+(q+w*.35)+' '+(14+w*.15)+' '+(q+w)+' '+(14+w*.45)+' '+(q+w)+' '+(14+w*1.200)+'V80Z'}
  o+=p(P,'--s1',2.700,'fill-rule="evenodd"');for(i=0;i<=N;i++)o+=r(e*i-5,46,10,5,'--s2',2);
  o+=r(-4,74,W+8,22,'--s2',2.600);for(i=0;i<W/22;i++)o+=c(i*22+11,85,6,'--s3',2)+l('M'+(i*22+11)+' 80V90M'+(i*22+6)+' 85H'+(i*22+16),'--s1',2);
  for(i=0;i<N;i++){q=e*(i+.5);o+=g(q,21,bell(0),0,.9)+z.w(i,q,21,bell(1,11),0,.9)}
  o+=r(-4,96,W+8,20,'--s1',2.600)+l('M0 110.500H'+W,null,3);return{a:46,z:W-42,y:108,html:z.st(W,o)}}
 function quasi(){var t='#A85A36';return p('M-34 -112C-34 -146 -8 -146 10 -128L16 -100L-28 -92Z',t,3)+z.od({t:t,u:'#5E6B4A',belt:'#5C4632',h:'#C4502C',hs:5,e:'s',L:'n',R:'n',ha0:9,lx:1,ly:-1})+g(3,-150,p('M-15 -11C-12 -17 -4 -16 -2 -10C-1 -5 -3 -1 -8 -1S-15 -4 -15 -11Z','#EAB48E',2.200)+l('M-12 -3H-5',null,2)+l('M-14 -11L-3 -9','#C4502C',4.500),9,1.180)}
 function qarms(){var t='#A85A36';return z.limb('M20 -116L40 -132L34 -160',11,t)+z.limb('M-19 -114L6 -104L33 -128',11,t)+z.hand(34,-161,170)+z.hand(34,-130,150)}
 function guest(){switch(WHO){
  case'G':return z.od({t:'#C9A23A',u:'#4E6B8A',u2:0,h:'#C98F4A',hs:4,e:'o',R:'o',L:'c',ha:'kep',hc:'#3F6B5C',lx:-1});
  case'C':return z.od({t:'#C2303A',u:'#C2303A',coat:2,col:'#FFFDF6',h:'#D9D2C4',ha:'kot',hc:'#C2303A',e:'n',R:'d',L:'f'});
  case'E':return z.od({fem:1,k:'#D9A273',t:'#FFF6DC',u:'#C2335A',h:'#2B1E2B',hs:2,e:'g',R:'u',L:'h',sl0:-14,lx:-1})+g(38,-168,el(0,0,17,15,'#F3E2B8',2.800)+[[-17,0],[17,0],[-9,-13],[9,-13],[-9,13],[9,13]].map(function(q){return c(q[0],q[1],3.200,GD,1.800)}).join('')+l('M-6 13L-12 26M4 14L4 28','#2F6E78',3),14);
  case'F':return p('M-30 -6C-30 -60 -26 -110 -18 -124H18C26 -110 30 -60 30 -6Z','#2A2433',3)+z.od({t:'#33293E',u:'#2A2433',coat:2,h:'#4A4350',hs:3,e:'a',L:'f',R:'f',lx:-1})+p('M-16 -128C-12 -118 12 -118 16 -128L12 -112C4 -106 -4 -106 -12 -112Z','#2A2433',2.500);
  case'S':return z.od({fem:1,t:'#8A7F78',u:'#7A6F68',h:'#CFC8C0',hs:2,e:'x',L:'f',R:'f',sl0:-8})+g(0,-86,p('M-8 5C-9 -3 -6 -5 -2 -4C2 -3 9 -2 9 4C9 6 -8 7 -8 5Z','#E37A9A',2.200)+c(-4,-3,1.500,GD,1));
  case'P':return z.od({t:'#B8C0CC',u:'#3E5B8C',belt:'#C2303A',h:'#D9A24A',hs:4,b:1,e:'s',R:'h',L:'d'})+l('M-14 -72L-38 -16',null,6)+l('M-24 -82L-4 -70',null,6)+l('M-24 -82L-4 -70','#EDB93E',2.500)+l('M-14 -72L-38 -16','#C8CED8',2.500);
  case'L':return z.od({t:'#3A3F5E',u:'#3A3F5E',coat:2,col:'#C9B48A',h:'#7A6A5C',ha:'kep',hc:'#2A2F4A',e:'a',L:'c',R:'d'});
  case'N':return g(0,0,l('M-10 -30C-14 -36 -14 -38 -13 -40M0 -30C-2 -44 0 -56 0 -66M4 -30C2 -36 8 -50 12 -58','#5C8A46',4)+p('M-20 -32H20L14 0H-14Z','#B8663A',3)+r(-23,-38,46,9,'#C97A48',2.700)+[[0,-70],[13,-62],[-13,-40]].map(function(q){return g(q[0],q[1],[0,72,144,216,288].map(function(a){return g(0,0,el(0,-7,4.500,6.500,'#F6F1FA',2),a)}).join('')+c(0,0,3.500,GD,1.800))}).join(''));
  case'B':return r(-30,-60,60,60,'#8A5434',3)+r(-36,-68,72,10,'#A8683F',2.700)+g(0,-68,p('M-26 0C-16 -9 -6 -9 0 -3C6 -9 16 -9 26 0V-7C16 -16 6 -16 0 -10C-6 -16 -16 -16 -26 -7Z','#FFF6DC',2.500)+l('M14 -10L30 -46',null,6)+l('M14 -10L30 -46','#E9EEF2',3));
  default:return''}}
 function end(){var i,N=X.N,B='',R=X.rng(5),o=r(-6,0,372,440,'--s1',0);
  for(i=0;i<9;i++)o+=l('M0 '+(60+i*34)+'H360','--s2',2.500)+[0,1,2,3,4,5].map(function(j){return l('M'+(j*68+(i%2?34:0))+' '+(60+i*34)+'v34','--s2',2.500)}).join('');
  o+=arch(180,136,52,334,'--s2',3.600)+arch(180,122,66,334,'--sk',3.200);
  o+='<g transform="translate(60 0)">'+roofs(238,268,R)+'</g>'+p('M58 334V200H44V334ZM302 334V200H316V334Z','--s2',0)+l('M58 340V218M302 340V218',null,3.200);
  o+=r(52,96,256,13,'#8A5434',3)+r(48,300,264,12,'--s2',3)+[0,1,2,3,4,5,6].map(function(j){return arch(77+j*34.300,12,314,346,'--s3',2.500)}).join('');
  o+=k('hbl',g(180,109,l('M-24 -4V14H24V-4',null,8)+l('M-24 -4V14H24V-4','#8A5434',3.500)+k('hcl',l('M0 20V112',null,5)+c(0,112,11,'#6E5A3A',3))+p('M-66 108C-46 92 -46 66 -42 42C-38 6 38 6 42 42C46 66 46 92 66 108Z','#D29B34',3.700)+p('M18 17C38 24 40 38 42 46C46 70 46 92 66 108H38C34 80 36 40 18 17Z','#A8741F',0)+l('M-28 38C-31 54 -31 68 -35 84','#FCE49A',6)+p('M-66 108C-46 92 -46 66 -42 42C-38 6 38 6 42 42C46 66 46 92 66 108Z',null,3.700)+l('M-47 84C-20 91 20 91 47 84M-43 44C-18 51 18 51 43 44',null,2.600)))+
   k('hsn',l('M84 150C74 172 74 196 84 216M276 150C286 172 286 196 276 216M66 142C52 170 52 200 66 226M294 142C308 170 308 200 294 226','#FFF6DC',5));
  o+=r(-6,346,372,100,'--s3',3.500)+l('M0 392H360M70 348L50 392M180 348V392M290 348L310 392M110 392L96 440M250 392L264 440','--s2',3);
  o+=g(282,426,guest(),0,.94)+(WHO==='E'?g(196,430,goat(),0,.86):'')+g(84,426,k('hqm',quasi()+l('M34 -330V-66',null,8)+l('M34 -330V-66','#E3C48C',4)+qarms()),0,1);
  for(i=0;i<N;i++){var x=20+i*320/(N-1),t=((x+4)%184)/184,y=7+50*t*(1-t);B+=z.f(i,x,y+15,31,'-17 -5 34 36',k('gop',bell(0))+k('gcl',k('hsw',bell(1))),'Qo\'ng\'iroqcha')}
  return z.sc(o+l('M-4 6Q92 32 180 8Q268 32 364 6','#8E3550',4))+B}
 return{css:z.pal({ac:['#8E3550','#F0A0B4'],vu:['#A8741F','#F0C465'],vo:['#2F6E78','#96D0D6'],sk:['#F8DFC0','#4C4A66'],p1:['#E9C9A6','#5A4E60'],p2:['#7F8FAE','#3E4560'],p3:['#6E5A62','#F0C465'],s1:['#DCCFB8','#5F5668'],s2:['#C2B196','#4E4658'],s3:['#A8967C','#403A4C']})+
  '.hwk{display:block;width:100%;height:100%;overflow:visible}.dc svg.hcm{left:0;top:auto;bottom:-.05em;width:2.300em}.gcl{opacity:0}.on .gcl{opacity:1}.on .gop{opacity:0}'+
  '.hsw{transform-origin:0 0}.oc .hsw{animation:hsw 1.200s ease-out}@keyframes hsw{0%{transform:rotate(0)}15%{transform:rotate(24deg)}35%{transform:rotate(-19deg)}55%{transform:rotate(12deg)}75%{transform:rotate(-6deg)}100%{transform:rotate(0)}}'+
  '.hbl{transform-origin:180px 104px}.hcl{transform-origin:0 16px}.s1 .hbl{animation:hb1 1.300s ease-in-out .35s 3 alternate both}@keyframes hb1{0%{transform:rotate(0)}30%{transform:rotate(19deg)}70%{transform:rotate(-19deg)}100%{transform:rotate(13deg)}}.s1 .hcl{animation:hb2 1.300s ease-in-out .45s 3 alternate both}@keyframes hb2{0%{transform:rotate(0)}30%{transform:rotate(-13deg)}70%{transform:rotate(13deg)}100%{transform:rotate(0)}}'+
  '.hsn{opacity:0}.s1 .hsn{animation:hs1 .65s ease-in-out .7s 6 alternate both}@keyframes hs1{from{opacity:.1}to{opacity:1}}.s1 .hqm{animation:hq1 .65s ease-in-out 6 alternate both}@keyframes hq1{from{transform:translateY(0)}to{transform:translateY(-13px)}}',
  cap:function(f){return '<b>'+f+'</b>'+z.wk('-24 -30 48 60',arch(0,22,-28,28,'#C2B196',2.700)+arch(0,16,-20,28,'#F8DFC0',2.300)+g(0,-8,bell(1,-7),0,.95),'hcm')},
  strip:strip,walk:{gait:'walk',w:66,h:68,cx:.46,cy:.97,v:52,html:z.wk('-42 -88 90 92',goat(),'hwk'),name:'Jali'},
  tok:function(){return g(0,-13,bell(1,8),0,1)},mark:function(){return g(0,-16,bell(0),0,1.150)},fly:{r1:-20,r2:12},end:end,
  act:'Qo\'ng\'iroqni chalish',steps:[['s1',0]],rest:3200,wait:500,
  count:function(n,N){return n<N?N+' qo\'ng\'iroqchadan '+n+' tasi jarangladi. Kulrangini bossangiz, so\'zi bilan jaranglaydi.':'Hamma qo\'ng\'iroqcha jarangladi.'},
  ask:'',fin:{G:'Kvazimodo qo\'ng\'iroq chaldi, shoir Grenguar hayratda qoldi',E:'Qo\'ng\'iroq Esmeralda uchun jarangladi',F:'Qo\'ng\'iroq jarangladi, Frollo esa indamadi',P:'Kapitan Febning qilichi yarqiradi',S:'Qizining kovushchasi hamon onaning qo\'lida',L:'Qo\'ng\'iroq ovozi qirolga ham yetib bordi',N:'Qo\'ng\'iroq so\'nggi marta jarangladi',B:'Qo\'ng\'iroq tindi, muallif gapini aytdi'}[WHO]||'Katta Mari butun Parijga jarangladi',finl:'Parij tinchidi, kitob tugadi'}});
