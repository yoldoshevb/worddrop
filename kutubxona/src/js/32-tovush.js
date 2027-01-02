/* Kutubxona tovushlari: mayin, qisqa, xohlasa o'chiriladi. Fayl birinchi kerak bo'lganda yuklanadi. */
var TV=(function(){
var ctx=null,B={},vq0=.5,V=/*TOVUSH*/{},last={},Q={},oz={},yon={};
function on(){return st.t!==false}
function ac(){if(ctx)return ctx;var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{ctx=new A()}catch(e){ctx=null}return ctx}
function get(f){if(B[f[0]])return B[f[0]];return B[f[0]]=fetch('t/'+f[0]+'.mp3?'+f[1]).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(f,g){ctx.decodeAudioData(b,f,g)})}).catch(function(e){delete B[f[0]];throw e})}
/* har tovushning bir necha nusxasi bor: hammasi aralashtirilib beriladi, bittasi ketma-ket takrorlanmaydi */
function sh(n){var q=Q[n],L=V[n][1],i,j,t;if(!q||!q.length){q=L.map(function(_,i){return i});for(i=q.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=q[i];q[i]=q[j];q[j]=t}if(q.length>1&&q[q.length-1]===oz[n])q.unshift(q.pop());Q[n]=q}return q}
/* Telefon ovozga bosishdan keyin ruxsat beradi: ruxsat kechiksa, eskirgan tovush keyin birdan chiqib qolmaydi.
   n: tovush nomi, k: balandligi (0 dan 1 gacha), i: aynan qaysi nusxasi. Keyingi nusxa oldindan olib qo'yiladi: ikkinchi bosishdan boshlab kutilmaydi */
function p(n,k,i){if(!on()||!V[n]||document.hidden)return;var c=ac(),t=Date.now();if(!c||t-(last[n]||0)<90)return;last[n]=t;var R=c.state!=='running'&&c.resume?c.resume():0;
 var L=V[n][1];if(i==null)oz[n]=i=sh(n).pop();i=i%L.length;if(L.length>1)get(L[V[n][2]&&n==='shisha'?(i+1)%L.length:sh(n)[sh(n).length-1]]).catch(function(){});
 Promise.all([get(L[i]),R]).then(function(b){b=b[0];if(Date.now()-t>1200||!on())return;var s=c.createBufferSource(),g=c.createGain();st0(n);s.buffer=b;if(!V[n][2])s.playbackRate.value=.97+Math.random()*.06;g.gain.value=vq0*V[n][0]*(k==null?1:k);s.connect(g);g.connect(c.destination);s.start();yon[n]=g}).catch(function(){})}
/* shu nomdagi oldingisi hali jaranglayotgan bo'lsa, yumshoq so'nadi */
function st0(n){var g=yon[n];if(g&&ctx){delete yon[n];try{g.gain.setTargetAtTime(0,ctx.currentTime,.06)}catch(e){}}}
/* keyingi nusxani oldindan olib qo'yadi: sekin internetda birinchi bosish ham jim qolmaydi */
function tayyor(l){if(!on()||!window.fetch)return;l.split(' ').forEach(function(n){if(!V[n]||Q[n])return;var f=V[n][1][sh(n)[sh(n).length-1]];if(!B[f[0]])fetch('t/'+f[0]+'.mp3?'+f[1]).catch(function(){})})}
function set(v){st.t=!!v;save();if(v)p('qutiq');else Object.keys(yon).forEach(st0)}
return{p:p,tayyor:tayyor,st:st0,hammasi:V,on:on,set:set,bor:function(){return Object.keys(V).length>0}}})();
/* Nima bosilsa, o'sha narsaning tovushi: havolalar va tugmalar bitta ro'yxatda */
var TVH=[['o-',0],['k-',0],['j-','karta'],['katalog','tortma'],['boshqaruv','tortma'],['meniki','javon'],['hisob','shkaf'],['liga','eshik'],['qoidalar','pergament'],['xat','konvert'],['sorov','qalam'],['mushuk','qadam'],['xona','soat']],
 TVT=[['data-save','lenta'],['data-keep','lenta'],['data-next','varaq'],['data-go','zina'],['data-allch','titish'],['data-toc','titish'],['data-again8','titish'],['data-tx','yopish',.7],['data-out','yopish'],['data-aa','karta'],['data-qn','karta'],['data-z','harf'],['data-c','chiroq'],['data-h','chiroq'],['data-exit','kalit'],['data-l','karta'],['data-lt','qadam'],['data-a','karta'],['data-no','karta'],['data-more','olish'],['data-keepit','olish'],['data-sg','karta'],['data-rasm','karta']];
function tovla(t){var a=t.closest('a[href^="#"]'),b=t.closest('button'),i,h,d=cur.indexOf('o-')===0;
 if(a){h=a.getAttribute('href').slice(1);if(a.id==='srch'){TV.p('lupa');return}for(i=0;i<TVH.length;i++)if(h.indexOf(TVH[i][0])===0){TV.p(TVH[i][1]||(h.charAt(0)==='o'?d?'varaq':'muqova':d?'yopish':'olish'));return}return}
 if(!b)return;if(b.hasAttribute('data-back')){if(cur.indexOf('k-')===0)TV.p('yopish',.8);else TV.p('qadam',.8);return}
 for(i=0;i<TVT.length;i++)if(b.hasAttribute(TVT[i][0])){TV.p(TVT[i][1],TVT[i][2]);return}}
