/* Sarlavhadagi xatcho'p suyuq: kitobga, mushukka yoki oyga oqib o'tadi, bir oz turadi va yana xatcho'pga qaytadi.
   Sayt ochilganda bir marta, keyin har bosilganda (har safar navbatdagi shakl). Oradagi vaqtda hech narsa ishlamaydi. */
var SUYUQ=(function(){
 /* Har shakl ikki bo'lak: gavda (8 yoy, bir xil tartibda: chap yuqori burchakdan soat mili bo'ylab) va bitta och chiziq (3 yoy).
    Yoy: [x,y] to'g'ri chiziq yoki [x1,y1,x2,y2,x,y] egri. r gavda rangi, f chiziq rangi, q qalinligi */
 var OCH=[255,251,242],S={
  xatchop:{g:[[2,2],[10,2],[18,2],[18,14.5],[18,27],[10,20],[2,27],[2,14.5],[2,2]],c:[[10,12],[10,12],[10,12],[10,12]],r:[226,59,78],f:OCH,q:0},
  kitob:{g:[[-4.2,7.2],[1,4.6,6.6,5,10,8.4],[13.2,4.8,19,4.4,24.2,6.8],[24.5,12,24.2,16,24.4,18.6],[24.4,20,24.6,22,24.3,23.6],[19.5,21.4,13.6,21.8,10.1,25.2],[6.4,22,.6,21.6,-4.4,24],[-4.5,21,-4.2,18.6,-4.3,15.6],[-4.4,12.6,-4.1,10,-4.2,7.2]],
   c:[[-.5,12],[2.8,10.8,7,11.2,10,13.4],[10,23,10.2,23,10.1,13.4],[13,11.1,17,10.6,20.6,11.7]],r:[226,59,78],f:OCH,q:2},
  mushuk:{g:[[-1.6,3.4],[1,4.2,3.6,6,5.4,8],[8.4,7.1,11.8,7.1,14.8,7.9],[16.6,5.8,19.2,4,21.8,3.2],[22.8,7.4,22.9,11.4,22.3,15.4],[21.8,21.4,16.6,25.4,10.1,25.4],[3.6,25.4,-1.6,21.6,-2.2,15.6],[-2.7,13,-2.6,11,-2.4,9],[-2.3,7.2,-2.1,5.2,-1.6,3.4]],
   r:[111,69,201],f:OCH,q:2},
  oy:{g:[[2.4,6.2],[5,3.6,8.2,2.2,12,2.2],[12.8,2.2,13.4,2.3,14,2.4],[10,5.4,8.6,9.4,9.6,13.4],[10.8,18.2,15.4,21.2,21,20.4],[18.6,24.6,14.4,26.8,9.8,26.6],[4.8,26.4,.4,23.2,-1.2,18.6],[-2,16.2,-2,13.8,-1.3,11.4],[-.7,9.4,.6,7.6,2.4,6.2]],
   c:[[2,14.8],[2.5,16.2,3.4,16.9,4.3,16.9],[4.7,16.9,5.1,16.8,5.5,16.6],[6.2,16.2,6.6,15.5,6.8,14.7]],r:[255,194,74],f:[43,27,61],q:2.1}};
 var NG=9,NC=16;
 function yoy(a,n){var o=[],i,k,p=a[0],s,t,u,A,B,C;
  for(i=1;i<a.length;i++){s=a[i];if(s.length<3)s=[p[0]+(s[0]-p[0])/3,p[1]+(s[1]-p[1])/3,p[0]+(s[0]-p[0])*2/3,p[1]+(s[1]-p[1])*2/3,s[0],s[1]];
   for(k=0;k<n;k++){t=k/n;u=1-t;A=3*u*u*t;B=3*u*t*t;C=t*t*t;o.push(u*u*u*p[0]+A*s[0]+B*s[2]+C*s[4],u*u*u*p[1]+A*s[1]+B*s[3]+C*s[5])}
   p=[s[4],s[5]]}
  return o.concat(p)}
 /* mushuk ko'zoynagi: chap halqa, ko'prik, o'ng halqa bitta chiziqda */
 function halqa(){var o=[],k,t;
  for(k=0;k<20;k++){t=-.35-k/20*6.1;o.push(4.1+4*Math.cos(t),14.9+3.9*Math.sin(t))}
  for(k=0;k<8;k++){t=k/8;o.push(7.9+4.5*t,13.6-4*t*(1-t)*1.3)}
  for(k=0;k<=20;k++){t=Math.PI+.35+k/20*6.1;o.push(16.2+4*Math.cos(t),14.7+3.9*Math.sin(t))}
  return o}
 /* holat: gavda nuqtalari, chiziq nuqtalari, so'ng gavda rangi, chiziq rangi, qalinlik */
 var H={},nom;for(nom in S)H[nom]=yoy(S[nom].g,NG).slice(0,-2).concat(S[nom].c?yoy(S[nom].c,NC):halqa(),S[nom].r,S[nom].f,S[nom].q);
 var G=NG*16,J=H.oy.length,E=J-7;
 function yangi(){return{p:H.xatchop.slice(),v:H.xatchop.map(function(){return 0}),n:H.xatchop,e:H.xatchop,t:9}}
 function mol(s,nom){s.e=s.n;s.n=H[nom];s.t=0}
 /* Har nuqta o'z prujinasida: pastdagilari sal kechikadi, shu bois shakl suyuqdek oqadi va yarim yo'lda bosilsa ham sakramaydi */
 function yur(s,d){var m=Math.ceil(d*240),h=d/m,i,k,n,w,z;
  for(k=0;k<m;k++){s.t+=h;
   for(i=0;i<J;i++){z=i<G?.11*Math.abs(Math.sin((i>>1)*Math.PI/(G/2))):i<E?.05:.04;n=s.t>z?s.n[i]:s.e[i];w=i<E?12.5:11;
    s.v[i]+=(w*w*(n-s.p[i])-2*(i<E?.66:1)*w*s.v[i])*h;s.p[i]+=s.v[i]*h}}}
 function tinch(s){for(var i=0;i<J;i++)if(Math.abs(s.p[i]-s.n[i])>.04||Math.abs(s.v[i])>.4)return false;return s.t>.3}
 /* tez oqayotganda burchaklar eriydi, sekinlashganda yana o'tkirlashadi */
 function chiz(s){var i,k,x,y,j,T=0,o=[],c=[],r,n=G/2;
  for(i=0;i<G;i++)T+=Math.abs(s.v[i]);r=Math.min(.85,T/G/42);
  for(i=0;i<n;i++){x=y=0;for(k=-4;k<=4;k++){j=(i+k+n)%n*2;x+=s.p[j];y+=s.p[j+1]}
   o.push((s.p[2*i]*(1-r)+x/9*r).toFixed(2)+' '+(s.p[2*i+1]*(1-r)+y/9*r).toFixed(2))}
  for(i=G;i<E;i+=2)c.push(s.p[i].toFixed(2)+' '+s.p[i+1].toFixed(2));
  return{g:'M'+o.join('L')+'Z',c:'M'+c.join('L'),r:rgb(E),f:rgb(E+3),q:Math.max(0,s.p[J-1]).toFixed(2)};
  function rgb(e){return'rgb('+[0,1,2].map(function(k){return Math.max(0,Math.min(255,Math.round(s.p[e+k])))})+')'}}
 var a=document.querySelector('.brand'),g=a&&a.querySelector('svg'),y=g&&g.querySelector('path');
 if(y&&window.requestAnimationFrame&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)){
  var asl=y.getAttribute('d'),rang=y.style.fill,navbat=['kitob','mushuk','oy'],son=0,s=yangi(),id=0,oxir=0,c=null;
  var qadam=function(n){var d=Math.min(.04,Math.max(.001,(n-oxir)/1000)),z;oxir=n;yur(s,d);
   if(s.n!==H.xatchop){if(s.t>1.75)mol(s,'xatchop')}
   else if(tinch(s)){id=0;s=yangi();y.setAttribute('d',asl);y.style.fill=rang;if(c)c.style.display='none';return}
   z=chiz(s);y.setAttribute('d',z.g);y.style.fill=z.r;c.setAttribute('d',z.c);c.style.stroke=z.f;c.style.strokeWidth=z.q;
   id=requestAnimationFrame(qadam)};
  var oyna=function(){
   if(!c){c=document.createElementNS('http://www.w3.org/2000/svg','path');c.setAttribute('style','fill:none;stroke-linecap:round;stroke-linejoin:round');g.appendChild(c);g.style.overflow='visible'}
   c.style.display='';mol(s,navbat[son++%3]);if(!id){oxir=performance.now();id=requestAnimationFrame(qadam)}};
  a.addEventListener('click',oyna);
  /* birinchi marta: sarlavha ko'zga ko'ringanda */
  var bir=function(){setTimeout(function(){if(!son)oyna()},700)};
  if(window.IntersectionObserver){var k=new IntersectionObserver(function(l){if(l[l.length-1].isIntersecting){k.disconnect();bir()}});k.observe(a)}else bir()}
 return{yangi:yangi,mol:mol,yur:yur,chiz:chiz}})();
