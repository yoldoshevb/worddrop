/* ========== FRANSUZ OVOZLARI: qurilma ovozi asosiy, Kokoro MP3 — zaxira ==========
   Egasining qarori (2026-12-09): so'z va misollarni eshitishda brauzer/telefon ovozi sifatliroq,
   Kokoro/Piper faqat tinglash darslari uchun (listening-fr). Shuning uchun fr-audio/<xesh>.mp3 faqat
   qurilmada fransuz ovozi umuman bo'lmasa ishlatiladi (yoki opt.force bilan).
   canon() va fnv() — tools/fr_audio_texts.mjs dagi bilan aynan bir xil bo'lishi shart. */
(function(){
  if(window.__wdLearnLang!=='fr') return;
  function canon(t){ return String(t||'').replace(/[’ʼ]/g,"'").replace(/\s*\/\s*/g,', ').replace(/\s+/g,' ').trim(); }
  var enc=(typeof TextEncoder!=='undefined')?new TextEncoder():null;
  function fnv(s){
    var b=enc?enc.encode(s):unescape(encodeURIComponent(s)).split('').map(function(c){ return c.charCodeAt(0); });
    var h=0x811c9dc5>>>0;
    for(var i=0;i<b.length;i++){ h^=b[i]; h=Math.imul(h,0x01000193)>>>0; }
    return ('0000000'+h.toString(16)).slice(-8);
  }
  var IDX=null, cur=null;
  try{
    fetch('fr-audio/index.json',{cache:'no-cache'}).then(function(r){ return r.ok?r.json():{}; }).then(function(j){ IDX=j||{}; }).catch(function(){ IDX={}; });
  }catch(e){ IDX={}; }
  window.__wdFrKey=function(t){ return fnv(canon(t)); };
  window.__wdFrHasAudio=function(t){ return !!(IDX && IDX[fnv(canon(t))]); };
  window.__wdFrStop=function(){ try{ if(cur){ cur.pause(); cur=null; } }catch(e){} };
  /* Qurilmada fransuz ovozi bormi? Ovozlar ro'yxati hali yuklanmagan bo'lsa — bor deb hisoblaymiz */
  function deviceHasFrench(){
    try{
      if(!('speechSynthesis' in window)) return false;
      var v=speechSynthesis.getVoices()||[];
      if(!v.length) return true;
      return v.some(function(x){ return /^fr/i.test(x.lang||''); });
    }catch(e){ return true; }
  }
  /* true qaytarsa — ovoz shu fayldan chiqadi (faqat qurilmada fransuz ovozi yo'q bo'lsa yoki force) */
  window.__wdFrAudio=function(t, opt){
    if(!IDX) return false;
    if(!(opt && opt.force) && deviceHasFrench()) return false;
    var c=canon(t), h=fnv(c);
    if(!IDX[h]) return false;
    try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){}
    window.__wdFrStop();
    var a=new Audio('fr-audio/'+h+'.mp3?v='+encodeURIComponent(IDX[h])); cur=a;   // ovoz almashsa — yangi manzil (kesh eskirmaydi)
    if(opt && opt.rate) a.playbackRate=opt.rate;
    if(opt && typeof opt.onend==='function') a.onended=opt.onend;
    var p=a.play();
    if(p && p.catch) p.catch(function(){ if(cur===a && typeof window.__wdSpeakDevice==='function') window.__wdSpeakDevice(c); });
    return true;
  };
})();
