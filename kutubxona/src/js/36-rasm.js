/* Profil rasmi: tanlangan surat ramkaning o'zida suriladi va kattalashtiriladi, keyin kichraytirib saqlanadi */
var RS=(function(){
var im=null,z=1,x=0,y=0,busy=0,menu=0,PX=192,CAP=15000;
function box(){return document.querySelector('.hb-pt')}
function pan(){return document.getElementById('hb-ts')}
function on(){return !!(im||menu||busy)}
/* surat kvadratni doim to'la yopib turadi: x va y chegaradan chiqmaydi */
function lim(){var w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.max(1/w,1/h)*z,mx=Math.max(0,(w*k-1)/2),my1=Math.max(0,(h*k-1)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my1,Math.min(my1,y));return{w:w*k,h:h*k}}
function paint(c){var g=c.getContext('2d'),s=c.width,d=lim();g.fillStyle='#FFF3DC';g.fillRect(0,0,s,s);g.imageSmoothingQuality='high';g.drawImage(im,s*(.5+x-d.w/2),s*(.5+y-d.h/2),d.w*s,d.h*s)}
function show(){var c=document.querySelector('.hb-su canvas');if(c)paint(c)}
function ui(h){var p=pan(),b=box();if(p)p.innerHTML=h;if(b){b.classList.toggle('ts',!!im);var s=b.parentNode;s.classList.toggle('ts',!!h)}}
function close(){im=null;menu=0;busy=0;z=1;x=y=0;ui('');if(cur==='hisob'){var t=window.pageYOffset;draw();window.scrollTo(0,t)}}
function pick(){var f=document.createElement('input');f.type='file';f.accept='image/*';f.style.cssText='position:fixed;left:-99px;opacity:0';document.body.appendChild(f);
 f.addEventListener('change',function(){var a=f.files&&f.files[0];f.remove();if(a)load(a)});f.addEventListener('cancel',function(){f.remove()});f.click()}
function load(a){var u=URL.createObjectURL(a),i=new Image();i.onload=function(){im=i;menu=0;z=1;x=0;y=0;var w=i.naturalWidth,h=i.naturalHeight;if(h>w*1.15)y=(h/w-1)*.22;edit()};i.onerror=function(){URL.revokeObjectURL(u);toast('Bu rasm ochilmadi. JPG yoki PNG rasm tanlang.')};i.src=u}
function edit(){var s=document.querySelector('.hb-su');if(!s){im=null;return}s.innerHTML='<canvas width="'+PX*2+'" height="'+PX*2+'"></canvas>';show();
 ui('<p>Rasmni barmog\'ingiz bilan surib joylang.</p><label class="hb-zm"><span>Kattaligi</span><input type="range" min="1" max="4" step=".01" value="1" data-zm></label><div class="hb-tb"><button class="btn" data-rs="ok">Saqlash</button><button class="btn two" data-rs="yoq">Bekor qilish</button></div>');
 var p=pan();if(p&&p.scrollIntoView)p.scrollIntoView({block:'nearest',behavior:'smooth'})}
/* ko'pi bilan 15 KB: arzon telefonda ham tez ochiladi */
function pack(){var c=document.createElement('canvas'),q,s,o='';for(s=PX;s>=128;s-=32){c.width=c.height=s;paint(c);for(q=.88;q>=.5;q-=.08){o=c.toDataURL('image/jpeg',q);if(o.length<=CAP)return o}}return o}
function press(){if(im||busy)return;if(K.own()){menu=1;ui('<div class="hb-tb"><button class="btn" data-rs="tanla">Boshqa rasm tanlash</button><button class="btn two" data-rs="olib">Olib tashlash</button></div><button class="link" data-rs="yoq">Yopish</button>')}else pick()}
function send(v,t){busy=1;var p=pan();if(p)[].forEach.call(p.querySelectorAll('button,input'),function(e){e.disabled=true});
 K.rasm(v).then(function(){close();toast(t);TV.p('muhr')},function(e){busy=0;if(p)[].forEach.call(p.querySelectorAll('button,input'),function(e){e.disabled=false});toast(e&&e.status===401?'Avval hisobingizga kiring.':'Rasm saqlanmadi. Internetni tekshirib, qayta urinib ko\'ring.')})}
function act(k){if(busy)return;if(k==='ok'&&im)send(pack(),'Rasmingiz ramkada.');else if(k==='olib')send('','Rasm olib tashlandi.');else if(k==='tanla')pick();else close()}
/* surish: sichqoncha va barmoq, ikki barmoq bilan kattalashtirish */
var P={},d0=0,z0=1;
function dist(){var k=Object.keys(P);return k.length>1?Math.hypot(P[k[0]].x-P[k[1]].x,P[k[0]].y-P[k[1]].y):0}
function zoom(v){z=Math.max(1,Math.min(4,v));show();var r=document.querySelector('[data-zm]');if(r)r.value=z}
function bindP(){m.addEventListener('pointerdown',function(e){if(!im||busy||!e.target.closest('.hb-pt'))return;P[e.pointerId]={x:e.clientX,y:e.clientY};d0=dist();z0=z;try{box().setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 m.addEventListener('pointermove',function(e){var p=P[e.pointerId];if(!im||!p)return;var n=Object.keys(P).length,w=document.querySelector('.hb-su').clientHeight||120;if(n===1){x+=(e.clientX-p.x)/w;y+=(e.clientY-p.y)/w}p.x=e.clientX;p.y=e.clientY;if(n>1&&d0)zoom(z0*dist()/d0);else show()});
 ['pointerup','pointercancel'].forEach(function(t){m.addEventListener(t,function(e){delete P[e.pointerId];d0=dist();z0=z})});
 m.addEventListener('input',function(e){if(e.target.hasAttribute('data-zm')&&im)zoom(+e.target.value)});
 m.addEventListener('keydown',function(e){if(!im||!e.target.closest('.hb-pt'))return;var q={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(q){e.preventDefault();x+=q[0]*.03;y+=q[1]*.03;show()}})}
return{press:press,act:act,on:on,reset:function(){im=null;menu=0;busy=0},bind:bindP,_:{load:load,pack:pack,im:function(i){im=i;edit()}}}})();
