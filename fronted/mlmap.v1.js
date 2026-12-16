/* =====================================================================
   WordDrop — Multilevel Listening · Part 4 (xarita) 3D mashqi
   ---------------------------------------------------------------------
   Alohida fayl: ilova uni faqat mashq ochilganda yuklaydi (window.__wdOpenMLMap).
   Ma'lumot:  ml-map/index.v1.json → ml-map/<id>.v<N>.json (+ .mp3)
              tools/mlmap_audio.py content/ml-map/<id>.json bilan yaratiladi
              (Kokoro ovozi, har so'zning aniq vaqti).
   Rejimlar:  guide    — Tushuntirish: kamera + o'zbekcha izoh + javoblar ochiladi
              practice — Mashq: kamera gid yo'lidan yuradi, javoblarni o'quvchi belgilaydi
              exam     — Imtihon sharoiti: 30 s xaritaga qarash, yozuv 2 marta, matnsiz
   3D: three@0.160 (app.html importmap), OrbitControls.
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLMap) return;
const LS='wd_mlmap_v1';
const BASE='ml-map/';
const LET='ABCDEFGH'.split('');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const rad=d=>d*Math.PI/180;
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const MODES={
  guide:{t:'Tushuntirish',d:"Kamera aytilgan joyga uchadi, har bir javob qanday topilishi o'zbekcha izoh bilan ko'rsatiladi."},
  practice:{t:'Mashq',d:"Kamera gid yo'lidan yuradi, javoblarni o'zingiz belgilaysiz. Pauza va qayta eshitish mumkin."},
  exam:{t:'Imtihon sharoiti',d:"30 soniya xaritaga qarash, yozuv ikki marta, matn va izohsiz — haqiqiy imtihondagidek."}
};
const IBACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const IPLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
const IPAUSE='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.3"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.3"/></svg>';
const IREP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>';
const ICAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5a2 2 0 0 1 2-2h2l1.5-2h7L17 6.5h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.6"/></svg>';

/* =====================================================================
   CSS — WordDrop tokenlari (app.tokens): --b6 ko'k, --i9 matn, --sur, --bg, --line
   ===================================================================== */
const CSS=`
.mmz{position:fixed;inset:0;z-index:3700;background:var(--bg,#F6F8FC);color:var(--i9,#12172B);font-family:'Inter',system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;--mb:var(--b6,#2F6FED);--mbd:var(--b7,#1B4FCB);--mok:var(--ok,#1FAE6B);--mbad:var(--bad,#E4484E);--mam:#E0A429;--msoft:var(--b1,#E8F0FF)}
.mmz *{box-sizing:border-box;min-width:0}
.mmz [hidden]{display:none!important}
.mmz button{font-family:inherit;color:inherit}
.mmz :focus-visible{outline:2px solid var(--mb);outline-offset:2px}
.mm-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:var(--sur,#fff);border-bottom:1px solid var(--line,#E5E9F2);flex:none}
.mm-ib{width:44px;height:44px;border:none;border-radius:12px;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.mm-ib:hover{background:var(--line,#E5E9F2)}.mm-ib svg{width:22px;height:22px}
.mm-tt{flex:1;line-height:1.2}.mm-tt small{display:block;font-size:12px;color:var(--i5,#6B7488);font-weight:600}.mm-tt b{font-size:16px;font-weight:800;letter-spacing:-.01em}
.mm-pill{font-size:12.5px;font-weight:700;padding:6px 11px;border-radius:99px;background:var(--msoft);color:var(--mb);white-space:nowrap}
.mm-btn{border:1.5px solid var(--line,#E5E9F2);background:var(--sur,#fff);border-radius:14px;min-height:46px;padding:0 18px;font-size:15px;font-weight:700;cursor:pointer}
.mm-btn.pri{background:var(--mb);border-color:var(--mb);color:#fff}
.mm-btn:disabled{opacity:.5;cursor:default}
.mm-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
/* ---------- lobby ---------- */
.mm-lob{max-width:980px;margin:0 auto;padding:22px 18px calc(40px + env(safe-area-inset-bottom,0px))}
.mm-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:22px;align-items:center;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:22px;padding:22px;overflow:hidden}
.mm-hero h1{font-size:clamp(25px,3.4vw,34px);line-height:1.08;font-weight:800;letter-spacing:-.025em;margin:6px 0 10px}
.mm-hero p{color:var(--i7,#31384F);font-size:15px;line-height:1.55;margin:0}
.mm-kick{font-size:12.5px;font-weight:700;color:var(--mb)}
.mm-art{aspect-ratio:16/11;border-radius:16px;background:linear-gradient(#DDEBF4,#EEF3E8);overflow:hidden}
.mm-art svg{width:100%;height:100%}
.mm-h2{font-size:17px;font-weight:800;margin:26px 0 10px}
.mm-tests{display:grid;gap:10px}
.mm-test{display:flex;gap:14px;align-items:center;text-align:left;width:100%;background:var(--sur,#fff);border:2px solid var(--line,#E5E9F2);border-radius:18px;padding:14px 16px;cursor:pointer}
.mm-test[aria-pressed=true]{border-color:var(--mb)}
.mm-test .tn{width:46px;height:46px;border-radius:14px;background:var(--msoft);color:var(--mb);display:grid;place-items:center;font-weight:800;flex:none}
.mm-test b{display:block;font-size:16px}.mm-test small{display:block;color:var(--i5,#6B7488);font-size:13px;margin-top:2px}
.mm-test .bs{margin-left:auto;text-align:right;font-size:12.5px;color:var(--i5,#6B7488);flex:none}.mm-test .bs b{font-size:18px;color:var(--i9,#12172B)}
.mm-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.mm-mode{text-align:left;background:var(--sur,#fff);border:2px solid var(--line,#E5E9F2);border-radius:18px;padding:14px 16px;cursor:pointer}
.mm-mode[aria-pressed=true]{border-color:var(--mb);background:var(--msoft)}
.mm-mode b{display:flex;align-items:center;gap:8px;font-size:15.5px}.mm-mode b i{width:9px;height:9px;border-radius:50%;background:var(--line,#E5E9F2)}
.mm-mode[aria-pressed=true] b i{background:var(--mb)}
.mm-mode span{display:block;color:var(--i7,#31384F);font-size:13.5px;line-height:1.45;margin-top:6px}
.mm-start{display:flex;width:100%;justify-content:center;align-items:center;margin-top:16px;min-height:54px;font-size:16.5px}
.mm-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}
.mm-steps li{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:14px;font-size:13.5px;line-height:1.45;color:var(--i7,#31384F)}
.mm-steps b{display:block;color:var(--i9,#12172B);font-size:14.5px;margin-bottom:3px}
.mm-note{font-size:12.5px;color:var(--i5,#6B7488);margin-top:16px;line-height:1.5}
@media(max-width:760px){.mm-hero{grid-template-columns:1fr;padding:18px}.mm-modes,.mm-steps{grid-template-columns:1fr}}
/* ---------- player ---------- */
.mm-app{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 340px;min-height:0}
@media(max-width:980px){.mm-app{grid-template-columns:minmax(0,1fr);overflow-y:auto;align-content:start}}
.mm-view{position:relative;overflow:hidden;background:linear-gradient(#D9EAF3,#EEF2EA 70%);min-height:0}
body.dark .mm-view{background:linear-gradient(#17223A,#0F1420 70%)}
@media(max-width:980px){.mm-view{height:66svh;min-height:430px}}
.mm-gl{position:absolute;inset:0}.mm-gl canvas{display:block;width:100%!important;height:100%!important;touch-action:none}
.mm-anc{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.mm-a{position:absolute;left:0;top:0;will-change:transform;visibility:hidden}
.mm-a>*{position:absolute;transform:translate(-50%,-100%)}
.mm-tag{bottom:6px;white-space:nowrap;background:rgba(18,23,43,.86);color:#fff;font-size:12.5px;font-weight:600;padding:5px 11px 5px 9px;border-radius:99px;display:flex;align-items:center;gap:6px;opacity:0;scale:.6;transition:opacity .35s,scale .35s}
.mm-tag::before{content:"";width:8px;height:8px;border-radius:50%;background:#7FA8FF}
.mm-tag.here::before{background:var(--mam)}.mm-tag.warn{background:var(--mbad)}.mm-tag.warn::before{background:#fff}
.mm-a.on>.mm-tag{opacity:1;scale:1}
.mm-pin{pointer-events:auto;width:42px;height:50px;padding:0;border:0;background:none;cursor:pointer;opacity:0;scale:0;transform-origin:50% 100%;transition:opacity .3s,scale .45s cubic-bezier(.3,1.6,.5,1)}
.mm-a.on>.mm-pin{opacity:1;scale:1}
.mm-pin b{position:absolute;left:0;top:0;width:42px;height:42px;border-radius:50%;background:#fff;border:3px solid #12172B;display:grid;place-items:center;font-size:18px;font-weight:800;color:#12172B;box-shadow:0 6px 14px rgba(18,23,43,.25);transition:background .25s,color .25s,border-color .25s}
.mm-pin::after{content:"";position:absolute;left:17px;top:40px;border:4px solid transparent;border-top:9px solid #12172B}
.mm-pin i{position:absolute;left:28px;top:-11px;font-style:normal;font-size:11.5px;font-weight:800;background:#12172B;color:#fff;border-radius:99px;padding:2px 7px;display:none}
.mm-pin.has i{display:block}
.mm-pin:hover b{background:#FFF6DD}
.mm-pin.pulse b{animation:mmRing 1s ease-out infinite;border-color:var(--mam)}
@keyframes mmRing{0%{box-shadow:0 0 0 0 rgba(224,164,41,.75)}100%{box-shadow:0 0 0 22px rgba(224,164,41,0)}}
.mm-pin.ans b,.mm-pin.sel b{background:var(--mb);border-color:var(--mb);color:#fff}
.mm-pin.x b{background:#8C95A6;border-color:#8C95A6;color:#fff;text-decoration:line-through}
.mm-pin.ok b{background:var(--mok);border-color:var(--mok);color:#fff}
.mm-pin.bad b{background:var(--mbad);border-color:var(--mbad);color:#fff}
.mm-pin.want b{border-color:var(--mok);box-shadow:0 0 0 5px rgba(31,174,107,.45)}
.mm-comp{position:absolute;right:14px;top:14px;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 4px 14px rgba(18,23,43,.15);display:grid;place-items:center;transition:box-shadow .3s}
.mm-comp.flash{box-shadow:0 0 0 6px var(--mam)}
.mm-comp svg{width:56px;height:56px}
.mm-free{position:absolute;left:14px;top:14px;display:flex;align-items:center;gap:7px;background:rgba(18,23,43,.86);color:#fff!important;border:0;border-radius:12px;min-height:44px;padding:0 14px;font-size:14px;font-weight:700;cursor:pointer}
.mm-free svg{width:18px;height:18px}
.mm-tip{position:absolute;left:14px;top:14px;max-width:min(360px,calc(100% - 90px));background:var(--sur,#fff);color:var(--i9,#12172B);border-radius:16px;padding:12px 14px;box-shadow:0 12px 30px rgba(18,23,43,.18);font-size:13.5px;line-height:1.45;border-left:5px solid var(--mb);opacity:0;translate:0 -8px;transition:opacity .35s,translate .35s;pointer-events:none}
.mm-tip.on{opacity:1;translate:0 0}
.mm-tip b{display:block;font-size:15px;margin-bottom:2px}
.mm-cap{position:absolute;left:0;right:0;bottom:0;padding:46px 18px 12px;background:linear-gradient(rgba(10,14,26,0),rgba(10,14,26,.8) 36%);color:#fff}
.mm-capin{max-width:900px;margin:0 auto}
.mm-meta{display:flex;gap:8px;align-items:center;margin-bottom:6px;min-height:24px;flex-wrap:wrap}
.mm-meta span{font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.16)}
.mm-meta span.q{background:var(--mb)}
.mm-words{font-size:clamp(17px,2.05vw,23px);line-height:1.45;font-weight:600;min-height:2.9em}
.mm-words span{color:rgba(255,255,255,.42);transition:color .12s;border-radius:6px}
.mm-words span.p{color:#fff}
.mm-words span.n{color:#fff;background:var(--mb);box-shadow:0 0 0 3px var(--mb)}
.mm-words.hide{filter:blur(7px);opacity:.5}
.mm-uz{font-size:14.5px;color:#C9DAFF;margin-top:5px;min-height:1.45em}
.mm-ctr{display:flex;gap:8px;align-items:center;margin-top:10px}
.mm-ctr button,.mm-ctr select{background:rgba(255,255,255,.14);border:0;color:#fff;min-height:44px;min-width:44px;border-radius:12px;display:grid;place-items:center;font-size:14px;font-weight:700;cursor:pointer;padding:0 12px}
.mm-ctr button svg{width:20px;height:20px}
.mm-ctr select{font-size:16px;padding:0 8px}.mm-ctr select option{color:#12172B}
.mm-ctr .play{background:#fff;color:#12172B;width:52px;padding:0}
.mm-ctr button[aria-pressed=true]{background:#fff;color:#12172B}
.mm-ctr :disabled{opacity:.4;cursor:default}
.mm-bar{flex:1;position:relative;height:30px;cursor:pointer;display:flex;align-items:center}
.mm-bar i{position:absolute;left:0;right:0;height:6px;border-radius:3px;background:rgba(255,255,255,.22);overflow:hidden}
.mm-bar i::after{content:"";position:absolute;inset:0;width:var(--p,0%);background:#fff}
.mm-bar em{position:absolute;top:9px;width:2px;height:12px;background:rgba(255,255,255,.5);font-style:normal}
.mm-bar.lock{cursor:default}
.mm-time{font-size:12.5px;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.75);min-width:74px;text-align:right}
@media(max-width:600px){.mm-ctr{flex-wrap:wrap}.mm-bar{flex-basis:100%;order:-1;height:22px}.mm-time{display:none}.mm-cap{padding:34px 12px 10px}.mm-uz{font-size:13.5px}}
.mm-modal{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:16px;background:rgba(12,16,28,.38);backdrop-filter:blur(3px)}
.mm-mc{background:var(--sur,#fff);color:var(--i9,#12172B);border-radius:22px;padding:24px;max-width:500px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.3);text-align:center}
.mm-mc h2{margin:0 0 6px;font-size:clamp(22px,3vw,28px);line-height:1.1;letter-spacing:-.02em}
.mm-mc p{margin:0 0 16px;color:var(--i7,#31384F);font-size:15px;line-height:1.5}
.mm-mc .big{font-size:64px;font-weight:800;line-height:1;color:var(--mb);font-variant-numeric:tabular-nums;margin:6px 0 14px}
.mm-row{display:flex;gap:10px;flex-wrap:wrap}.mm-row .mm-btn{flex:1}
.mm-load{position:absolute;inset:0;display:grid;place-items:center;z-index:4;background:var(--bg,#F6F8FC);color:var(--i7,#31384F);font-size:14.5px;font-weight:600}
.mm-load div{display:grid;gap:12px;justify-items:center;width:min(280px,80%)}
.mm-load i{display:block;width:100%;height:6px;border-radius:3px;background:var(--line,#E5E9F2);overflow:hidden}
.mm-load i::after{content:"";display:block;height:100%;width:var(--p,8%);background:var(--mb);transition:width .3s}
/* panel */
.mm-pan{background:var(--sur,#fff);border-left:1px solid var(--line,#E5E9F2);padding:16px;display:flex;flex-direction:column;gap:12px;overflow-y:auto;transition:box-shadow .3s}
.mm-pan.flash{box-shadow:inset 0 0 0 4px var(--mam)}
@media(max-width:980px){.mm-pan{border-left:0;border-top:1px solid var(--line,#E5E9F2);overflow:visible;padding-bottom:calc(24px + env(safe-area-inset-bottom,0px))}}
.mm-pan h2{margin:0;font-size:18px;font-weight:800}
.mm-pan .ins{margin:2px 0 0;color:var(--i5,#6B7488);font-size:13.5px}
.mm-score{display:flex;align-items:center;gap:14px;padding:14px;border-radius:16px;background:var(--msoft)}
.mm-score b{flex:none;font-size:40px;line-height:1;color:var(--mb);font-weight:800}
.mm-score span{font-size:13.5px;color:var(--i7,#31384F);line-height:1.4}
.mm-qs{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.mm-q{border:2px solid var(--line,#E5E9F2);border-radius:16px;padding:9px 10px;transition:border-color .25s,background .25s}
.mm-q.now{border-color:var(--mam);background:rgba(224,164,41,.08)}
.mm-q.act{border-color:var(--mb)}
.mm-q.ok{border-color:var(--mok)}.mm-q.bad{border-color:var(--mbad)}
.mm-qb{display:grid;grid-template-columns:38px minmax(0,1fr) 46px;gap:10px;align-items:center;width:100%;border:0;background:none;padding:0;text-align:left;min-height:46px;cursor:pointer}
.mm-qn{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--bg,#F6F8FC);font-weight:800;font-size:14px}
.mm-q.now .mm-qn{background:var(--mam);color:#fff}.mm-q.act .mm-qn{background:var(--mb);color:#fff}
.mm-qt{font-weight:700;font-size:14.5px;line-height:1.25}.mm-qt small{display:block;color:var(--i5,#6B7488);font-weight:500;font-size:12.5px}
.mm-box{width:46px;height:46px;border-radius:12px;border:2px dashed var(--line,#CBD3E1);display:grid;place-items:center;font-size:20px;font-weight:800;color:var(--i5,#6B7488)}
.mm-q.fill .mm-box{border-style:solid;border-color:var(--mb);color:var(--mb)}
.mm-q.rev .mm-box{border-style:solid;border-color:var(--mb);background:var(--mb);color:#fff}
.mm-q.ok .mm-box{border-color:var(--mok);background:var(--mok);color:#fff}
.mm-q.bad .mm-box{border-color:var(--mbad);background:var(--mbad);color:#fff}
.mm-why{margin:8px 0 2px 48px;font-size:13px;line-height:1.45;color:var(--i7,#31384F)}
.mm-why em{display:block;font-style:normal;color:var(--i5,#6B7488);margin-top:3px}
.mm-lis{margin:8px 0 0 48px;min-height:38px;font-size:13.5px;padding:0 12px;border-radius:11px}
.mm-help{font-size:12.5px;color:var(--i5,#6B7488);margin:0;line-height:1.5}
.mm-pact{display:flex;gap:8px;margin-top:auto}.mm-pact .mm-btn{flex:1}
`;
function css(){ if(document.getElementById('mmCss')) return; const s=document.createElement('style'); s.id='mmCss'; s.textContent=CSS; document.head.appendChild(s); }

/* =====================================================================
   SAQLASH (localStorage) — eng yaxshi natija, XP bir kunda bir marta
   ===================================================================== */
function store(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}')||{}; }catch(e){ return {}; } }
function saveStore(d){ try{ localStorage.setItem(LS,JSON.stringify(d)); }catch(e){} }
function record(id,mode,score,total){
  const d=store(); const r=d[id]||(d[id]={});
  const day=new Date().toLocaleDateString('en-CA');
  r.best=Math.max(r.best||0,score); r.last={mode,score,total,at:Date.now()};
  r.modes=r.modes||{}; r.modes[mode]=Math.max(r.modes[mode]||0,score);
  let xp=0; const k='xp_'+mode;
  if(r[k]!==day&&score>0){ xp=score*(mode==='exam'?6:4); r[k]=day; }
  saveStore(d);
  if(xp){ try{ if(typeof addXP==='function') addXP(xp); }catch(e){} }
  return xp;
}

/* =====================================================================
   OCHISH / YOPISH
   ===================================================================== */
const S={el:null,index:null,sel:null,mode:'guide',P:null};
async function open(o){
  o=o||{}; css();
  if(S.el) close(true);
  const el=document.createElement('div'); el.className='mmz'; el.id='mmz'; document.body.appendChild(el); S.el=el;
  if(o.mode&&MODES[o.mode]) S.mode=o.mode;
  try{ if(location.hash!=='#mlmap') history.pushState({wdmm:1},'','#mlmap'); }catch(e){}
  window.addEventListener('popstate',onPop);
  lobby(o.id);
}
function onPop(){ if(location.hash==='#mlmap') return; close(true); }
function close(fromPop){
  window.removeEventListener('popstate',onPop);
  if(S.P){ S.P.destroy(); S.P=null; }
  if(S.el){ S.el.remove(); S.el=null; }
  if(!fromPop){ try{ if(location.hash==='#mlmap') history.back(); }catch(e){} }
}
function top(title,sub,right){ return `<div class="mm-top"><button class="mm-ib" data-back aria-label="Orqaga">${IBACK}</button><div class="mm-tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div>${right||''}</div>`; }

/* =====================================================================
   LOBBY
   ===================================================================== */
const ART=`<svg viewBox="0 0 320 220" aria-hidden="true"><path d="M0 178 C70 150 120 200 200 176 S290 166 320 182 V220 H0Z" fill="#5FAEDB"/><path d="M0 170 C70 142 120 192 200 168 S290 158 320 174" fill="none" stroke="#E9DDBA" stroke-width="7"/><rect x="0" y="98" width="320" height="12" fill="#F1E6C8"/><rect x="154" y="18" width="12" height="86" fill="#F1E6C8"/><circle cx="160" cy="104" r="18" fill="#E9E2D0"/><circle cx="160" cy="104" r="10" fill="#8ACDEB"/><g fill="#6AAD62"><circle cx="40" cy="40" r="11"/><circle cx="276" cy="40" r="11"/><circle cx="230" cy="130" r="9"/><circle cx="82" cy="134" r="9"/><circle cx="120" cy="30" r="9"/></g><rect x="78" y="56" width="44" height="28" rx="5" fill="#F2CD72"/><rect x="186" y="54" width="40" height="30" rx="5" fill="#CFC2AC"/><rect x="188" y="122" width="44" height="28" rx="5" fill="#2F6FED"/><rect x="236" y="62" width="48" height="30" rx="5" fill="#E3C7AC"/><g font-family="Inter,sans-serif" font-weight="800" font-size="15" text-anchor="middle"><circle cx="100" cy="70" r="13" fill="#fff" stroke="#12172B" stroke-width="2.5"/><text x="100" y="75.5" fill="#12172B">A</text><circle cx="210" cy="136" r="13" fill="#fff" stroke="#12172B" stroke-width="2.5"/><text x="210" y="141.5" fill="#12172B">C</text><circle cx="206" cy="69" r="13" fill="#fff" stroke="#12172B" stroke-width="2.5"/><text x="206" y="74.5" fill="#12172B">D</text><circle cx="260" cy="77" r="13" fill="#fff" stroke="#12172B" stroke-width="2.5"/><text x="260" y="82.5" fill="#12172B">F</text></g><path d="M14 104 H136" stroke="#2F6FED" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 0"/><circle cx="136" cy="104" r="6" fill="#2F6FED"/></svg>`;
async function lobby(want){
  const el=S.el;
  el.innerHTML=top("Xarita mashqi","Multilevel · Listening Part 4")+`<div class="mm-sc"><div class="mm-lob" id="mmLob"><p class="mm-help">Yuklanmoqda…</p></div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  if(!S.index){ try{ S.index=await (await fetch(BASE+'index.v1.json',{cache:'no-cache'})).json(); }catch(e){ S.index=null; } }
  const L=$(el,'#mmLob'); if(!L) return;
  if(!S.index||!S.index.tests||!S.index.tests.length){ L.innerHTML=`<p class="mm-help">Mashqlar ro'yxati yuklanmadi. Internetni tekshirib, qayta oching.</p><button class="mm-btn" id="mmRe">Qayta urinish</button>`; $(L,'#mmRe').onclick=()=>lobby(want); return; }
  const T=S.index.tests; const st=store();
  if(!S.sel||!T.find(t=>t.id===S.sel)) S.sel=(want&&T.find(t=>t.id===want)?want:T[0].id);
  const mm=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;
  L.innerHTML=`<section class="mm-hero"><div><span class="mm-kick">Listening · Part 4 · Savollar 19–23</span><h1>Xaritani eshitib to'ldirishni 3D'da o'rganing</h1><p>Gid joylarni tasvirlaydi — xarita jonlanadi: kamera aytilgan joyga uchib boradi, yurish yo'li chiziladi, har bir so'z ovoz bilan birga yonadi. Yo'nalish so'zlari (north, on your left) qanday javobga olib borishini ko'rasiz.</p></div><div class="mm-art">${ART}</div></section>
    <h2 class="mm-h2">Mashqni tanlang</h2>
    <div class="mm-tests">${T.map((t,i)=>{ const r=st[t.id]; return `<button class="mm-test" data-id="${esc(t.id)}" aria-pressed="${t.id===S.sel}"><span class="tn">${i+1}</span><span><b>${esc(t.title)}</b><small>${esc(t.uz)} · ${esc(t.level)} · ${mm(t.dur||0)} audio · savollar ${esc(t.qs)}</small></span><span class="bs">${r&&r.best!=null?`Eng yaxshi<br><b>${r.best}/5</b>`:'Yangi'}</span></button>`; }).join('')}</div>
    <h2 class="mm-h2">Rejim</h2>
    <div class="mm-modes">${Object.entries(MODES).map(([k,m])=>`<button class="mm-mode" data-m="${k}" aria-pressed="${k===S.mode}"><b><i></i>${m.t}</b><span>${m.d}</span></button>`).join('')}</div>
    <button class="mm-btn pri mm-start" id="mmGo">Boshlash</button>
    <h2 class="mm-h2">Qanday ishlaydi</h2>
    <ol class="mm-steps"><li><b>1. Ko'rsatma</b>Topshiriq shartini eshitasiz, xaritadagi asosiy joylar va A–H harflari ko'rsatiladi.</li><li><b>2. Gid</b>Har bir joy aytilganda kamera o'sha tomonga buriladi. Tushuntirish rejimida javob va uning sababi chiqadi.</li><li><b>3. Natija</b>Har savol bo'yicha kalit ibora, xato sababi va o'sha qismni qayta eshitish.</li></ol>
    <p class="mm-note">Matn va xarita WordDrop uchun yozilgan original mashq; ovoz Kokoro neyron TTS bilan yaratilgan. Klaviatura: 1–5 savol, A–H javob, probel — pauza.</p>`;
  $$(L,'.mm-test').forEach(b=>b.onclick=()=>{ S.sel=b.dataset.id; $$(L,'.mm-test').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $$(L,'.mm-mode').forEach(b=>b.onclick=()=>{ S.mode=b.dataset.m; $$(L,'.mm-mode').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $(L,'#mmGo').onclick=()=>{ const t=T.find(x=>x.id===S.sel); if(t) play(t,S.mode); };
}

/* =====================================================================
   PLAYER
   ===================================================================== */
let THREE=null, OrbitControls=null;
async function loadThree(){
  if(THREE) return;
  THREE=await import('three');
  ({OrbitControls}=await import('three/addons/controls/OrbitControls.js'));
}
async function play(meta,mode){
  const el=S.el;
  el.innerHTML=top(meta.title,'Part 4 · '+MODES[mode].t,`<span class="mm-pill">${esc(MODES[mode].t)}</span>`)+`
  <div class="mm-app">
    <section class="mm-view" aria-label="3D xarita">
      <div class="mm-gl"></div><div class="mm-anc"></div>
      <div class="mm-comp" aria-hidden="true"><svg viewBox="-28 -28 56 56"><g class="nd"><path d="M0 -19 L7 2 L0 -2 L-7 2Z" fill="#E4484E"/><path d="M0 19 L7 -2 L0 2 L-7 -2Z" fill="#12172B" opacity=".3"/><text y="-20.5" font-size="8.5" font-weight="800" text-anchor="middle" fill="#12172B" font-family="Inter,sans-serif">N</text></g></svg></div>
      <div class="mm-tip" aria-live="polite"></div>
      <button class="mm-free" hidden>${ICAM}Avto kamera</button>
      <div class="mm-cap"><div class="mm-capin">
        <div class="mm-meta"><span class="ph">Ko'rsatma</span><span class="q" hidden></span></div>
        <div class="mm-words"></div><div class="mm-uz"></div>
        <div class="mm-ctr">
          <button class="play" aria-label="Ijro yoki pauza">${IPLAY}</button>
          <button class="rep" aria-label="Oldingi gapni qayta eshitish">${IREP}</button>
          <div class="mm-bar" role="slider" aria-label="Yozuv" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><i></i></div>
          <span class="mm-time">0:00 / 0:00</span>
          <button class="skip" hidden>O'tkazish ›</button>
          <button class="tr" aria-pressed="false" aria-label="O'zbekcha tarjima">UZ</button>
          <select class="rate" aria-label="Tezlik"><option value=".85">0.85×</option><option value="1" selected>1×</option><option value="1.1">1.1×</option></select>
        </div></div></div>
      <div class="mm-modal" hidden><div class="mm-mc"></div></div>
      <div class="mm-load"><div><span class="lt">Xarita tayyorlanmoqda…</span><i></i></div></div>
    </section>
    <aside class="mm-pan" aria-label="Savollar">
      <div><h2>Savollar 19–23</h2><p class="ins">Label the map. Choose the correct letter, A–H.</p></div>
      <div class="mm-score" hidden><b></b><span></span></div>
      <ol class="mm-qs"></ol>
      <p class="mm-help kb"></p>
      <div class="mm-pact"><button class="mm-btn pri chk" hidden>Javoblarni tekshirish</button></div>
    </aside>
  </div>`;
  $(el,'[data-back]').onclick=()=>{ if(S.P){ S.P.destroy(); S.P=null; } lobby(meta.id); };
  const ld=$(el,'.mm-load'); const prog=p=>ld.style.setProperty('--p',p+'%');
  let T;
  try{
    prog(15); const tj=fetch(meta.file,{cache:'force-cache'}).then(r=>{ if(!r.ok) throw 0; return r.json(); });
    await loadThree(); prog(55);
    T=await tj; prog(70);
    /* yozuv to'liq yuklanadi (blob): istalgan joyga aniq o'tish va sekin internetda uzilishsiz ijro */
    const ar=await fetch(T.audio,{cache:'force-cache'}); if(!ar.ok) throw 0;
    T._src=URL.createObjectURL(await ar.blob()); prog(85);
  }catch(e){ $(ld,'.lt').textContent="Yuklanmadi. Internetni tekshirib, qayta urinib ko'ring."; const b=document.createElement('button'); b.className='mm-btn'; b.textContent='Qayta urinish'; b.onclick=()=>play(meta,mode); $(ld,'div').appendChild(b); return; }
  if(!S.el) return;
  try{ S.P=new Player(el,T,mode,prog); }catch(e){ console.error(e); $(ld,'.lt').textContent="3D grafika bu qurilmada ishga tushmadi."; return; }
}

class Player{
constructor(root,T,mode,prog){
  this.root=root; this.T=T; this.mode=mode; this.M=T.map;
  this.ans={}; this.active=T.questions[0].n; this.phase='ready'; this.autoCam=true; this.dead=false;
  this.routes={}; this.anchors=[]; this.pins={}; this.tags={}; this.tw=null; this.follow=null; this.curRoute=null; this.lastShot=null;
  this.pass=1; this.stopAt=null; this.showUz=mode==='guide';
  this.Q={}; T.questions.forEach(q=>this.Q[q.n]=q);
  this.sid={}; T.script.forEach((s,i)=>this.sid[s.id]=i);
  this.prepCues();
  this.buildPanel();
  this.build3d(); prog(90);
  this.audio=new Audio(); this.audio.preload='auto'; this.audio.src=T._src||T.audio; try{ this.audio.preservesPitch=true; }catch(e){}
  this.audio.addEventListener('ended',()=>this.onEnded());
  this.bindUi();
  this.ready(prog);
}
/* ---------- cues: so'z vaqtiga bog'lanadi ---------- */
prepCues(){
  const all=[];
  this.T.script.forEach((s,i)=>{
    if(s.on) all.push({t:s.start-0.06,a:s.on,i});
    (s.c||[]).forEach(([ph,a])=>{ const at=s.t.indexOf(ph); if(at<0) return; const w=s.w.find(w=>w[1]>at)||s.w[s.w.length-1]; all.push({t:w?w[2]:s.start,a,i}); });
  });
  all.sort((x,y)=>x.t-y.t); this.cues=all; this.cp=0;
}
acts(str,instant){
  if(!str) return;
  str.split(';').forEach(a=>{
    a=a.trim(); if(!a) return;
    if(a.startsWith('g:')){ a=a.slice(2); const k=a.split(' ')[0]; if(!(this.mode==='guide'||(this.phase==='review'&&(k==='shot'||k==='pulse')))) return; }
    const [k,...r]=a.split(' ');
    if(this.mode==='exam'&&k!=='pins'&&this.phase!=='review') return;
    if(instant&&(k==='shot'||k==='compass'||k==='panel'||k==='pulse')) return;
    const f=this.ACT[k]; if(f) f.call(this,r[0],instant);
  });
}
get ACT(){ return {
  shot(n){ this.camTo(this.shot(n)); },
  route(n,inst){ this.drawRoute(n,inst); },
  tag(n){ if(n==='here') this.show(this.tags.entrance,false); this.show(this.tags[n],true); },
  pins(_,inst){ LET.forEach((L,i)=>setTimeout(()=>this.show(this.pins[L],true),inst||RM?0:i*130)); },
  pulse(L){ LET.forEach(x=>this.pins[x].b.classList.remove('pulse')); this.pins[L].b.classList.add('pulse'); },
  reveal(n){ this.reveal(+n); },
  cross(L){ const b=this.pins[L].b; b.classList.remove('pulse'); b.classList.add('x'); this.show(this.tags.staff,true); },
  focus(n){ this.focusQ(+n); },
  compass(){ this.flash($(this.root,'.mm-comp')); },
  panel(){ this.flash($(this.root,'.mm-pan')); }
}; }
shot(n){ const s=this.M.shots[n]; if(s) return s; const p=this.M.slots[n]; if(p) return {p:[p.x,p.y+10],d:320,pol:50,az:p.x<this.M.w/2?-20:20}; return null; }
flash(e){ if(!e) return; e.classList.add('flash'); setTimeout(()=>e.classList.remove('flash'),1400); }

/* ---------- panel ---------- */
buildPanel(){
  const r=this.root, ex=this.mode==='exam';
  $(r,'.mm-qs').innerHTML=this.T.questions.map(q=>`<li class="mm-q" data-n="${q.n}"><button class="mm-qb" aria-label="Savol ${q.n}: ${esc(q.t)}"><span class="mm-qn">${q.n}</span><span class="mm-qt">${esc(q.t)}<small>${esc(q.uz)}</small></span><span class="mm-box">—</span></button><p class="mm-why" hidden></p><button class="mm-btn mm-lis" hidden>${IREP.replace('<svg','<svg width="16" height="16" style="display:inline;vertical-align:-3px;margin-right:6px"')}Shu qismni qayta eshitish</button></li>`).join('');
  $(r,'.kb').textContent=this.mode==='guide'?"Javoblar gid aytgan paytda xaritada va shu yerda ochiladi. Kamerani barmoq yoki sichqoncha bilan aylantirish mumkin.":"Savolni tanlang, so'ng xaritadagi harfni bosing. Klaviatura: 1–5 savol, A–H javob, Backspace o'chiradi"+(ex?'.':', probel — pauza.');
  $(r,'.chk').hidden=this.mode==='guide';
  $(r,'.mm-qs').addEventListener('click',e=>{
    const li=e.target.closest('.mm-q'); if(!li) return; const n=+li.dataset.n;
    if(e.target.closest('.mm-lis')){ this.review(n); return; }
    if(this.mode!=='guide'&&!this.reviewMode){ this.active=n; this.paint(); }
  });
  $(r,'.chk').onclick=()=>this.check();
}
paint(){
  if(this.mode==='guide') return;
  const used={}; for(const k in this.ans) used[this.ans[k]]=k;
  $$(this.root,'.mm-q').forEach(li=>{ const n=+li.dataset.n; li.classList.toggle('act',n===this.active&&!this.reviewMode); li.classList.toggle('fill',!!this.ans[n]); if(!this.reviewMode) $(li,'.mm-box').textContent=this.ans[n]||'—'; });
  if(this.reviewMode) return;
  LET.forEach(L=>{ const b=this.pins[L].b; b.classList.toggle('sel',!!used[L]); b.classList.toggle('has',!!used[L]); $(b,'i').textContent=used[L]?String(used[L]):''; });
}
pick(L){
  if(this.mode==='guide'||this.reviewMode||this.phase==='ready') return;
  for(const k in this.ans) if(this.ans[k]===L&&+k!==this.active) delete this.ans[k];
  if(this.ans[this.active]===L) delete this.ans[this.active]; else this.ans[this.active]=L;
  const nx=this.T.questions.find(q=>!this.ans[q.n]); if(this.ans[this.active]&&nx) this.active=nx.n;
  this.paint();
}
focusQ(n){
  $$(this.root,'.mm-q').forEach(li=>li.classList.toggle('now',+li.dataset.n===n));
  const q=$(this.root,'.mm-meta .q'); q.hidden=false; q.textContent='Savol '+n;
  if(this.mode==='practice'&&!this.reviewMode){ this.active=n; this.paint(); }
  if(this.mode==='guide') this.tip(null);
}
reveal(n){
  const q=this.Q[n]; LET.forEach(x=>this.pins[x].b.classList.remove('pulse'));
  const b=this.pins[q.a].b; b.classList.add('ans','has'); $(b,'i').textContent=String(n);
  const li=$(this.root,`.mm-q[data-n="${n}"]`); li.classList.add('rev'); $(li,'.mm-box').textContent=q.a;
  const w=$(li,'.mm-why'); w.hidden=false; w.innerHTML=`<b>Kalit:</b> “${esc(q.key)}”<em>${esc(q.why)}</em>`;
  this.tip(`<b>${n} → ${q.a}</b>${esc(q.why)}`);
}
tip(html){ const t=$(this.root,'.mm-tip'); if(html){ t.innerHTML=html; t.classList.add('on'); } else t.classList.remove('on'); }

/* ---------- 3D ---------- */
W(x,y,h){ return new THREE.Vector3(x-this.M.w/2,h||0,y-this.M.h/2); }
build3d(){
  const T3=THREE, box=$(this.root,'.mm-gl'), M=this.M;
  const R=this.R=new T3.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,2)); R.shadowMap.enabled=true; R.shadowMap.type=T3.PCFSoftShadowMap;
  box.appendChild(R.domElement);
  const sc=this.scene=new T3.Scene();
  const cam=this.cam=new T3.PerspectiveCamera(36,1,1,5000);
  const ctl=this.ctl=new OrbitControls(cam,R.domElement); ctl.enableDamping=true; ctl.maxPolarAngle=1.35; ctl.minDistance=160; ctl.maxDistance=1500;
  ctl.addEventListener('start',()=>{ if(this.autoCam){ this.autoCam=false; this.tw=null; this.follow=null; if(this.mode!=='exam') $(this.root,'.mm-free').hidden=false; } });
  this.cur={tg:this.W(400,280),r:900,phi:rad(42),th:0};
  sc.add(new T3.HemisphereLight(0xEAF2FF,0x8A7A5A,1.7));
  const sun=new T3.DirectionalLight(0xFFF2DC,2.1); sun.position.set(-340,640,300); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0006;
  Object.assign(sun.shadow.camera,{left:-470,right:470,top:350,bottom:-350,near:10,far:1700}); sc.add(sun);
  const mats={}, lam=(c,o)=>mats[c+(o?1:0)]||(mats[c+(o?1:0)]=new T3.MeshLambertMaterial(Object.assign({color:c},o||{})));
  const put=(m,x,y,y0,cast=true)=>{ const p=this.W(x,y,y0); m.position.copy(p); m.castShadow=cast; m.receiveShadow=true; sc.add(m); return m; };
  const rshape=(w,d,r)=>{ const s=new T3.Shape(),X=-w/2,Y=-d/2; r=Math.min(r,w/2,d/2); s.moveTo(X+r,Y);s.lineTo(X+w-r,Y);s.quadraticCurveTo(X+w,Y,X+w,Y+r);s.lineTo(X+w,Y+d-r);s.quadraticCurveTo(X+w,Y+d,X+w-r,Y+d);s.lineTo(X+r,Y+d);s.quadraticCurveTo(X,Y+d,X,Y+d-r);s.lineTo(X,Y+r);s.quadraticCurveTo(X,Y,X+r,Y); return s; };
  const rbox=(w,d,h,r,c,x,y,y0=0,cast=true)=>{ const g=new T3.ExtrudeGeometry(rshape(w,d,r),{depth:h,bevelEnabled:false,curveSegments:5}); g.rotateX(-Math.PI/2); return put(new T3.Mesh(g,lam(c)),x,y,y0,cast); };
  const roof=(w,d,rh,c,x,y,y0)=>{ const s=new T3.Shape(); s.moveTo(-w/2-4,0); s.lineTo(w/2+4,0); s.lineTo(0,rh); s.lineTo(-w/2-4,0); const g=new T3.ExtrudeGeometry(s,{depth:d+8,bevelEnabled:false}); g.translate(0,0,-(d+8)/2); return put(new T3.Mesh(g,lam(c)),x,y,y0); };
  const cyl=(rt,rb,h,c,x,y,y0=0,seg=16)=>put(new T3.Mesh(new T3.CylinderGeometry(rt,rb,h,seg),lam(c)),x,y,y0+h/2);
  const LEAF=['#5C9E5A','#6AAD62','#4F8F52','#79B86A'];
  const tree=(x,y,s)=>{ cyl(2.2*s,2.8*s,11*s,'#7A5A3A',x,y,0,6); const m=new T3.Mesh(new T3.IcosahedronGeometry(12*s,0),lam(LEAF[(x+y)%4],{flatShading:true})); put(m,x,y,20*s); const m2=m.clone(); m2.scale.setScalar(.65); put(m2,x+5*s,y-3*s,30*s); };
  const W2=M.w/2, H2=M.h/2;
  // orol va o't
  rbox(M.w+48,M.h+48,26,34,'#8B6B4A',W2,H2,-27,false);
  rbox(M.w+30,M.h+30,1.2,28,'#A8D58E',W2,H2,-1,false);
  // daryo (SVG yo'lidan) va qum qirg'oq
  const rp=document.createElementNS('http://www.w3.org/2000/svg','path'); rp.setAttribute('d',M.river); const len=rp.getTotalLength();
  const riv=(off,c,h,shiny)=>{ const sh=new T3.Shape(); for(let i=0;i<=90;i++){ const p=rp.getPointAtLength(len*i/90); const X=Math.min(W2+7,Math.max(-W2-7,p.x-W2)), Y=-(p.y-off-H2); i?sh.lineTo(X,Y):sh.moveTo(X,Y); } sh.lineTo(W2+7,-(H2+10)); sh.lineTo(-W2-7,-(H2+10)); const g=new T3.ShapeGeometry(sh); g.rotateX(-Math.PI/2); const m=new T3.Mesh(g,shiny?new T3.MeshPhongMaterial({color:c,shininess:90,specular:0xffffff}):lam(c)); m.position.y=h; m.receiveShadow=true; sc.add(m); return m; };
  riv(9,'#E7D7AE',.4); this.water=riv(0,'#56B0DC',.9,true);
  // yo'llar va maydon
  rbox(M.w+10,22,1.4,10,'#F0E3C3',W2,260,0,false); rbox(20,238,1.4,10,'#F0E3C3',400,146,0,false);
  const rc=new T3.CatmullRomCurve3(M.routes.river.map(([x,y])=>this.W(x,y,1))); const rt=new T3.Mesh(new T3.TubeGeometry(rc,40,7,6),lam('#F0E3C3')); rt.scale.y=.12; rt.position.y=.4; sc.add(rt);
  cyl(46,46,1.6,'#E8DCC4',400,260,0,40);
  // favvora
  cyl(27,29,6,'#D9DFE2',400,260,0,32); put(new T3.Mesh(new T3.CylinderGeometry(20,20,1,32),new T3.MeshPhongMaterial({color:0x7CC8EA,shininess:100})),400,260,6.2,false);
  cyl(3,4,18,'#C7CFD3',400,260,6,10); cyl(9,4,3,'#D9DFE2',400,260,22,20);
  this.spray=put(new T3.Mesh(new T3.SphereGeometry(4,12,8),new T3.MeshPhongMaterial({color:0xBFE8FF,transparent:true,opacity:.8})),400,260,28,false);
  // tashrif markazi, darvozalar, iskala, qayiqlar, qamish
  rbox(84,54,26,6,'#E0E8DC',120,152); rbox(96,66,3,8,'#6F8379',120,152,26);
  [[8,242],[8,278],[792,242],[792,278]].forEach(([x,y])=>rbox(10,10,26,2,'#556259',x,y));
  rbox(22,56,2.2,2,'#A3784D',719,424,.6); [[710,448],[728,448],[710,430],[728,430]].forEach(([x,y])=>cyl(1.4,1.4,5,'#6D5034',x,y,-2,6));
  rbox(26,11,4,5,'#FFFFFF',662,456,.8); rbox(24,10,4,5,'#2F6FED',694,470,.8);
  for(let i=0;i<26;i++){ const x=70+((i*37)%90), y=414+((i*23)%26); cyl(.8,1.2,10+(i%4)*3,'#5D8A3E',x,y,0,4); }
  // binolar
  LET.forEach(L=>{ const s=M.slots[L], x=s.x, y=s.y;
    if(s.kind==='play'){ rbox(88,56,1.6,10,'#F2CD72',x,y,0,false); [[-24,-10],[-12,-10],[-24,2],[-12,2]].forEach(([dx,dy])=>cyl(1.3,1.3,15,'#4A5568',x+dx,y+dy,0,6)); rbox(16,16,2.5,2,'#2F6FED',x-18,y-4,15); const sl=new T3.Mesh(new T3.BoxGeometry(7,1.6,30),lam('#E4484E')); sl.rotation.x=-.5; put(sl,x-18,y+18,8); put(new T3.Mesh(new T3.SphereGeometry(11,18,10,0,Math.PI*2,0,Math.PI/2),lam('#2FB5A3')),x+20,y+6,0); cyl(1.2,1.2,14,'#4A5568',x+8,y-18,0,6); cyl(1.2,1.2,14,'#4A5568',x+32,y-18,0,6); rbox(28,3,2,1,'#4A5568',x+20,y-18,14); }
    else if(s.kind==='shed'){ rbox(64,42,22,4,'#DCCAA6',x,y); roof(64,42,13,'#9A6B4A',x,y,22); }
    else if(s.kind==='cafe'){ rbox(74,46,24,5,'#F6D6BB',x,y); rbox(84,56,3,6,'#E8664A',x,y,24); rbox(76,10,1.5,2,'#E8664A',x,y+30,16); [-24,0,24].forEach(dx=>{ cyl(5,5,1.2,'#FFFFFF',x+dx,y+42,7); cyl(.9,.9,7,'#4A5568',x+dx,y+42,0,6); }); }
    else if(s.kind==='office'){ rbox(74,46,40,4,'#CFC2AC',x,y); rbox(78,50,3,5,'#7B6F62',x,y,40); }
    else if(s.kind==='wc'){ rbox(54,38,20,4,'#CDD7DE',x,y); roof(54,38,11,'#6D7F8C',x,y,20); }
    else if(s.kind==='hall'){ rbox(82,50,34,4,'#E3C7AC',x,y); roof(82,50,18,'#8F4F3A',x,y,34); }
    else if(s.kind==='boat'){ rbox(60,34,18,4,'#BFD9E6',x,y); roof(60,34,11,'#3F6F8A',x,y,18); }
    else if(s.kind==='hide'){ rbox(44,28,14,3,'#A7845C',x,y); roof(44,28,9,'#5A4632',x,y,14); }
  });
  M.trees.forEach(([x,y],i)=>tree(x,y,.85+(i%3)*.15));
  [120,190,310,520,600,700].forEach((x,i)=>{ rbox(16,5,2,1,'#8A6A48',x,246,4); cyl(.8,.8,4,'#4A5568',x-6,246,0,4); cyl(.8,.8,4,'#4A5568',x+6,246,0,4); if(i%2) cyl(1,1,22,'#3D4752',x+20,274,0,6); });
  // yuruvchi nuqta
  const wk=this.walker=new T3.Group();
  const wb=new T3.Mesh(new T3.SphereGeometry(5.5,18,12),new T3.MeshPhongMaterial({color:0xE0A429,emissive:0x5A3A00})); wb.position.y=9; wb.castShadow=true; wk.add(wb);
  const wr=this.wring=new T3.Mesh(new T3.RingGeometry(8,11,32),new T3.MeshBasicMaterial({color:0xE0A429,transparent:true,opacity:.55,side:T3.DoubleSide})); wr.rotation.x=-Math.PI/2; wr.position.y=2; wk.add(wr);
  wk.visible=false; sc.add(wk);
  // HTML belgilar: harflar va yorliqlar
  const anc=$(this.root,'.mm-anc');
  const mk=(p)=>{ const el=document.createElement('div'); el.className='mm-a'; anc.appendChild(el); const a={el,p,on:false}; this.anchors.push(a); return a; };
  LET.forEach(L=>{ const s=M.slots[L], a=mk(this.W(s.x,s.y,s.top+6)); a.el.innerHTML=`<button class="mm-pin" data-l="${L}" aria-label="Harf ${L}"><b>${L}</b><i></i></button>`; a.b=a.el.firstChild; this.pins[L]=a; });
  for(const k in M.tags){ const t=M.tags[k], a=mk(this.W(t.p[0],t.p[1],t.h)); a.el.innerHTML=`<span class="mm-tag ${t.c||''}">${esc(t.t)}</span>`; this.tags[k]=a; }
  anc.addEventListener('click',e=>{ const p=e.target.closest('.mm-pin'); if(p) this.pick(p.dataset.l); });
  // o'lcham
  const fit=()=>{ const w=box.clientWidth,h=box.clientHeight; if(!w||!h) return; R.setSize(w,h,false); cam.aspect=w/h; cam.fov=w<600?48:36; cam.setViewOffset(w,h,0,this.mode==='exam'?0:h*.12,w,h); cam.updateProjectionMatrix(); };
  this.ro=new ResizeObserver(fit); this.ro.observe(box); fit();
  this.applyCam();
  this.v3=new T3.Vector3(); this.last=0;
  this.raf=requestAnimationFrame(t=>this.frame(t));
}
show(a,on){ if(!a) return; a.on=on; a.el.classList.toggle('on',on); a.el.style.visibility=on?'visible':'hidden'; }
applyCam(){ this.cam.position.setFromSphericalCoords(this.cur.r,this.cur.phi,this.cur.th).add(this.cur.tg); this.cam.lookAt(this.cur.tg); this.ctl.target.copy(this.cur.tg); }
syncCur(){ const sp=new THREE.Spherical().setFromVector3(this.cam.position.clone().sub(this.ctl.target)); this.cur.tg=this.ctl.target.clone(); this.cur.r=sp.radius; this.cur.phi=sp.phi; this.cur.th=sp.theta; }
camTo(sh,dur){
  if(!sh) return; this.lastShot=sh; if(!this.autoCam) return;
  const rate=this.audio?this.audio.playbackRate:1;
  dur=RM?1:(dur||1700)/Math.max(.85,rate);
  let th=rad(sh.az); while(th-this.cur.th>Math.PI) th-=2*Math.PI; while(th-this.cur.th<-Math.PI) th+=2*Math.PI;
  const k=this.cam.aspect<1.25?Math.pow(1.25/this.cam.aspect,.8):1;
  this.tw={t:performance.now(),dur,a:{tg:this.cur.tg.clone(),r:this.cur.r,phi:this.cur.phi,th:this.cur.th},b:{tg:this.W(sh.p[0],sh.p[1]),r:sh.d*k,phi:rad(sh.pol),th}};
  this.follow=null; this.curRoute=null;
}
drawRoute(n,instant){
  const T3=THREE, pts0=this.M.routes[n]; if(!pts0) return;
  if(this.routes[n]){ this.scene.remove(this.routes[n].mesh,this.routes[n].cone); }
  for(const k in this.routes){ this.routes[k].mesh.material.opacity=.35; this.routes[k].cone.material.opacity=.35; }
  const pts=pts0.map(([x,y])=>this.W(x,y,4)), curve=new T3.CatmullRomCurve3(pts,false,'catmullrom',.25);
  const seg=90, rd=10, geo=new T3.TubeGeometry(curve,seg,3.2,rd,false);
  const mat=()=>new T3.MeshPhongMaterial({color:0x2F6FED,emissive:0x0B2E8A,transparent:true,opacity:1});
  const mesh=new T3.Mesh(geo,mat()); geo.setDrawRange(0,instant?Infinity:0); this.scene.add(mesh);
  const cone=new T3.Mesh(new T3.ConeGeometry(8,16,16),mat()); const end=curve.getPointAt(1), tan=curve.getTangentAt(1);
  cone.position.copy(end).add(tan.clone().multiplyScalar(6)); cone.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0),tan); cone.visible=!!instant; this.scene.add(cone);
  const rate=this.audio.playbackRate||1;
  const r={mesh,geo,cone,curve,seg,rad:rd,t:performance.now()+(RM?0:450),dur:RM?10:2800/rate,done:!!instant};
  this.routes[n]=r; if(instant) return;
  this.walker.visible=true; this.walker.position.copy(pts[0]).setY(0);
  const p=pts0[0]; this.camTo({p,d:360,pol:50,az:this.cur.th*180/Math.PI},800);
  setTimeout(()=>{ if(!this.dead&&this.routes[n]===r&&!r.done&&this.autoCam) this.curRoute=r; },RM?0:820);
}
frame(now){
  if(this.dead) return; this.raf=requestAnimationFrame(t=>this.frame(t));
  const dt=Math.min(60,now-(this.last||now)); this.last=now;
  for(const k in this.routes){ const r=this.routes[k]; if(r.done) continue; const q=Math.max(0,Math.min(1,(now-r.t)/r.dur)), e=ease(q);
    r.geo.setDrawRange(0,Math.floor(e*r.seg)*r.rad*6); const p=r.curve.getPointAt(e); this.walker.position.set(p.x,0,p.z);
    if(r===this.curRoute) this.follow=p;
    if(q>=1){ r.done=true; r.cone.visible=true; if(r===this.curRoute){ this.curRoute=null; this.follow=null; setTimeout(()=>{ if(!this.curRoute&&this.walker) this.walker.visible=false; },900); } } }
  this.wring.scale.setScalar(1+.25*Math.sin(now/180));
  const playing=this.audio&&!this.audio.paused;
  if(this.autoCam){
    const c=this.cur, tw=this.tw;
    if(tw){ const k=Math.min(1,(now-tw.t)/tw.dur), e=ease(k); c.tg.lerpVectors(tw.a.tg,tw.b.tg,e); c.r=tw.a.r+(tw.b.r-tw.a.r)*e; c.phi=tw.a.phi+(tw.b.phi-tw.a.phi)*e; c.th=tw.a.th+(tw.b.th-tw.a.th)*e; if(k>=1) this.tw=null; }
    else{ if(this.follow){ c.tg.x+=(this.follow.x-c.tg.x)*.07; c.tg.z+=(this.follow.z-c.tg.z)*.07; } if(!RM&&this.mode!=='exam'&&(playing||this.phase==='ready')) c.th+=dt*(this.phase==='ready'?.00008:.00003); }
    this.applyCam();
  } else this.ctl.update();
  this.water.material.color.setHSL(.555,.62,.6+Math.sin(now/900)*.018);
  this.spray.position.y=28+Math.sin(now/220)*1.5;
  this.R.render(this.scene,this.cam);
  const box=this.R.domElement, w=box.clientWidth, h=box.clientHeight, v=this.v3;
  for(const a of this.anchors){ if(!a.on) continue; v.copy(a.p).project(this.cam); a.el.style.transform=`translate3d(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px,0)`; a.el.style.visibility=v.z<1?'visible':'hidden'; }
  const th=Math.atan2(this.cam.position.x-this.ctl.target.x,this.cam.position.z-this.ctl.target.z);
  this.needle.setAttribute('transform',`rotate(${(th*180/Math.PI).toFixed(1)})`);
  if(this.audio) this.sync();
}

/* ---------- audio ↔ matn ↔ kamera ---------- */
sIdx(t){ const S=this.T.script; let lo=0,hi=S.length-1,r=0; while(lo<=hi){ const m=(lo+hi)>>1; if(S[m].start-0.12<=t){ r=m; lo=m+1; } else hi=m-1; } return r; }
caption(i){
  const s=this.T.script[i]; let h='',p=0;
  s.w.forEach((w,k)=>{ h+=esc(s.t.slice(p,w[0]))+`<span data-k="${k}">${esc(s.t.slice(w[0],w[1]))}</span>`; p=w[1]; }); h+=esc(s.t.slice(p));
  const wd=$(this.root,'.mm-words'); this.capI=i; this.wk=-2;
  if(this.mode==='exam'&&this.phase!=='review'){ wd.textContent=s.sec==='intro'?"Ko'rsatma eshittirilmoqda…":`Yozuv eshittirilmoqda (${this.pass}-marta). Matn imtihondagidek ko'rsatilmaydi.`; this.spans=[]; }
  else{ wd.innerHTML=h; this.spans=$$(wd,'span'); }
  $(this.root,'.mm-uz').textContent=(this.showUz&&this.mode!=='exam')?s.uz:'';
  $(this.root,'.mm-meta .ph').textContent=s.sec==='intro'?"Ko'rsatma":(this.mode==='exam'?`Yozuv · ${this.pass}-marta`:'Gid');
  $(this.root,'.skip').hidden=!(s.sec==='intro'&&this.mode!=='exam'&&this.phase==='play');
}
sync(){
  const a=this.audio, t=a.currentTime;
  if(this.phase==='play'||this.phase==='review'){
    const i=this.sIdx(t); if(i!==this.capI) this.caption(i);
    const s=this.T.script[i]; let k=-1; for(let j=0;j<s.w.length;j++){ if(s.w[j][2]<=t) k=j; else break; }
    const kk=k>=0&&t>s.w[k][3]+.12?k+.5:k;
    if(kk!==this.wk){ this.wk=kk; this.spans.forEach((sp,j)=>{ sp.className=j<k||(j===k&&kk!==k)?'p':j===k?'n':''; }); if(t>s.end+.05) this.spans.forEach(sp=>sp.className='p'); }
    while(this.cp<this.cues.length&&this.cues[this.cp].t<=t){ const c=this.cues[this.cp++]; this.acts(c.a); }
    if(this.mode==='exam'&&this.phase==='play'){
      const sec=this.T.sections;
      if(this.pass===0&&t>=sec.intro[1]+.2){ a.pause(); this.lookTime(); }
    }
    if(this.stopAt!=null&&t>=this.stopAt){ a.pause(); this.stopAt=null; this.phase=this.prevPhase||'done'; this.ui(); }
  }
  const d=this.T.dur||a.duration||1;
  if(!this.barLast||Math.abs(this.barLast-t)>.05){ this.barLast=t; this.bar.style.setProperty('--p',(t/d*100).toFixed(2)+'%'); this.barR.setAttribute('aria-valuenow',Math.round(t/d*100)); const f=x=>`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,'0')}`; this.time.textContent=`${f(t)} / ${f(d)}`; }
}
seek(t,{apply=true}={}){
  const a=this.audio, from=a.currentTime;
  let cp=this.cues.findIndex(c=>c.t>t-.02); if(cp<0) cp=this.cues.length;
  if(apply&&t>from) for(let j=this.cp;j<cp;j++) this.acts(this.cues[j].a,true);
  this.cp=cp; a.currentTime=Math.max(0,t); this.capI=-1;
}
async playA(){ try{ await this.audio.play(); }catch(e){ toast("Ovozni yoqish uchun ekranga bir marta bosing"); } this.ui(); }
pause(){ this.audio.pause(); this.ui(); }
ui(){ const p=$(this.root,'.mm-ctr .play'); const on=!this.audio.paused; p.innerHTML=on?IPAUSE:IPLAY; p.setAttribute('aria-label',on?'Pauza':'Ijro'); }
onEnded(){
  if(this.phase==='review'){ this.phase=this.prevPhase||'done'; this.ui(); return; }
  if(this.mode==='exam'&&this.pass===1){ this.pass=2; this.modal(`<h2>Yozuv yana bir marta eshittiriladi</h2><p>Javoblaringizni tekshirib oling.</p><div class="big" id="mmCd">5</div>`); let n=5; const tk=setInterval(()=>{ if(this.dead){ clearInterval(tk); return; } n--; const c=$(this.root,'#mmCd'); if(c) c.textContent=n; if(n<=0){ clearInterval(tk); this.modal(null); this.seek(this.T.sections.main[0]-.3,{apply:false}); this.playA(); } },1000); return; }
  this.finish();
}
lookTime(){
  this.phase='look'; let n=30;
  this.modal(`<h2>Xaritani o'rganing</h2><p>Joylar va harflarni ko'rib chiqing. Keyin yozuv ikki marta eshittiriladi, to'xtatib bo'lmaydi.</p><div class="big" id="mmCd">30</div><div class="mm-row"><button class="mm-btn pri" id="mmRdy">Tayyorman</button></div>`,true);
  const go=()=>{ clearInterval(this.lk); if(this.dead) return; this.modal(null); this.phase='play'; this.pass=1; this.seek(this.T.sections.main[0]-.3,{apply:false}); this.playA(); };
  $(this.root,'#mmRdy').onclick=go;
  this.lk=setInterval(()=>{ n--; const c=$(this.root,'#mmCd'); if(c) c.textContent=n; if(n<=0) go(); },1000);
}
modal(html,keepCam){ const m=$(this.root,'.mm-modal'); if(!html){ m.hidden=true; return; } $(m,'.mm-mc').innerHTML=html; m.hidden=false; }

/* ---------- boshqaruv ---------- */
bindUi(){
  const r=this.root, ex=this.mode==='exam';
  this.bar=$(r,'.mm-bar i'); this.barR=$(r,'.mm-bar'); this.time=$(r,'.mm-time'); this.needle=$(r,'.mm-comp .nd');
  const sec=this.T.sections, d=this.T.dur;
  this.barR.innerHTML=`<i></i><em style="left:${(sec.main[0]/d*100).toFixed(2)}%"></em>`; this.bar=$(this.barR,'i');
  if(ex){ this.barR.classList.add('lock'); ['.rep','.rate','.tr'].forEach(s=>$(r,s).hidden=true); }
  const tr=$(r,'.tr'); tr.setAttribute('aria-pressed',this.showUz);
  tr.onclick=()=>{ this.showUz=!this.showUz; tr.setAttribute('aria-pressed',this.showUz); const s=this.T.script[this.capI]; $(r,'.mm-uz').textContent=this.showUz&&s?s.uz:''; };
  $(r,'.mm-ctr .play').onclick=()=>{
    if(this.phase==='ready') return this.start();
    if(ex) return;
    if(this.audio.paused){ if(this.audio.ended){ this.seek(0,{apply:false}); this.cp=0; } if(this.phase==='done') this.phase='play'; this.playA(); } else this.pause();
  };
  $(r,'.rep').onclick=()=>{ if(this.phase==='ready'||ex) return; const i=Math.max(0,this.sIdx(this.audio.currentTime)-(this.audio.currentTime-this.T.script[this.sIdx(this.audio.currentTime)].start<1.2?1:0)); this.stopAt=null; if(this.phase==='done') this.phase='play'; this.seek(this.T.script[i].start-.15); this.playA(); };
  $(r,'.skip').onclick=()=>{ this.seek(sec.main[0]-.3); this.camTo(this.shot('entrance')); this.playA(); };
  $(r,'.rate').onchange=e=>{ this.audio.playbackRate=+e.target.value; };
  this.barR.addEventListener('click',e=>{ if(ex||this.phase==='ready') return; const b=this.barR.getBoundingClientRect(); const t=(e.clientX-b.left)/b.width*d; this.stopAt=null; if(this.phase==='done') this.phase='play'; this.seek(Math.max(0,Math.min(d-.2,t))); if(this.audio.paused) this.playA(); });
  this.barR.addEventListener('keydown',e=>{ if(ex) return; if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); this.seek(Math.max(0,Math.min(d-.2,this.audio.currentTime+(e.key==='ArrowRight'?5:-5)))); } });
  $(r,'.mm-free').onclick=()=>{ this.syncCur(); this.autoCam=true; $(r,'.mm-free').hidden=true; this.camTo(this.lastShot||this.shot('overview'),1200); };
  this.key=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k=e.key.toUpperCase();
    if(k===' '&&e.target.tagName!=='BUTTON'){ e.preventDefault(); $(r,'.mm-ctr .play').click(); return; }
    if(this.mode==='guide'||this.reviewMode||this.phase==='ready') return;
    const qs=this.T.questions;
    if(/^[1-9]$/.test(k)&&qs[+k-1]){ this.active=qs[+k-1].n; this.paint(); }
    else if(LET.includes(k)&&this.pins[k].on) this.pick(k);
    else if(e.key==='Backspace'){ delete this.ans[this.active]; this.paint(); }
  };
  document.addEventListener('keydown',this.key);
}
ready(prog){
  prog(100);
  const ld=$(this.root,'.mm-load'); ld.hidden=true;
  this.caption(0); $(this.root,'.mm-words').innerHTML=this.mode==='exam'?'Imtihon sharoiti: matn ko\'rsatilmaydi.':'Tayyor bo\'lsangiz, boshlang.';
  $(this.root,'.mm-uz').textContent='';
  const m=MODES[this.mode];
  this.modal(`<h2>${esc(this.T.title)}</h2><p>${esc(m.d)}</p><div class="mm-row"><button class="mm-btn pri" id="mmStart">Boshlash</button></div>`);
  $(this.root,'#mmStart').onclick=()=>this.start();
  if(this.mode==='exam'){ (this.M.fixed||[]).forEach(k=>this.show(this.tags[k],true)); }
  this.paint();
}
start(){
  this.modal(null); this.phase='play'; this.pass=this.mode==='exam'?0:1;
  if(this.mode==='exam'){ this.camTo(this.shot('plan'),1600); this.acts('pins',false); }
  this.seek(0,{apply:false}); this.cp=0; this.playA();
}
finish(){
  this.phase='done'; this.ui(); this.camTo(this.shot('overview'),2000);
  if(this.mode==='guide'){
    this.modal(`<h2>Tushuntirish tugadi</h2><p>Endi xuddi shu xaritani o'zingiz bajarib ko'ring: javoblar ko'rsatilmaydi, oxirida natija va har savol tahlili chiqadi.</p><div class="mm-row"><button class="mm-btn pri" data-go="practice">Mashqni boshlash</button><button class="mm-btn" data-go="guide">Yana ko'rish</button></div>`);
  } else {
    const n=Object.keys(this.ans).length;
    this.modal(`<h2>Yozuv tugadi</h2><p>${n<5?`Siz ${n} ta savolga javob berdingiz. Qolganlarini belgilang yoki hozir tekshiring.`:"Barcha savollarga javob berdingiz."}</p><div class="mm-row"><button class="mm-btn pri" id="mmChk">Tekshirish</button><button class="mm-btn" id="mmCont">Davom etish</button></div>`);
    $(this.root,'#mmChk').onclick=()=>this.check(); $(this.root,'#mmCont').onclick=()=>this.modal(null);
  }
  $$(this.root,'[data-go]').forEach(b=>b.onclick=()=>{ const id=this.T.id; const meta=(S.index.tests||[]).find(t=>t.id===id); S.mode=b.dataset.go; this.destroy(); S.P=null; play(meta,b.dataset.go); });
}
check(){
  this.modal(null); this.pause(); clearInterval(this.lk); this.reviewMode=true; let sc=0;
  this.tip(null);
  LET.forEach(L=>{ this.pins[L].b.className='mm-pin'; $(this.pins[L].b,'i').textContent=''; this.show(this.pins[L],true); });
  this.T.questions.forEach(q=>{ const a=this.ans[q.n], ok=a===q.a; if(ok) sc++;
    const li=$(this.root,`.mm-q[data-n="${q.n}"]`); li.classList.remove('act','now'); li.classList.add(ok?'ok':'bad'); $(li,'.mm-box').textContent=a||'—';
    const w=$(li,'.mm-why'); w.hidden=false; w.innerHTML=(ok?"<b>To'g'ri.</b> ":`<b>To'g'ri javob: ${q.a}.</b> `)+`Kalit: “${esc(q.key)}”<em>${esc(q.why)}</em>`; $(li,'.mm-lis').hidden=false;
    const b=this.pins[q.a].b; b.classList.add(ok?'ok':'want','has'); $(b,'i').textContent=String(q.n);
    if(a&&!ok) this.pins[a].b.classList.add('bad'); });
  const xp=record(this.T.id,this.mode,sc,5);
  const s=$(this.root,'.mm-score'); s.hidden=false; $(s,'b').textContent=sc+'/5';
  $(s,'span').textContent=(sc===5?"A'lo! Hammasi to'g'ri.":sc>=3?"Yaxshi. Xato savollarning kalit qismini qayta eshitib ko'ring.":"Har savolning kalit qismini qayta eshitib, yo'nalish so'zlariga e'tibor bering.")+(xp?` +${xp} XP`:'');
  $(this.root,'.chk').hidden=true; this.phase='done'; this.prevPhase='done';
  this.camTo(this.shot('overview'),1600);
  const pan=$(this.root,'.mm-pan'); if(pan.scrollIntoView&&innerWidth<980) pan.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});
}
review(n){
  const q=this.Q[n], a=this.sid[q.k[0]], b=this.sid[q.k[1]], S0=this.T.script;
  $$(this.root,'.mm-q').forEach(li=>li.classList.toggle('now',+li.dataset.n===n));
  if(!this.autoCam){ this.syncCur(); this.autoCam=true; $(this.root,'.mm-free').hidden=true; }
  this.prevPhase='done'; this.phase='review';
  this.cp=this.cues.findIndex(c=>c.t>=S0[a].start-.1); if(this.cp<0) this.cp=this.cues.length;
  this.audio.currentTime=S0[a].start-.15; this.capI=-1; this.stopAt=S0[b].end+.2;
  this.camTo(this.shot(q.a),1400);
  if(innerWidth<980){ const v=$(this.root,'.mm-view'); v.scrollIntoView&&v.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'}); }
  this.playA();
}
destroy(){
  this.dead=true; cancelAnimationFrame(this.raf); clearInterval(this.lk);
  try{ this.audio.pause(); this.audio.removeAttribute('src'); this.audio.load(); if(this.T._src) URL.revokeObjectURL(this.T._src); }catch(e){}
  document.removeEventListener('keydown',this.key);
  try{ this.ro.disconnect(); }catch(e){}
  try{ this.ctl.dispose(); this.scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material){ [].concat(o.material).forEach(m=>m.dispose()); } }); this.R.dispose(); this.R.forceContextLoss(); }catch(e){}
}
}

window.WDMLMap={open,close};
})();
