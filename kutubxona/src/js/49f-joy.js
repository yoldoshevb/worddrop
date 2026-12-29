/* Hamma kitobning umumiy tuzilishi: ESHIK va uning ortidagi JOY.
   Bob tugagach eshik ochiladi, ichkariga kiriladi va shu bobning so'zlari o'sha joyda bittalab ochiladi.
   Avvalgi boblarniki orqada ochilib turadi, shuning uchun joy bobma-bob to'lib boradi. Kitob faqat o'z devori, eshigi, joyi va buyumini beradi. */
(function(){var z=CZ,p=z.p,c=z.c,r=z.r,l=z.l,g=z.g,n1=z.n1,v=z.v,R=z.R,O=z.O,D=z.D,L=z.L,TI='#D9A441',TE='#6B6478',TUN='#1B1440';
/* teshik shakli: chap tepa burchagi (0,0) */
function sh(t,w,h){var a=w/2;return t==='ark'?'M0 '+h+'V'+a+'A'+a+' '+a+' 0 0 1 '+w+' '+a+'V'+h+'Z':t==='yoy'?'M0 '+h+'V'+n1(w*.2)+'Q'+a+' '+n1(-w*.16)+' '+w+' '+n1(w*.2)+'V'+h+'Z':t==='goth'?'M0 '+h+'V'+n1(w*.78)+'C0 '+n1(w*.4)+' '+n1(a*.6)+' '+n1(w*.12)+' '+a+' 0C'+n1(a*1.4)+' '+n1(w*.12)+' '+w+' '+n1(w*.4)+' '+w+' '+n1(w*.78)+'V'+h+'Z':t==='taqa'?'M'+n1(w*.06)+' '+h+'V'+n1(w*.78)+'C'+n1(-w*.05)+' '+n1(w*.62)+' '+n1(-w*.03)+' '+n1(w*.2)+' '+a+' 0C'+n1(w*1.03)+' '+n1(w*.2)+' '+n1(w*1.05)+' '+n1(w*.62)+' '+n1(w*.94)+' '+n1(w*.78)+'V'+h+'Z':R(0,0,w,h)}
/* ---- eshik tavaqalari: w x h to'rtburchakka chiziladi, shaklni mexanizm kesadi. n = ikki tavaqa bo'lsa 1 (tutqich o'ng chetda) ---- */
function halqa(x,y,f){return v(O(x,y,6.5),f||TI,{w:2.2,s:[-2,-2]})+l('M'+(x-7)+' '+(y+4)+'C'+(x-9)+' '+(y+20)+' '+(x+9)+' '+(y+20)+' '+(x+7)+' '+(y+4),null,5)+l('M'+(x-7)+' '+(y+4)+'C'+(x-9)+' '+(y+20)+' '+(x+9)+' '+(y+20)+' '+(x+7)+' '+(y+4),f||TI,2)}
function tugma(x,y,f){return v(R(x-7,y-13,14,34,4),f||TI,{w:2.2,s:[-2,-2]})+v(O(x,y,6,6),L(f||TI,.2),{w:2.2,s:[-2,-2]})+c(x,y+12,2.2,'#2B1B3D',0)+l('M'+x+' '+(y+12)+'v5',null,2)}
function yassi(x,y,w,h,f,ch){return r(x,y,w,h,D(f,.3),2.1)+v(R(x+4,y+4,w-8,h-8),ch||L(f,.07),{w:1.7,s:[-2.5,-2.5]})}
var EB={
 taxta:function(w,h,f,f2){var o=z.taxta(0,0,w,h,f,19,1,7),e=w-4;[h*.24,h*.78].forEach(function(y){o+=v('M-3 '+n1(y-6)+'H'+n1(e-18)+'C'+n1(e-12)+' '+n1(y-6)+' '+n1(e-10)+' '+n1(y-13)+' '+n1(e-4)+' '+n1(y-9)+'C'+n1(e+1)+' '+n1(y-4)+' '+n1(e+1)+' '+n1(y+4)+' '+n1(e-4)+' '+n1(y+9)+'C'+n1(e-10)+' '+n1(y+13)+' '+n1(e-12)+' '+n1(y+6)+' '+n1(e-18)+' '+n1(y+6)+'H-3Z',f2||TE,{w:2.4,s:[-1,-3]});for(var x=10;x<w-22;x+=22)o+=c(x,y,2.4,L(f2||TE,.5),1.4)});return o+halqa(w-17,h*.52,TI)},
 filen:function(w,h,f,f2){var o=r(0,0,w,h,f,0),a=w<74?1:2,m=w*.1,q=(w-m*(a+1))/a,i;for(i=0;i<a;i++){var x=m+i*(q+m);o+=yassi(x,h*.07,q,h*.38,f,f2)+yassi(x,h*.62,q,h*.31,f,f2)}return o+r(m,h*.5,w-2*m,h*.07,D(f,.1),1.6)+tugma(w-m*.5-6,h*.53)},
 oyna:function(w,h,f,f2){var m=w*.12,b=h*.58,W=w-2*m;return r(0,0,w,h,f,0)+v(R(m,h*.08,W,b),f2||'#CFE6EE',{w:2.4,s:[4,4],q:.14,y:0,i:p('M'+n1(m)+' '+n1(h*.5)+'L'+n1(m+W*.55)+' '+n1(h*.08)+'H'+n1(m+W*.8)+'L'+n1(m)+' '+n1(h*.62)+'Z','#fff',0,'opacity=".45"')})+yassi(m,h*.74,W,h*.19,f)+tugma(w-m*.5-2,h*.7)},
 romli:function(w,h,f,f2){var m=w*.11,W=w-2*m,b=h*.6,M='',i;for(i=1;i<2;i++)M+='M'+n1(m+W*i/2)+' '+n1(h*.07)+'v'+n1(b);for(i=1;i<4;i++)M+='M'+n1(m)+' '+n1(h*.07+b*i/4)+'h'+n1(W);return r(0,0,w,h,f,0)+v(R(m,h*.07,W,b),f2||'#CFE6EE',{w:2.3,s:[3.5,3.5],q:.14,y:0,i:p('M'+n1(m)+' '+n1(h*.5)+'L'+n1(m+W*.6)+' '+n1(h*.07)+'H'+n1(m+W*.9)+'L'+n1(m)+' '+n1(h*.66)+'Z','#fff',0,'opacity=".45"')})+l(M,null,5.4)+l(M,f,2.2)+yassi(m,h*.74,W,h*.19,f)+tugma(w-m*.5-2,h*.71)},
 temir:function(w,h,f,f2){var o=r(0,0,w,h,f,0),B='',y;for(y=9;y<h;y+=18)B+='M7 '+y+'h.01M'+(w-7)+' '+y+'h.01';for(y=9;y<w;y+=18)B+='M'+y+' 8h.01M'+y+' '+(h-8)+'h.01M'+y+' '+n1(h*.36)+'h.01M'+y+' '+n1(h*.68)+'h.01';return o+v(R(-3,h*.36-8,w+6,16),L(f,.1),{w:2.2,s:[0,-3]})+v(R(-3,h*.68-8,w+6,16),L(f,.1),{w:2.2,s:[0,-3]})+l(B,D(f,.6),5)+l(B,L(f,.55),2.6)+l('M'+n1(w*.3)+' '+n1(h*.14)+'l'+n1(w*.12)+' '+n1(h*.1)+'M'+n1(w*.6)+' '+n1(h*.5)+'l'+n1(w*.1)+' '+n1(h*.07),D(f,.25),1.6)+(f2===0?'':v(R(w-26,h*.5-13,18,34,3),TI,{w:2.3,s:[-2,-2]})+c(w-17,h*.5-3,3.2,'#2B1B3D',0)+l('M'+n1(w-17)+' '+n1(h*.5-2)+'v10',null,2.8))},
 shlyuz:function(w,h,f,f2){var a=w/2,y=h*.4;return r(0,0,w,h,f,0)+l('M8 8H'+(w-8)+'V'+(h-8)+'H8Z',D(f,.3),2)+v(O(a,y,w*.3),D(f,.12),{w:2.6})+v(O(a,y,w*.21),f2||'#BFE6E2',{w:2.4,s:[3,3],y:0,i:p('M'+n1(a-w*.2)+' '+n1(y+w*.1)+'L'+n1(a+w*.06)+' '+n1(y-w*.22)+'H'+n1(a+w*.16)+'L'+n1(a-w*.16)+' '+n1(y+w*.2)+'Z','#fff',0,'opacity=".6"')})+[0,45,90,135,180,225,270,315].map(function(t){return c(a+Math.cos(t*.01745)*w*.255,y+Math.sin(t*.01745)*w*.255,2.6,L(f,.5),1.5)}).join('')+l('M'+n1(a-20)+' '+n1(h*.74)+'H'+n1(a+20)+'M'+a+' '+n1(h*.74-20)+'v40',null,8)+l('M'+n1(a-20)+' '+n1(h*.74)+'H'+n1(a+20)+'M'+a+' '+n1(h*.74-20)+'v40','#E8574E',3.4)+l(O(a,h*.74,22),null,8)+l(O(a,h*.74,22),'#E8574E',3.4)+v(O(a,h*.74,6),'#E8574E',{w:2.2,s:[-2,-2]})},
 panj:function(w,h,f,f2){var n=Math.max(3,Math.round(w/17)),i,o='';for(i=0;i<=n;i++){var x=n1(4+(w-8)*i/n);o+=l('M'+x+' -4V'+(h+4),null,7.4)+l('M'+x+' -4V'+(h+4),f,3.4)+l('M'+n1(x-.8)+' 0V'+h,L(f,.5),1.1)}[h*.34,h*.66,h-7].forEach(function(y){o+=v(R(-3,y-4,w+6,9),f,{w:2.2,s:[0,-3]})});return o+(f2===0?'':v(R(w-32,h*.5-14,26,30,3),L(f,.1),{w:2.4})+c(w-19,h*.5-3,3.4,'#2B1B3D',0)+l('M'+n1(w-19)+' '+n1(h*.5-2)+'v9',null,2.8))},
 qafas:function(w,h,f){return EB.panj(w,h,f,0)},
 shoji:function(w,h,f,f2){var m=6,M='',i;for(i=1;i<3;i++)M+='M'+n1(w*i/3)+' 0V'+n1(h*.76);for(i=1;i<6;i++)M+='M0 '+n1(h*.76*i/6)+'H'+w;return r(0,0,w,h,f2||'#FBF4E2',0)+z.grad(0,0,w,h*.76,'#FFFDF4','#F3E6C8')+l(M,null,4.4)+l(M,f,1.9)+r(m,h*.78,w-2*m,h*.18,L(f,.12),2)+l('M'+m+' '+n1(h*.84)+'H'+(w-m)+'M'+m+' '+n1(h*.9)+'H'+(w-m),D(f,.2),1.4)+l('M3 0V'+h+'M'+(w-3)+' 0V'+h+'M0 3H'+w+'M0 '+n1(h*.77)+'H'+w+'M0 '+(h-3)+'H'+w,null,8)+l('M3 0V'+h+'M'+(w-3)+' 0V'+h+'M0 3H'+w+'M0 '+n1(h*.77)+'H'+w+'M0 '+(h-3)+'H'+w,f,4.4)+v(O(w-14,h*.5,5,8),D(f,.4),{w:1.8,s:[1,1]})},
 omb:function(w,h,f,f2){f2=f2||'#FFF6E6';var a=9;return z.taxta(0,0,w,h,f,17,1,3)+['M0 '+a/2+'H'+w,'M0 '+n1(h*.5)+'H'+w,'M0 '+(h-a/2)+'H'+w].map(function(d){return l(d,null,a+4.5,'stroke-linecap="butt"')+l(d,f2,a,'stroke-linecap="butt"')}).join('')+['M'+a+' '+a+'L'+(w-a)+' '+n1(h*.5-a),'M'+(w-a)+' '+n1(h*.5+a)+'L'+a+' '+(h-a)].map(function(d){return l(d,null,a+4)+l(d,f2,a-.5)}).join('')+l('M'+a/2+' 0V'+h+'M'+(w-a/2)+' 0V'+h,null,a+4.5)+l('M'+a/2+' 0V'+h+'M'+(w-a/2)+' 0V'+h,f2,a)+l('M'+(w-20)+' '+n1(h*.44)+'v'+n1(h*.12),null,6)+l('M'+(w-20)+' '+n1(h*.44)+'v'+n1(h*.12),TE,2.6)},
 naqsh:function(w,h,f,f2){f2=f2||L(f,.35);var o=r(0,0,w,h,f,0),y,q=w*.3;function ST(x,y,a){var d='',i;for(i=0;i<16;i++){var t=i*Math.PI/8,b=i%2?a*.62:a;d+=(i?'L':'M')+n1(x+Math.cos(t)*b)+' '+n1(y+Math.sin(t)*b)}return d+'Z'}
  for(y=h*.16;y<h;y+=h*.27)o+=v(R(w*.1,y-h*.115,w*.8,h*.23),D(f,.1),{w:2,s:[-2.5,-2.5]})+v(ST(w/2,y,q),f2,{w:2,s:[-2,-2]})+v(ST(w/2,y,q*.45),f,{w:1.6,s:[-1,-1]})+l('M'+n1(w*.1)+' '+n1(y-h*.115)+'l'+n1(w*.14)+' '+n1(h*.05)+'M'+n1(w*.9)+' '+n1(y-h*.115)+'l'+n1(-w*.14)+' '+n1(h*.05)+'M'+n1(w*.1)+' '+n1(y+h*.115)+'l'+n1(w*.14)+' '+n1(-h*.05)+'M'+n1(w*.9)+' '+n1(y+h*.115)+'l'+n1(-w*.14)+' '+n1(-h*.05),f2,1.8);return o+halqa(w-10,h*.5)},
 juft2:null,
 jalyuzi:function(w,h,f){var m=w*.1,o=r(0,0,w,h,f,0),y;o+=r(m,h*.05,w-2*m,h*.42,D(f,.42),2.2)+r(m,h*.53,w-2*m,h*.42,D(f,.42),2.2);for(y=h*.05+3;y<h*.95-6;y+=10){if(y>h*.44&&y<h*.53)continue;o+=v(R(m+1,y,w-2*m-2,7.5),L(f,.1),{w:1.4,s:[0,-2.2]})}return o+tugma(w-m*.5-1,h*.5)},
 parda:function(w,h,f,f2){var n=Math.max(3,Math.round(w/16)),i,o=r(0,0,w,h,f,0),d=w/n;for(i=0;i<n;i++){var x=i*d;o+=p('M'+n1(x+d*.55)+' 0C'+n1(x+d*.4)+' '+n1(h*.4)+' '+n1(x+d*.7)+' '+n1(h*.7)+' '+n1(x+d*.5)+' '+h+'H'+n1(x+d)+'C'+n1(x+d*1.1)+' '+n1(h*.7)+' '+n1(x+d*.9)+' '+n1(h*.4)+' '+n1(x+d)+' 0Z',D(f,.24),0)+l('M'+n1(x+d*.28)+' 0C'+n1(x+d*.2)+' '+n1(h*.4)+' '+n1(x+d*.4)+' '+n1(h*.7)+' '+n1(x+d*.25)+' '+h,L(f,.22),2.4)+(i?l('M'+n1(x)+' 0C'+n1(x-d*.1)+' '+n1(h*.4)+' '+n1(x+d*.1)+' '+n1(h*.7)+' '+n1(x)+' '+h,null,1.8):'')}return o+r(-3,h-16,w+6,7,f2||TI,1.9)+l('M-2 '+(h-7)+'H'+(w+2),f2||TI,3,'stroke-dasharray=".1 5"')},
 chodir:function(w,h,f,f2){var n=Math.max(2,Math.round(w/22)),i,o=r(0,0,w,h,f,0),d=w/n;for(i=0;i<n;i+=1)if(i%2)o+=r(i*d,0,d,h,f2||'#FFF6E6',0);for(i=0;i<n;i++)o+=p('M'+n1(i*d+d*.7)+' 0H'+n1(i*d+d)+'V'+h+'H'+n1(i*d+d*.6)+'Z','#1E0A28',0,'opacity=".13"')+(i?l('M'+n1(i*d)+' 0V'+h,null,1.8):'');return o}};
/* ---- eshik atrofidagi hoshiya: (0,0) teshikning chap tepasi ---- */
var RM={
 tosh:function(t,w,h,f){var o='',i,N=9,a=w/2,q=22,y0=t==='rect'?0:t==='ark'?a:t==='goth'?w*.78:w*.2,Y=h-y0,n=Math.max(3,Math.round(Y/29)),d=Y/n;
  if(t==='ark')for(i=0;i<N;i++){var A=Math.PI*(1-i/N),B=Math.PI*(1-(i+1)/N),K=i===4?q+7:q,F=function(b,e){return n1(a+(a+e)*Math.cos(b))+' '+n1(a-(a+e)*Math.sin(b))};o+=v('M'+F(A,0)+'A'+a+' '+a+' 0 0 1 '+F(B,0)+'L'+F(B,K)+'A'+(a+K)+' '+(a+K)+' 0 0 0 '+F(A,K)+'Z',i%2?f:L(f,.18),{w:2.3,s:[-2.5,-2.5]})}
  else if(t==='yoy')for(i=0;i<9;i++){var u0=i/9,u1=(i+1)/9,Q=function(u){return n1(u*w)+' '+n1((1-u)*(1-u)*w*.2-2*u*(1-u)*w*.16+u*u*w*.2)},T=function(u){return n1((u-.5)*(w+44)+a)+' '+n1((1-u)*(1-u)*w*.12-2*u*(1-u)*(w*.16+20)+u*u*w*.12-20)};o+=v('M'+Q(u0)+'L'+Q(u1)+'L'+T(u1)+'L'+T(u0)+'Z',i%2?f:L(f,.18),{w:2.3,s:[-2.5,-2.5]})}
  else if(t==='goth')o+=l(sh(t,w,h).replace('Z',''),null,44,'stroke-linecap="butt"')+l(sh(t,w,h).replace('Z',''),f,39,'stroke-linecap="butt"')+l(sh(t,w,h).replace('Z',''),D(f,.35),25,'stroke-linecap="butt"')+l(sh(t,w,h).replace('Z',''),L(f,.15),22,'stroke-linecap="butt"')+l(sh(t,w,h).replace('Z',''),null,8,'stroke-linecap="butt"');
  else o+=v(R(-26,-28,w+52,28),L(f,.12),{w:2.5,s:[0,-3]})+v('M'+(a-11)+' 0L'+(a-15)+' -33H'+(a+15)+'L'+(a+11)+' 0Z',f,{w:2.3,s:[-3,0]});
  for(i=0;i<n;i++){var x=i%2?18:q,y=y0+i*d;o+=v(R(-x,y,x,d),i%2?L(f,.18):f,{w:2.3,s:[-2.5,-2.5]})+v(R(w,y,x,d),i%2?L(f,.18):f,{w:2.3,s:[-2.5,-2.5]})}return o},
 kar:function(t,w,h,f){return v(R(-15,-15,15,h+15),f,{w:2.4,s:[-3,0],i:l('M-10 -10V'+h+'M-5 -4V'+h,D(f,.25),1.5)})+v(R(w,-15,15,h+15),f,{w:2.4,s:[-3,0],i:l('M'+(w+5)+' -4V'+h+'M'+(w+10)+' -10V'+h,D(f,.25),1.5)})+v(R(-15,-16,w+30,16),f,{w:2.4,s:[0,-3]})+v('M-26 -30L-20 -16H'+(w+20)+'L'+(w+26)+' -30Z',L(f,.12),{w:2.5,s:[0,-3]})+v(R(-18,h-16,19,16),L(f,.1),{w:2.3,s:[-2,-2]})+v(R(w-1,h-16,19,16),L(f,.1),{w:2.3,s:[-2,-2]})},
 ust:function(t,w,h,f,f2){var o='';[-27,w+3].forEach(function(x){o+=v(R(x,-6,24,h+6),f,{w:2.5,s:[-5,0],i:l('M'+(x+6)+' 6V'+(h-14)+'M'+(x+12)+' 6V'+(h-14)+'M'+(x+18)+' 6V'+(h-14),D(f,.2),1.7)})+v('M'+(x-4)+' -12H'+(x+28)+'L'+(x+24)+' -1H'+x+'Z',L(f,.15),{w:2.3,s:[0,-2.5]})+v(R(x-4,h-13,32,13),L(f,.1),{w:2.3,s:[0,-3]})});
  return o+v(R(-36,-32,w+72,21),f,{w:2.5,s:[0,-4]})+v('M-42 -32L'+w/2+' -72L'+(w+42)+' -32Z',L(f,.1),{w:2.7,i:v('M-18 -37L'+w/2+' -62L'+(w+18)+' -37Z',f2||D(f,.12),{w:1.8,s:[3,3],y:0})})},
 temir:function(t,w,h,f){var o=v('M-16 '+h+'V-16H'+(w+16)+'V'+h+'H'+w+'V0H0V'+h+'Z',f,{w:2.6}),B='',y;for(y=0;y<h;y+=22)B+='M-8 '+(y+8)+'h.01M'+(w+8)+' '+(y+8)+'h.01';for(y=8;y<w;y+=22)B+='M'+y+' -8h.01';return o+l(B,D(f,.6),5.4)+l(B,L(f,.5),2.8)},
 yogoch:function(t,w,h,f){return v(R(-17,-6,17,h+6),f,{w:2.6,i:l('M-12 6q3 60 -1 130M-6 10q-3 70 1 160',D(f,.3),1.5)})+v(R(w,-6,17,h+6),f,{w:2.6,i:l('M'+(w+5)+' 6q3 60 -1 130M'+(w+11)+' 10q-3 70 1 160',D(f,.3),1.5)})+v(R(-28,-24,w+56,20,2),L(f,.08),{w:2.7,s:[0,-4],i:l('M-20 -14q60 -4 120 0',D(f,.3),1.5)})},
 gisht:function(t,w,h,f){var o='',i,a=w/2,N=15;if(t==='ark')for(i=0;i<N;i++){var A=Math.PI*(1-i/N),B=Math.PI*(1-(i+1)/N),F=function(b,e){return n1(a+(a+e)*Math.cos(b))+' '+n1(a-(a+e)*Math.sin(b))};o+=v('M'+F(A,0)+'L'+F(B,0)+'L'+F(B,17)+'L'+F(A,17)+'Z',i%3===1?L(f,.2):f,{w:1.9,s:[-2,-2]})}else o+=v(R(-10,-18,w+20,18),f,{w:2.3,i:l(z.rep(w+20,12,function(x){return'M'+n1(x-4)+' -18V0'}),D(f,.4),1.6)});return o},
 yoq:function(){return''}};
/* shakl bo'yicha qirqilgan tavaqa(lar) */
function tav(S,E,w,h){var F=typeof E.t==='function'?E.t:EB[E.t],T=sh(S.t,w,h),q=E.j,W=q?w/2:w,A,tn='<rect class="jtn" x="-9" y="-9" width="'+(w+18)+'" height="'+(h+18)+'" fill="'+TUN+'" stroke="none"/>';
 function one(x,m){var s=F(W,h,E.f,E.f2,m||0),in1=m?g(w,0,'<g transform="scale(-1 1)">'+s+'</g>'):s,cl=z.kes(q?R(x,-2,W,h+4):R(-3,-3,w+6,h+6),z.kes(T,in1+tn)+p(T,null,3.2));return cl+(q&&!E.y?l('M'+W+' '+(S.t==='rect'?0:S.t==='ark'?1:4)+'V'+h,null,2.8):'')}
 function box(x,s,cl){return '<div class="jt '+cl+'" style="left:'+n1((180-w/2+x)/3.6)+'%;top:'+n1((S.y-h)/4.4)+'%;width:'+n1(W/3.6)+'%;height:'+n1(h/4.4)+'%"><svg viewBox="'+x+' 0 '+W+' '+h+'" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg></div>'}
 A='j'+(E.o||'och');return q?box(0,one(0),'jta '+A)+box(W,one(W,1),'jtb '+A):box(0,one(0),'jta '+A)}
/* kichik eshik: tepadagi lenta uchun */
function mini(x,y,S,E,f){var w=S.t==='rect'?25:27,h=44,T=sh(S.t,w,h),W=sh(S.t,w+10,h+5);return g(x-w/2,y-h,g(-5,-5,v(W,f,{w:2.3,s:[-2,-2]}))+v(T,E.f,{w:2,s:[-2.5,-2]})+(E.j?l('M'+w/2+' 3V'+h,null,1.8):l('M'+n1(w*.32)+' 4V'+h+'M'+n1(w*.66)+' 4V'+h,D(E.f,.45),1.4))+c(E.j?w/2+4:w-6,h*.55,2.3,TI,1.4))}
/* so'z joylari: orqadan oldinga */
function joylar(a){return a.slice().sort(function(m,n){return m[1]-n[1]})}
var CSS='.gs{cursor:pointer}.dn .gs{cursor:auto}.jg,.jw,.ji{position:absolute;inset:0}.jg{transform-origin:0 0;transform:translate(25%,31.800%) scale(.5)}.jw{transform-origin:50% 60%}.jw>svg,.jg>svg{position:absolute;inset:0}.ji{pointer-events:none}.s5 .ji .fz{pointer-events:auto}.gt:not(.s5) .ji .fz{pointer-events:none}'+
 '.jt{position:absolute}.jt svg{overflow:visible}.jta{transform-origin:0 50%}.jtb{transform-origin:100% 50%}'+
 '.s3 .jt{transition:transform 1.150s cubic-bezier(.45,0,.35,1)}.s3 .jta.joch{transform:perspective(620px) rotateY(77deg)}.s3 .jtb.joch{transform:perspective(620px) rotateY(-77deg)}'+
 '.s3 .jta.jsur{transform:translateX(-97%)}.s3 .jtb.jsur{transform:translateX(97%)}.s3 .jta.jkot{transform:translateY(-98%)}.s3 .jta.jpar{transform:scaleX(.14)}.s3 .jtb.jpar{transform:scaleX(.14)}'+
 '.s4 .jw{transform:scale(3.400);opacity:0;transition:transform 1.050s cubic-bezier(.5,0,.8,.6),opacity .5s ease-in .55s}.s4 .jg{transform:none;transition:transform 1.050s cubic-bezier(.4,0,.3,1)}.s5 .jw{display:none}'+
 '.jki{transform:translateX(70px);opacity:0;transition:transform .5s ease-out .5s,opacity .2s .5s}.s1 .jki{transform:none;opacity:1}.jkt{transition:transform .5s cubic-bezier(.5,0,.3,1)}.s2 .jkt{transform:scaleY(-1)}.jke{transition:opacity .2s}.s3 .jke{opacity:0}'+
 '.jtn{display:none;opacity:.42}body[data-pp=tun] .jtn{display:inline}'+
 '.jyo,.jja{transform-origin:0 0}.jyo{transform:scale(0)}.gt .oc .jyo{transform:none;transition:transform .75s cubic-bezier(.3,1.55,.5,1) calc(var(--w,0ms) + 130ms)}.jja{transition:transform .22s ease-in var(--w,0ms),opacity .16s calc(var(--w,0ms) + 90ms)}.gt .oc .jja{transform:scale(1.120,.86);opacity:0}'+
 '.jyr{opacity:0}.gt .oc .jyr{opacity:1;transition:opacity .5s ease-out calc(var(--w,0ms) + 80ms)}'+
 '.jqo{transform:translateY(0)}.gt .oc .jqo{transform:translateY(var(--ko,-30px));transition:transform .7s cubic-bezier(.4,0,.3,1.150) var(--w,0ms)}.jbu{transform-origin:0 0}.gt .oc .jbu{transform:rotate(var(--bu,-100deg));transition:transform .7s cubic-bezier(.4,0,.3,1.150) var(--w,0ms)}'+
 '.fz.tp .jyo,.fz.tp .jqi{animation:jti .55s ease-out}@keyframes jti{0%,100%{transform:none}30%{transform:scale(1.110,.9)}60%{transform:scale(.95,1.070)}}'+
 '.jsw{transform-origin:0 0;animation:jsw 4.200s ease-in-out infinite alternate}@keyframes jsw{from{transform:rotate(-1.800deg)}to{transform:rotate(1.800deg)}}.jol{animation:jol 1.700s ease-in-out infinite alternate}@keyframes jol{from{opacity:.55}to{opacity:1}}.jsu{animation:jsu 5s ease-in-out infinite alternate}@keyframes jsu{from{transform:translateX(-5px)}to{transform:translateX(5px)}}.jtu{animation:jtu 4.500s ease-out infinite}@keyframes jtu{0%{transform:translateY(6px);opacity:0}25%{opacity:.8}100%{transform:translateY(-26px);opacity:0}}'+
 '.on+.jyp{opacity:0}.jyl{display:block;width:100%;height:100%;overflow:visible}.dc svg.jbh{left:0;top:auto;bottom:-.12em;width:2.300em}.vg svg.jvg{width:min(230px,66%)}';
z.eshik={EB:EB,RM:RM,sh:sh};
/* qatorlar: [y,x1,x2,nechta,o'lcham] -> joylar */
z.qat=function(a){var o=[];a.forEach(function(e){for(var j=0;j<e[3];j++)o.push([e[3]>1?e[1]+(e[2]-e[1])*j/(e[3]-1):e[1],e[0]+(j%2?(e[5]||0):0),e[4]])});return o};
/* ==== asosiy ==== */
z.joy=function(X,S){var i=X.i,n=X.n,N=X.N,t=n>1?i/(n-1):1,H={},T=S.tesh||{},E=S.esh,nb=(S.nb||'-30 -56 60 60').split(' ').map(Number),J=joylar(S.joy),M=J.length;
 T={t:T.t||'rect',w:T.w||120,h:T.h||204,y:T.y||352};
 function nar(k){return S.nar(k,t)}
 function och(k){var a=nar(k);return(a.a||'')+(a.o||'')+(a.u||'')}
 function yop(k){var a=nar(k);return(a.a||'')+(a.y||'')+(a.u||'')}
 function jon(k){var a=nar(k);return'<g class="jqi" style="transform-origin:0 0">'+(a.a||'')+(a.y?'<g class="jja">'+a.y+'</g>':'')+(a.o?'<g class="'+(S.yor?'jyr':'jyo')+'">'+a.o+'</g>':'')+(a.u||'')+'</g>'}
 function kich(k,B,w,h){var q=Math.min(w/nb[2],h/nb[3]);return g(B[0]-(nb[0]+nb[2]/2)*q,B[1]-(nb[1]+nb[3]/2)*q,och(k),0,+q.toFixed(3))}
 /* shu bobning joylari oldinda, avvalgi boblarniki orqada */
 var NN=Math.min(N,M),old=M-NN,ord=[],a,b,q=X.rng(77);for(a=0;a<old;a++)ord.push(a);for(a=old-1;a>0;a--){b=Math.floor(q()*(a+1));var y=ord[a];ord[a]=ord[b];ord[b]=y}
 var K=Math.round(old*(n>1?i/(n-1):1)),bor={};ord.slice(0,K).forEach(function(k){bor[k]=1});
 function ichi(){var o=S.ich(t,i),s='',x=0;o+='<rect class="jtn" width="360" height="440" fill="'+TUN+'" stroke="none"/>'+(S.nurlar?S.nurlar(t):'');for(a=0;a<old;a++){var e=J[a],k=a*3+i;if(bor[a])o+=g(e[0],e[1],och(k+N),e[3]||0,e[2]);else if(S.bosh)o+=g(e[0],e[1],yop(k+N),e[3]||0,e[2])}
  for(a=0;a<NN;a++){var u=J[old+a],m=a;s+=z.f(m,u[0]+(nb[0]+nb[2]/2)*u[2],u[1]+(nb[1]+nb[3]/2)*u[2],nb[2]*u[2],nb.join(' '),jon(m),(S.nom||'Buyum')+' '+(m+1),'')}
  return'<div class="jg">'+z.sc(o)+'<div class="ji">'+s+(S.old?z.ov(S.old(t)):'')+'</div></div>'}
 function tash(){var w=T.w,h=T.h,x=180-w/2,y=T.y-h,hp=sh(T.t,w,h),A='M'+(-x)+' '+(-y)+'V'+(440-y)+'H'+(360-x)+'V'+(-y)+'Z',s,id='jh'+i+'x'+N;
  s='<clipPath id="'+id+'"><path d="'+A+hp+'"/></clipPath>';
  s+=g(x,y,'<g clip-path="url(#'+id+')">'+g(-x,-y,S.dev(t))+'</g>'+(RM[S.rom?S.rom[0]:'yoq'])(T.t,w,h,S.rom?S.rom[1]:'#fff',S.rom&&S.rom[2])+'<g clip-path="url(#'+id+')"><path class="jtn" d="'+A+'" fill="'+TUN+'" stroke="none"/></g>'+(T.t==='goth'?z.kes(hp,'<path class="jtn" d="'+hp.replace('Z','')+'" fill="none" stroke="'+TUN+'" stroke-width="44" stroke-linecap="butt"/>'):'')+p(hp,null,3.4)+z.kes(hp,l(hp,'#1E0A28',15,'opacity=".26" transform="translate(3 3)"')));
  if(S.oldi)s+=S.oldi(t);
  if(S.kal){var KX=S.kal===1?[180+w/2-(E.j?w/2:17),T.y-h*.42]:S.kal;s+='<g class="jke">'+g(KX[0],KX[1],S.kalit&&S.kalit[2]?'<clipPath id="'+id+'k"><path d="M0 -60H160V60H0Z"/></clipPath><g clip-path="url(#'+id+'k)"><g class="jki">'+S.kalit[2]+'<g class="jkt">'+S.kalit[0]+'</g></g></g>':S.kalit?'<g class="jki"><g class="jkt">'+S.kalit[0]+'</g></g>':'<clipPath id="'+id+'k"><path d="M0 -40H140V40H0Z"/></clipPath><g clip-path="url(#'+id+'k)"><g class="jki"><g class="jkt">'+p('M-14 -3.200H34V3.200H-14ZM-15 3V13H-10V9H-7V13H-2V3Z','#D79A4E',2.4)+p('M30 -5h5v10h-5Z','#D79A4E',2.2)+p('M34 0C34 -10 44 -15 53 -13C63 -11 68 -5 68 0S63 11 53 13C44 15 34 10 34 0ZM42 0C42 5 47 7.500 53 6.500C58 5.500 60.500 3 60.500 0S58 -5.500 53 -6.500C47 -7.500 42 -5 42 0Z','#D79A4E',2.4,'fill-rule="evenodd"')+l('M42 -9C46 -11 52 -11 56 -9.500','#FFE2A8',1.8)+'</g></g></g>',S.kalit?S.kalit[1]:38)+'</g>'}
  return'<div class="jw">'+tav(T,E,w,h)+z.sc(s)+'</div>'}
 function wave(){var g0=X.gt(),d=0,L0=X.all$('.fz',g0);L0.forEach(function(e){if(!e.classList.contains('oc')&&e.classList.contains('on')){e.style.setProperty('--w',d+'ms');e.classList.add('oc');d+=170}});return d}
 /* ---- tepadagi lenta ---- */
 H.strip=function(W){var Y=S.lenta,yer=Y.y||92,s=Y.or(W,t),x0=Y.x0||54,x1=W+(Y.x1||-98),i2,w='',d='',e;
  s+='<rect class="jtn" width="'+W+'" height="112" fill="'+TUN+'" stroke="none"/>'+l('M0 111H'+W,null,3);
  if(Y.bez){var m=Math.max(4,Math.round((W-110)/(Y.or1||52))),dd=(W-118)/m;for(i2=0;i2<m;i2++){var bx=26+dd*(i2+.5);d+=g(bx,Y.by==null?yer:Y.by,'<g class="sg" data-x="'+n1(bx)+'"><g class="pop">'+Y.bez(i2,t)+'</g></g>')}}
  for(i2=0;i2<N;i2++){var X0=x0+(x1-x0)*(i2+.5)/N,q2=Math.min((Y.nh||26)/nb[3],(x1-x0)/N*.92/nb[2]);w+=g(X0,Y.ny||34,z.k('pop','<g>'+(Y.och?Y.och(i2):och(i2))+'</g>').replace('class="pop"','class="pop" data-w="'+i2+'"')+'<g class="jyp">'+(Y.yop?Y.yop(i2):yop(i2))+'</g>',0,+q2.toFixed(3))}
  return{html:z.st(W,s+d+w+(Y.eshik?Y.eshik(W):mini(W-78,Y.ey||yer,T,E,S.rom?S.rom[1]:D(E.f,.2)))+(Y.old?Y.old(W,t):'')),y:yer+(Y.dy==null?8:Y.dy),a:60,z:W-114,sp:S.yol&&S.yol.gait==='hop'?function(){var q3=[],m3=Math.max(10,Math.round(W/22)),k3;for(k3=0;k3<=m3;k3++)q3.push(n1(84+(W-198)*k3/m3));return q3}():null}};
 H.walk=S.yol;
 H.cap=S.cap||function(f){return'<b>'+f+'</b>'+z.wk(nb.join(' '),och(i).replace(/<text[^>]*>[^<]*<\/text>/g,''),'jbh')};
 H.tok=S.tok||function(k){return kich(k,[0,0],33,33)};
 H.mark=function(k){var q3=Math.min(38/nb[2],40/nb[3]);return g(-(nb[0]+nb[2]/2)*q3,-2-(nb[1]+nb[3]/2)*q3,jon(k),0,+q3.toFixed(3))};
 H.fly={r1:S.ay==null?20:S.ay,r2:S.ay===0?0:360};
 H.vig={};(S.vig||[]).forEach(function(e,k){H.vig[2+k*7+(i%3)]=z.wk(e[0],e[1],'jvg')});
 H.css=z.JCSS+z.pal(Object.assign({ac:S.ac,vu:S.vu||S.ac,vo:S.vo||['#4F8F6A','#8FD0A8']},S.pal||{}))+CSS+(S.css||'');
 H.end=function(){return ichi()+tash()};H.kor={ichi:ichi,tash:tash,och:och,yop:yop,J:J,old:old,NN:NN,nb:nb};
 H.act=S.act||'Eshikni ochish';H.steps=S.kal?[['s2',0],['s3',700],['s4',1750],['s5',2800]]:[['s2',0],['s3',60],['s4',1100],['s5',2150]];H.rest=0;H.wait=1300;
 H.opened=function(){wave();if(S.opened)S.opened()};
 H.tap=function(e){e.classList.remove('tp');void e.offsetWidth;e.classList.add('tp')};
 H.right=function(){var L0=X.all$('.fz.oc',X.gt());if(L0.length)H.tap(L0[Math.floor(Math.random()*L0.length)])};
 H.all=function(){X.all$('.fz.oc',X.gt()).forEach(function(e,k){X.later(function(){H.tap(e)},k*90)})};
 H.pet=S.pet;H.idle=S.idle;H.count=S.count;H.fin=S.fin;H.finl=S.finl;H.ask=S.ask;H.off=S.off;H.ready=S.ready;
 return H};
})();
