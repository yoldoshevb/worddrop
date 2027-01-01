/* Sarlavhadagi xatcho'p suyuq: kitobga, mushukka yoki oyga oqib o'tadi, bir oz turadi va yana xatcho'pga qaytadi.
   Sayt ochilganda bir marta, keyin har bosilganda (har safar navbatdagi shakl). Oradagi vaqtda hech narsa ishlamaydi.
   Tezlik, qaysi tomoni oldin yurishi, og'ishi va turish vaqti har safar tasodifiy, lekin oxiri doim aynan xatcho'p. */
var SUYUQ=(function(){
 /* Bo'laklar: g gavda (8 bo'g'in), o va u ikki och bo'lak (4 bo'g'indan), d to'rtta mayda chiziq (1 bo'g'indan).
    Bo'g'in: [x,y] to'g'ri, [x1,y1,x2,y2,x,y] egri, [cx,cy,r,burchak1,burchak2] aylana yoyi. Hamma shaklda son va tartib bir xil, shuning uchun nuqtalar chalkashmaydi.
    r gavda rangi, k mayda chiziq rangi, q qalinliklar: gavda, och bo'lak, to'rt chiziq */
 var NG=14,NO=12,ND=12,OG=[226,59,78],TQ=[43,27,61];
 function nuq(x,y,n){for(var a=[[x,y]];n--;)a.push([x,y]);return a}
 function lin(cx,cy,r){return[[cx-r*.7071,cy-r*.7071],[cx,cy,r,225,315],[cx,cy,r,315,405],[cx,cy,r,45,135],[cx,cy,r,135,225]]}
 function uch(cx,cy,r){var z=r*.24;return[[cx,cy-r],[cx+z,cy-z*1.6,cx+z*1.6,cy-z,cx+r*.86,cy],[cx+z*1.6,cy+z,cx+z,cy+z*1.6,cx,cy+r],[cx-z,cy+z*1.6,cx-z*1.6,cy+z,cx-r*.86,cy],[cx-z*1.6,cy-z,cx-z,cy-z*1.6,cx,cy-r]]}
 var S={
  xatchop:{g:[[2,2],[10,2],[18,2],[18,14.5],[18,27],[10,20],[2,27],[2,14.5],[2,2]],o:nuq(10,13,4),u:nuq(10,13,4),d:[nuq(10,13,1),nuq(10,13,1),nuq(10,13,1),nuq(10,13,1)],r:OG,k:TQ,q:[3,0,0,0,0,0]},
  kitob:{g:[[-5,8.6],[0,7.6,6,8.4,10,10],[14,8.4,20,7.6,25,8.6],[25.1,16.6],[25,24.6],[20,23.8,14.4,24.2,10,26.4],[5.6,24.2,0,23.8,-5,24.6],[-5.1,16.6],[-5,8.6]],
   o:[[-1.5,5.7],[2.8,4.3,7.7,5.2,10,8.6],[10,22.6],[7.5,19.8,2.8,19,-1.5,20.3],[-1.5,5.7]],u:[[10,8.6],[12.3,5.2,17.2,4.3,21.5,5.7],[21.5,20.3],[17.2,19,12.5,19.8,10,22.6],[10,8.6]],
   d:[[[1.3,9.9],[3.4,9.3,5.5,9.8,7.2,11.1]],[[1.3,14.2],[3.4,13.6,5.5,14.1,7.2,15.4]],[[12.8,11.1],[14.5,9.8,16.6,9.3,18.7,9.9]],[[12.8,15.4],[13.9,14.5,15,14,16.3,13.9]]],r:OG,k:[142,123,214],q:[2.5,1.8,1.5,1.5,1.5,1.5]},
  mushuk:{g:[[-1.2,2.8],[2.6,3.6,5,7.6,10,7.6],[15,7.6,17.4,3.6,21.2,2.8],[22.6,6.6,23.4,11,23,15.2],[22.7,18.4,21.2,21.2,18.6,23.1],[16.2,24.9,13.2,25.7,10,25.7],[6.8,25.7,3.8,24.9,1.4,23.1],[-1.2,21.2,-2.7,18.4,-3,15.2],[-3.4,11,-2.6,6.6,-1.2,2.8]],
   o:lin(4.5,14.9,4.3),u:lin(15.5,14.9,4.3),
   d:[[[5.3,14.7],[5.3,15.5]],[[14.7,14.7],[14.7,15.5]],[[8.8,14.3],[9.5,13.6,10.5,13.6,11.2,14.3]],[[7.5,20.5],[8.3,22.9,11.7,22.9,12.5,20.5]]],r:[142,123,214],k:TQ,q:[2.5,1.7,2.8,2.8,1.7,1.5]},
  oy:{g:[[-2.23,12.53],[9,15,11.5,192.4,236.9],[9,15,11.5,236.9,281.3],[17,10,8.5,227.5,148],[17,10,8.5,148,68.4],[9,15,11.5,14.7,59.1],[9,15,11.5,59.1,103.6],[9,15,11.5,103.6,148],[9,15,11.5,148,192.4]],
   o:uch(18.4,8.6,4.7),u:uch(23,14.5,2.9),
   d:[[[.1,14],[.6,16,3,16.3,3.9,14.6]],[[5.3,16.7],[5.7,18.5,7.7,18.8,8.5,17.3]],[[2.9,20.1],[3.2,21.7,5.2,22.1,6.2,20.8]],nuq(5,20,1)],r:[255,194,74],k:TQ,q:[2.5,1.3,1.5,1.5,1.4,0]}};
 /* bo'g'inlarni teng oraliqli nuqtalarga ajratadi */
 function yoy(a,n){var o=[],p=a[0],i,k,s,m,t,u,z,L,j,w;
  for(i=1;i<a.length;i++){s=a[i];z=[];L=[0];
   for(k=0;k<=40;k++){t=k/40;u=1-t;
    if(s.length===5){w=(s[3]+(s[4]-s[3])*t)*Math.PI/180;z.push([s[0]+s[2]*Math.cos(w),s[1]+s[2]*Math.sin(w)])}
    else if(s.length===2)z.push([p[0]+(s[0]-p[0])*t,p[1]+(s[1]-p[1])*t]);
    else z.push([0,1].map(function(c){return u*u*u*p[c]+3*u*u*t*s[c]+3*u*t*t*s[2+c]+t*t*t*s[4+c]}));
    if(k)L.push(L[k-1]+Math.hypot(z[k][0]-z[k-1][0],z[k][1]-z[k-1][1]))}
   for(k=0,j=0;k<n;k++){m=L[40]*k/n;while(j<39&&L[j+1]<m)j++;w=L[j+1]>L[j]?(m-L[j])/(L[j+1]-L[j]):0;o.push(z[j][0]+(z[j+1][0]-z[j][0])*w,z[j][1]+(z[j+1][1]-z[j][1])*w)}
   p=z[40]}
  return o.concat(p)}
 /* holat bitta uzun qator: gavda, ikki och bo'lak, to'rt chiziq, so'ng rang va qalinliklar */
 var H={},B=[],nom;
 for(nom in S)(function(s){var q=yoy(s.g,NG).slice(0,-2);B=[0,q.length];
  [s.o,s.u].forEach(function(a){q=q.concat(yoy(a,NO).slice(0,-2));B.push(q.length)});
  s.d.forEach(function(a){q=q.concat(yoy(a,ND));B.push(q.length)});
  H[nom]=q.concat(s.r,s.k,s.q)})(S[nom]);
 var E=B[7],J=H.oy.length,n0=NG*8;
 /* w tezlik, z so'nish, l kechikish: har o'tishda yangidan tanlanadi */
 function yangi(r){var s={r:r||Math.random,p:H.xatchop.slice(),v:[],w:[],z:[],l:[],n:H.xatchop,e:H.xatchop,t:9,uy:1,
   /* butun shaklning jele tebranishi: cho'zilish, og'ish, yon egilish */ c:0,vc:0,a:0,va:0,y:0,vy:0,f:13},i;
  for(i=0;i<J;i++){s.v.push(0);s.w.push(15);s.z.push(.6);s.l.push(0)}return s}
 function or(s,a,b){return a+(b-a)*s.r()}
 function mol(s,nom){var b=or(s,0,6.283),w=or(s,16.5,20.5),z=or(s,.5,.6),f1=or(s,0,6.283),f2=or(s,0,6.283),i,j,u,x,y,uy=nom==='xatchop',k=s.r()<.5?-1:1;
  s.e=s.n;s.n=H[nom];s.t=0;s.uy=uy;s.h=or(s,1.05,1.55);s.q=[or(s,.42,.56),or(s,.8,.98)];
  for(i=0;i<J;i++){
   if(i<B[1]){j=i>>1;u=j/n0*6.283;x=s.n[2*j]-10;y=s.n[2*j+1]-15;
    s.w[i]=w*(1+.1*Math.sin(u*2+f1)+.05*Math.sin(u*3+f2));s.z[i]=z;
    s.l[i]=.075*(1-(x*Math.cos(b)+y*Math.sin(b))/17)/2}
   else if(i<E){for(j=2;i>=B[j];)j++;s.w[i]=w*(uy?1.25:1.02);s.z[i]=uy?.9:.58;s.l[i]=uy?0:(j<4?.03+.015*(j-2):.07+.025*(j-4))}
   else{s.w[i]=w*(uy&&i>E+6?1.9:.95);s.z[i]=1;s.l[i]=uy?0:i>E+7?.07:.01}}
  s.f=or(s,14,17.5);s.vc+=(s.r()<.35?-1:1)*or(s,2.1,3.1);s.va+=k*or(s,1.5,2.7);s.vy+=k*or(s,-1.6,1.6)}
 /* Har nuqta o'z prujinasida: bir tomoni oldin ketadi, qolgani ergashadi. Yarim yo'lda bosilsa ham joriy joyidan davom etadi */
 function yur(s,d){var m=Math.ceil(d*240),h=d/m,i,k,n,w,f;
  for(k=0;k<m;k++){s.t+=h;
   if(!s.uy&&s.q.length&&s.t>s.q[0]){s.q.shift();s.va+=(s.r()<.5?-1:1)*or(s,.5,1.1);s.vc+=(s.r()<.5?-1:1)*or(s,.4,.9)}
   for(i=0;i<J;i++){n=s.t>s.l[i]?s.n[i]:s.e[i];w=s.w[i];s.v[i]+=(w*w*(n-s.p[i])-2*s.z[i]*w*s.v[i])*h;s.p[i]+=s.v[i]*h}
   f=s.f;s.vc+=(-f*f*s.c-.5*f*s.vc)*h;s.c+=s.vc*h;f*=.82;s.va+=(-f*f*s.a-.46*f*s.va)*h;s.a+=s.va*h;f*=1.15;s.vy+=(-f*f*s.y-.5*f*s.vy)*h;s.y+=s.vy*h}}
 function tinch(s){if(s.t<.3||Math.abs(s.c)+Math.abs(s.a)+Math.abs(s.y)>.004||Math.abs(s.vc)+Math.abs(s.va)+Math.abs(s.vy)>.06)return false;
  for(var i=0;i<J;i++)if(Math.abs(s.p[i]-s.n[i])>.04||Math.abs(s.v[i])>.4)return false;return true}
 /* tez oqayotganda burchaklar eriydi, sekinlashganda yana o'tkirlashadi */
 function chiz(s){var i,k,x,y,j,T=0,o=[],l=[],r,X=Math.exp(-s.c),Y=1/X,co=Math.cos(s.a),si=Math.sin(s.a),W=7;
  function nq(x,y){x=(x-10)*X;y=(y-15)*Y;x-=y*s.y;return(10+x*co-y*si).toFixed(2)+' '+(15+x*si+y*co).toFixed(2)}
  for(i=0;i<B[1];i++)T+=Math.abs(s.v[i]);r=Math.max(0,Math.min(.8,T/B[1]/48-.03));
  for(i=0;i<n0;i++){x=y=0;if(r)for(k=-W;k<=W;k++){j=(i+k+n0)%n0*2;x+=s.p[j];y+=s.p[j+1]}
   o.push(nq(s.p[2*i]*(1-r)+x/(2*W+1)*r,s.p[2*i+1]*(1-r)+y/(2*W+1)*r))}
  for(k=1;k<7;k++){x=[];for(i=B[k];i<B[k+1];i+=2)x.push(nq(s.p[i],s.p[i+1]));l.push('M'+x.join('L')+(k<3?'Z':''))}
  function rgb(e){return'rgb('+[0,1,2].map(function(k){return Math.max(0,Math.min(255,Math.round(s.p[e+k])))})+')'}
  return{g:'M'+o.join('L')+'Z',l:l,r:rgb(E),k:rgb(E+3),q:s.p.slice(E+6).map(function(v){return Math.max(0,v).toFixed(2)})}}
 var a=document.querySelector('.brand'),g=a&&a.querySelector('svg'),y=g&&g.querySelector('path');
 if(y&&window.requestAnimationFrame&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)){
  var asl=y.getAttribute('d'),rang=y.style.fill,navbat=['kitob','mushuk','oy'],son=0,s=yangi(),id=0,oxir=0,c=null;
  var qadam=function(n){var d=Math.min(.25,Math.max(.001,(n-oxir)/1000)),z;oxir=n;yur(s,d);
   if(!s.uy){if(s.t>s.h)mol(s,'xatchop')}
   else if(tinch(s)){id=0;s=yangi();y.setAttribute('d',asl);y.style.fill=rang;y.style.strokeWidth='';c.forEach(function(b){b.style.display='none'});return}
   z=chiz(s);y.setAttribute('d',z.g);y.style.fill=z.r;y.style.strokeWidth=z.q[0];
   c.forEach(function(b,i){b.setAttribute('d',z.l[i]);b.style.strokeWidth=z.q[i<2?1:i];if(i>1)b.style.stroke=z.k});
   id=requestAnimationFrame(qadam)};
  var oyna=function(){
   if(!c){c=[0,1,2,3,4,5].map(function(i){var b=document.createElementNS('http://www.w3.org/2000/svg','path');b.setAttribute('style',(i<2?'fill:#FFFBF2;stroke:var(--line)':'fill:none')+';stroke-linecap:round;stroke-linejoin:round');g.appendChild(b);return b});g.style.overflow='visible'}
   c.forEach(function(b){b.style.display=''});mol(s,navbat[son++%3]);if(!id){oxir=performance.now();id=requestAnimationFrame(qadam)}};
  a.addEventListener('click',oyna);
  /* birinchi marta: sarlavha ko'zga ko'ringanda */
  var bir=function(){setTimeout(function(){if(!son)oyna()},600)};
  if(window.IntersectionObserver){var k=new IntersectionObserver(function(l){if(l[l.length-1].isIntersecting){k.disconnect();bir()}});k.observe(a)}else bir()}
 return{yangi:yangi,mol:mol,yur:yur,chiz:chiz}})();
