/* Kutubxona tovushlari: mayin, qisqa, xohlasa o'chiriladi. Fayl birinchi kerak bo'lganda yuklanadi. */
var TV=(function(){
var ctx=null,B={},vq0=.5,V=/*TOVUSH*/{},last={};
function on(){return st.t!==false}
function ac(){if(ctx)return ctx;var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{ctx=new A()}catch(e){ctx=null}return ctx}
function get(n){if(B[n])return B[n];return B[n]=fetch('t/'+n+'.mp3?'+V[n][1]).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(f,g){ctx.decodeAudioData(b,f,g)})}).catch(function(e){delete B[n];throw e})}
/* n: tovush nomi, k: balandligi (0 dan 1 gacha) */
function p(n,k){if(!on()||!V[n]||document.hidden)return;var c=ac(),t=Date.now();if(!c||t-(last[n]||0)<90)return;last[n]=t;if(c.state==='suspended')c.resume&&c.resume().catch(function(){});
 get(n).then(function(b){if(Date.now()-t>1200||!on())return;var s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=.96+Math.random()*.08;g.gain.value=vq0*V[n][0]*(k==null?1:k);s.connect(g);g.connect(c.destination);s.start()}).catch(function(){})}
function set(v){st.t=!!v;save();if(v)p('qutiq')}
return{p:p,on:on,set:set,bor:function(){return Object.keys(V).length>0}}})();
