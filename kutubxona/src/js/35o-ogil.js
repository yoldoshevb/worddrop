/* Yigitlar profili: tik ochilgan safar sandig'i. 35-hisob.js dagi shkafning har bir joyi uchun o'z buyumi bor:
   varaqli taqvim, model samolyot, kompas ramka, asbob siferblatlari, yozuv mashinkasi, fotoapparat, radio va yo'l belgisi.
   Qaysi dunyo chiqishini K.jins() hal qiladi: 'o' bo'lsa shu, aks holda gulli shkaf. */
var OG=(function(){
var L1='var(--line)';
function sv(c,w,h,s){return '<svg class="'+c+'" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function P(d,f,w,x){return '<path d="'+d+'" style="fill:'+(f||'none')+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(x?' '+x:'')+'/>'}
function Q(d,c,w,o){return '<path d="'+d+'" fill="none" style="stroke:'+(c||L1)+'" stroke-width="'+(w||2)+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function sh(d,o){return '<path d="'+d+'" fill="#1E0A28" stroke="none" opacity="'+(o||.2)+'"/>'}
function hi(d,o,w){return Q(d,'#fff',w,o||.5)}
function O(x,y,r,f,w,e){return '<ellipse cx="'+n1(x)+'" cy="'+n1(y)+'" rx="'+r+'" ry="'+(e||r)+'" style="fill:'+f+'"'+(w===0?' stroke="none"':' stroke-width="'+(w||2)+'"')+'/>'}
function B(x,y,w,h,r){return 'M'+(x+r)+' '+y+'h'+(w-2*r)+'a'+r+' '+r+' 0 0 1 '+r+' '+r+'v'+(h-2*r)+'a'+r+' '+r+' 0 0 1 '+(-r)+' '+r+'h'+(-(w-2*r))+'a'+r+' '+r+' 0 0 1 '+(-r)+' '+(-r)+'v'+(-(h-2*r))+'a'+r+' '+r+' 0 0 1 '+r+' '+(-r)+'Z'}
function n1(v){return Math.round(v*10)/10}
function gr(a){return a*Math.PI/180}
function vint(x,y,r,a){return O(x,y,r,'var(--brass)',1.6)+'<path d="M'+n1(x-Math.cos(gr(a))*r*.6)+' '+n1(y-Math.sin(gr(a))*r*.6)+'L'+n1(x+Math.cos(gr(a))*r*.6)+' '+n1(y+Math.sin(gr(a))*r*.6)+'" stroke-width="1.300"/>'}

/* ---- sandiq ustidagi buyumlar ---- */
/* varaqli taqvim: ikki raqam va oy nomi alohida qopqoqchalarda, yonidagi murvat bilan aylanadi */
function taqvim(d,oy,hafta){var n=('0'+d.getDate()).slice(-2),s='<ellipse cx="62" cy="133" rx="52" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>';
 s+=P('M108 62h7v14h-7Z','var(--brass2)',2)+P(B(114,57,7,24,3),'var(--brass)',2.200)+Q('M115.500 63h4M115.500 67h4M115.500 71h4M115.500 75h4',L1,1.200);
 s+=P('M24 117h14l3 13h-20ZM86 117h14l3 13h-20Z','var(--brass)',2.400);
 s+=P('M22 24C22 17 27 13 34 13H90C97 13 102 17 102 24L109 111C109.500 116 107 119 102 119H22C17 119 14.500 116 15 111Z','#7A4327',3)+sh('M16.500 105L16 111C15.500 115 18 117.500 22 117.500H102C106 117.500 108.500 115 108 111L107.500 105Z',.24)+hi('M27 30C27 22 30 18.500 37 18.500H76',.4,2.200)+Q('M22 100C36 96 50 103 66 99S94 97 104 100M24 88C30 86 34 88 38 87',  '#4F2A18',1.300,.7);
 s+=P(B(24,25,76,81,7),'var(--brass)',2.200)+P(B(28,29,68,73,4),'#1F1A2B',2);
 function q(x,y,w,h,t,k){return P(B(x,y,w,h,3.500),'#FFF5DC',1.800)+'<path d="M'+(x+1)+' '+(y+h/2)+'h'+(w-2)+'v'+(h/2-3)+'a2.500 2.500 0 0 1 -2.500 2.500h'+(-(w-7))+'a2.500 2.500 0 0 1 -2.500 -2.500Z" fill="#EBD8AE" stroke="none"/><text x="'+(x+w/2)+'" y="'+(y+h/2+k*.36)+'" text-anchor="middle" stroke="none" fill="#23304A" style="font:800 '+k+'px/1 Grandstander,sans-serif">'+t+'</text>'+(k<20?'':'<path d="M'+x+' '+(y+h/2)+'h'+w+'" stroke-width="1.500"/>')+'<path d="M'+(x-1.500)+' '+(y+h/2-3.500)+'v7M'+(x+w+1.500)+' '+(y+h/2-3.500)+'v7" stroke="#E0A02E" stroke-width="2.400"/>'}
 s+=q(32,33,28,42,n[0],37)+q(64,33,28,42,n[1],37)+q(32,79,60,19,oy,14.500);
 return sv('hb-tq',124,138,s).replace('aria-hidden="true"','role="img" aria-label="Bugun '+d.getDate()+'-'+oy+', '+hafta+'"')}

/* model samolyot: nuqtalari uch o'lchamda berilgan, ekranga bitta qiyalikdan tushiriladi, shuning uchun qanot, tirgak va g'ildirak bir-biriga mos turadi.
   x burundan dumga, y tepaga, z tomoshabin tomonga */
var CA=Math.cos(gr(37)),SA=Math.sin(gr(37)),CE=Math.cos(gr(21)),SE=Math.sin(gr(21)),UM='';
function j(x,y,z){var D=z*CA-x*SA;return [n1(x*CA+z*SA),n1(D*SE-y*CE)]}
function yo(l,z){return 'M'+l.map(function(p){return j(p[0],p[1],p[2]).join(' ')}).join('L')+(z?'':'Z')}
function doira(x,y,z,r,t){var l=[],i,a;for(i=0;i<28;i++){a=i*Math.PI/14;l.push(t==='g'?[x+Math.cos(a)*r,y+Math.sin(a)*r,z]:[x,y+Math.sin(a)*r,z+Math.cos(a)*r])}return yo(l)}
/* qanot: uchi yumaloq taxtacha; ustki yuzi, oldingi qirrasi va yaqin uchi ko'rinadi */
function qanot(x0,x1,y,z0,z1,c,c2,yq){var t=2.600,r=7,l=[],i,a,w=x1-x0,e=[];
 function uch(z,s){var k=[],i;for(i=0;i<=8;i++){a=i/8*Math.PI/2;k.push([x0+r-Math.cos(a)*r,y,z+s*(-r+Math.sin(a)*r)])}for(i=0;i<=8;i++){a=i/8*Math.PI/2;k.push([x1-r*1.500+Math.sin(a)*r*1.500,y,z+s*(-r*1.500+Math.cos(a)*r*1.500)])}return k}
 var A=uch(z1,1),Z=z0===null?[]:uch(z0,-1).reverse();if(z0===null)A=[[x0,y,0]].concat(A,[[x1,y,0]]);
 l=A.concat(Z);e=[(z0===null?[x0,y,0]:[x0,y,z0+r])].concat(A.slice(z0===null?1:0,z0===null?10:9));
 var o=P(yo(e.concat(e.slice().reverse().map(function(p){return [p[0],p[1]-t,p[2]]}))),c2,1.800)+P(yo(l),c,2.200);
 if(yq)yq.forEach(function(z){o+=Q(yo([[x0+1.500,y,z],[x1-1,y,z]],1),'#7E1F26',1,.55)});return o}
function samolyot(){if(UM)return UM;var o='',i,F=[[-40,11.500],[-33,13],[-22,13.200],[-6,13],[10,11.500],[28,8],[46,4.600],[62,2.600]],U=[],D=[],q='#C8333A',q2='#9E2430',k='#FFF5DC';
 function tir(a,b,w,c){return Q(yo([a,b],1),L1,w+2.400)+Q(yo([a,b],1),c||'#D9A45C',w)}
 /* uzoq tomon */
 o+=P(yo([[46,3,0],[48,3,-20],[53,3,-23],[60,3,-22],[62,3,0]]),q2,2);
 o+=qanot(-26,0,-9,-56,0,q2,'#7E1F26').replace(/^/,'');
 o+=tir([-20,-9,-42],[-22,25,-42],1.800)+tir([-6,-9,-42],[-8,25,-42],1.800);
 /* shassi, uzoq g'ildirak */
 o+=tir([-24,-10,-5],[-22,-28,-13],1.800,'#CFC6DC')+tir([-10,-10,-5],[-22,-28,-13],1.800,'#CFC6DC')+P(doira(-22,-28,-14,8.500,'g'),'#2B2436',2);
 o+=tir([-22,-28,-14],[-22,-28,14],1.600,'#CFC6DC');
 /* gavda: har kesimning ikki cheti */
 var a0=j(-1,0,0),z0=j(0,0,0),dx=a0[0]-z0[0],dy=a0[1]-z0[1],m=Math.hypot(CA,SA*SE),nx=SA*SE/m,ny=CA/m;
 function chet(s){return F.map(function(p){var c=j(p[0],0,0);return [c[0]+s*nx*p[1],c[1]-s*ny*p[1]]})}
 function egri(l){var s='',i;for(i=1;i<l.length;i++){var p=l[i-1],n=l[i],pp=l[i-2]||p,nn=l[i+1]||n;s+='C'+[p[0]+(n[0]-pp[0])/6,p[1]+(n[1]-pp[1])/6,n[0]-(nn[0]-p[0])/6,n[1]-(nn[1]-p[1])/6,n[0],n[1]].map(n1).join(' ')}return s}
 var T=chet(1),Y=chet(-1),YR=Y.slice().reverse(),g='M'+T[0].map(n1).join(' ')+egri(T)+'L'+YR[0].map(n1).join(' ')+egri(YR)+'Z';
 o+='<clipPath id="ogf"><path d="'+g+'"/></clipPath>'+P(g,q,2.400);
 var c5=F.map(function(p){var c=j(p[0],0,0);return [c[0]-nx*p[1]*.28,c[1]+ny*p[1]*.28]}),c6=c5.slice().reverse().map(function(p,i){var f=F[F.length-1-i][1];return [p[0]-nx*f*.32,p[1]+ny*f*.32]});
 o+='<g clip-path="url(#ogf)" stroke="none"><path d="M'+c5[0].map(n1).join(' ')+egri(c5)+'L'+c6[0].map(n1).join(' ')+egri(c6)+'Z" fill="'+k+'"/>'+
  '<path d="M'+c6[c6.length-1].map(n1).join(' ')+egri(c6.slice().reverse())+'L'+j(62,-30,0).join(' ')+'L'+j(-46,-30,0).join(' ')+'Z" fill="#1E0A28" opacity=".22"/></g>';
 /* kabina: suyanchiq, chuqurcha, oyna */
 var kb=j(9,12,0),ob=j(1,13,0);
 o+=P(yo([[13,9,-5],[24,7,-1],[24,7,2],[13,9,6],[12,16,4],[12,16,-4]]),q2,1.800)+'<path d="'+yo([[1,12.500,-6],[4,12.500,-7],[10,12,-6.500],[13,12,-3],[13,12,3],[10,12,6.500],[4,12.500,7],[1,12.500,6]])+'" fill="#2B1B3D" stroke-width="1.800"/>'+P(yo([[1,12.500,-6],[3.500,20,-4],[3.500,20,4],[1,12.500,6]]),'#CDEBF2',1.600)+hi(yo([[2,15.500,2.800],[3,19,2.200]],1),.9,1.200);
 /* yaqin dum va kil */
 o+=P(yo([[44,3,0],[50,20,0],[56,23,0],[62,20,0],[64,2,0]]),k,2.200)+P(yo([[55.500,2,0],[55.500,23,0],[56,23,0],[62,20,0],[64,2,0]]),'#2C4F7C',1.600)+
  P(yo([[46,3,1],[48,3,20],[53,3,23],[60,3,22],[62,3,1]]),q,2.200)+Q(yo([[55,3,1],[55.500,3,22]],1),'#7E1F26',1.200);
 /* motor: qovurg'ali silindrlar halqasi */
 o+=P(doira(-41,0,0,13.500,'p'),'#5C5470',2.200);for(i=0;i<7;i++){var a=gr(i*360/7-90),y1=Math.sin(a),z1=Math.cos(a),s1=j(-43,y1*4.500,z1*4.500),s2=j(-43,y1*11.500,z1*11.500);o+=Q('M'+s1.join(' ')+'L'+s2.join(' '),L1,6.200)+Q('M'+s1.join(' ')+'L'+s2.join(' '),'#CFC6DC',3.600)+Q('M'+s1.join(' ')+'L'+s2.join(' '),'#5C5470',3.600).replace('/>',' stroke-dasharray=".8 1.700" stroke-linecap="butt"/>')}
 o+=P(doira(-44,0,0,4.200,'p'),'var(--brass)',1.600);
 /* pastki yaqin qanot, shassi */
 o+=tir([-24,-11,5],[-22,-28,13],1.800,'#CFC6DC')+tir([-10,-11,5],[-22,-28,13],1.800,'#CFC6DC')+P(doira(-22,-28,12,8.500,'g'),'#2B2436',2)+P(doira(-22,-28,14.500,8.500,'g'),'#3B3348',2)+P(doira(-22,-28,14.500,4.200,'g'),k,1.500);
 o+=qanot(-26,0,-9,null,56,q,q2,[20,30,40]);
 /* tortqi simlar, yaqin tirgaklar */
 o+=Q(yo([[-13,-9,14],[-15,25,42]],1)+yo([[-13,-9,42],[-15,25,8]],1),L1,1);
 o+=tir([-20,-9,42],[-22,24,42],2)+tir([-6,-9,42],[-8,24,42],2)+tir([-20,10,5],[-22,24,7],1.700)+tir([-6,11,5],[-8,24,7],1.700)+tir([-20,10,-5],[-22,24,-7],1.700);
 o+=qanot(-29,-1,25,-62,62,q,q2,[-48,-36,-24,-12,0,12,24,36]);
 /* qanotdagi belgi: oq yo'l va yulduzsiz ko'k doira */
 function yer(z,r){var l=[],i;for(i=0;i<24;i++)l.push([-15+Math.cos(i*Math.PI/12)*r,25,z+Math.sin(i*Math.PI/12)*r]);return yo(l)}
 o+=P(yer(43,8.500),k,1.200)+P(yer(43,5),'#2C4F7C',0)+P(yer(-46,8.500),k,1.200)+P(yer(-46,5),'#2C4F7C',0)+hi(yo([[-26.500,25,-50],[-26.500,25,28]],1),.45,1.500);
 /* parrak: disk matritsasi, ichkarisi alohida aylanadi */
 var ez=j(0,0,1),ey=j(0,1,0),c0=j(-48,0,0);
 var par='<g transform="matrix('+[ez[0],ez[1],ey[0],ey[1]].map(function(v){return Math.round(v*1000)/1000}).join(' ')+' '+c0.join(' ')+')"><g class="og-pr"><path d="M-3 0C-8 9 -7 20 -3.500 29C-2 32 1.500 32 3 29C5 20 4 9 3 0C8 -9 7 -20 3.500 -29C2 -32 -1.500 -32 -3 -29C-5 -20 -4 -9 -3 0Z" fill="#B9763A" stroke-width="2.200"/><path d="M-3.700 24.500C-3 29 -2 31 0 31C2 31 3 29 3.900 24.500ZM3.700 -24.500C3 -29 2 -31 0 -31C-2 -31 -3 -29 -3.900 -24.500Z" fill="#FFD66B" stroke-width="1.200"/><path d="M-1 -4C2 -12 3.500 -18 2 -24M1 4C-2 12 -3.500 18 -2 24" fill="none" stroke="#7A4327" stroke-width="1.100"/></g></g>';
 o+=par+P(doira(-49,0,0,4.600,'p'),'var(--brass)',1.800)+P(yo([[-49,3,-1],[-55,0,0],[-49,-3,1.500]]),'var(--brass)',0)+O(j(-51,0,0)[0],j(-51,0,0)[1],3.200,'var(--brass)',1.500);
 var s='<ellipse cx="82" cy="197" rx="44" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>'+
  Q('M82 186C82 160 90 140 86 106',L1,7)+Q('M82 186C82 160 90 140 86 106','var(--brass)',3.600)+Q('M81 180C81 160 88 142 85.500 118','#fff',1.200,.7)+
  P('M44 187C44 181 62 178 82 178C102 178 120 181 120 187V193C120 196 104 199 82 199C60 199 44 196 44 193Z','#7A4327',2.600)+'<ellipse cx="82" cy="186" rx="36.500" ry="6.500" fill="#9A5A32" stroke-width="1.600"/>'+P('M71 184C71 181 76 179 82 179C88 179 93 181 93 184C93 187 88 188.500 82 188.500C76 188.500 71 187 71 184Z','var(--brass)',2)+Q('M82 183V172',L1,6)+Q('M82 183V172','var(--brass)',3)+hi('M52 191C60 193.500 70 194.500 78 194.500',.35,1.800)+
  '<g transform="translate(84 84) rotate(7) scale(1.130)">'+o+'</g>';
 return UM=sv('hb-kz og-sm',168,204,s)}

/* ---- sandiqning o'zi ---- */
/* qopqoq: tikilgan charm, o'rtada dasta, ikki yonda mis ilgak */
function ilgak(c){return sv('og-lt '+c,30,46,P(B(4,2,22,17,3),'var(--brass)',2.200)+P(B(8,10,14,28,4),'var(--brass2)',2.200)+P(B(5,30,20,14,3),'var(--brass)',2.200)+hi('M8 6H18',.6,1.500)+O(9,15,1.300,L1,0)+O(21,15,1.300,L1,0)+'<path d="M15 34.500a2 2 0 0 1 1.200 3.600l.8 3h-4l.8 -3a2 2 0 0 1 1.200 -3.600Z" fill="#2B1B3D" stroke="none"/>')}
function tepa(){function u(x){return P('M'+(x-13)+' 3H'+(x+13)+'V15C'+(x+13)+' 20 '+(x+8)+' 23 '+x+' 23S'+(x-13)+' 20 '+(x-13)+' 15Z','var(--brass)',2.200)+O(x-8.500,8,1.700,'var(--brass2)',1.200)+O(x+8.500,8,1.700,'var(--brass2)',1.200)+hi('M'+(x-9)+' 5.500h11',.6,1.200)}
 var d='M24 14C28 44 122 44 126 14';
 return '<div class="hb-tp"><i class="hb-t1"></i><i class="hb-t2"></i><i class="hb-t3"></i>'+ilgak('l')+ilgak('r')+sv('hb-uy',150,46,u(24)+u(126)+Q(d,L1,16)+Q(d,'#A4602F',11)+Q('M25.500 15C30 38 120 38 124.500 15','#E9B77A',1.300).replace('/>',' stroke-dasharray="3.500 3"/>')+Q('M42 33.500C58 40 92 40 108 33.500','#7A4327',3,.55)+O(24,13,4.500,'var(--brass2)',2)+O(126,13,4.500,'var(--brass2)',2))+'</div>'}
function ustun(c){function q(y,z){var a=P(z?'M2 2H28V19C28 23 26 25 22 25H8C4 25 2 23 2 19Z':'M8 2H22C26 2 28 4 28 8V26H2V8C2 4 4 2 8 2Z','var(--brass)',2.600);return a+sh(z?'M3.300 19H26.700C26.500 22 25 23.700 22 23.700H8C5 23.700 3.500 22 3.300 19Z':'M3.300 21.500H26.700V24.700H3.300Z',.2)+[[8.500,8],[21.500,8],[15,17]].map(function(p){return O(p[0],z?26.500-p[1]:p[1],2.300,'var(--brass2)',1.500)}).join('')+hi(z?'M5.500 5H18':'M6 5.500C7 4.800 8 4.600 9 4.600H18',.6,1.500)}
 return '<i class="hb-us '+c+'">'+sv('hb-ub',30,28,q(0,0))+sv('hb-ut',30,27,q(0,1))+'</i>'}
/* yuk aravachasi: o'q va kegayli ikki g'ildirak */
function oyoq(){var s='',i,a,x=35,y=43;for(i=0;i<8;i++){a=gr(i*45+22.500);s+=Q('M'+n1(x+Math.cos(a)*6)+' '+n1(y+Math.sin(a)*6)+'L'+n1(x+Math.cos(a)*19)+' '+n1(y+Math.sin(a)*19),L1,5.200)+Q('M'+n1(x+Math.cos(a)*6)+' '+n1(y+Math.sin(a)*6)+'L'+n1(x+Math.cos(a)*19)+' '+n1(y+Math.sin(a)*19),'#C98A4B',2.400)}
 var l=P('M10 2H60V10L48 14L41 40H29L22 14L10 10Z','#4B4460',2.600)+hi('M14 5.500H40',.35,1.800)+'<path fill-rule="evenodd" d="M'+(x-27)+' '+y+'a27 27 0 1 0 54 0a27 27 0 1 0 -54 0ZM'+(x-17)+' '+y+'a17 17 0 1 1 34 0a17 17 0 1 1 -34 0Z" fill="#2F2A3D" stroke-width="2.600"/><circle cx="'+x+'" cy="'+y+'" r="19.500" fill="none" stroke="#C98A4B" stroke-width="3.200"/><circle cx="'+x+'" cy="'+y+'" r="21.500" fill="none" stroke-width="1.300"/>'+s+O(x,y,7,'var(--brass)',2.200)+O(x,y,2.600,'var(--brass2)',1.500)+Q('M'+(x-22.500)+' '+(y-8)+'A24 24 0 0 1 '+(x-8)+' '+(y-22.500),'#fff',1.800,.4);
 return '<div class="hb-oy2"><i class="hb-sy"></i><i class="og-oq"></i><i class="hb-om"></i>'+sv('hb-oo',66,72,l)+sv('hb-oo r',66,72,l)+'</div>'}

/* ---- xarita ustidagi asboblar ---- */
/* bitta yaxlit tog' xaritasi: balandlik chiziqlari, daryo, uzuq yo'l va manzil bayrog'i. Takrorlanadigan naqsh emas */
function xarita(){function tog(x,y,n,s,q){var o='',i,k,a,d;for(k=0;k<n;k++){var r=s*(1-k/(n+.4)),l=[];for(i=0;i<9;i++){a=i*Math.PI/4.5;d=r*(1+.16*Math.sin(a*2+q)+.1*Math.cos(a*3+q*2));l.push([x+k*s*.05+Math.cos(a)*d*1.250,y-k*s*.045+Math.sin(a)*d*.82])}
   var p='',m=function(u,v){return [(u[0]+v[0])/2,(u[1]+v[1])/2].map(n1).join(' ')};p='M'+m(l[8],l[0]);for(i=0;i<9;i++)p+='Q'+l[i].map(n1).join(' ')+' '+m(l[i],l[(i+1)%9]);o+=p+'Z'}return o}
 return '<svg class="hb-gq" viewBox="0 0 520 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">'+
  '<g style="stroke:var(--hb-g2)"><path stroke-width="1.200" opacity=".8" d="M0 72C180 52 340 52 520 72M0 182C180 164 340 164 520 182M0 292C180 276 340 276 520 292M0 402C180 388 340 388 520 402M84 0C70 150 70 300 84 440M202 0C197 150 197 300 202 440M318 0C323 150 323 300 318 440M436 0C450 150 450 300 436 440"/>'+
  '<path stroke-width="1.700" d="'+tog(92,118,6,104,.6)+tog(430,232,6,112,2.200)+tog(150,356,4,80,4)+tog(368,40,3,58,1.300)+'"/><path stroke-width="6" d="M-10 262C60 240 120 262 178 236S262 190 300 128S330 40 316 -10"/></g><path style="stroke:var(--hb-g1)" stroke-width="2.600" d="M-10 262C60 240 120 262 178 236S262 190 300 128S330 40 316 -10"/>'+
  '<path style="stroke:var(--og-yo)" stroke-width="3" stroke-dasharray="9 8" d="M92 414C76 384 110 344 92 304S78 236 84 192S82 62 132 36S216 54 262 30S398 16 422 62S442 178 428 238"/><g style="stroke:var(--og-yo)" stroke-width="3"><path d="M428 262V236"/><path style="fill:var(--og-yo)" d="M428 236L446 243L428 250Z"/><circle cx="92" cy="416" r="5"/></g></svg>'}
/* kompas ramka: aylanadigan mis gardish, bo'linmalar, tepada halqa va charm tasma */
function ramka(){var X=86,Y=117,o='',i,a,s='',b='';
 function H(R,r,f,w){return '<path fill-rule="evenodd" d="M'+(X-R)+' '+Y+'a'+R+' '+R+' 0 1 0 '+2*R+' 0a'+R+' '+R+' 0 1 0 '+(-2*R)+' 0ZM'+(X-r)+' '+Y+'a'+r+' '+r+' 0 1 1 '+2*r+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0Z" style="fill:'+f+'" stroke-width="'+w+'"/>'}
 function L(d,R,r){a=gr(d-90);return 'M'+n1(X+Math.cos(a)*R)+' '+n1(Y+Math.sin(a)*R)+'L'+n1(X+Math.cos(a)*r)+' '+n1(Y+Math.sin(a)*r)}
 /* tasma va halqa */
 o+=P('M76 4C76 1 78 0 81 0H91C94 0 96 1 96 4V24H76Z','#A4602F',2.400)+Q('M80 4V22M92 4V22','#E9B77A',1.200).replace('/>',' stroke-dasharray="3 2.600"/>')+O(86,6,2.600,'var(--brass)',1.600)+
  '<circle cx="86" cy="28" r="11" fill="none" stroke-width="8"/><circle cx="86" cy="28" r="11" fill="none" style="stroke:var(--brass)" stroke-width="3.600"/>'+P('M78 20H94V26C94 28 78 28 78 26Z','#A4602F',2)+P('M77 36H95L97 46H75Z','var(--brass2)',2.200)+Q('M80.500 38L79.500 45M86 38V45M91.500 38L92.500 45',L1,1.200);
 o+=H(75,52,'var(--brass)',2.600);
 o+='<path d="M'+(X+62)+' '+(Y-38)+'A73 73 0 0 1 '+(X-42)+' '+(Y+59.500)+'A80 80 0 0 0 '+(X+62)+' '+(Y-38)+'Z" fill="#8A4A0C" stroke="none" opacity=".3"/>';
 /* gardish cheti tishli */
 for(i=0;i<60;i++)s+=L(i*6,74,70.500);o+=Q(s,'#8A5A14',1.500);
 o+=H(69,54.500,'#23304A',1.800);s='';for(i=0;i<72;i++)if(i%6)s+=L(i*5,67,i%3?63.500:61);else b+=L(i*5,67,58);o+=Q(s,'#F3E3BE',1.200)+Q(b,'#F2C14E',2.600);
 o+=P('M86 '+(Y-68)+'L92.500 '+(Y-55)+'H79.500Z','#E0463F',1.600)+H(54.500,51.500,'var(--brass)',1.600);
 o+=Q('M'+(X-71.500)+' '+(Y-14)+'A73 73 0 0 1 '+(X-30)+' '+(Y-66.500),'#fff',2,.6);
 return sv('hb-rm',172,200,o)}
/* samolyot taxtasidagi asboblar. w: ichidagi yozuv, f: strelka qayerda (0..1), bo'lmasa bo'sh yuz */
function kichik(w,f,l,x){var s='',b='',i,a,X=46,Y=54;function L(d,R,r){a=gr(d-90);return 'M'+n1(X+Math.cos(a)*R)+' '+n1(Y+Math.sin(a)*R)+'L'+n1(X+Math.cos(a)*r)+' '+n1(Y+Math.sin(a)*r)}
 var o=P(B(4,12,84,84,15),'#5C5470',2.600)+sh('M5.500 78V81C5.500 89 11 94.500 19 94.500H73C81 94.500 86.500 89 86.500 81V78C84 84 80 87 73 87H19C12 87 8 84 5.500 78Z',.28)+hi('M11 27C11 21 14 18.500 20 18.500H40',.4,1.800)+vint(14,22,3.600,30)+vint(78,22,3.600,-50)+vint(14,86,3.600,80)+vint(78,86,3.600,10)+
  O(X,Y,38,'var(--brass)',2.400)+'<path d="M'+(X+31)+' '+(Y-20)+'A37 37 0 0 1 '+(X-22)+' '+(Y+29.500)+'A41 41 0 0 0 '+(X+31)+' '+(Y-20)+'Z" fill="#8A4A0C" stroke="none" opacity=".3"/>'+O(X,Y,32.500,f===''?'#FFF5DC':'#23304A',2)+Q('M'+(X-35)+' '+(Y-7)+'A35.500 35.500 0 0 1 '+(X-13)+' '+(Y-33),'#fff',1.700,.6);
 if(f!==''){for(i=0;i<=20;i++){if(i%5)s+=L(-120+i*12,30,26.500);else b+=L(-120+i*12,30,24)}o+=Q(s,'#F3E3BE',1.200)+Q(b,'#F2C14E',2.200)+'<path d="'+L(84,28.500,28.500).replace(/L.*/,'')+'A28.500 28.500 0 0 1 '+n1(X+Math.cos(gr(30))*28.500)+' '+n1(Y+Math.sin(gr(30))*28.500)+'" fill="none" stroke="#5FC2A0" stroke-width="3" stroke-linecap="butt"/>'+
   '<g class="og-st" style="--st:'+Math.round(-120+240*f)+'deg"><path d="M44 57L45.200 30.500H46.800L48 57Z" fill="#E0463F" stroke="#E0463F" stroke-width="1"/></g>'+O(X,Y,4.200,'var(--brass)',1.600)}
 else{for(i=0;i<24;i++)s+=L(i*15,30.500,i%2?28.800:27.500);o+=Q(s,'#B4762E',1.300)}
 return '<a class="hb-kr" href="#liga" aria-label="'+x+'">'+sv('hb-ks',92,104,o)+w+'<b>'+l+'</b></a>'}

/* ---- yozuv mashinkasi: o'rganilgan so'z uning qog'ozida ---- */
var KL=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
function mashinka(){var o='<ellipse cx="125" cy="150" rx="118" ry="5" fill="#1E0A28" stroke="none" opacity=".25"/>',i,s='',g='#2F7D78',g2='#246560';
 /* karetka: val, tutqichlar, qaytargich */
 o+=Q('M34 30C26 20 18 16 6 15',L1,7.500)+Q('M34 30C26 20 18 16 6 15','#CFC6DC',3.600)+O(6,15,4.500,'#2F2A3D',2)+
  P(B(12,25,14,20,3),'#2F2A3D',2.200)+P(B(224,25,14,20,3),'#2F2A3D',2.200)+Q('M16 30H22M16 35H22M16 40H22M228 30H234M228 35H234M228 40H234','#8D84A3',1.300)+P('M24 30H226V40H24Z','#CFC6DC',2)+P(B(30,23,190,24,5),'#3B3450',2.600)+hi('M37 28.500H196',.35,2.400)+sh('M32 40H218V43C218 45 216 45.700 215 45.700H35C33 45.700 32 45 32 43Z',.35);
 /* qog'ozni bosib turadigan tayoqcha */
 o+=Q('M42 30V14H208V30',L1,5.400)+Q('M42 30V14H208V30','#CFC6DC',2.200)+P(B(74,9,12,10,3),'#2F2A3D',1.800)+P(B(164,9,12,10,3),'#2F2A3D',1.800);
 /* gavda */
 o+=P('M44 46H206C215 46 220 50 222 58L230 98H20L28 58C30 50 35 46 44 46Z',g,2.800)+hi('M36 60C37.500 54 41 51.500 47 51.500H72',.45,2.200);
 /* harf richaglari savati */
 o+=P('M80 47H170C170 62 152 73 125 73S80 62 80 47Z','#1F1A2B',2.200);for(i=-7;i<=7;i++)s+='M'+n1(125+i*5.600)+' '+n1(48.500)+'L'+n1(125+i*3.500)+' '+n1(69.500-Math.abs(i)*1.050);o+=Q(s,'#CFC6DC',1.500)+P('M121 47H129V52H121Z','#CFC6DC',1.500);
 /* lenta g'altaklari */
 o+=[56,194].map(function(x){return O(x,61,12,'#2F2A3D',2.200,8.500)+O(x,59.500,8.500,'#C8333A',1.400,5.800)+O(x,59.500,3,'#CFC6DC',1.400,2.200)}).join('')+Q('M66 56.500C74 52 84 50 94 50M184 56.500C176 52 166 50 156 50','#C8333A',2);
 /* tugmalar supasi */
 o+=P('M20 97H230L243 137C245 143 241 148 235 148H15C9 148 5 143 7 137Z',g2,2.800)+hi('M23 100.500H212',.35,1.800)+sh('M8 138H242C243 143 240 146.600 235 146.600H15C10 146.600 7 143 8 138Z',.3);
 o+='<g class="og-kl">';KL.forEach(function(w,r){var n=w.length,k=[18.700,20.300,21.800][r],y=[105,116.500,128.500][r],R=[6.300,6.800,7.300][r],x0=125-(n-1)*k/2+[0,-3,-5][r];for(i=0;i<n;i++){var x=n1(x0+i*k);o+='<g>'+O(x,y+2.400,R,'#1F1A2B',0,R*.86)+O(x,y,R,'#FFF5DC',1.900,n1(R*.86))+'<text x="'+x+'" y="'+n1(y+2.900)+'" text-anchor="middle" stroke="none" fill="#23304A" font-family="Grandstander,sans-serif" font-weight="800" font-size="'+(7.400+r*.5)+'">'+w[i]+'</text></g>'}});
 return sv('hb-bk og-mk',250,156,o+'</g>'+P(B(74,138.500,102,7,3.500),'#FFF5DC',1.900))}
/* tokcha oxirida kitoblarni ushlab turgan fotoapparat */
function apparat(){var i,s='';for(i=0;i<20;i++){var a=gr(i*18);s+='M'+n1(56+Math.cos(a)*23.500)+' '+n1(52+Math.sin(a)*23.500)+'L'+n1(56+Math.cos(a)*20.500)+' '+n1(52+Math.sin(a)*20.500)}
 return sv('hb-tr og-fa',112,86,Q('M8 28C-4 44 4 70 -2 82M104 28C114 40 108 56 113 66',L1,6)+Q('M8 28C-4 44 4 70 -2 82M104 28C114 40 108 56 113 66','#A4602F',2.800)+
  P(B(17,7,17,9,2.500),'#CFC6DC',2.200)+Q('M21 9V14M25 9V14M29 9V14',L1,1.200)+P(B(80,9,11,7,2),'#C8333A',2)+P('M40 15L44 4H68L72 15Z','#B9AFCB',2.400)+P(B(47,7,18,7,1.500),'#1F1A2B',1.600)+hi('M50 9.500H55',.7,1.400)+
  P(B(5,14,102,70,9),'#7A4327',2.800)+P('M5 30V23C5 17 8 14 14 14H98C104 14 107 17 107 23V30Z','#E4DDEC',2.600)+hi('M12 18.500H38',.9,1.800)+P('M6.300 71H105.700V75C105.700 80 103 82.600 98 82.600H14C9 82.600 6.300 80 6.300 75Z','#5E3220',0)+Q('M14 38h.1M22 43h.1M14 48h.1M22 53h.1M14 58h.1M22 63h.1M90 38h.1M98 43h.1M90 48h.1M98 53h.1M90 58h.1M98 63h.1','#4F2A18',1.900)+
  P(B(84,19,15,8,2),'#9FD3E0',1.800)+O(17,23,2.600,'#C8333A',1.500)+O(56,52,26.500,'#E4DDEC',2.600)+Q(s,'#5C5470',1.500)+O(56,52,19,'#3B3450',2.200)+O(56,52,13.500,'#23304A',1.800)+O(56,52,8.500,'#3E7FA6',1.500)+O(52.500,48.500,3,'#fff',0)+O(59.500,56,1.500,'#fff',0)+Q('M34.500 41A25 25 0 0 1 45 29.500','#fff',1.800,.8))}
var HQ=sv('hb-hq',34,30,P('M2 5H32V18C32 24 26 27 17 27S2 24 2 18Z','var(--brass)',2.400)+P('M6 20C9 16.500 13 15.500 17 15.500S25 16.500 28 20C26 23.500 22 24.600 17 24.600S8 23.500 6 20Z','#2B1B3D',0)+O(7,9.500,1.700,'var(--brass2)',1.200)+O(27,9.500,1.700,'var(--brass2)',1.200)+hi('M11 8.500H22',.6,1.500));

/* ---- poldagi buyumlar ---- */
/* yo'l belgisi: hisobdan chiqish */
function belgi(){return sv('hb-gs og-be',244,98,'<ellipse cx="116" cy="93" rx="62" ry="4" fill="#1E0A28" stroke="none" opacity=".25"/>'+
  P('M108 3H124V88H108Z','#8A5A34',2.600)+sh('M118 4.300H122.700V87H118Z',.22)+P('M106 6C106 1 126 1 126 6L124 10H108Z','#6E4426',2.200)+P('M74 84C74 80 78 79 84 79H148C154 79 158 80 158 84L162 92H70Z','#6E4426',2.600)+hi('M80 83H128',.3,1.800)+P('M110 74H122L126 80H106Z','#8A5A34',2)+
  P('M14 17H206C209 17 211 18 213 20L237 41C239 43 239 45 237 47L213 68C211 70 209 71 206 71H14C10 71 8 69 8 66L11 56L7 46L11 34L8 22C8 19 10 17 14 17Z','#E3B071',2.800)+sh('M9 62L8 66C8 68.500 10 69.600 14 69.600H206C208.500 69.600 210.500 68.800 212 67.400L219 61C214 63.500 211 64 206 64H14C11 64 10 63.300 9 62Z',.2)+Q('M20 25C60 22 90 28 130 25S180 26 196 25M22 63C50 60 84 65 128 62S180 63 192 62M206 32C214 38 219 41 219 44S214 50 206 56','#A8713A',1.500,.75)+hi('M16 20.500H150',.5,1.800)+vint(20,44,3.400,40)+vint(222,44,3.400,-30)+
  '<text x="118" y="50" text-anchor="middle" stroke="none" class="hb-gt" fill="#2B1B3D">Hisobdan chiqish</text>')}
/* radio: yoniq bo'lsa shkalasi yorug', antennasi ko'tarilgan */
function radio(){var o=TV.on(),i,s='',t='';for(i=0;i<7;i++)s+='M24 '+(48+i*7)+'H66';for(i=0;i<9;i++){var a=gr(-200+i*27.500);t+='M'+n1(94+Math.cos(a)*18.500)+' '+n1(62+Math.sin(a)*18.500)+'L'+n1(94+Math.cos(a)*(i%4?16:14.500))+' '+n1(62+Math.sin(a)*(i%4?16:14.500))}
 var q=sh('M8 103C8 98 124 98 128 103C124 109 12 109 8 103Z',.25);
 q+=o?Q('M108 32L124 -8',L1,5)+Q('M108 32L117 9.500','#CFC6DC',2.400)+Q('M117 9.500L124 -8','#CFC6DC',1.300)+O(124,-8,3,'var(--brass)',1.600):'';
 q+=Q('M24 32C24 14 32 14 42 14H86C96 14 104 14 104 32',L1,10)+Q('M24 32C24 14 32 14 42 14H86C96 14 104 14 104 32','#A4602F',5.600)+Q('M34 14H94','#E9B77A',1.200).replace('/>',' stroke-dasharray="3 2.600"/>');
 q+=P(B(8,30,112,72,10),'#D9683A',2.800)+sh('M9.500 88V92C9.500 97.500 12 100.600 18 100.600H110C116 100.600 118.600 97.500 118.600 92V88C117 93 114 95 110 95H18C14 95 11 93 9.500 88Z',.25)+hi('M15 41C15.500 37 17.500 35.500 21 35.500H50',.5,2)+(o?'':Q('M62 33.500H112',L1,4.600)+Q('M62 33.500H112','#CFC6DC',2)+O(114,33.500,2.600,'var(--brass)',1.500));
 q+=P(B(17,41,56,52,5),'#7A3A20',2.200)+Q(s,'#F3D9A6',3)+O(94,62,22,'var(--brass)',2.200)+O(94,62,18.500,o?'#FFF0B8':'#CDBFA6',1.800)+Q(t,'#2B1B3D',1.500)+Q(o?'M94 62L104 50':'M94 62L82 71','#D2384A',2.400)+O(94,62,3,'#2B1B3D',0)+
  O(84,91.500,4,'#FFF5DC',1.800)+O(103,91.500,4,o?'#E0463F':'#FFF5DC',1.800)+P('M20 102H32V106H20ZM96 102H108V106H96Z','#2F2A3D',1.800);
 if(o)q+='<g class="hb-nt" stroke="none" style="fill:var(--text)"><path d="M4 26V9L15 6V22A4.500 3.600 0 1 1 12.700 18.900V11L6.300 12.700V26.500A4.500 3.600 0 1 1 4 23.500Z"/></g>';
 return sv('hb-tq2 og-ra',130,110,q)+'<span>'+(o?'Tovush yoniq':'Tovush o\'chiq')+'</span>'}

/* ---- liga kitoblaridagi bosma: gul o'rniga har darajaga bitta belgi ---- */
var BE=[
 function(){return P('M-11 -1L12 -10L5 10L-1 4Z','#FFF5DC',1.700)+P('M12 -10L-3 2L-4 10L-1 4Z','#CDBFA6',1.500)},
 function(){return '<g transform="rotate(42)">'+P('M-3.200 -11H3.200V6L0 13L-3.200 6Z','#F2C14E',1.700)+P('M-3.200 -14H3.200V-10H-3.200Z','#E58A94',1.500)+P('M-1.300 10L0 13L1.300 10Z','#2B1B3D',0)+Q('M0 -9V5','#B4762E',1.200)+'</g>'},
 function(){return O(0,0,11,'var(--brass)',1.800)+O(0,0,8,'#FFF5DC',1.400)+'<g transform="rotate(35)">'+P('M0 -7L2.300 0H-2.300Z','#E0463F',1)+P('M0 7L2.300 0H-2.300Z','#23304A',1)+'</g>'},
 function(){return P('M-14 11L-3 -9L3 -1L6 -5L14 11Z','#6E8FB5',1.800)+P('M-3 -9L-7 -1.500L-4 -3L-2 0L1 -3.500Z','#FFF5DC',1.300)+Q('M-3 -9V-17',L1,1.600)+P('M-3 -17L5 -14.500L-3 -12Z','#E0463F',1.300)},
 function(){return '<g>'+[1,-1].map(function(m){return '<g transform="scale('+m+' 1)">'+P('M3 -2C8 -7 13 -8 17 -7C16 -5 15 -4 14 -3.500C14.500 -3 14 -1.500 12 -1C12.500 0 11 1.500 9 1.500C8 4 5 5 3 4Z','#FFF5DC',1.500)+'</g>'}).join('')+O(0,1,5.500,'var(--brass)',1.700)+O(0,1,2.200,'#C8333A',1.200)+'</g>'},
 function(){return P('M-9 -16H-2L1 -6L-5 -3ZM9 -16H2L-1 -6L5 -3Z','#C8333A',1.500)+O(0,5,10,'var(--brass)',1.800)+P('M0 -2.500L2.200 2.200L7 2.800L3.500 6.200L4.400 11.200L0 8.800L-4.400 11.200L-3.500 6.200L-7 2.800L-2.200 2.200Z','#FFF5DC',1.400)}];
function nishon(d,x,y){return '<g transform="translate('+x+' '+y+') scale(.86)">'+BE[d]()+'</g>'}
return{taqvim:taqvim,samolyot:samolyot,tepa:tepa,ustun:ustun,oyoq:oyoq,xarita:xarita,ramka:ramka,kichik:kichik,mashinka:mashinka,apparat:apparat,HQ:HQ,belgi:belgi,radio:radio,nishon:nishon}})();
