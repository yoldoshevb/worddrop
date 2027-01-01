/* Sarlavhadagi xatcho'p suyuq va suyaksiz: shakli o'sha, chizig'i to'lqinlanib turadi, bosilsa jeledek siltanadi.
   Ko'rinmasa, varaq yashirin bo'lsa yoki harakat kamaytirilgan bo'lsa ishlamaydi. */
var SUYUQ=(function(){
 /* tinch holatdagi xatcho'p: burchaklari yumshatilgan, chizig'i mayda nuqtalarga bo'lingan */
 var B=[[2,2,3],[18,2,3],[18,27,1.5],[10,20,2.4],[2,27,1.5]],P=[];
 B.forEach(function(b,i){var a=B[(i+4)%5],c=B[(i+1)%5],u=yon(b,a,b[2]),v=yon(b,c,b[2]),w=yon(c,b,c[2]),k,n;
  for(k=0;k<=4;k++){n=k/4;P.push([(1-n)*(1-n)*u[0]+2*n*(1-n)*b[0]+n*n*v[0],(1-n)*(1-n)*u[1]+2*n*(1-n)*b[1]+n*n*v[1]])}
  n=Math.max(2,Math.round(Math.hypot(w[0]-v[0],w[1]-v[1])/3));for(k=1;k<n;k++)P.push([v[0]+(w[0]-v[0])*k/n,v[1]+(w[1]-v[1])*k/n])});
 function yon(b,a,r){var l=Math.hypot(a[0]-b[0],a[1]-b[1]);return[b[0]+(a[0]-b[0])*r/l,b[1]+(a[1]-b[1])*r/l]}
 /* t soniya, q siltanish (+ yassilanadi, - cho'ziladi), e yon tomonga egilish */
 function yol(t,q,e){var cho=1+.045*Math.sin(t*2.1)-q*.2,en=1/Math.sqrt(cho);
  return'M'+P.map(function(p){var s=(p[1]-2)/25,x=p[0]-10,pu=1+.085*Math.sin(t*2.6-s*4.2)*(.35+s*.65),
   dx=(1.25*Math.sin(t*1.7-s*2.6)+.45*Math.sin(t*2.9-s*4.6+1))*(.18+s*.82)+e*s*s*3.4,
   dy=.75*s*Math.sin(t*2.3+x*.16)+.5*(1-s)*Math.sin(t*1.9+x*.2),m=Math.min(1,t);
   return(p[0]+m*(x*(en*pu-1)+dx)).toFixed(2)+' '+(p[1]+m*((p[1]-2)*(cho-1)+dy+q*1.6)).toFixed(2)}).join('L')+'Z'}
 var a=document.querySelector('.brand'),g=a&&a.querySelector('svg'),y=g&&g.querySelector('path');
 if(y&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&window.requestAnimationFrame){
  var t=0,oxir=0,q=0,vq=0,e=0,ve=0,kor=true,id=0;
  var qadam=function(n){id=requestAnimationFrame(qadam);if(n-oxir<30)return;
   var d=Math.min(.05,(n-oxir)/1000),k;oxir=n;t+=d;
   for(k=0;k<4;k++){vq+=(-210*q-7*vq)*d/4;q+=vq*d/4;ve+=(-120*e-5*ve)*d/4;e+=ve*d/4}
   y.setAttribute('d',yol(t,q,e))};
  var yur=function(){var h=kor&&!document.hidden;if(h&&!id){oxir=performance.now();id=requestAnimationFrame(qadam)}else if(!h&&id){cancelAnimationFrame(id);id=0}};
  g.style.overflow='visible';
  a.addEventListener('pointerdown',function(z){var r=g.getBoundingClientRect();vq+=11;ve+=z.clientX<r.left+r.width/2?9:-9});
  document.addEventListener('visibilitychange',yur);
  if(window.IntersectionObserver)new IntersectionObserver(function(l){kor=l[l.length-1].isIntersecting;yur()}).observe(a);
  yur()}
 return{yol:yol}})();
