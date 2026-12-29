/* Kitob ichidagi hamroh: maslahatchi mushukning o'zi, shu kitob davriga kiyingan.
   O'quvchi matnni surganda mushuk yo'lakda yuradi, orqaga qaytsa buriladi, 5 soniya to'xtasa sekin o'tirib qarab turadi.
   Panja yerga tekkan joyidan siljimaydi: har oyoqning yerdagi o'rni eslab qolinadi, qadam keyingi o'ringa tashlanadi.
   Mavzuda: yol:{gait:'mushuk',libos:{ch,cf,nk,cn,cb,cs,cw,L,yeng}}. Birliklar mushuk chizmasiniki, k bilan pikselga o'tadi. */
function hamroh(el,o,x0,put){
 var K0=o.k||.31,D=.62,f=[0,1,2,3].map(function(i){return{p:0,a:0,n:0,s:0}}),ph=.25,sp=0,tn=-1,scr=performance.now(),sy=null,Y,Q={m:0,q:1,a:[],f:[]};
 function uy(){for(var i=0;i<4;i++){f[i].p=W.x+W.d*FT[i][0];f[i].s=0;f[i].n=Math.floor(.25-FT[i][1]);Q.f[i]=[0,0,1,.5,0]}sp=0;ph=.25;Q.m=0}
 function joy(){put(W.x*K0)}
 /* tana sp tezlikda yuradi, qadamlar soni tezlikka qarab o'zgaradi */
 function qadam(dt,rem){var L=46+Math.min(46,sp*.27),hz=Math.max(sp/L,sp>0?.95:1.7),i,d=W.d,tinch=1;ph+=hz*dt;W.t=ph*W.T;
  for(i=0;i<4;i++){var e=f[i],c=ph-FT[i][1],n=Math.floor(c),b=c-n,h=FT[i][0],u=b/(1-D),off;
   if(n!==e.n){e.n=n;if(sp>0||Math.abs((e.p-W.x)*d-h)>1){e.s=1;e.a=e.p}}
   if(e.s){var to=W.x+d*(Math.min(rem,sp*Math.max(0,1-D/2-b)/hz)+h);if(u>=1){e.s=0;e.p=to}else{var q=u*u*(3-2*u),k=Math.abs(to-e.a);e.p=e.a+(to-e.a)*q;Q.f[i]=[(e.p-W.x)*d-h,-Math.sin(Math.PI*Math.min(1,u*1.05))*Math.min(13,k*.3+Math.min(3,k)),0,u,Math.min(1,k/30)];tinch=0;continue}}
   off=(e.p-W.x)*d-h;if(Math.abs(off)>1)tinch=0;Q.f[i]=[off,0,1,Math.max(0,Math.min(1,.5-off/(L*D))),0]}
  return tinch}
 Y=YH={
  /* chizmani ulash: sahifa qayta bog'lansa ham mushuk joyida qoladi */
  ula:function(){els=[].map.call(el.querySelectorAll('.kat'),function(g){var r={g:g};[].forEach.call(g.querySelectorAll('[data-p]'),function(e){r[e.getAttribute('data-p')]=e});return r});if(io)io.disconnect();io=null;seenK=1;KI.kitob=o.libos||{};CL.kitob=KI.kitob.L||14;dress('kitob');if(KI.kitob.yeng)els.forEach(function(e){if(e.y3)e.y3.setAttribute('fill',KI.kitob.yeng);['y1','y1c'].forEach(function(k){e[k]=e.g.querySelector('[data-p='+k+']')})});doz=0;lastIn=performance.now();
   if(window.IntersectionObserver){io=new IntersectionObserver(function(r){seenK=r[r.length-1].isIntersecting;if(seenK)go()});io.observe(el.querySelector('svg'))}face('idle',1);go()},
  /* darhol joyiga qo'yish: ochilganda, ekran o'lchami o'zgarganda */
  qoy:function(x){var d=W.d;sit0();C.kb=null;W.x=x/K0;W.d=YH&&YH.bor?d:1;Y.bor=1;Y.tx=W.x;tn=-1;W.H=Q;uy();sy=window.pageYOffset;scr=performance.now();joy();paint()},
  /* o'quvchi surdi */
  bor2:function(x){var y=window.pageYOffset;Y.tx=x/K0;if(y===sy)return;sy=y;if(RM||!seenK){Y.qoy(x);return}scr=performance.now();wake()},
  kadr:function(dt,now){Q.q=1-Math.exp(-dt/.045);
   if(ac||act.length){var was=ac&&ac.k;W.H=Q;move(dt*.74);if(!ac&&was==='up')uy();if(!ac&&was==='sit'){face('idle');blink(1)}joy();return}
   var g=Y.tx-W.x,d=W.d,rem;
   if(!W.on){if(now-scr<4800&&Math.abs(g)>5){uy();act=[{k:'up',d:d}];face('idle');tg.gx=d*4}return}
   if(tn>=0){tn+=dt/.42;if(tn>=.5&&W.d===Y.d0){W.d=-W.d;uy();face('idle');tg.gx=W.d*4}W.q=Math.abs(Math.cos(Math.PI*Math.min(1,tn)));if(tn>=1){tn=-1;W.q=null}Q.m+=(0-Q.m)*Math.min(1,dt*8);joy();return}
   rem=(g-d*12)*d;
   if(rem<-22&&sp<20){tn=0;Y.d0=d;return}
   rem=Math.max(0,rem);
   var v=rem<1?0:Math.max(24,Math.min(Math.sqrt(2*230*rem),76+Math.min(230,rem*.55)));sp+=Math.max(-900*dt,Math.min(300*dt,v-sp));if(rem<1)sp=0;
   var s=Math.min(rem,sp*dt);W.x+=d*s;Q.m+=(Math.min(1,sp/46)-Q.m)*Math.min(1,dt*9);
   if(qadam(dt,rem-s)&&!sp){Q.m*=.8;if(now-scr>5000){act=[{k:'sit'}];tg.gx=0}}
   joy()},
  ochir:function(){if(YH===Y){YH=null;sit0();els=[];if(io)io.disconnect();io=null}},
  t:function(){return{x:W.x,on:W.on,d:W.d,sp:sp,fold:W.fold,f:f,tx:Y.tx,tn:tn,k:K0}}};
 W.d=1;Y.ula();Y.qoy(x0);return Y}
