/* WordDrop · so'z ovozi. Kokoro bilan oldindan tayyorlangan talaffuz: qurilmada ovoz bo'lmasa ham (Telegram ilovasi) ishlaydi.
   __wdVoice.say(matn)      → Promise<bool>: true — ovoz chiqdi (tugaganda), false — ro'yxatda yo'q yoki ochilmadi
   __wdVoice.speak(matn)    → bo'lmasa qurilma ovozi, u ham bo'lmasa server ovozi (40+ harfli gap — avval server)
   __wdVoice.stop() · busy() · on(f): f — so'z boshlanishidan oldin chaqiriladi, boshqa pleyer o'zini to'xtatadi
   __wdVoice.warm([matn])   → yaqinda kerak bo'ladiganlarni oldindan yuklash
   Ro'yxat: voice/words.v1.txt (qator raqami = id). id < BASE — tosh1/w/<id>.mp3, qolgani 8 tadan voice/<n>.bin ichida (tools/word_audio.py). */
(function(){
'use strict';
const BASE=4595, N=8, IDX='voice/words.v1.txt', KEEP=90;
const fr=()=>window.__wdLearnLang==='fr';
/* tools/word_audio.py dagi key() bilan bir xil */
const key=t=>String(t==null?'':t).replace(/\(.*?\)/g,' ').toLowerCase().replace(/[’ʼ‘`]/g,"'").replace(/[‐‑–—]/g,'-').replace(/[“”"«»…]/g,' ').replace(/\s+/g,' ').replace(/^[\s.,!?;:]+|[\s.,!?;:]+$/g,'');
let map=null, ixP=null, el=null, run=0, open=false, endCur=null, live=false; const packs=new Map(), subs=[];
/* kechikkan ovoz aytilmaydi: shuncha ms ichida tayyor bo'lmasa, jim qolgani yaxshi (keyingi safar keshdan darrov chiqadi) */
const LATE=4000;
function index(){ return ixP||(ixP=fetch(IDX).then(r=>{ if(!r.ok) throw 0; return r.text(); }).then(s=>{ const m=new Map(); s.split('\n').forEach((w,i)=>{ if(w&&!m.has(w)) m.set(w,i); }); return map=m; }).catch(()=>{ ixP=null; return null; })); }
/* to'g'ridan-to'g'ri, "to" siz, artiklsiz, "a / b" ning birinchisi */
function find(t){ if(!map) return -1; const k=key(t), tr=[k,key(String(t).split('/')[0]),k.replace(/^to /,''),k.replace(/^(a|an|the) /,''),k.replace(/-/g,' ')]; for(const q of tr){ const i=q&&map.get(q); if(i!==undefined&&i!=='') return i; } return -1; }
/* id < 0 — eski alohida fayl (-1-id) */
function pack(n){ let p=packs.get(n); if(p){ packs.delete(n); packs.set(n,p); return p; } p=fetch(n<0?'tosh1/w/'+(-1-n)+'.mp3':'voice/'+n+'.bin').then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); }); p.catch(()=>packs.delete(n)); packs.set(n,p); if(packs.size>KEEP) packs.delete(packs.keys().next().value); return p; }
function cut(b,j){ const h=new Uint32Array(b,0,N); let a=N*4; for(let i=0;i<j;i++) a+=h[i]; return h[j]?new Blob([new Uint8Array(b,a,h[j])],{type:'audio/mpeg'}):null; }
const HUSH='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
/* iPhone: birinchi play() bosish ichida bo'lishi shart — ovoz yuklanguncha jimlik qo'yib turamiz */
function player(){ if(!el){ el=new Audio(); el.preload='auto'; } if(!open){ el.src=HUSH; const p=el.play(); if(p&&p.then) p.then(()=>{ open=true; },()=>{}); } return el; }
function mute(){ live=false; if(el&&!el.paused) el.pause(); if(endCur){ const f=endCur; endCur=null; f(true); } quiet(); }
/* hammasini to'xtatadi, yo'ldagi (hali yuklanayotgan) so'rovlarni ham bekor qiladi */
function stop(){ run++; mute(); }
function quiet(){ try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){} try{ window.__wdServerStop&&window.__wdServerStop(); }catch(e){} }
const blob=async i=>i<BASE?new Blob([await pack(-1-i)],{type:'audio/mpeg'}):cut(await pack((i-BASE)/N|0),(i-BASE)%N);
/* qoida bitta: bir vaqtda bitta ovoz. Yangi so'rov eskisini to'xtatadi, eskisi keyin yuklanib kelsa ham jim qoladi */
async function say(t,opt){ if(fr()||!key(t)) return false; stop(); return one(t,opt,run,performance.now()); }
async function one(t,opt,me,t0){ if(map&&find(t)<0) return false; const a=player(); if(!map) await index(); if(me!==run) return true; const i=find(t); if(i<0) return false;
  let u=''; try{ const b=await blob(i); if(!b) return false; if(me!==run||performance.now()-t0>LATE) return true; u=URL.createObjectURL(b); }catch(e){ return me!==run; }
  return new Promise(res=>{ const done=ok=>{ if(endCur===done) endCur=null; if(me===run) live=false; a.onended=a.onerror=null; setTimeout(()=>URL.revokeObjectURL(u),500); res(ok); }; endCur=done; a.onended=()=>done(true); a.onerror=()=>done(false); a.src=u; a.playbackRate=(opt&&opt.rate)||1; live=true; subs.forEach(f=>{ try{ f(); }catch(e){} }); const p=a.play(); if(p&&p.catch) p.then(()=>{ open=true; },e=>{ if(me===run) done(!!e&&e.name==='AbortError'); }); }); }
/* qurilmada inglizcha gapiradigan ovoz bormi */
function device(){ try{ return 'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window&&speechSynthesis.getVoices().length>0; }catch(e){ return false; } }
async function speak(t){ if(fr()||!key(t)) return false; stop(); const me=run, t0=performance.now(), s=String(t).trim(); if(await one(t,null,me,t0)||me!==run) return true;
  if((s.length>=40||!device())&&window.__wdServerSpeak){ subs.forEach(f=>{ try{ f(); }catch(e){} }); live=true; const ok=await window.__wdServerSpeak(s); if(me!==run) return true; live=false; if(ok) return true; }
  if(window.__wdSpeakDevice&&'speechSynthesis' in window){ window.__wdSpeakDevice(t); return true; } return false; }
/* tez orada kerak bo'ladigan so'zlar: navbat bilan, uchtadan yuklanadi */
function warm(L,max){ if(fr()) return; const c=navigator.connection; if(c&&(c.saveData||/2g/.test(c.effectiveType||''))) return; index().then(m=>{ if(!m) return; const S=new Set(); for(const t of L){ const i=find(t); if(i>=0) S.add(i<BASE?-1-i:(i-BASE)/N|0); if(S.size>=(max||12)) break; } const q=[...S], go=()=>{ const n=q.shift(); if(n!==undefined) pack(n).then(go,go); }; go(); go(); go(); }); }
window.__wdVoice={say,speak,stop,warm,index,has:t=>find(t)>=0,busy:()=>live,on:f=>subs.push(f),ready:()=>!!map,device,key};
/* ro'yxat (~65 KB) ilova ochilib, bo'shagach yuklanadi: birinchi bosishda kutmaslik uchun */
const go=()=>{ if(!fr()) (window.requestIdleCallback||(f=>setTimeout(f,1)))(()=>index()); }; if(document.readyState==='complete') setTimeout(go,3500); else addEventListener('load',()=>setTimeout(go,3500));
})();
