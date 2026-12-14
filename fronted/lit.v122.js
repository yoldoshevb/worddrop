/* =====================================================================
   WordDrop v122 — «Adabiyot» rejimi (v122: kitob javoni toifalar bo'yicha rangli shisha tokchalarda, kitobga bosilganda qimirlaydi, 3 marta tez bosilganda javondan 3D shaklda chiqib ochiladi va yangi boblar sahifasiga o'tadi, orqaga qaytganda joyiga uchib tushadi; kitob tovushlari Web Audio'da yaratiladi; v121: to'plamlarda part asar nomi bo'lsa (masalan, pyesa nomi), mundarijada va bob sarlavhasida shu nom chiqadi, iqtibos rasmi ostida to'plam emas, shu asar nomi va uning ichidagi bob raqami; v120: quote.v5.js; v119: quote.v4.js; v118: iqtibos rasmida haqiqiy sahifa raqami — quote.v3.js; v117: iqtibos rasmi quote.v2.js — 3D kitob sahifasi, qo'lda chizilgan belgilar; v116: matnni belgilab iqtibos rasmi — quote.v1.js; v115: shriftlar, ko'z himoyasi, ovozli o'qish, fokus)
   ---------------------------------------------------------------------
   Alohida fayl: ilova uni faqat Adabiyot ochilganda yuklaydi.
   Ma'lumot: Supabase wd_lit_works (katalog + mundarija) va
   wd_lit_chapters (bob matni; RLS — bepul bob yoki Pro).
   Manba fayllar: content/adabiyot/<id>.json → lit-sync.
   Progress: localStorage + wd_lit_progress (hisobga kirganda sinxron).
   ===================================================================== */
(function(){
'use strict';
if(window.WDLit) return;

const LS_P='wd_lit_prog_v1', LS_SET='wd_lit_set_v1', LS_TR='wd_lit_tr_v1';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const ls=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const lsSet=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const mins=w=>Math.max(1,Math.round((w||0)/170));
const sb=()=>window.__sb;
async function ready(){ try{ await window.__sbReady; }catch(e){} return sb(); }
async function uid(){ try{ const {data}=await sb().auth.getSession(); return data&&data.session?data.session.user.id:null; }catch(e){ return null; } }
const isPro=()=>!!(window.__wdIsPro||S.canAll);

/* ---------- ikonlar ---------- */
const I={
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
  warn:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  aa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19l5-13 5 13M4.8 14.5h6.4M14.5 19l3.2-8.5 3.3 8.5M15.6 16.3h4.3"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>',
  tr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h8M8 3v2M5.5 5c.8 3 3 5.5 6 7M10.5 5c-.8 3.2-3 6-6 7.5"/><path d="M13 21l3.5-9 3.5 9M14.2 18h4.6"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2.4"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'
};

/* ---------- muqova (har asarning o'z rangi va belgisi) ---------- */
function motif(m,c){
  const a=c.accent||'#C8402B', k=c.ink||'#1D1B16';
  switch(m){
    case 'sun': return `<svg class="lc-art" viewBox="0 0 120 180" preserveAspectRatio="xMidYMid slice"><circle cx="86" cy="58" r="30" fill="${a}"/><path d="M0 132 Q30 120 60 132 T120 132 V180 H0Z" fill="${k}" opacity=".9"/><path d="M0 146 Q30 136 60 146 T120 146" stroke="${a}" stroke-width="2" fill="none" opacity=".7"/></svg>`;
    case 'eye': return `<svg class="lc-art" viewBox="0 0 120 180"><path d="M14 92 Q60 40 106 92 Q60 144 14 92Z" fill="none" stroke="${k}" stroke-width="3"/><circle cx="60" cy="92" r="17" fill="${a}"/><circle cx="60" cy="92" r="7" fill="${k}"/></svg>`;
    case 'bug': return `<svg class="lc-art" viewBox="0 0 120 180"><ellipse cx="60" cy="100" rx="24" ry="34" fill="${k}"/><path d="M36 84 L16 74M36 100 L12 100M36 116 L16 128M84 84 L104 74M84 100 L108 100M84 116 L104 128" stroke="${k}" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="62" r="11" fill="${a}"/></svg>`;
    case 'grid': return `<svg class="lc-art" viewBox="0 0 120 180">${Array.from({length:30},(_,i)=>`<rect x="${14+(i%5)*20}" y="${40+Math.floor(i/5)*20}" width="14" height="14" rx="2" fill="${i===17?a:k}" opacity="${i===17?1:.85}"/>`).join('')}</svg>`;
    default: return `<svg class="lc-art" viewBox="0 0 120 180"><rect x="20" y="60" width="80" height="80" rx="40" fill="${a}"/></svg>`;
  }
}
function cover(w,size){
  const c=w.cover||{};
  if(c.img) return `<div class="lc lc-${size||'m'} lc-img" style="--cb:${esc(c.bg||'#E7E2D8')}"><img src="${esc(c.img)}" alt="${esc(w.title)} — ${esc(w.author)}" loading="lazy" decoding="async"></div>`;
  const long=Math.max(...String(w.title).split(/\s+/).map(x=>x.length))>=10;
  return `<div class="lc lc-${size||'m'}${long?' lc-long':''}" style="--cb:${esc(c.bg||'#E7E2D8')};--ci:${esc(c.ink||'#1D1B16')};--ca:${esc(c.accent||'#C8402B')}">
    ${motif(c.motif,c)}
    <div class="lc-t"><b>${esc(w.title)}</b><span>${esc(w.author)}</span></div>
  </div>`;
}

/* ---------- holat ---------- */
const S={canAll:false,loading:true,el:null,stack:[],works:[],work:null,ch:null,chIdx:0,prog:ls(LS_P,{}),set:Object.assign({fs:19,theme:'auto',uz:false,font:'serif',lh:'m',wd:'m',al:'l',warm:0,dim:0,focus:false,rest:false,wake:false,rate:1},ls(LS_SET,{})),filter:'all',q:'',saveT:0,scrollT:0};
function prog(id){ return S.prog[id]||(S.prog[id]={cur:0,pos:0,done:[],quiz:{},t:0}); }
function saveProg(id,remote){
  const p=prog(id); p.t=Date.now(); lsSet(LS_P,S.prog);
  if(!remote) return;
  clearTimeout(S.saveT);
  S.saveT=setTimeout(async()=>{ const u=await uid(); if(!u) return;
    try{ await sb().from('wd_lit_progress').upsert({user_id:u,work_id:id,data:p,updated_at:new Date().toISOString()}); }catch(e){} },1200);
}
async function pullProg(){
  const u=await uid(); if(!u) return;
  try{ const {data}=await sb().from('wd_lit_progress').select('work_id,data');
    (data||[]).forEach(r=>{ const l=S.prog[r.work_id]; if(!l||((r.data&&r.data.t)||0)>(l.t||0)) S.prog[r.work_id]=r.data; });
    lsSet(LS_P,S.prog);
  }catch(e){}
}
function pct(w){ const p=S.prog[w.id]; if(!p||!w.toc||!w.toc.length) return 0; return Math.round(100*(p.done||[]).length/w.toc.length); }

/* ---------- yo'naltirish (orqaga tugmasi bilan ishlaydi) ---------- */
function push(view,arg){ S.stack.push([view,arg]); try{ history.pushState({wdlit:S.stack.length},'','#adabiyot'); }catch(e){} render(); }
function onPop(){ if(S.sheet){ closeSheet(); try{ history.pushState({wdlit:S.stack.length},'','#adabiyot'); }catch(e){} return; }
  const lv=S.stack.pop(); if(!S.stack.length){ close(true); return; }
  if(lv&&lv[0]==='work'&&S.stack[S.stack.length-1][0]==='lib') J.back=lv[1];
  render(); }
function back(){ try{ history.back(); }catch(e){ onPop(); } }
function render(){ const top=S.stack[S.stack.length-1]; if(!top) return; const [v,a]=top;
  stopScrollTrack(); stopExtras(); S.el.dataset.view=v;
  if(v==='lib'){ renderLib(); if(J.back){ const id=J.back; J.back=null; jRestore(); jFlyBack(id); } } else if(v==='work') renderWork(a); else if(v==='read') renderRead(a.id,a.idx); }

async function open(target){
  css();
  if(S.el) S.el.remove();
  const el=document.createElement('div'); el.className='ltz'; el.id='wdLit'; document.body.appendChild(el); S.el=el;
  applyTheme();
  el.innerHTML=`<div class="lt-wait"><span class="lt-spin"></span></div>`;
  window.addEventListener('popstate',onPop);
  document.addEventListener('keydown',onKey);
  document.body.classList.add('lit-open');
  S.loading=true; S.stack=[]; push('lib');
  await ready(); await Promise.all([loadWorks(),pullProg(),canRead()]); S.loading=false;
  if(S.stack.length===1) renderLib();
  if(target&&target.work) push('work',target.work);
}
function close(fromPop){
  window.removeEventListener('popstate',onPop); document.removeEventListener('keydown',onKey);
  stopScrollTrack(); stopExtras(); closeSheet();
  if(S.el){ S.el.remove(); S.el=null; }
  const ov=document.getElementById('wdLitOv'); if(ov) ov.remove(); J.busy=false; J.back=null; hideHint();
  if(!fromPop){ const n=S.stack.length; S.stack=[]; try{ if(n) history.go(-n); }catch(e){} }
  S.stack=[]; document.body.classList.remove('lit-open');
}
function onKey(e){
  if(!S.el||e.target.closest('input,textarea')) return;
  if(e.key==='Escape'){ if(S.sheet) closeSheet(); else back(); }
  const top=S.stack[S.stack.length-1]; if(!top||top[0]!=='read') return;
  if(e.key==='ArrowRight') goChap(S.chIdx+1); else if(e.key==='ArrowLeft') goChap(S.chIdx-1);
}

async function canRead(){ try{ const {data}=await sb().rpc('wd_lit_can_read'); S.canAll=!!data; }catch(e){} }
async function loadWorks(){
  try{ const {data,error}=await sb().from('wd_lit_works').select('id,title,author,year,edition,level,genres,cover,meta,toc,words,sort').eq('published',true).order('sort');
    if(!error) S.works=data||[]; }catch(e){}
}

/* =====================================================================
   KUTUBXONA
   ===================================================================== */
function renderLib(){
  const el=S.el;
  if(S.loading){ el.innerHTML=`<div class="lt-top"><button class="lt-ib" data-back aria-label="Orqaga">${I.back}</button><b>Adabiyot</b><span></span></div><div class="lt-wait"><span class="lt-spin"></span></div>`; $(el,'[data-back]').onclick=back; return; }
  hideHint();
  if(S.filter!=='all'&&!JCATS.some(c=>c[0]===S.filter)) S.filter='all';
  const q=S.q.trim().toLowerCase();
  const list=S.works.filter(w=>(S.filter==='all'||catOf(w)===S.filter)&&(!q||(w.title+' '+w.author+' '+((w.meta&&w.meta.title_uz)||'')).toLowerCase().includes(q)));
  const last=S.works.map(w=>({w,p:S.prog[w.id]})).filter(x=>x.p&&x.p.t&&pct(x.w)<100).sort((a,b)=>b.p.t-a.p.t)[0];
  const li=last&&covSrc(last.w);
  el.innerHTML=`
  <div class="lt-top"><button class="lt-ib" data-back aria-label="Orqaga">${I.back}</button><b>Adabiyot</b><button class="lt-ib lj-snd"></button></div>
  <div class="lt-sc" id="ltSc"><div class="lt-col lj-col">
    <header class="ll-hd">
      <h1>Kitob javoni</h1>
      <p>Jahon adabiyoti ingliz tilida, har bobda tarjima, lug'at va savollar.</p>
    </header>
    ${last?`<button class="ll-cont" data-cont="${esc(last.w.id)}">
      ${li?`<img class="lj-ci" src="${esc(li)}" alt="" width="52" height="78">`:cover(last.w,'s')}
      <div class="ll-cont-t"><small>O'qishni davom ettirish</small><b>${esc(last.w.title)}</b>
        <span>${esc((last.w.toc[last.p.cur]||{}).title||'')} · ${pct(last.w)}% o'qildi</span>
        <i class="lt-bar"><i style="width:${Math.max(4,pct(last.w))}%"></i></i></div>
      <em>${I.next}</em></button>`:''}
    <div class="ll-tools">
      <label class="ll-q">${I.search}<input id="ltQ" type="search" placeholder="Asar yoki muallif" autocomplete="off" value="${esc(S.q)}"></label>
      <div class="ll-chips"><button class="ll-chip${S.filter==='all'?' on':''}" data-f="all">Hammasi</button>${JCATS.map(([n,k])=>`<button class="ll-chip${S.filter===n?' on':''}" data-f="${esc(n)}" style="--g:${JCOL[k]}"><i></i>${esc(n)}</button>`).join('')}</div>
    </div>
    <div id="ljShelves">${list.length?jShelves(list)
    :`<div class="ll-empty">${S.works.length?'Bu so\'rov bo\'yicha asar topilmadi.':'Kitoblar yuklanmadi. Internetni tekshirib, qayta oching.'}</div>`}</div>
    <p class="ll-soon">Javon to'lib bormoqda, yangi asarlar muntazam qo'shiladi.</p>
  </div></div>
  <div class="lj-hint" role="status"></div>`;
  $(el,'[data-back]').onclick=back;
  sndBind(el);
  const cb=$(el,'[data-cont]'); if(cb) cb.onclick=()=>jOpen(cb.dataset.cont,$(cb,'img'));
  $$(el,'[data-f]').forEach(b=>b.onclick=()=>{ S.filter=b.dataset.f; renderLib(); });
  const qi=$(el,'#ltQ'); qi.oninput=()=>{ S.q=qi.value; const p=qi.selectionStart; renderLib(); const n=$(S.el,'#ltQ'); n.focus(); try{ n.setSelectionRange(p,p); }catch(e){} };
  jBind(el);
}

/* =====================================================================
   SHISHA JAVONLAR (v122): kitoblar toifalar bo'yicha rangli shisha
   tokchalarda; bosilganda qimirlaydi, 3 marta tez bosilganda javondan
   3D shaklda chiqib ochiladi va boblar sahifasiga o'tadi.
   Tovushlar kodda yaratiladi (Web Audio), fayl yuklanmaydi.
   ===================================================================== */
const JCOL={amber:'#FF9F0A',blue:'#0A84FF',green:'#30B35A',violet:'#AF52DE'};
const JCATS=[
  ['Ekzistensializm','amber',['the-stranger','kafka-the-trial','metamorphosis','kafka-the-castle','camus-the-fall','camus-the-plague','camus-exile-and-the-kingdom','camus-caligula-and-three-other-plays']],
  ['Antiutopiya','blue',['orwell-1984','orwell-animal-farm','huxley-brave-new-world','zamyatin-we']],
  ['Klassik nasr','green',['mary-shelley-frankenstein','pride-and-prejudice','melville-bartleby','tolstoy-death-of-ivan-ilyich','dostoevsky-notes-from-underground']],
  ['Falsafa','violet',['camus-myth-of-sisyphus','camus-the-rebel','nietzsche-joyful-wisdom','schopenhauer-art-of-controversy','hofstadter-godel-escher-bach']]
];
/* muqova matosi rangi (3D kitobning qattiq muqovasi va boblar sahifasidagi tugma) */
const JBC={"camus-the-fall":"#3c3c40","camus-exile-and-the-kingdom":"#333337","orwell-animal-farm":"#511b1c","kafka-the-castle":"#65120a","pride-and-prejudice":"#2c3944","camus-myth-of-sisyphus":"#17171d","camus-the-rebel":"#2c2c31","schopenhauer-art-of-controversy":"#110d08","camus-the-plague":"#181718","huxley-brave-new-world":"#1b1e35","nietzsche-joyful-wisdom":"#5b3718","melville-bartleby":"#4f4f2c","camus-caligula-and-three-other-plays":"#1f1f1e","the-stranger":"#3b333b","dostoevsky-notes-from-underground":"#545452","hofstadter-godel-escher-bach":"#080607","orwell-1984":"#451d14","kafka-the-trial":"#4d2d27","metamorphosis":"#391306","mary-shelley-frankenstein":"#4c1111","zamyatin-we":"#423b34","tolstoy-death-of-ivan-ilyich":"#544041"};
const JIDX={}; JCATS.forEach(([n,k,ids])=>ids.forEach((id,i)=>{ JIDX[id]={n,i}; }));
/* yangi asar ro'yxatda bo'lmasa, janriga qarab toifa tanlanadi */
function catOf(w){
  if(JIDX[w.id]) return JIDX[w.id].n;
  const g=w.genres||[];
  if(g.some(x=>x==='Antiutopiya'||x==='Distopiya')) return 'Antiutopiya';
  if(g[0]==='Falsafa'||g.some(x=>/^(Esse|Insho|Aforizmlar|Ilm)$/.test(x))) return 'Falsafa';
  if(g.includes('Ekzistensializm')) return 'Ekzistensializm';
  return 'Klassik nasr';
}
const catKey=n=>{ const c=JCATS.find(x=>x[0]===n); return c?c[1]:'green'; };
const boardC=w=>JBC[w.id]||((w.cover||{}).accent)||'#2A2620';
const covSrc=w=>(w.cover&&w.cover.img)||'';
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const vib=n=>{ try{ navigator.vibrate&&navigator.vibrate(n); }catch(e){} };
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const J={busy:false,tap:{el:null,n:0,t:0},hT:0,save:null,back:null};

/* ---------- tovushlar: faqat qog'oz, muqova va yog'och ovozlari ---------- */
const SND=(()=>{ let ctx=null,out=null,wn=null,bn=null,on=true;
  try{ on=localStorage.getItem('wd_lit_snd')!=='0'; }catch(e){}
  function init(){
    if(ctx){ if(ctx.state==='suspended') ctx.resume(); return; }
    const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
    try{ ctx=new AC(); }catch(e){ return; }
    const sr=ctx.sampleRate, mk=(sec,fn)=>{ const b=ctx.createBuffer(1,sr*sec,sr),d=b.getChannelData(0); fn(d); return b; };
    wn=mk(2,d=>{ for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; });
    bn=mk(2,d=>{ let l=0; for(let i=0;i<d.length;i++){ l=(l+.02*(Math.random()*2-1))/1.02; d[i]=l*3.5; } });
    /* kichik xona aks-sadosi: tovush jonli va iliq eshitilsin */
    const ir=ctx.createBuffer(2,sr*.9,sr); for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2); }
    const cv=ctx.createConvolver(); cv.buffer=ir; const wet=ctx.createGain(); wet.gain.value=.16;
    const warm=ctx.createBiquadFilter(); warm.type='lowpass'; warm.frequency.value=7000;
    out=ctx.createGain(); out.gain.value=.9;
    out.connect(warm); warm.connect(ctx.destination); out.connect(cv); cv.connect(wet); wet.connect(ctx.destination);
    if(ctx.state==='suspended') ctx.resume();
  }
  /* AudioContext faqat Adabiyot ochiq bo'lganda, foydalanuvchi bosganidan keyin yaratiladi */
  addEventListener('pointerdown',()=>{ if(on&&S.el) init(); },{capture:true,passive:true});
  addEventListener('keydown',()=>{ if(on&&S.el) init(); },{capture:true});
  const ok=()=>on&&ctx&&ctx.state==='running'&&!document.hidden;
  const now=ms=>ctx.currentTime+.01+(ms||0)/1000, R=(a,b)=>a+Math.random()*(b-a);
  function burst(buf,t,dur,type,f,q,peak,att,f2){
    const s=ctx.createBufferSource(); s.buffer=buf; s.playbackRate.value=R(.92,1.08);
    const fl=ctx.createBiquadFilter(); fl.type=type; fl.frequency.setValueAtTime(f,t); fl.Q.value=q; if(f2) fl.frequency.exponentialRampToValueAtTime(f2,t+dur);
    const g=ctx.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(peak,t+att); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(fl); fl.connect(g); g.connect(out); s.start(t,R(0,1.5)); s.stop(t+dur+.03); }
  /* qog'oz shitirlashi */
  function rustle(t,len,peak,fc){
    const n=Math.round(len*110);
    for(let i=0;i<n;i++){ const u=i/n, sh=Math.pow(Math.sin(Math.PI*Math.min(1,u*1.15)),.8);
      if(Math.random()>.35+sh*.6) continue;
      burst(wn,t+u*len+R(-.006,.006),R(.006,.024),'bandpass',fc*R(.55,1.7),R(1.2,3),peak*sh*R(.25,1),.0015); }
    burst(bn,t,len*1.1,'bandpass',fc*.35,.6,peak*.5,len*.4,fc*.55); }
  function thud(t,peak,f){ burst(bn,t,.16,'lowpass',f||220,.8,peak,.003); burst(wn,t,.035,'bandpass',f?f*5:900,1,peak*.18,.001); }
  /* mato muqova bukilishidagi g'ijirlash */
  function creak(t,len,peak){ const n=Math.round(len*60); for(let i=0;i<n;i++){ const u=i/n; if(Math.random()<.45) continue;
    burst(wn,t+u*len,R(.004,.012),'bandpass',R(900,1700),R(4,8),peak*Math.sin(Math.PI*u)*R(.3,1),.001); } }
  return {
    get on(){ return on; },
    set(v){ on=v; try{ localStorage.setItem('wd_lit_snd',v?'1':'0'); }catch(e){} if(v) init(); },
    tap(n){ if(!ok()) return; const t=now(); thud(t,.22+n*.04,260); burst(bn,t+.02,.12,'bandpass',600,1.2,.05,.01); },
    lift(){ if(!ok()) return; const t=now(); burst(bn,t,.42,'bandpass',520,1.4,.16,.05,900); rustle(t+.05,.3,.05,2600); burst(bn,t+.4,.9,'lowpass',500,.7,.05,.35); },
    open(){ if(!ok()) return; const t=now(); creak(t+.1,.6,.09); burst(bn,t+.2,.7,'bandpass',700,.7,.05,.3,1100); thud(now(930),.2,180); },
    page(ms){ if(!ok()) return; rustle(now(ms),R(.28,.36),.11,R(2600,3400)); },
    close(){ if(!ok()) return; const t=now(); rustle(t,.22,.06,2400); burst(bn,t+.18,.12,'lowpass',420,.8,.18,.004); burst(bn,t+.25,.7,'lowpass',480,.7,.04,.3); },
    place(){ if(!ok()) return; const t=now(); burst(bn,t,.22,'bandpass',520,1.4,.08,.03,380); thud(t+.16,.26,240); }
  };
})();
const SON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const SOFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 6 6"/><path d="m22 9-6 6"/></svg>';
function sndBind(el){ $$(el,'.lj-snd').forEach(b=>{
  const ui=()=>{ b.innerHTML=SND.on?SON:SOFF; b.setAttribute('aria-label',SND.on?"Ovozni o'chirish":"Ovozni yoqish"); b.setAttribute('aria-pressed',SND.on?'false':'true'); };
  ui(); b.onclick=()=>{ SND.set(!SND.on); ui(); toast(SND.on?'Tovushlar yoqildi':"Tovushlar o'chirildi"); }; }); }

/* ---------- javon ---------- */
function jShelves(list){
  const by={}; list.forEach(w=>{ const n=catOf(w); (by[n]=by[n]||[]).push(w); });
  const ord=w=>JIDX[w.id]?JIDX[w.id].i:1000+(+w.sort||0);
  return JCATS.filter(c=>by[c[0]]).map(([n,k])=>{ const ws=by[n].sort((a,b)=>ord(a)-ord(b));
    return `<section class="lj-cat" data-cat="${esc(n)}" style="--g:${JCOL[k]}"><div class="lj-cat-h"><h2>${esc(n)}</h2><span>${ws.length} ta kitob</span><button class="lt-ib" data-sc="-1" aria-label="Chapga">${I.back}</button><button class="lt-ib" data-sc="1" aria-label="O'ngga">${I.next}</button></div>
    <div class="lj-shelf"><div class="lj-rail">${ws.map(jBook).join('')}</div><i class="lj-glass" aria-hidden="true"></i></div></section>`; }).join('');
}
function jBook(w){ const s=covSrc(w);
  return `<button class="lj-bk" data-id="${esc(w.id)}" aria-label="${esc(w.title)}, ${esc(w.author)}. O'qish uchun 3 marta tez bosing">${s?`<img src="${esc(s)}" alt="" width="600" height="900" loading="lazy" decoding="async" draggable="false">`:cover(w,'m')}</button>`; }
function jArrows(r){ const c=r.closest('.lj-cat'); if(!c) return; const [a,b]=$$(c,'[data-sc]'); a.disabled=r.scrollLeft<4; b.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-4; }
function jBind(el){
  const box=$(el,'#ljShelves'); if(!box) return;
  box.onclick=e=>{
    const sc=e.target.closest('[data-sc]'); if(sc){ const r=$(sc.closest('.lj-cat'),'.lj-rail'); r.scrollBy({left:+sc.dataset.sc*r.clientWidth*.8,behavior:'smooth'}); return; }
    const bk=e.target.closest('.lj-bk'); if(!bk) return;
    if(e.detail===0){ jOpen(bk.dataset.id,$(bk,'img')); return; } // klaviatura (Enter/Space): darhol ochiladi
    jTap(bk);
  };
  $$(el,'.lj-rail').forEach(r=>{ jArrows(r); r.addEventListener('scroll',()=>{ jArrows(r); hideHint(); },{passive:true}); });
  const sc=$(el,'#ltSc'); if(sc) sc.addEventListener('scroll',hideHint,{passive:true});
}
/* bosish: qimirlash, maslahat, 3 marta tez bosilsa ochiladi */
function jTap(bk){
  if(J.busy) return; const T=J.tap, t=performance.now();
  if(T.el===bk&&t-T.t<700) T.n++; else T.n=1; T.el=bk; T.t=t;
  wiggle(bk,T.n); if(T.n<3) SND.tap(T.n); vib(T.n<3?8:[12,30,12]);
  if(T.n>=3){ T.n=0; hideHint(); jOpen(bk.dataset.id,$(bk,'img')); return; }
  showHint(bk,T.n);
}
function wiggle(el,n){ if(!el.animate||RM.matches) return; const a=2.5+n*1.5;
  el.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(-${4+n*2}px) rotate(-${a}deg)`},{transform:`translateY(-${3+n*2}px) rotate(${a*.8}deg)`},{transform:`translateY(-2px) rotate(-${a*.45}deg)`},{transform:'translateY(0) rotate(0)'}],{duration:460,easing:'ease-out'}); }
function showHint(bk,n){
  const h=S.el&&$(S.el,'.lj-hint'), w=S.works.find(x=>x.id===bk.dataset.id); if(!h||!w) return;
  h.innerHTML=`<b>${esc(w.title)}</b>O'qish uchun kitobni 3 marta tez bosing<div class="lj-dots">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`;
  const r=bk.getBoundingClientRect(), hw=h.offsetWidth, hh=h.offsetHeight;
  let x=r.left+r.width/2-hw/2; x=Math.max(12,Math.min(innerWidth-hw-12,x));
  let y=r.top-hh-12, below=false; if(y<70){ y=r.bottom+12; below=true; }
  h.style.left=x+'px'; h.style.top=y+'px'; h.style.setProperty('--ax',(r.left+r.width/2-x)+'px'); h.classList.toggle('below',below);
  h.classList.add('on'); clearTimeout(J.hT); J.hT=setTimeout(hideHint,2800);
}
function hideHint(){ const h=S.el&&$(S.el,'.lj-hint'); if(h) h.classList.remove('on'); clearTimeout(J.hT); }
/* javondagi joy (pastga aylantirish va har bir tokcha) saqlanadi: qaytganda kitob o'z joyiga uchib tushadi */
function jSave(){ const sc=S.el&&$(S.el,'#ltSc'); if(!sc||!$(S.el,'#ljShelves')) return; const rails={};
  $$(S.el,'.lj-cat').forEach(c=>{ const r=$(c,'.lj-rail'); if(r) rails[c.dataset.cat]=r.scrollLeft; }); J.save={top:sc.scrollTop,rails}; }
function jRestore(){ const s=J.save; if(!s||!S.el) return; const sc=$(S.el,'#ltSc');
  $$(S.el,'.lj-cat').forEach(c=>{ const r=$(c,'.lj-rail'), v=s.rails[c.dataset.cat]; if(r&&v){ r.scrollLeft=v; jArrows(r); } }); if(sc) sc.scrollTop=s.top; }

/* ---------- 3D: kitob javondan chiqib, markazda ochiladi ---------- */
function jOv(){ let o=document.getElementById('wdLitOv');
  if(!o){ o=document.createElement('div'); o.id='wdLitOv'; o.className='lj-ov'; o.setAttribute('aria-hidden','true'); o.innerHTML='<div class="lj-scrim"></div><div class="lj-light"></div>'; document.body.appendChild(o); }
  return o; }
function dims(){ const W=Math.min(innerWidth*.45,250,innerHeight*.37),H=W*1.5; return {W,H,cx:innerWidth/2,cy:innerHeight*.44,T:Math.max(12,W*.11),o:Math.max(3,W*.022)}; }
/* xatcho'p lentasi: toifaga qarab rang, eni, uchi va mato turi */
const RIB={
  amber:[{c:[123,30,43],w:.042,rh:.22,x:.14,end:'v',gl:.55}],
  blue:[{c:[45,51,61],w:.03,rh:.16,x:.15,end:'slant',gl:.18}],
  green:[{c:[30,74,55],w:.034,rh:.22,x:.12,end:'fringe',gl:.45},{c:[169,132,58],w:.027,rh:.15,x:.19,end:'fringe',gl:.6}],
  violet:[{c:[42,40,88],w:.052,rh:.25,x:.15,end:'swallow',gl:.25}]
};
/* lenta erkin mato kabi: zanjir, og'irlik, havo tebranishi va buralish */
function ribSim(f,w,m){
  const pg=$(f,'.lj-pg'); if(!pg) return {kick(){}};
  const id=w.id, NS='http://www.w3.org/2000/svg', pw=m.W-m.o, ph=m.H-2*m.o, seed=[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7);
  const svg=document.createElementNS(NS,'svg'); svg.setAttribute('class','lj-rsv'); svg.setAttribute('width',pw); svg.setAttribute('height',ph);
  pg.insertBefore(svg,$(pg,'.lj-sweep'));
  const mk=(t,a)=>{ const e=document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); svg.appendChild(e); return e; };
  const R=(RIB[catKey(catOf(w))]||RIB.amber).map((c,k)=>{
    const N=24, len=ph+3+m.W*c.rh*(1+((seed>>k)%5)*.06), L=len/(N-1), x0=pw*c.x, wd=Math.max(4,m.W*c.w);
    const P=[...Array(N)].map((_,i)=>({x:x0,y:-3+i*L,px:x0,py:-3+i*L}));
    const sh=mk('path',{fill:'rgba(40,24,6,.2)',stroke:'rgba(40,24,6,.09)','stroke-width':2.4,'stroke-linejoin':'round',transform:'translate(1.3 2.2)'});
    const q=[...Array(N-1)].map(()=>mk('path',{'stroke-width':.7,'stroke-linejoin':'round'}));
    const th=c.end==='fringe'?mk('path',{fill:'none','stroke-width':.55,'stroke-linecap':'round'}):null;
    return {c,N,L,x0,w:wd,P,sh,q,th,ph:(seed%13)*.7+k*2.1,fr:[...Array(7)].map(()=>[Math.random(),2+Math.random()*4])};
  });
  const G=1100, dt=1/120; let t=0, acc=0, last=0, raf=0;
  function step(){ t+=dt;
    const gust=.65+.35*Math.sin(t*.21+1.3)*Math.sin(t*.13);
    R.forEach(r=>{ const P=r.P, wind=(Math.sin(t*.37+r.ph)*40+Math.sin(t*.61+r.ph*1.7)*26+Math.sin(t*.93+r.ph*.6)*14+Math.sin(t*1.41+r.ph*2.3)*7)*gust;
      for(let i=1;i<r.N;i++){ const p=P[i], hd=(p.y-ph)/(r.L*r.N*.25), hang=hd>0, d=hang?.994:.9;
        const vx=(p.x-p.px)*d, vy=(p.y-p.py)*d; p.px=p.x; p.py=p.y;
        const ax=hang?wind*Math.min(1,hd)*(1+.15*Math.sin(t*.5+i*.07)):(r.x0-p.x)*6;
        p.x+=vx+ax*dt*dt; p.y+=vy+G*dt*dt; }
      for(let it=0;it<10;it++){ P[0].x=r.x0; P[0].y=-3;
        for(let i=0;i<r.N-1;i++){ const a=P[i], b=P[i+1], dx=b.x-a.x, dy=b.y-a.y, dd=Math.hypot(dx,dy)||1, df=(dd-r.L)/dd;
          if(i===0){ b.x-=dx*df; b.y-=dy*df; } else { a.x+=dx*df*.5; a.y+=dy*df*.5; b.x-=dx*df*.5; b.y-=dy*df*.5; } } }
    }); }
  const col=(c,f,g)=>`rgb(${c.map(v=>Math.round(Math.min(255,v*f+(255-v*f)*g))).join(',')})`;
  function draw(){
    R.forEach(r=>{ const P=r.P, N=r.N, Lp=[], Rp=[], tw=[];
      for(let i=0;i<N;i++){ const a=P[Math.max(0,i-1)], b=P[Math.min(N-1,i+1)]; let tx=b.x-a.x, ty=b.y-a.y; const l=Math.hypot(tx,ty)||1; tx/=l; ty/=l;
        const hf=Math.min(1,Math.max(0,(P[i].y-ph)/(r.L*6))), u=i/N, ang=.08*Math.sin(t*.6+r.ph+u*2)+hf*.5*Math.sin(t*.8+r.ph+u*1.6);
        const hw=r.w/2*Math.max(.5,Math.abs(Math.cos(ang))); tw.push(ang);
        Lp.push([P[i].x-ty*hw,P[i].y+tx*hw]); Rp.push([P[i].x+ty*hw,P[i].y-tx*hw]); P[i].tx=tx; P[i].ty=ty; }
      const e=P[N-1], cut=r.c.end, f2=v=>v.map(n=>n.toFixed(2)).join(' ');
      let endL=Lp[N-1], endR=Rp[N-1], mid=null;
      if(cut==='v'||cut==='swallow'){ const dpt=r.w*(cut==='v'?.55:1.05); mid=[e.x-e.tx*dpt,e.y-e.ty*dpt]; }
      if(cut==='slant'){ endL=[endL[0]+e.tx*r.w*.9,endL[1]+e.ty*r.w*.9]; }
      for(let i=0;i<N-1;i++){ const lastQ=i===N-2, a=lastQ?endL:Lp[i+1], b=lastQ?endR:Rp[i+1];
        const pts=[Lp[i],a].concat(lastQ&&mid?[mid]:[]).concat([b,Rp[i]]);
        const g=Math.abs(Math.cos(tw[i])), fy=(P[i].y-ph)/(r.w*1.3), fold=1-.26*Math.exp(-fy*fy);
        const gloss=Math.pow(Math.max(0,Math.sin(tw[i]*2+.55)),3)*r.c.gl*.6;
        const c=col(r.c.c,(.62+.5*g)*fold,gloss); r.q[i].setAttribute('d','M'+pts.map(f2).join('L')+'Z'); r.q[i].setAttribute('fill',c); r.q[i].setAttribute('stroke',c); }
      r.sh.setAttribute('d','M'+Lp.slice(0,N-1).concat([endL]).concat(mid?[mid]:[]).concat([endR]).concat(Rp.slice(0,N-1).reverse()).map(f2).join('L')+'Z');
      if(r.th){ let d=''; r.fr.forEach(([u,l])=>{ const x=endL[0]+(endR[0]-endL[0])*u, y=endL[1]+(endR[1]-endL[1])*u, sw=Math.sin(t*.9+u*9)*.5; d+=`M${x.toFixed(2)} ${y.toFixed(2)}l${(e.tx*l+sw).toFixed(2)} ${(e.ty*l).toFixed(2)}`; });
        r.th.setAttribute('d',d); r.th.setAttribute('stroke',col(r.c.c,.8,.08)); }
    }); }
  for(let i=0;i<360;i++) step(); draw();
  function loop(ts){ if(!f.isConnected){ cancelAnimationFrame(raf); return; }
    if(!last) last=ts; acc+=Math.min(.1,(ts-last)/1000); last=ts; let n=0; while(acc>=dt&&n<8){ step(); acc-=dt; n++; } if(n) draw(); raf=requestAnimationFrame(loop); }
  raf=requestAnimationFrame(loop);
  return {kick(v){ R.forEach(r=>r.P.forEach((p,i)=>{ if(p.y>ph*.85) p.px-=v*.2*(i/r.N); })); }};
}
/* varaq: bitta butun sahifa; egilish yorug'lik va soya bilan beriladi */
function flipLeaf(l,i,delay,dur){
  const fc=$$(l,'.lj-sh'), cl=$$(l,'.lj-cl'), z0=-(i+1), z1=2+i*1.2;
  return new Promise(res=>{ let t0=null;
    function fr(ts){ if(!l.isConnected) return res(); if(t0===null) t0=ts+delay;
      const p=Math.min(1,Math.max(0,(ts-t0)/dur)), e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      const A=-180*e, s=Math.abs(Math.sin(A*Math.PI/180)), mid=p>0&&p<1;
      l.style.transform=`translateZ(${(z0+(z1-z0)*e).toFixed(2)}px) rotateY(${A.toFixed(2)}deg)`;
      fc.forEach(x=>x.style.opacity=mid?(.32*Math.pow(s,1.6)).toFixed(3):'0');
      cl.forEach((x,k)=>{ x.style.opacity=mid?(Math.sin(Math.PI*p)*.95).toFixed(3):'0'; x.style.backgroundPosition=`${(k?p:1-p)*100}% 0`; });
      if(p<1) requestAnimationFrame(fr); else res(); }
    requestAnimationFrame(fr); });
}
function leafHTML(i,back){
  return `<div class="lj-lf" style="transform:translateZ(${-(i+1)}px)"><div class="lj-face lj-ff"><div class="lj-pin lj-paper"></div><i class="lj-cl"></i><i class="lj-sh"></i></div><div class="lj-face lj-fb"><div class="lj-pin lj-pb lj-paper">${back}</div><i class="lj-cl"></i><i class="lj-sh"></i></div></div>`;
}
function buildBook(w,m,ov){
  $$(ov,'.lj-fly,.lj-mote,.lj-shd').forEach(x=>x.remove());
  const mt=w.meta||{}, img=esc(covSrc(w)), ed=w.edition==='study'?"O'quv nashri":"To'liq matn";
  const sd=document.createElement('div'); sd.className='lj-shd'; Object.assign(sd.style,{left:(m.cx-m.W*1.1)+'px',top:(m.cy+m.H/2-m.H*.06)+'px',width:(m.W*2.2)+'px',height:(m.H*.16)+'px'}); ov.appendChild(sd);
  const f=document.createElement('div'); f.className='lj-fly';
  Object.assign(f.style,{left:(m.cx-m.W/2)+'px',top:(m.cy-m.H/2)+'px',width:m.W+'px',height:m.H+'px'});
  f.style.setProperty('--W',m.W+'px'); f.style.setProperty('--o',m.o+'px'); f.style.setProperty('--bc',boardC(w));
  f.innerHTML=`<div class="lj-rig">
    <div class="lj-bd" style="transform:translateZ(${-m.T}px)"><div class="lj-face lj-cloth"></div><div class="lj-face lj-fb lj-cloth"><img src="${img}" alt=""></div></div>
    <div class="lj-sp lj-cloth" style="width:${m.T}px;transform:rotateY(90deg)"></div>
    <div class="lj-ed" style="left:${m.W-m.o}px;top:${m.o}px;bottom:${m.o}px;width:${m.T-2}px;transform:translateZ(-1px) rotateY(90deg)"></div>
    <div class="lj-pg lj-paper" style="transform:translateZ(-3.5px)"><div class="lj-tp"><span class="lj-au">${esc(w.author)}</span><span class="lj-tt">${esc(w.title)}</span>${mt.title_uz?`<span class="lj-uz">${esc(mt.title_uz)}</span>`:''}<i class="lj-rule"></i><span class="lj-imp">WORDDROP<span>${ed}</span></span></div><i class="lj-sweep"></i></div>
    ${leafHTML(0,'')}${leafHTML(1,`<div class="lj-vs"><p><b>${esc(w.title)}</b><br>${esc(w.author)}${w.year?', '+esc(w.year):''}</p><p>${ed}. Ingliz tilidagi matn har bobda o'zbekcha tarjima, lug'at va savollar bilan.</p><p>${(w.toc||[]).length} bob${w.level?' · '+esc(w.level):''}<br>© WordDrop, ${new Date().getFullYear()}</p></div>`)}
    <div class="lj-cv" style="transform:translateZ(0)"><div class="lj-face lj-ff"><img src="${img}" alt=""><i class="lj-sh"></i></div><div class="lj-face lj-fb lj-cloth"><i class="lj-ep"></i><i class="lj-sh"></i></div></div>
  </div>`;
  ov.appendChild(f); f._rib=ribSim(f,w,m); return f;
}
const tf=(x,y,z,s,r)=>`translate3d(${x}px,${y}px,${z}px) scale(${s}) rotateY(${r}deg)`;
const SHK=[{opacity:0},{opacity:1,offset:.5},{opacity:0}];
function motes(m,ov){ for(let i=0;i<9;i++){ const s=document.createElement('i'); s.className='lj-mote';
  const x=m.cx+(Math.random()-.5)*m.W*2.2, y=m.cy+(Math.random()-.3)*m.H*.9; s.style.left=x+'px'; s.style.top=y+'px'; ov.appendChild(s);
  s.animate([{transform:'translate(0,0)',opacity:0},{opacity:.55+Math.random()*.35,offset:.3},{transform:`translate(${(Math.random()-.5)*30}px,${-40-Math.random()*50}px)`,opacity:0}],{duration:2400+Math.random()*1400,delay:Math.random()*500,easing:'ease-out',fill:'forwards'}); } }
function settle(a){ try{ a.commitStyles(); a.cancel(); }catch(e){} }
function jClean(ov){ if(!ov) return; $$(ov,'.lj-light').forEach(x=>x.getAnimations&&x.getAnimations().forEach(a=>a.cancel())); $$(ov,'.lj-fly,.lj-mote,.lj-shd').forEach(x=>x.remove()); ov.classList.remove('on','now'); }
async function jOpen(id,img){
  if(J.busy) return; const w=S.works.find(x=>x.id===id); if(!w) return;
  hideHint(); jSave();
  if(!img||RM.matches||!document.body.animate||!covSrc(w)){ push('work',id); return; }
  J.busy=true;
  const ov=jOv(), m=dims(), f=buildBook(w,m,ov), r=img.getBoundingClientRect();
  const s=r.width/m.W, dx=r.left+r.width/2-m.cx, dy=r.top+r.height/2-m.cy;
  f.style.transform=tf(dx,dy,0,s,0);
  img.style.visibility='hidden'; ov.classList.add('on');
  SND.lift(); f._rib.kick(-6);
  try{
    const fl=f.animate([{transform:tf(dx,dy,0,s,0)},{transform:tf(dx,dy-r.height*.28,40,s*1.12,0),offset:.2},{transform:tf(dx*.4,dy*.4-70,150,(s+1)/2*1.05,-180),offset:.62},{transform:tf(0,0,0,1,-360)}],{duration:1300,easing:'cubic-bezier(.5,.05,.25,1)',fill:'forwards'});
    await fl.finished; settle(fl);
    const rig=$(f,'.lj-rig'), cv=$(f,'.lj-cv'), lf=$$(f,'.lj-lf'), E='cubic-bezier(.42,0,.2,1)';
    $(ov,'.lj-light').animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:1400,easing:'ease-out',fill:'forwards'});
    $(ov,'.lj-shd').animate([{opacity:0,transform:'scaleX(.5)'},{opacity:1,transform:'scaleX(1)'}],{duration:1000,easing:E,fill:'forwards'});
    motes(m,ov); vib(12); SND.open(); lf.forEach((l,i)=>SND.page(380+i*240+200));
    f._rib.kick(9);
    const ra=rig.animate([{transform:'translateX(0) rotateX(0deg)'},{transform:`translateX(${m.W/2}px) rotateX(7deg)`}],{duration:1000,easing:E,fill:'forwards'});
    cv.animate([{transform:'translateZ(0) rotateY(0deg)'},{transform:'translateZ(1px) rotateY(-180deg)'}],{duration:1050,easing:E,fill:'forwards'});
    $$(cv,'.lj-sh').forEach(x=>x.animate(SHK,{duration:1050,easing:E}));
    const la=lf.map((l,i)=>flipLeaf(l,i,380+i*240,980));
    await la[1]; settle(ra);
    await wait(1250);
  }catch(e){}
  const top=S.stack[S.stack.length-1];
  if(S.el&&top&&top[0]==='lib'){ S.ljAnim=true; push('work',id); }
  try{ f.animate([{transform:tf(0,0,0,1,-360),opacity:1},{transform:tf(0,-14,40,1.06,-360),opacity:1}],{duration:520,easing:'ease-in',fill:'forwards'}); }catch(e){}
  ov.classList.remove('on');
  await wait(520); jClean(ov);
  J.busy=false;
}
/* orqaga: kitob yopilib, javondagi joyiga uchib qaytadi */
async function jFlyBack(id){
  const w=S.works.find(x=>x.id===id), bk=S.el&&$$(S.el,'.lj-bk').find(b=>b.dataset.id===id), img=bk&&$(bk,'img');
  if(!w||!img||J.busy||RM.matches||!document.body.animate) return;
  const r=img.getBoundingClientRect(), rail=bk.closest('.lj-rail'), rr=rail?rail.getBoundingClientRect():r;
  if(r.width===0||r.bottom<0||r.top>innerHeight||r.right<rr.left||r.left>rr.right) return;
  J.busy=true;
  const ov=jOv(), m=dims(), f=buildBook(w,m,ov), s=r.width/m.W, dx=r.left+r.width/2-m.cx, dy=r.top+r.height/2-m.cy;
  f.style.transform=tf(0,0,0,.9,0); ov.classList.add('now','on'); void ov.offsetWidth; ov.classList.remove('now');
  img.style.visibility='hidden';
  await wait(120);
  try{
    const a=f.animate([{transform:tf(0,0,0,.9,0)},{transform:tf(dx*.5,dy*.5-60,80,(s+.9)/2,-20),offset:.5},{transform:tf(dx,dy-r.height*.2,20,s*1.08,0),offset:.85},{transform:tf(dx,dy,0,s,0)}],{duration:900,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
    SND.close(); setTimeout(()=>ov.classList.remove('on'),620);
    await a.finished;
  }catch(e){}
  jClean(ov); img.style.visibility=''; SND.place();
  if(bk.animate) bk.animate([{transform:'translateY(-6px)'},{transform:'translateY(0)'},{transform:'translateY(-2px)'},{transform:'translateY(0)'}],{duration:420,easing:'ease-out'});
  J.busy=false;
}

/* =====================================================================
   ASAR SAHIFASI
   ===================================================================== */
// part: raqam (1, 2…) — «N-qism»; matn (masalan, «Caligula») — to'plam ichidagi alohida asar nomi
const namedPart=p=>typeof p==='string'&&p.trim()!==''&&isNaN(+p);
const partName=p=>namedPart(p)?esc(p):p+'-qism';
const hmin=x=>x<60?x+' daq':(Math.round(x/30)/2).toString().replace('.',',')+' soat';
function renderWork(id){
  const w=S.works.find(x=>x.id===id); if(!w){ back(); return; }
  S.work=w; const m=w.meta||{}, p=prog(id), done=new Set(p.done||[]);
  const started=(p.done||[]).length||p.pos>0||p.cur>0;
  const parts=[...new Set(w.toc.map(c=>c.part).filter(x=>x!=null))];
  const anim=!!S.ljAnim; S.ljAnim=false;
  const img=covSrc(w), ed=w.edition==='study'?"O'quv nashri":"To'liq matn", pc=pct(w);
  const row=c=>{ const lk=!c.free&&!isPro(), dn=done.has(c.idx), now=!!started&&p.cur===c.idx;
    return `<button class="wk-ch${dn?' done':''}${now?' now':''}${lk?' lk':''}" data-ch="${c.idx}" style="--i:${Math.min(c.idx,14)}">
      <i class="wk-n">${c.idx+1}</i>
      <span class="wk-t"><b>${esc(c.title)}</b>${c.title_uz?`<small>${esc(c.title_uz)}</small>`:''}</span>
      <span class="wk-m">${lk?`<em class="wk-lk" aria-label="Pro">${I.lock}</em>`:now?'Shu yerda':`${c.free&&!isPro()?'<em class="wk-free">Bepul</em>':''}${mins(c.words)} daq`}</span>
    </button>`; };
  const toc=parts.length>1?parts.map(pt=>`<h3 class="wk-part">${partName(pt)}</h3>${w.toc.filter(c=>c.part===pt).map(row).join('')}`).join(''):w.toc.map(row).join('');
  const dl=(a,k1,k2)=>(a||[]).length?`<dl class="wk-cl">${a.map(c=>`<dt>${esc(c[k1])}</dt><dd>${esc(c[k2])}</dd>`).join('')}</dl>`:'';
  S.el.innerHTML=`
  <div class="lj-wk${anim?' anim':''}" style="--bc:${esc(boardC(w))}">
  <div class="lt-top"><button class="lt-ib" data-back aria-label="Javonga qaytish">${I.back}</button><b>${esc(w.title)}</b><button class="lt-ib lj-snd"></button></div>
  <div class="lt-sc" id="ltSc"><div class="wk">
    <section class="wk-hero">${img?`<div class="wk-bg" style="background-image:url('${esc(img)}')"></div>`:''}
      <div class="wk-cv">${img?`<img src="${esc(img)}" alt="${esc(w.title)}, ${esc(w.author)}" width="600" height="900">`:cover(w,'m')}</div>
      <div><p class="wk-au">${esc(w.author)}</p><h1>${esc(w.title)}</h1>${m.title_uz?`<p class="wk-uz">${esc(m.title_uz)}${m.orig_title?` <span>(${esc(m.orig_title)})</span>`:''}</p>`:''}<div class="wk-orn" aria-hidden="true"><i></i><b></b><i></i></div></div>
    </section>
    <div class="wk-st"><div><b>${w.toc.length}</b><small>bob</small></div><div><b>${hmin(mins(w.words))}</b><small>o'qish</small></div><div><b>${esc(w.level||'—')}</b><small>daraja</small></div><div><b>${esc(w.year||'—')}</b><small>yil</small></div></div>
    <div class="wk-go">
      <button class="wk-cta" data-start>${I.play}${started?`Davom ettirish · ${p.cur+1}-bob`:"O'qishni boshlash"}</button>
      ${pc?`<div class="wk-pr"><i><i style="width:${pc}%"></i></i>${pc}% o'qildi</div>`:''}
      ${m.warn_uz?`<button class="wk-warn" data-warn>${I.warn}<span>O'qishdan oldin: ogohlantirish</span></button>`:''}
    </div>
    <nav class="wk-tabs"><button class="on" data-tab="toc">Mundarija</button><button data-tab="about">Asar haqida</button></nav>
    <section class="wk-pane" data-pane="toc">
      ${toc}
      ${!isPro()?`<div class="lw-pro"><b>Barcha boblar Pro'da</b><p>Birinchi bob hammaga ochiq. Pro bilan barcha asarlarning har bir bobi, tarjimasi, lug'ati va savollari ochiladi.</p><button data-pro>Pro'ni ko'rish</button></div>`:''}
    </section>
    <section class="wk-pane wk-ab" data-pane="about" hidden>
      ${m.blurb_uz?`<p class="lead">${esc(m.blurb_uz)}</p>`:''}
      <dl class="wk-dl"><dt>Muallif</dt><dd>${esc(w.author)}</dd>${m.orig_title?`<dt>Asl nomi</dt><dd>${esc(m.orig_title)}</dd>`:''}${w.year?`<dt>Birinchi nashr</dt><dd>${esc(w.year)}</dd>`:''}<dt>Nashr</dt><dd>${ed}</dd>${w.level?`<dt>Daraja</dt><dd>${esc(w.level)}</dd>`:''}<dt>Hajm</dt><dd>${w.toc.length} bob · ~${(w.words||0).toLocaleString('en').replace(/,/g,' ')} so'z</dd><dt>Har bobda</dt><dd>Tarjima, lug'at, savollar</dd></dl>
      ${m.warn_uz?`<div class="wk-note warn"><b>Ogohlantirish</b><p>${esc(m.warn_uz)} ${WARN_GEN}</p></div>`:''}
      ${m.why_uz?`<h3>Nega o'qish kerak</h3><p>${esc(m.why_uz)}</p>`:''}
      ${m.author_uz?`<h3>Muallif</h3><p>${esc(m.author_uz)}</p>`:''}
      ${(m.characters||[]).length?`<h3>Qahramonlar</h3>${dl(m.characters,'name','uz')}`:''}
      ${(m.themes||[]).length?`<h3>Asosiy mavzular</h3>${dl(m.themes,'t','uz')}`:''}
      ${m.edition_uz?`<div class="wk-note"><b>${w.edition==='study'?"O'quv nashri haqida":'Matn manbasi'}</b><p>${esc(m.edition_uz)}</p></div>`:''}
    </section>
  </div></div></div>`;
  const el=S.el, wk=$(el,'.lj-wk'), sc=$(el,'#ltSc');
  $(el,'[data-back]').onclick=back;
  sndBind(el);
  $(el,'[data-start]').onclick=()=>openChap(id,started?p.cur:0);
  $$(el,'[data-ch]').forEach(b=>b.onclick=()=>openChap(id,+b.dataset.ch));
  const pb=$(el,'[data-pro]'); if(pb) pb.onclick=openPro;
  const wt=$(el,'[data-warn]'); if(wt) wt.onclick=()=>warnSheet(w,()=>openChap(id,started?p.cur:0));
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>{ $$(el,'[data-tab]').forEach(x=>x.classList.toggle('on',x===b)); $$(el,'[data-pane]').forEach(x=>x.hidden=x.dataset.pane!==b.dataset.tab); });
  sc.addEventListener('scroll',()=>wk.classList.toggle('scr',sc.scrollTop>150),{passive:true});
}
function openPro(){ if(window.__wdOpenPro) window.__wdOpenPro(); else toast("Pro bo'limi topilmadi"); }
const WARN_GEN="Asar o'z davrining mahsuli: unda bugun noto'g'ri, kamsituvchi yoki og'ir deb hisoblanadigan qarashlar va sahnalar uchrashi mumkin. Matn adabiy va tarixiy qadri uchun o'zgartirilmasdan berilgan. Bu qarashlar muallif va uning davriga tegishli — WordDrop ularni qo'llab-quvvatlamaydi va ular o'quvchida uyg'otishi mumkin bo'lgan noqulaylik uchun javobgar emas.";
function warnSheet(w,go){
  const m=w.meta||{};
  sheet(`<div class="ls-lock"><div class="ls-li ls-warn">${I.warn}</div><h3>O'qishdan oldin</h3>
    <p class="lw-wsp">${esc(m.warn_uz)}</p><p>${WARN_GEN}</p>
    <button class="lt-cta" data-ok>Tushundim, o'qishni boshlash</button>
    <button class="lt-ghost" data-no>Hozircha emas</button></div>`, sh=>{
    $(sh,'[data-ok]').onclick=()=>{ const a=ls('wd_lit_warn',{}); a[w.id]=1; lsSet('wd_lit_warn',a); closeSheet(); go(); };
    $(sh,'[data-no]').onclick=closeSheet;
  });
}
function openChap(id,idx){
  const w=S.works.find(x=>x.id===id); const c=w&&w.toc[idx]; if(!c) return;
  if(w.meta&&w.meta.warn_uz&&!ls('wd_lit_warn',{})[id]){ warnSheet(w,()=>openChap(id,idx)); return; }
  if(!c.free&&!isPro()){ lockSheet(w,c); return; }
  push('read',{id,idx});
}
function lockSheet(w,c){
  sheet(`<div class="ls-lock"><div class="ls-li">${I.lock}</div><h3>${esc(c.title)} — Pro bobi</h3>
    <p>«${esc(w.title)}»ning birinchi bobi bepul. Davomini o'qish uchun WordDrop Pro kerak — barcha asarlar, tarjima, lug'at va savollar bilan.</p>
    <button class="lt-cta" data-pro>Pro'ni ko'rish</button>
    <button class="lt-ghost" data-promo>Promokodim bor</button></div>`, sh=>{
    $(sh,'[data-pro]').onclick=()=>{ closeSheet(); openPro(); };
    $(sh,'[data-promo]').onclick=()=>{ closeSheet(); if(window.__wdOpenPromo) window.__wdOpenPromo(); else openPro(); };
  });
}

/* =====================================================================
   O'QUVCHI
   ===================================================================== */
const chapCache={};
async function fetchChap(id,idx){
  const k=id+'#'+idx; if(chapCache[k]) return chapCache[k];
  const {data,error}=await sb().from('wd_lit_chapters').select('body,free').eq('work_id',id).eq('idx',idx).maybeSingle();
  if(error) throw error; if(!data) return null;
  return (chapCache[k]=data.body);
}
function goChap(i){ const w=S.work; if(!w||i<0||i>=w.toc.length) return;
  const c=w.toc[i]; if(!c.free&&!isPro()){ lockSheet(w,c); return; }
  S.stack[S.stack.length-1]=['read',{id:w.id,idx:i}]; render(); }

/* So'zlarni bosiladigan qilish; lug'atdagi iboralar belgilanadi */
const WRX=/([A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’][A-Za-z]+)*)/g;
function glossKeys(g){ return g.map((x,i)=>({i,parts:String(x.t).replace(/\(.*?\)/g,'').trim().toLowerCase().split(/\s+/).filter(Boolean)})); }
const near=(tok,base)=>tok===base||(tok.startsWith(base)&&tok.length-base.length<=3&&base.length>=3)||(base.endsWith('e')&&tok.startsWith(base.slice(0,-1))&&tok.length-base.length<=3);
function markup(text,keys){
  const toks=[]; let last=0; text.replace(WRX,(m,_,off)=>{ if(off>last) toks.push({s:text.slice(last,off)}); toks.push({w:m}); last=off+m.length; return m; });
  if(last<text.length) toks.push({s:text.slice(last)});
  let out='';
  for(let i=0;i<toks.length;i++){
    const t=toks[i];
    if(!t.w){ out+=esc(t.s); continue; }
    let hit=null;
    for(const k of keys){ let j=i,ok=true,end=i;
      for(let n=0;n<k.parts.length;n++){ while(j<toks.length&&!toks[j].w){ if(/\S/.test(toks[j].s.replace(/[’']/g,''))){ ok=false; break; } j++; }
        if(!ok||j>=toks.length||!near(toks[j].w.toLowerCase(),k.parts[n])){ ok=false; break; } end=j; j++; }
      if(ok){ hit={k,end}; break; } }
    if(hit){ let s=''; for(let n=i;n<=hit.end;n++) s+=toks[n].w?toks[n].w:esc(toks[n].s); out+=`<span class="lr-g" data-g="${hit.k.i}">${s}</span>`; i=hit.end; continue; }
    out+=`<span class="lr-w">${esc(t.w)}</span>`;
  }
  return out;
}

async function renderRead(id,idx){
  const w=S.works.find(x=>x.id===id); if(!w){ back(); return; }
  S.work=w; S.chIdx=idx; const c=w.toc[idx]; const p=prog(id);
  const sameChap=p.cur===idx; p.cur=idx; saveProg(id,true);
  S.el.innerHTML=`
  <div class="lt-top lr-top"><button class="lt-ib" data-back aria-label="Orqaga">${I.back}</button>
    <b><small>${esc(w.title)}<em id="lrLeft"></em></small>${esc(c.title)}</b>
    <span class="lr-acts">${TTS?`<button class="lt-ib" data-tts aria-label="Ovozli o'qish" title="Ovozli o'qish">${I.play}</button>`:''}<button class="lt-ib${S.set.uz?' on':''}" data-uz aria-label="O'zbekcha tarjima" title="O'zbekcha tarjima">${I.tr}</button><button class="lt-ib" data-toc aria-label="Mundarija" title="Mundarija">${I.list}</button><button class="lt-ib" data-set aria-label="Ko'rinish" title="Ko'rinish">${I.aa}</button></span>
    <i class="lr-prog"><i id="lrBar"></i></i></div>
  <div class="lt-sc lr-sc" id="ltSc"><div class="lr-wait"><span class="lt-spin"></span></div></div>`;
  const el=S.el;
  $(el,'[data-back]').onclick=back;
  $(el,'[data-uz]').onclick=()=>{ S.set.uz=!S.set.uz; lsSet(LS_SET,S.set); $(el,'[data-uz]').classList.toggle('on',S.set.uz); el.classList.toggle('uz-on',S.set.uz); if(S.set.uz) retrigger(); toast(S.set.uz?"Tarjima har xatboshi ostida ko'rinadi":"Tarjima yashirildi — kerakli xatboshini bosing"); };
  $(el,'[data-toc]').onclick=()=>tocSheet(w);
  $(el,'[data-set]').onclick=setSheet;
  const tb=$(el,'[data-tts]'); if(tb) tb.onclick=()=>{ if(tts.on) ttsStop(); else ttsStart(); };
  el.classList.toggle('uz-on',S.set.uz);
  let body;
  try{ body=await fetchChap(id,idx); }catch(e){ body=undefined; }
  if(S.chIdx!==idx||!S.el) return;
  const sc=$(el,'#ltSc');
  if(!body){ sc.innerHTML=`<div class="lt-col"><div class="ll-empty">${body===null?"Bu bob Pro foydalanuvchilar uchun.":"Bob yuklanmadi. Internetni tekshiring."}<br><br>${body===null?`<button class="lt-cta" data-pro>Pro'ni ko'rish</button>`:`<button class="lt-cta" data-retry>Qayta urinish</button>`}</div></div>`;
    const b1=$(sc,'[data-pro]'); if(b1) b1.onclick=openPro; const b2=$(sc,'[data-retry]'); if(b2) b2.onclick=()=>renderRead(id,idx); return; }
  S.ch=body;
  const keys=glossKeys(body.gloss||[]);
  const qz=(p.quiz||{})[idx];
  const prev=w.toc[idx-1], next=w.toc[idx+1];
  sc.innerHTML=`<article class="${artCls()}" style="--fs:${S.set.fs}px">
    <header class="lr-hd"><span>${c.part?partName(c.part)+' · ':''}${idx+1}-bob</span><h1>${esc(c.title)}</h1><p>${esc(c.title_uz)} · ${mins(c.words)} daqiqa</p></header>
    ${w.edition==='study'&&idx===0?`<p class="lr-ed">O'quv nashri: asar mazmuni WordDrop qayta hikoyasida, asl matn emas.</p>`:''}
    <div class="lr-body">${(body.paras||[]).map((pp,i)=>`<div class="lr-p${pp.uz?'':' need'}" data-i="${i}"><p class="lr-en" lang="en">${markup(pp.en||'',keys)}</p><p class="lr-uz">${pp.uz?esc(pp.uz):''}</p><button class="lr-pt" data-pt="${i}" aria-label="Tarjima">${I.tr}</button></div>`).join('')}</div>
    <p class="lr-hint">So'zni bosing — tarjimasi chiqadi. Jumlani belgilang — undan iqtibos rasmi yasaysiz.</p>
    ${body.recap_uz?`<section class="lr-box"><h2>Qisqacha</h2><p>${esc(body.recap_uz)}</p></section>`:''}
    ${(body.gloss||[]).length?`<section class="lr-box"><div class="lr-bh"><h2>Bob lug'ati</h2><button class="lt-ghost sm" data-addall>${I.plus} Hammasini Takrorimga</button></div>
      <ul class="lr-gl">${body.gloss.map((g,i)=>`<li><button data-gi="${i}"><b>${esc(g.t)}</b><span>${esc(g.uz)}</span></button></li>`).join('')}</ul></section>`:''}
    ${(body.quiz||[]).length?`<section class="lr-box" id="lrQuiz"><div class="lr-bh"><h2>Tushunganingizni tekshiring</h2>${qz!=null?`<em class="lr-sc-b">${qz}/${body.quiz.length}</em>`:''}</div>
      ${body.quiz.map((q,qi)=>`<div class="lq" data-q="${qi}"><p>${qi+1}. ${esc(q.q)}</p><div class="lq-o">${q.o.map((o,oi)=>`<button data-o="${oi}">${esc(o)}</button>`).join('')}</div><p class="lq-why" hidden></p></div>`).join('')}</section>`:''}
    ${body.note_uz?`<section class="lr-box lr-note"><h2>Tahlil</h2><p>${esc(body.note_uz)}</p></section>`:''}
    <nav class="lr-nav">
      ${prev?`<button class="lr-nb" data-go="${idx-1}"><small>Oldingi bob</small><b>${esc(prev.title)}</b></button>`:'<span></span>'}
      ${next?`<button class="lr-nb nx" data-go="${idx+1}"><small>Keyingi bob${!next.free&&!isPro()?' · Pro':''}</small><b>${esc(next.title)}</b></button>`:`<button class="lr-nb nx" data-fin><small>Tamom</small><b>Asarni yakunlash</b></button>`}
    </nav>
  </article>`;
  // so'zlar
  sc.addEventListener('click',e=>{
    if(selText()) return;
    const g=e.target.closest('.lr-g'); if(g){ const it=body.gloss[+g.dataset.g]; wordSheet(g.textContent,it,sentenceOf(g)); return; }
    const wd=e.target.closest('.lr-w'); if(wd){ wordSheet(wd.textContent,null,sentenceOf(wd)); return; }
    const pt=e.target.closest('[data-pt]'); if(pt){ const box=pt.parentElement; box.classList.toggle('show'); if(box.classList.contains('show')&&box.classList.contains('need')) needTr(id,idx,[box]); return; }
    const gi=e.target.closest('[data-gi]'); if(gi){ const it=body.gloss[+gi.dataset.gi]; wordSheet(it.t,it,it.ex||''); return; }
  });
  const aa=$(sc,'[data-addall]'); if(aa) aa.onclick=()=>{ let n=0; body.gloss.forEach(g=>{ if(addSrs(g.t,g.uz,g.ex,w,true)) n++; }); toast(n?`${n} ta so'z Takrorimga qo'shildi`:"Bu so'zlar Takrorimda allaqachon bor"); };
  // savollar
  const res=[];
  $$(sc,'.lq').forEach(box=>{ const qi=+box.dataset.q, q=body.quiz[qi];
    $$(box,'[data-o]').forEach(b=>b.onclick=()=>{ if(box.classList.contains('ans')) return; box.classList.add('ans');
      const oi=+b.dataset.o, ok=oi===q.a; res[qi]=ok;
      b.classList.add(ok?'ok':'bad'); if(!ok) $(box,`[data-o="${q.a}"]`).classList.add('ok');
      const why=$(box,'.lq-why'); why.hidden=false; why.innerHTML=`<b>${ok?"To'g'ri.":"Unday emas."}</b> ${esc(q.why_uz||'')}`;
      if(res.filter(x=>x!=null).length===body.quiz.length){ const s=res.filter(Boolean).length; p.quiz=p.quiz||{}; p.quiz[idx]=s; markDone(id,idx); saveProg(id,true);
        const h=$(sc,'#lrQuiz .lr-bh'); if(h&&!$(h,'.lr-sc-b')) h.insertAdjacentHTML('beforeend',`<em class="lr-sc-b">${s}/${body.quiz.length}</em>`);
        toast(s===body.quiz.length?"Barchasi to'g'ri — zo'r!":`${s}/${body.quiz.length} to'g'ri`); }
    }); });
  $$(sc,'[data-go]').forEach(b=>b.onclick=()=>{ markDone(id,idx); goChap(+b.dataset.go); });
  const fin=$(sc,'[data-fin]'); if(fin) fin.onclick=()=>{ markDone(id,idx); finishSheet(w); };
  // tarjimasi yo'q xatboshilar: «Doim» rejimida ko'ringanda avtomatik tarjima qilinadi
  watchTr(sc,id,idx);
  quoteWatch(sc);
  // joyni tiklash va kuzatish
  const pos=sameChap?p.pos:0;
  requestAnimationFrame(()=>{ if(pos>0.02) sc.scrollTop=pos*(sc.scrollHeight-sc.clientHeight); trackScroll(sc,id); startExtras(sc,c.words||0); });
}
/* ---------- iqtibos rasmi: matnni belgilash → quote.v1.js ---------- */
let qSel=null, qPill=null, qT=0, qP=null;
function selText(){ try{ const s=getSelection(); return s&&!s.isCollapsed&&s.toString().trim().length>1; }catch(e){ return false; } }
function loadQuote(){ if(window.WDQuote) return Promise.resolve(); if(qP) return qP;
  qP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='quote.v5.js'; s.async=true; s.onload=()=>res(); s.onerror=()=>{ qP=null; rej(); }; document.head.appendChild(s); }); return qP; }
// tanlov chegarasini (tugun, belgi) → xatboshi raqami va inglizcha matndagi o'rni
function selPoint(node,off,end){ const el=node.nodeType===1?node:node.parentElement; const box=el&&el.closest('.lr-p'); if(!box) return null;
  const i=+box.dataset.i, en=$(box,'.lr-en'); if(!en) return null;
  if(!en.contains(node)) return {i,o:end?en.textContent.length:0};
  const r=document.createRange(); r.setStart(en,0); r.setEnd(node,off); return {i,o:r.toString().length}; }
function quoteSel(){ const sc=S.el&&$(S.el,'#ltSc'); if(!sc||!S.ch) return null;
  let s; try{ s=getSelection(); }catch(e){ return null; } if(!s||s.isCollapsed||!s.rangeCount) return null;
  const r=s.getRangeAt(0); const body=$(sc,'.lr-body'); if(!body||!body.contains(r.commonAncestorContainer)&&!(body.contains(r.startContainer)&&body.contains(r.endContainer))) return null;
  const a=selPoint(r.startContainer,r.startOffset,false), b=selPoint(r.endContainer,r.endOffset,true); if(!a||!b) return null;
  const paras=(S.ch.paras||[]).map(p=>p.en||''); let t='';
  for(let i=a.i;i<=b.i;i++){ const x=paras[i]||''; t+=(t?' ':'')+x.slice(i===a.i?a.o:0,i===b.i?b.o:x.length); }
  t=t.replace(/\s+/g,' ').trim(); if(t.split(' ').length<2) return null;
  // tanlov so'z o'rtasidan boshlansa/tugasa — so'zni to'liq olamiz
  const ws=(x,o)=>{ while(o>0&&/\S/.test(x[o-1])) o--; return o; }, we=(x,o)=>{ while(o<x.length&&/\S/.test(x[o])) o++; return o; };
  const o0=ws(paras[a.i]||'',a.o), o1=we(paras[b.i]||'',b.o); t='';
  for(let i=a.i;i<=b.i;i++){ const x=paras[i]||''; t+=(t?' ':'')+x.slice(i===a.i?o0:0,i===b.i?o1:x.length); }
  return {text:t.replace(/\s+/g,' ').trim(),p0:a.i,o0,p1:b.i,o1,paras}; }
function quoteWatch(sc){ quoteOff();
  qSel=()=>{ clearTimeout(qT); qT=setTimeout(()=>{ const q=quoteSel(); if(q) quotePill(); else if(qPill) qPill.classList.remove('in'); },180); };
  document.addEventListener('selectionchange',qSel); }
function quoteOff(){ if(qSel) document.removeEventListener('selectionchange',qSel); qSel=null; clearTimeout(qT); if(qPill){ qPill.remove(); qPill=null; } }
function quotePill(){ if(!S.el) return;
  if(!qPill||!qPill.isConnected){ qPill=document.createElement('button'); qPill.className='lr-qpill'; qPill.type='button';
    qPill.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 7H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1.5A1.5 1.5 0 0 1 6.5 18H6v2h.5A3.5 3.5 0 0 0 10 16.5zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1.5a1.5 1.5 0 0 1-1.5 1.5H16v2h.5a3.5 3.5 0 0 0 3.5-3.5z"/></svg>Iqtibos rasmi`;
    qPill.addEventListener('pointerdown',e=>e.preventDefault()); qPill.addEventListener('mousedown',e=>e.preventDefault());
    qPill.onclick=quoteOpen; S.el.appendChild(qPill); }
  requestAnimationFrame(()=>qPill&&qPill.classList.add('in')); }
async function quoteOpen(){ const q=quoteSel(); if(!q){ toast("Avval matnni belgilang"); return; }
  const w=S.work, idx=S.chIdx, c=w.toc[idx]||{};
  const prevWords=w.toc.slice(0,idx).map(t=>+t.words||0), wBefore=prevWords.reduce((a,b)=>a+b,0);
  const other=q.paras.filter((x,i)=>i<q.p0-1||i>q.p1+1).join(' ')||q.paras.join(' ');
  try{ getSelection().removeAllRanges(); }catch(e){} if(qPill) qPill.classList.remove('in');
  try{ await loadQuote(); }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); return; }
  // to'plamda part asar nomi bo'lsa (pyesalar), iqtibos ostida to'plam emas, shu asar nomi va uning ichidagi bob raqami
  const own=namedPart(c.part), title=own?String(c.part):w.title, n=own?w.toc.slice(0,idx+1).filter(t=>t.part===c.part).length:idx+1;
  window.WDQuote.open({...q,author:w.author,title,retold:w.edition==='study',chap:{n,title:c.title},wBefore,prevWords,bleed:other.slice(0,2400)}); }
function sentenceOf(span){ const t=span.closest('.lr-en'); if(!t) return ''; const all=t.textContent, w=span.textContent;
  const parts=all.split(/(?<=[.!?])\s+/); return parts.find(s=>s.includes(w))||''; }
function markDone(id,idx){ const p=prog(id); p.done=p.done||[]; if(!p.done.includes(idx)) p.done.push(idx); saveProg(id,true); }
let scrollEl=null, scrollFn=null;
function trackScroll(sc,id){ stopScrollTrack(); scrollEl=sc;
  scrollFn=()=>{ const max=sc.scrollHeight-sc.clientHeight; const r=max>0?sc.scrollTop/max:1;
    const bar=S.el&&$(S.el,'#lrBar'); if(bar) bar.style.width=(r*100).toFixed(1)+'%';
    const lf=S.el&&$(S.el,'#lrLeft'); if(lf&&S.chWords){ const m=Math.ceil(S.chWords*(1-r)/200); lf.textContent=r>0.97?' · tugadi':` · ~${m} daq`; }
    clearTimeout(S.scrollT); S.scrollT=setTimeout(()=>{ const p=prog(id); p.pos=r; if(r>0.97) markDone(id,S.chIdx); else saveProg(id,false); },400); };
  sc.addEventListener('scroll',scrollFn,{passive:true}); scrollFn(); }
function stopScrollTrack(){ if(scrollEl&&scrollFn) scrollEl.removeEventListener('scroll',scrollFn); scrollEl=null; scrollFn=null; }

/* ---------- xatbosh tarjimasi (talab bo'yicha, serverda keshlanadi) ---------- */
const TR_URL='https://jgeycbyaoiybpudakgmk.supabase.co/functions/v1/lit-tr', SB_KEY='sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
let trObs=null, trQueue=new Set(), trT=0;
async function needTr(id,idx,boxes){
  boxes=boxes.filter(b=>b.classList.contains('need')&&!b.classList.contains('busy')); if(!boxes.length) return;
  boxes.forEach(b=>{ b.classList.add('busy'); const u=b.querySelector('.lr-uz'); if(u&&!u.textContent) u.innerHTML='<span class="lt-spin sm"></span> Tarjima qilinmoqda…'; });
  let tk=null; try{ const {data}=await sb().auth.getSession(); tk=data&&data.session?data.session.access_token:null; }catch(e){}
  let j=null;
  try{ const r=await fetch(TR_URL,{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(tk||SB_KEY)},body:JSON.stringify({work_id:id,idx,i:boxes.map(b=>+b.dataset.i)})}); j=await r.json().catch(()=>null); }catch(e){}
  boxes.forEach(b=>{ b.classList.remove('busy'); const u=b.querySelector('.lr-uz'); const t=j&&j.t&&j.t[b.dataset.i];
    if(t){ b.classList.remove('need'); u.textContent=t; const pp=S.ch&&S.ch.paras&&S.ch.paras[+b.dataset.i]; if(pp) pp.uz=t; }
    else u.textContent=j&&j.pro?"Tarjima Pro'da ochiladi.":j&&j.limit?"Bugungi tarjima limiti tugadi, ertaga davom etadi.":"Tarjima hozircha olinmadi. Qayta bosib ko'ring."; });
}
function watchTr(sc,id,idx){
  if(trObs){ trObs.disconnect(); trObs=null; } trQueue.clear();
  if(!('IntersectionObserver' in window)) return;
  trObs=new IntersectionObserver(es=>{ if(!S.set.uz) return;
    es.forEach(e=>{ if(e.isIntersecting&&e.target.classList.contains('need')) trQueue.add(e.target); });
    clearTimeout(trT); trT=setTimeout(()=>{ const b=[...trQueue].slice(0,6); b.forEach(x=>trQueue.delete(x)); if(b.length) needTr(id,idx,b); },250);
  },{root:sc,rootMargin:'300px 0px'});
  $$(sc,'.lr-p.need').forEach(p=>trObs.observe(p));
}
function retrigger(){ const sc=S.el&&$(S.el,'#ltSc'); const t=S.stack[S.stack.length-1]; if(sc&&t&&t[0]==='read') watchTr(sc,t[1].id,t[1].idx); }

/* ---------- so'z kartasi ---------- */
function addSrs(t,uz,ex,w,silent){
  if(!window.__wdSrsAdd){ if(!silent) toast("Takrorim hozircha mavjud emas"); return false; }
  const ok=window.__wdSrsAdd(t,uz,{ex:ex||'',src:'Adabiyot: '+w.title});
  try{ if(ok&&window.saveState) saveState(); }catch(e){}
  if(!silent) toast(ok?"Takrorimga qo'shildi":"Bu so'z Takrorimda allaqachon bor");
  return ok;
}
async function translate(word){
  const k=word.toLowerCase(), cache=ls(LS_TR,{});
  if(cache[k]) return cache[k];
  const fn=window.__wdTranslateWord||(typeof window.translateWordAI==='function'?window.translateWordAI:null);
  if(!fn) return null;
  try{ const r=await fn(k); if(r){ cache[k]=r; const ks=Object.keys(cache); if(ks.length>600) delete cache[ks[0]]; lsSet(LS_TR,cache); } return r; }catch(e){ return null; }
}
function wordSheet(word,item,sent){
  const w=S.work; const term=item?String(item.t).replace(/\s*\(.*?\)/g,''):word.replace(/[’]/g,"'");
  sheet(`<div class="ls-word"><div class="ls-wh"><b>${esc(term)}</b>${item&&item.t!==term?`<small>${esc(item.t)}</small>`:''}</div>
    <p class="ls-tr" id="lsTr">${item?esc(item.uz):'<span class="lt-spin sm"></span> Tarjima qilinmoqda…'}</p>
    ${sent?`<p class="ls-ex">${esc(sent)}</p>`:''}
    <div class="ls-row"><button class="lt-cta" data-add ${item?'':'disabled'}>${I.plus} Takrorimga qo'shish</button><button class="lt-ghost" data-ai>Drop AI'dan so'rash</button></div></div>`, async sh=>{
    let tr=item?item.uz:null;
    $(sh,'[data-add]').onclick=()=>{ if(tr){ addSrs(term,tr,sent,w); closeSheet(); } };
    $(sh,'[data-ai]').onclick=()=>{ closeSheet(); const q=`«${term}» so'zi quyidagi gapda nimani anglatadi? Gap: ${sent||term}`;
      askDrop(q); };
    if(!item){ tr=await translate(term); const el=$(sh,'#lsTr'); if(!el) return;
      if(tr){ el.textContent=tr; $(sh,'[data-add]').disabled=false; } else el.textContent="Tarjima topilmadi. Internetni tekshiring yoki Drop AI'dan so'rang."; }
  });
}

function askDrop(q){
  const D=window.__wdDropAI;
  if(!D||!D.open){ try{ navigator.clipboard.writeText(q); }catch(e){} toast("Savol nusxalandi — Drop AI'ga joylang"); return; }
  D.open(); setTimeout(()=>{ const inp=document.getElementById('drop-input'); if(inp){ inp.value=q; inp.dispatchEvent(new Event('input',{bubbles:true})); try{ inp.focus(); }catch(e){} } },350);
}
/* ---------- varaqlar (sheet) ---------- */
function sheet(html,bind){
  closeSheet();
  const sh=document.createElement('div'); sh.className='ls-wrap';
  sh.innerHTML=`<div class="ls-bg"></div><div class="ls" role="dialog"><i class="ls-grab"></i><button class="lt-ib ls-x" aria-label="Yopish">${I.x}</button>${html}</div>`;
  S.el.appendChild(sh); S.sheet=sh;
  requestAnimationFrame(()=>sh.classList.add('in'));
  $(sh,'.ls-bg').onclick=closeSheet; $(sh,'.ls-x').onclick=closeSheet;
  if(bind) bind(sh);
}
function closeSheet(){ const sh=S.sheet; if(!sh) return; S.sheet=null; sh.classList.remove('in'); setTimeout(()=>sh.remove(),220); }
function tocSheet(w){
  const p=prog(w.id), done=new Set(p.done||[]);
  sheet(`<h3 class="ls-h">${esc(w.title)}</h3><div class="ls-toc">${w.toc.map(c=>{ const lk=!c.free&&!isPro();
    return `<button class="lw-ch${done.has(c.idx)?' done':''}${lk?' lk':''}${c.idx===S.chIdx?' cur':''}" data-ch="${c.idx}"><i class="lw-n">${done.has(c.idx)?I.check:c.idx+1}</i><span><b>${esc(c.title)}</b><small>${esc(c.title_uz)}</small></span>${lk?`<em class="lw-lk">${I.lock}</em>`:''}</button>`; }).join('')}</div>`,
    sh=>$$(sh,'[data-ch]').forEach(b=>b.onclick=()=>{ closeSheet(); goChap(+b.dataset.ch); }));
}
const FONTS=[['serif','Kitob','Literata'],['garamond','Klassik','EB Garamond'],['merri','Gazeta','Merriweather'],['source','Zamonaviy','Source Serif 4'],['sans','Oddiy','Inter'],['atkinson',"Oson o'qish",'Atkinson Hyperlegible']];
const FONT_URL={garamond:'EB+Garamond:ital,wght@0,400;0,500;1,400',merri:'Merriweather:ital,wght@0,300;0,400;1,300',source:'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;1,8..60,400',atkinson:'Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400'};
function loadFont(k){ if(!FONT_URL[k]||document.getElementById('ltF-'+k)) return; const l=document.createElement('link'); l.id='ltF-'+k; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family='+FONT_URL[k]+'&display=swap'; document.head.appendChild(l); }
function artCls(){ const s=S.set; loadFont(s.font); return `lr-art f-${s.font} lh-${s.lh} wd-${s.wd} al-${s.al}${s.focus?' focus-on':''}`; }
function applyArt(){ const a=S.el&&$(S.el,'.lr-art'); if(a) a.className=artCls(); }
function setSheet(){
  const s=S.set;
  const seg=(key,opts)=>`<div class="ls-seg">${opts.map(([k,l])=>`<button data-k="${key}" data-v="${k}" class="${String(s[key])===String(k)?'on':''}">${l}</button>`).join('')}</div>`;
  const tg=(key,label,sub,ok=true)=>ok?`<label class="ls-tg"><span><b>${label}</b><small>${sub}</small></span><input type="checkbox" data-t="${key}" ${s[key]?'checked':''}><i></i></label>`:'';
  FONTS.forEach(f=>loadFont(f[0]));
  sheet(`<h3 class="ls-h">Ko'rinish</h3>
    <h4 class="ls-sub">Matn</h4>
    <div class="ls-set"><span>Matn o'lchami</span><div class="ls-fs"><button data-fs="-1" aria-label="Kichikroq">A</button><b id="lsFs">${s.fs}</b><button data-fs="1" aria-label="Kattaroq">A</button></div></div>
    <div class="ls-fonts">${FONTS.map(([k,l,f])=>`<button data-font="${k}" class="${s.font===k?'on':''}"><b style="font-family:'${f}',serif">Aa</b><span>${l}</span></button>`).join('')}</div>
    <div class="ls-set"><span>Qatorlar oralig'i</span>${seg('lh',[['s','Zich'],['m',"O'rta"],['l','Keng']])}</div>
    <div class="ls-set"><span>Matn kengligi</span>${seg('wd',[['s','Tor'],['m',"O'rta"],['l','Keng']])}</div>
    <div class="ls-set"><span>Tekislash</span>${seg('al',[['l','Chapdan'],['j','Tekis']])}</div>
    <h4 class="ls-sub">Fon va ko'z himoyasi</h4>
    <div class="ls-th">${[['auto','Ilova'],['light','Oq'],['paper',"Qog'oz"],['eye',"Ko'z"],['night','Tun'],['black','Qora']].map(([k,l])=>`<button data-th="${k}" class="t-${k}${s.theme===k?' on':''}"><i></i>${l}</button>`).join('')}</div>
    <div class="ls-rg"><span><b>Iliq nur</b><small>Ko'k nurni kamaytiradi — kechqurun o'qish uchun</small></span><input type="range" min="0" max="100" step="5" value="${s.warm}" data-r="warm" aria-label="Iliq nur"></div>
    <div class="ls-rg"><span><b>Xiralashtirish</b><small>Qorong'ida ekran yorqinligini pasaytiradi</small></span><input type="range" min="0" max="60" step="5" value="${s.dim}" data-r="dim" aria-label="Xiralashtirish"></div>
    ${tg('rest',"Ko'zga dam eslatmasi","Har 20 daqiqada 20 soniya uzoqqa qarashni eslatadi (20-20-20)")}
    <h4 class="ls-sub">Qo'shimcha</h4>
    <div class="ls-set"><span>Tarjima</span><div class="ls-seg">${[[false,'Bosganda'],[true,'Doim']].map(([k,l])=>`<button data-uzm="${k}" class="${s.uz===k?'on':''}">${l}</button>`).join('')}</div></div>
    ${tg('focus','Fokus rejimi',"O'qilayotgan xatboshidan boshqalari xiralashadi")}
    ${tg('wake',"Ekran o'chmasin","O'qish davomida ekran qorayib qolmaydi",'wakeLock' in navigator)}
    ${TTS?`<div class="ls-set"><span>Ovozli o'qish tezligi</span>${seg('rate',[['0.8','0.8×'],['1','1×'],['1.2','1.2×']])}</div>`:''}`, sh=>{
    const save=()=>lsSet(LS_SET,s);
    $$(sh,'[data-fs]').forEach(b=>b.onclick=()=>{ s.fs=Math.max(14,Math.min(28,s.fs+(+b.dataset.fs))); $(sh,'#lsFs').textContent=s.fs; const a=S.el&&$(S.el,'.lr-art'); if(a) a.style.setProperty('--fs',s.fs+'px'); save(); });
    $$(sh,'[data-font]').forEach(b=>b.onclick=()=>{ s.font=b.dataset.font; $$(sh,'[data-font]').forEach(x=>x.classList.toggle('on',x===b)); applyArt(); save(); });
    $$(sh,'[data-k]').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; s[k]=k==='rate'?+b.dataset.v:b.dataset.v; $$(sh,`[data-k="${k}"]`).forEach(x=>x.classList.toggle('on',x===b)); applyArt(); save(); });
    $$(sh,'[data-th]').forEach(b=>b.onclick=()=>{ s.theme=b.dataset.th; $$(sh,'[data-th]').forEach(x=>x.classList.toggle('on',x===b)); applyTheme(); save(); });
    $$(sh,'[data-r]').forEach(r=>r.oninput=()=>{ s[r.dataset.r]=+r.value; applyFilter(); save(); });
    $$(sh,'[data-t]').forEach(c=>c.onchange=()=>{ s[c.dataset.t]=c.checked; save(); applyArt();
      if(c.dataset.t==='wake') s.wake?wakeOn():wakeOff();
      if(c.dataset.t==='rest') s.rest?restStart():restStop();
      if(c.dataset.t==='focus') focusWatch(); });
    $$(sh,'[data-uzm]').forEach(b=>b.onclick=()=>{ s.uz=b.dataset.uzm==='true'; $$(sh,'[data-uzm]').forEach(x=>x.classList.toggle('on',x===b)); S.el.classList.toggle('uz-on',s.uz); if(s.uz) retrigger(); const u=$(S.el,'[data-uz]'); if(u) u.classList.toggle('on',s.uz); save(); });
  });
}

/* ---------- ko'z himoyasi: iliq nur va xiralashtirish ---------- */
function applyFilter(){ if(!S.el) return; let f=$(S.el,'.lr-filter');
  if(!f){ f=document.createElement('div'); f.className='lr-filter'; f.setAttribute('aria-hidden','true'); S.el.appendChild(f); }
  f.style.setProperty('--warm',(S.set.warm/100*0.32).toFixed(3)); f.style.setProperty('--dim',(S.set.dim/100).toFixed(2)); f.hidden=!S.set.warm&&!S.set.dim; }

/* ---------- ovozli o'qish (brauzer nutqi, inglizcha) ---------- */
const TTS='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const tts={on:false,i:0,voice:null};
function ttsVoice(){ if(tts.voice) return tts.voice; const v=speechSynthesis.getVoices().filter(x=>/^en[-_]/i.test(x.lang));
  tts.voice=v.find(x=>/en[-_]GB/i.test(x.lang)&&/natural|google|daniel|serena/i.test(x.name))||v.find(x=>/en[-_]GB/i.test(x.lang))||v.find(x=>/en[-_]US/i.test(x.lang))||v[0]||null; return tts.voice; }
function ttsBtn(){ const b=S.el&&$(S.el,'[data-tts]'); if(b){ b.innerHTML=tts.on?I.stop:I.play; b.classList.toggle('on',tts.on); b.title=tts.on?"To'xtatish":"Ovozli o'qish"; } }
function ttsStart(){ const sc=S.el&&$(S.el,'#ltSc'); if(!sc) return; const ps=$$(sc,'.lr-p');
  if(!ps.length) return; const top=sc.getBoundingClientRect().top+60;
  tts.i=Math.max(0,ps.findIndex(p=>p.getBoundingClientRect().bottom>top)); tts.on=true; ttsBtn(); ttsNext(); }
function ttsNext(){ if(!tts.on||!S.el) return; const ps=$$(S.el,'#ltSc .lr-p'); const p=ps[tts.i];
  $$(S.el,'.lr-p.speak').forEach(x=>x.classList.remove('speak'));
  if(!p){ ttsStop(); toast("Bob oxirigacha o'qildi"); return; }
  p.classList.add('speak'); p.scrollIntoView({block:'center',behavior:'smooth'});
  const u=new SpeechSynthesisUtterance($(p,'.lr-en').textContent); const v=ttsVoice(); if(v) u.voice=v; u.lang=v?v.lang:'en-GB'; u.rate=+S.set.rate||1;
  u.onend=()=>{ if(!tts.on) return; tts.i++; ttsNext(); }; u.onerror=()=>{ if(tts.on){ tts.i++; setTimeout(ttsNext,150); } };
  speechSynthesis.cancel(); speechSynthesis.speak(u); }
function ttsStop(){ tts.on=false; try{ speechSynthesis.cancel(); }catch(e){} if(S.el) $$(S.el,'.lr-p.speak').forEach(x=>x.classList.remove('speak')); ttsBtn(); }
if(TTS) try{ speechSynthesis.onvoiceschanged=()=>{ tts.voice=null; }; }catch(e){}

/* ---------- fokus rejimi ---------- */
let focusObs=null;
function focusWatch(){ if(focusObs){ focusObs.disconnect(); focusObs=null; } const sc=S.el&&$(S.el,'#ltSc'); if(!sc||!S.set.focus||!('IntersectionObserver' in window)) return;
  focusObs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('cur',e.isIntersecting)),{root:sc,rootMargin:'-42% 0px -42% 0px'});
  $$(sc,'.lr-p').forEach(p=>focusObs.observe(p)); }

/* ---------- ekran o'chmasin ---------- */
let wakeLock=null;
async function wakeOn(){ if(!S.set.wake||!('wakeLock' in navigator)||wakeLock) return; try{ wakeLock=await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release',()=>{ wakeLock=null; }); }catch(e){} }
function wakeOff(){ try{ wakeLock&&wakeLock.release(); }catch(e){} wakeLock=null; }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&S.el&&$(S.el,'#ltSc .lr-art')) wakeOn(); });

/* ---------- ko'zga dam (20-20-20) ---------- */
let restT=0, restSec=0;
function restStart(){ restStop(); if(!S.set.rest) return; restT=setInterval(()=>{ if(document.visibilityState!=='visible'||!S.el||S.sheet) return; restSec++; if(restSec>=20*60){ restSec=0; restCard(); } },1000); }
function restStop(){ clearInterval(restT); restT=0; }
function restCard(){ if(!S.el) return; const d=document.createElement('div'); d.className='lr-rest'; let n=20;
  d.innerHTML=`<div><span class="lr-rest-i">${I.eye}</span><b>Ko'zingizga dam bering</b><p>20 soniya davomida kamida 6 metr uzoqdagi narsaga qarang.</p><em>${n}</em><button class="lt-ghost sm">O'tkazib yuborish</button></div>`;
  S.el.appendChild(d); const em=$(d,'em'); const t=setInterval(()=>{ n--; em.textContent=n; if(n<=0){ clearInterval(t); em.textContent='✓'; setTimeout(()=>d.remove(),900); } },1000);
  $(d,'button').onclick=()=>{ clearInterval(t); d.remove(); }; }

/* ---------- boshqaruv ---------- */
function startExtras(sc,words){ S.chWords=words; applyFilter(); focusWatch(); if(S.set.wake) wakeOn(); if(S.set.rest&&!restT) restStart(); if(sc&&sc.dispatchEvent) sc.dispatchEvent(new Event('scroll')); }
function stopExtras(){ quoteOff(); if(TTS&&tts.on) ttsStop(); if(focusObs){ focusObs.disconnect(); focusObs=null; } wakeOff(); restStop(); restSec=0; }
function finishSheet(w){
  const p=prog(w.id); const qs=Object.values(p.quiz||{}); const ok=qs.reduce((a,b)=>a+b,0);
  sheet(`<div class="ls-lock">${cover(w,'s')}<h3>«${esc(w.title)}» tugadi</h3>
    <p>${(p.done||[]).length}/${w.toc.length} bob o'qildi${qs.length?`, savollarda ${ok} ta to'g'ri javob`:''}. Lug'atdagi so'zlar Takrorimda sizni kutadi.</p>
    <button class="lt-cta" data-lib>Kitob javoniga qaytish</button></div>`, sh=>{ $(sh,'[data-lib]').onclick=()=>{ closeSheet(); while(S.stack.length>1){ S.stack.pop(); try{ history.back(); }catch(e){} } }; });
}
function applyTheme(){ if(!S.el) return; let t=S.set.theme; if(t==='auto') t=document.body.classList.contains('dark')?'night':'light';
  S.el.classList.remove('th-light','th-paper','th-night','th-eye','th-black'); S.el.classList.add('th-'+t); applyFilter(); }

/* =====================================================================
   USLUBLAR
   ===================================================================== */
function css(){
  if(document.getElementById('ltCss')) return;
  const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;0,7..72,600;1,7..72,400&display=swap'; document.head.appendChild(l);
  const s=document.createElement('style'); s.id='ltCss'; s.textContent=`
.ltz{position:fixed;inset:0;z-index:3600;display:flex;flex-direction:column;font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;
  --bg:#F4F4F1;--sur:#FFFFFF;--ink:#191A1C;--mut:#6B6E73;--line:#E3E3DE;--acc:#2F6FED;--accs:rgba(47,111,237,.1);--hl:rgba(242,179,61,.28);--uzc:#4C5A6A;
  background:var(--bg);color:var(--ink)}
.ltz.th-paper{--bg:#F3EBDD;--sur:#FBF6EC;--ink:#2B241B;--mut:#7A6D5B;--line:#E2D6C2;--hl:rgba(200,64,43,.16);--uzc:#6A5A45}
.ltz.th-eye{--bg:#CCE3C8;--sur:#D9EBD5;--ink:#1F2B1E;--mut:#56664F;--line:#B5CDB0;--acc:#2F6B3A;--accs:rgba(47,107,58,.12);--hl:rgba(196,140,40,.24);--uzc:#3F5240}
.ltz.th-black{--bg:#000;--sur:#0B0B0C;--ink:#D9D6CF;--mut:#8A8F98;--line:#1E2024;--acc:#7EA6FF;--accs:rgba(126,166,255,.14);--hl:rgba(242,179,61,.2);--uzc:#9AA6B4}
.ltz.th-night{--bg:#121417;--sur:#1A1D21;--ink:#E7E4DD;--mut:#9095A0;--line:#2A2E34;--acc:#7EA6FF;--accs:rgba(126,166,255,.14);--hl:rgba(242,179,61,.22);--uzc:#A9B4C2}
.ltz button{font-family:inherit;color:inherit;cursor:pointer}
.lt-top{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;background:var(--bg);border-bottom:1px solid var(--line);position:relative;z-index:2}
.lt-top>b{flex:1;min-width:0;font-size:16px;font-weight:700;letter-spacing:-.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lt-top>b small{display:block;font-size:11px;font-weight:600;color:var(--mut);letter-spacing:0}
.lt-top>span{width:40px}
.lt-top .lr-acts{width:auto;display:flex;gap:2px}
.lt-ib{width:40px;height:40px;flex:0 0 auto;border:0;background:transparent;border-radius:12px;display:grid;place-items:center;color:var(--ink)}
.lt-ib svg{width:22px;height:22px}
.lt-ib:hover{background:var(--accs)}
.lt-ib.on{background:var(--accs);color:var(--acc)}
.lt-ib:focus-visible,.ltz button:focus-visible,.ltz input:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.lt-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.lt-col{max-width:880px;margin:0 auto;padding:18px 18px calc(40px + env(safe-area-inset-bottom))}
.lt-wait,.lr-wait{flex:1;display:grid;place-items:center;min-height:50vh}
.lt-spin{width:28px;height:28px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--acc);animation:ltSpin .8s linear infinite;display:inline-block;vertical-align:middle}
.lt-spin.sm{width:15px;height:15px;border-width:2px;margin-right:6px}
@keyframes ltSpin{to{transform:rotate(360deg)}}
.lt-bar{display:block;height:4px;border-radius:4px;background:var(--line);overflow:hidden}
.lt-bar>i{display:block;height:100%;border-radius:4px;background:var(--acc)}
.lt-cta{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:14px;padding:13px 20px;font-size:15px;font-weight:700;background:var(--ink);color:var(--bg)!important;min-height:48px}
.lt-cta svg{width:18px;height:18px}
.lt-cta:disabled{opacity:.45;cursor:default}
.lt-ghost{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--line);background:var(--sur);border-radius:14px;padding:12px 18px;font-size:14.5px;font-weight:600;min-height:46px}
.lt-ghost.sm{padding:7px 12px;min-height:34px;font-size:13px;border-radius:10px}
.lt-ghost svg{width:16px;height:16px}
.lt-tag{display:inline-block;font-style:normal;font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:var(--accs);color:var(--acc)}
.lt-tag.study{background:var(--hl);color:var(--ink)}
/* muqova */
.lc{position:relative;aspect-ratio:2/3;border-radius:6px 10px 10px 6px;background:var(--cb);color:var(--ci);overflow:hidden;box-shadow:inset 6px 0 0 rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.12),0 8px 22px -10px rgba(0,0,0,.35)}
.lc-art{position:absolute;inset:0;width:100%;height:100%}
.lc-t{position:absolute;left:10%;right:8%;top:8%;display:flex;flex-direction:column;gap:4px}
.lc-t b{font-family:'Instrument Serif',Georgia,serif;font-weight:400;line-height:.95;letter-spacing:-.5px}
.lc-t span{font-size:.62em;font-weight:700;letter-spacing:.3px;opacity:.8}
.lc-s{width:58px;font-size:9px}.lc-s .lc-t b{font-size:13px}.lc-s .lc-t span{display:none}
.lc-m{font-size:15px}
.lc-m .lc-t b{font-size:26px}
.lc-l{width:168px;font-size:17px}.lc-l .lc-t b{font-size:34px}
.lc-t b{overflow-wrap:break-word;hyphens:manual}.lc-m.lc-long .lc-t b{font-size:20px}.lc-l.lc-long .lc-t b{font-size:22px}.lc-s.lc-long .lc-t b{font-size:10px}
/* kutubxona */
.ll-hd{padding:10px 0 18px}
.ll-hd h1{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:46px;line-height:1;letter-spacing:-1px;margin:0 0 8px}
.ll-hd p{margin:0;color:var(--mut);font-size:15px;max-width:46ch}
.ll-cont{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:1px solid var(--line);background:var(--sur);border-radius:18px;padding:12px 14px;margin-bottom:18px}
.ll-cont-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.ll-cont-t small{font-size:12px;font-weight:600;color:var(--acc)}
.ll-cont-t b{font-size:17px;font-weight:700}
.ll-cont-t span{font-size:13px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ll-cont-t .lt-bar{margin-top:6px;max-width:240px}
.ll-cont em{color:var(--mut)}.ll-cont em svg{width:20px;height:20px}
.ll-tools{display:flex;flex-direction:column;gap:12px;margin-bottom:20px}
.ll-q{display:flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--sur);border-radius:14px;padding:0 14px;height:46px;color:var(--mut)}
.ll-q svg{width:18px;height:18px;flex:0 0 auto}
.ll-q input{flex:1;border:0;background:transparent;font:inherit;font-size:15px;color:var(--ink);outline:0;min-width:0}
.ll-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.ll-chips::-webkit-scrollbar{display:none}
.ll-chip{flex:0 0 auto;border:1px solid var(--line);background:var(--sur);border-radius:999px;padding:8px 14px;font-size:13.5px;font-weight:600}
.ll-chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
/* Zamonaviy osma tokchalar */
.ll-room{position:relative;margin:8px -18px 0;padding:34px 18px 6px;border-radius:28px;overflow:hidden;isolation:isolate;
  --wall:#ECE8E1;--wall2:#E3DDD3;--oak:#D8BE97;--oak2:#C4A57A;--edge:#B38F62;--shadow:rgba(70,48,20,.30);
  background:radial-gradient(90% 70% at 18% 0,rgba(255,250,240,.95),rgba(255,250,240,0) 60%),linear-gradient(180deg,var(--wall),var(--wall2))}
.th-paper .ll-room{--wall:#EEE3CF;--wall2:#E5D7BE}
.th-night .ll-room{--wall:#1C1F24;--wall2:#16181C;--oak:#6B5035;--oak2:#56402A;--edge:#3E2D1C;--shadow:rgba(0,0,0,.65);
  background:radial-gradient(80% 60% at 20% 0,rgba(255,214,160,.10),rgba(255,214,160,0) 60%),linear-gradient(180deg,var(--wall),var(--wall2))}
.ll-light{position:absolute;inset:-20% -10%;z-index:-1;pointer-events:none;opacity:.55;
  background:repeating-linear-gradient(115deg,rgba(255,255,255,0) 0 70px,rgba(255,255,255,.55) 70px 120px,rgba(255,255,255,0) 120px 230px);
  mask-image:linear-gradient(180deg,#000,transparent 75%);-webkit-mask-image:linear-gradient(180deg,#000,transparent 75%);animation:llDrift 18s ease-in-out infinite alternate}
.th-night .ll-light{opacity:.10}
.ll-shelf{position:relative;margin:0 0 30px}
.ll-shelf:last-child{margin-bottom:10px}
.ll-row,.ll-caps{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:0 18px;padding:0 12px}
.ll-row{align-items:end}
.ll-row .ll-book{position:relative;display:block;width:100%;border:0;background:transparent;padding:0;border-radius:3px 6px 6px 3px;
  --rot:0deg;transform:translateY(0) rotate(var(--rot));transform-origin:50% 100%;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s;
  box-shadow:6px 0 0 -1px #F3EAD8,7px 1px 0 -1px #D9CBB0,0 1px 1px rgba(0,0,0,.18),0 14px 18px -12px var(--shadow)}
.th-night .ll-row .ll-book{box-shadow:6px 0 0 -1px #CFC3AC,7px 1px 0 -1px #9F927A,0 1px 1px rgba(0,0,0,.4),0 14px 18px -10px var(--shadow)}
.ll-row .lc{width:100%;border-radius:3px 6px 6px 3px;box-shadow:none}
.ll-shine{position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.18) 3%,rgba(0,0,0,0) 8%),radial-gradient(70% 50% at var(--mx,30%) var(--my,10%),rgba(255,255,255,.28),rgba(255,255,255,0) 70%);
  mix-blend-mode:soft-light;opacity:.9}
.ll-row .ll-book:hover,.ll-row .ll-book:focus-visible{transform:translateY(-10px) rotate(var(--rot));
  box-shadow:6px 0 0 -1px #F3EAD8,7px 1px 0 -1px #D9CBB0,0 2px 4px rgba(0,0,0,.15),0 30px 30px -18px var(--shadow)}
.ll-row .ll-book:active{transform:translateY(-4px)}
.ll-row .ll-book:focus-visible{outline:2px solid var(--acc);outline-offset:4px}
.ll-pc{position:absolute;left:8%;right:8%;bottom:7px;height:4px;border-radius:4px;background:rgba(255,255,255,.6);overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.ll-pc::after{content:'';position:absolute;inset:0 auto 0 0;width:var(--p);background:var(--acc)}
.ll-ledge{position:relative;display:block;height:10px;margin:0 2px;border-radius:2px 2px 4px 4px;
  background:linear-gradient(180deg,var(--oak) 0,var(--oak) 35%,var(--oak2) 36%,var(--edge) 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.35) inset,0 18px 22px -14px var(--shadow),0 4px 6px -3px var(--shadow)}
.ll-caps{padding-top:14px;align-items:start}
.ll-cap{border:0;background:transparent;padding:0;text-align:left;display:flex;flex-direction:column;gap:3px;min-width:0}
.ll-cap b{font-size:14.5px;font-weight:700;line-height:1.25}
.ll-cap span{font-size:12px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.ll-cap em{align-self:flex-start;margin-top:3px}
.ll-in .ll-book{animation:llRise .7s cubic-bezier(.2,.8,.2,1);animation-delay:calc(var(--i)*60ms)}
@keyframes llRise{0%{transform:translateY(16px)}100%{transform:translateY(0)}}
@keyframes llDrift{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
@supports not (aspect-ratio:2/3){.ll-row .lc{height:0;padding-bottom:150%}}
@media (max-width:560px){.ll-room{margin:6px -8px 0;border-radius:22px;padding:26px 14px 4px}.ll-row,.ll-caps{gap:0 12px;padding:0 6px}.ll-cap b{font-size:13.5px}.ll-shelf{margin-bottom:24px}}
.lc-img{background:var(--cb)}.lc-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.lc-img::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.12) 3%,rgba(0,0,0,0) 7%);pointer-events:none}
.ll-book{border:0;background:transparent;padding:0;text-align:left;display:flex;flex-direction:column;gap:6px;transition:transform .18s}
.ll-row .ll-book:hover{transform:none}
.ll-book:hover{transform:translateY(-3px)}
.ll-book>b{font-size:15px;font-weight:700;margin-top:6px;line-height:1.25}
.ll-book>span{font-size:12.5px;color:var(--mut)}
.ll-book>.lt-bar{margin-top:2px}
.ll-book>em{align-self:flex-start;margin-top:2px}
.ll-empty{padding:40px 10px;text-align:center;color:var(--mut);font-size:15px}
.ll-soon{margin:34px 0 0;padding-top:18px;border-top:1px dashed var(--line);font-size:13.5px;color:var(--mut)}
/* asar sahifasi */
.lw-hero{display:flex;gap:24px;align-items:flex-end;padding:8px 0 22px}
.lw-info{flex:1;min-width:0}
.lw-info h1{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:44px;line-height:1;letter-spacing:-1px;margin:0 0 6px}
.lw-uz{margin:0 0 4px;font-size:16px;font-weight:600}.lw-uz span{font-weight:400;color:var(--mut)}
.lw-by{margin:0 0 12px;color:var(--mut);font-size:14.5px}
.lw-facts{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.lw-facts>span:not(.lt-tag){font-size:12px;font-weight:600;color:var(--mut);padding:3px 8px;border:1px solid var(--line);border-radius:999px}
.lw-pg{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:12.5px;color:var(--mut)}.lw-pg .lt-bar{flex:1;max-width:200px}
.lw-tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:14px}
.lw-tabs button{border:0;background:transparent;padding:12px 14px;font-size:15px;font-weight:600;color:var(--mut);border-bottom:2px solid transparent;margin-bottom:-1px}
.lw-tabs button.on{color:var(--ink);border-bottom-color:var(--ink)}
.lw-part{font-size:13px;font-weight:700;color:var(--mut);margin:18px 4px 6px}
.lw-ch{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;background:transparent;border-radius:14px;padding:10px 8px}
.lw-ch:hover{background:var(--sur)}
.lw-ch.cur{background:var(--sur);box-shadow:inset 3px 0 0 var(--acc)}
.lw-n{flex:0 0 auto;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:700;border:1px solid var(--line);background:var(--sur);font-variant-numeric:tabular-nums}
.lw-ch.done .lw-n{background:var(--acc);border-color:var(--acc);color:#fff}
.lw-n svg{width:16px;height:16px}
.lw-ch>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.lw-ch b{font-size:15px;font-weight:600}
.lw-ch small{font-size:12.5px;color:var(--mut)}
.lw-ch.lk b{color:var(--mut)}
.lw-lk{color:var(--mut)}.lw-lk svg{width:17px;height:17px}
.lw-free{font-style:normal;font-size:11px;font-weight:700;color:#1F8A4C;background:rgba(31,138,76,.1);padding:3px 8px;border-radius:999px}
.lw-pro{margin-top:18px;border-radius:18px;padding:18px;background:var(--ink);color:var(--bg)}
.lw-pro b{font-size:16px}.lw-pro p{margin:6px 0 14px;font-size:14px;opacity:.8;line-height:1.5}
.lw-pro button{border:0;border-radius:12px;padding:11px 18px;font-weight:700;background:var(--bg);color:var(--ink)!important}
.lw-pane h3{font-size:13px;font-weight:700;color:var(--mut);margin:22px 0 8px}
.lw-pane p{font-size:15.5px;line-height:1.65;margin:0}
.lw-lead{font-family:'Literata',Georgia,serif;font-size:17.5px!important;line-height:1.6!important}
.lw-dl{margin:0;display:grid;grid-template-columns:minmax(110px,max-content) 1fr;gap:10px 16px;font-size:14.5px;line-height:1.55}
.lw-dl dt{font-weight:700}.lw-dl dd{margin:0;color:var(--uzc)}
.lw-note{margin-top:24px;border:1px solid var(--line);border-radius:16px;padding:14px 16px;background:var(--sur)}
.lw-note b{font-size:14px}.lw-warn{border-color:#d9a23a;background:color-mix(in srgb,#f4b942 10%,var(--sur))}.lw-warn{margin:0 0 20px}
.lw-wtag{display:inline-flex;align-items:center;gap:4px;color:#b7791f;cursor:pointer}.lw-wtag svg{width:14px;height:14px}
.ls-warn{color:#b7791f}.ls-lock p.lw-wsp{color:var(--ink);font-weight:600}
.lw-note p{font-size:14px!important;color:var(--mut);margin-top:4px!important}
/* o'quvchi */
.lr-top{padding-bottom:10px}
.lr-prog{position:absolute;left:0;right:0;bottom:-1px;height:2px;background:transparent}
.lr-prog>i{display:block;height:100%;width:0;background:var(--acc);transition:width .15s linear}
.lr-art{max-width:680px;margin:0 auto;padding:26px 22px calc(60px + env(safe-area-inset-bottom));--fs:19px}
.lr-hd{margin-bottom:26px}
.lr-hd span{font-size:12.5px;font-weight:700;color:var(--acc)}
.lr-hd h1{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:42px;line-height:1.02;letter-spacing:-.8px;margin:6px 0 6px}
.lr-hd p{margin:0;color:var(--mut);font-size:14px}
.lr-ed{font-size:13px;color:var(--mut);border-left:3px solid var(--hl);padding:2px 0 2px 10px;margin:-10px 0 22px}
.lr-body{font-size:var(--fs)}
.lr-en{line-height:calc(var(--flh,1.7) * var(--lhk,1))}
.f-serif .lr-en{font-family:'Literata',Georgia,serif;--flh:1.72}
.f-sans .lr-en{font-family:'Inter',system-ui,sans-serif;--flh:1.66}
.f-garamond .lr-en{font-family:'EB Garamond',Georgia,serif;--flh:1.68;font-size:1.08em}
.f-merri .lr-en{font-family:'Merriweather',Georgia,serif;--flh:1.78;font-size:.94em}
.f-source .lr-en{font-family:'Source Serif 4',Georgia,serif;--flh:1.7}
.f-atkinson .lr-en{font-family:'Atkinson Hyperlegible',system-ui,sans-serif;--flh:1.7;letter-spacing:.01em}
.lh-s{--lhk:.9}.lh-m{--lhk:1}.lh-l{--lhk:1.16}
.lr-art.wd-s{max-width:560px}.lr-art.wd-l{max-width:820px}
.al-j .lr-en{text-align:justify}
.focus-on .lr-p{opacity:.32;transition:opacity .35s}.focus-on .lr-p.cur,.focus-on .lr-p.speak,.focus-on .lr-p.show{opacity:1}
.lr-p.speak{background:var(--accs);border-radius:10px;box-shadow:0 0 0 8px var(--accs)}
.lr-top b small em{font-style:normal;font-weight:600;opacity:.85}
.lr-filter{position:absolute;inset:0;z-index:4;pointer-events:none;background:rgba(255,140,30,var(--warm,0));mix-blend-mode:multiply}
.lr-filter::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,var(--dim,0))}
.lr-rest{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:rgba(10,12,16,.45);animation:lrIn .25s}
.lr-rest>div{width:min(340px,88%);background:var(--sur);color:var(--ink);border-radius:22px;padding:22px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}
.lr-rest b{font-size:18px}.lr-rest p{margin:0;color:var(--mut);font-size:14px;line-height:1.5}
.lr-rest em{font-style:normal;font-size:44px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--acc);margin:6px 0}
.lr-rest-i{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--accs);color:var(--acc)}.lr-rest-i svg{width:26px;height:26px}
@keyframes lrIn{from{opacity:0}}
.lr-p{position:relative;margin:0 0 1.1em}
.lr-en{margin:0;font-size:1em;hyphens:auto;-webkit-hyphens:auto}
.lr-w{cursor:pointer;border-radius:3px}
.lr-en{-webkit-user-select:text;user-select:text}.lr-en::selection,.lr-en ::selection{background:rgba(122,162,255,.35)}
.lr-qpill{position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));z-index:30;transform:translate(-50%,24px);opacity:0;pointer-events:none;display:flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:12px 20px;background:#111;color:#fff;font:600 15px/1 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3);transition:opacity .18s,transform .18s;cursor:pointer}
.lr-qpill svg{width:18px;height:18px}.lr-qpill.in{opacity:1;transform:translate(-50%,0);pointer-events:auto}
.lr-w:hover{background:var(--accs)}
.lr-g{cursor:pointer;background:linear-gradient(transparent 62%,var(--hl) 62%);border-radius:2px}
.lr-uz{display:none;margin:.45em 0 0;font-family:'Inter',system-ui,sans-serif;font-size:.8em;line-height:1.6;color:var(--uzc);padding-left:12px;border-left:2px solid var(--line)}
.uz-on .lr-uz,.lr-p.show .lr-uz{display:block}
.lr-pt{position:absolute;right:-40px;top:2px;width:30px;height:30px;border:0;background:transparent;border-radius:8px;color:var(--mut);opacity:.55;display:grid;place-items:center}
.lr-pt svg{width:17px;height:17px}.lr-pt:hover{opacity:1;background:var(--accs);color:var(--acc)}
.uz-on .lr-pt{display:none}
.lr-uz:empty{display:none!important}
.lr-p.need.show .lr-uz,.uz-on .lr-p.need .lr-uz{display:block}
.lr-hint{font-size:12.5px;color:var(--mut);text-align:center;margin:26px 0}
.lr-box{border-top:1px solid var(--line);padding:22px 0 6px;margin-top:8px}
.lr-box h2{font-size:17px;font-weight:700;margin:0 0 10px}
.lr-box>p{font-size:15.5px;line-height:1.65;margin:0;color:var(--uzc)}
.lr-bh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.lr-bh h2{margin:0}
.lr-gl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
.lr-gl button{width:100%;text-align:left;border:1px solid var(--line);background:var(--sur);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
.lr-gl b{font-size:15px}.lr-gl span{font-size:13px;color:var(--mut)}
.lr-sc-b{font-style:normal;font-weight:800;font-size:14px;color:var(--acc);background:var(--accs);padding:4px 10px;border-radius:999px}
.lq{margin:0 0 18px}.lq>p{font-size:15.5px;font-weight:600;margin:0 0 8px;line-height:1.45}
.lq-o{display:grid;gap:7px}
.lq-o button{text-align:left;border:1px solid var(--line);background:var(--sur);border-radius:12px;padding:11px 13px;font-size:14.5px;line-height:1.4;transition:border-color .15s,background .15s}
.lq-o button:hover{border-color:var(--mut)}
.lq.ans .lq-o button{cursor:default}
.lq-o button.ok{border-color:#1F8A4C;background:rgba(31,138,76,.1)}
.lq-o button.bad{border-color:#D23B3B;background:rgba(210,59,59,.09)}
.lq-why{font-weight:400!important;font-size:14px!important;line-height:1.55;color:var(--uzc);margin:8px 2px 0}
.lr-note p{font-family:'Literata',Georgia,serif;color:var(--ink)!important}
.lr-nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:30px}
.lr-nb{border:1px solid var(--line);background:var(--sur);border-radius:16px;padding:13px 15px;text-align:left;display:flex;flex-direction:column;gap:3px;min-height:64px}
.lr-nb.nx{text-align:right;background:var(--ink);color:var(--bg)!important;border-color:var(--ink)}
.lr-nb small{font-size:12px;opacity:.7}.lr-nb b{font-size:14.5px}
/* varaqlar */
.ls-wrap{position:absolute;inset:0;z-index:5}
.ls-bg{position:absolute;inset:0;background:rgba(10,12,16,.38);opacity:0;transition:opacity .2s}
.ls{position:absolute;left:50%;bottom:0;width:min(560px,100%);max-height:86vh;overflow:auto;transform:translate(-50%,100%);transition:transform .26s cubic-bezier(.2,.8,.2,1);background:var(--sur);color:var(--ink);border-radius:22px 22px 0 0;padding:14px 20px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px -10px rgba(0,0,0,.3)}
.ls-wrap.in .ls-bg{opacity:1}.ls-wrap.in .ls{transform:translate(-50%,0)}
.ls-grab{display:block;width:40px;height:4px;border-radius:4px;background:var(--line);margin:0 auto 6px}
.ls-x{position:absolute;right:10px;top:10px}
.ls-h{font-size:18px;font-weight:700;margin:6px 0 14px}
.ls-toc{display:flex;flex-direction:column}
.ls-word{padding-top:6px}
.ls-wh b{font-family:'Literata',Georgia,serif;font-size:30px;font-weight:600}
.ls-wh small{margin-left:8px;color:var(--mut);font-size:14px}
.ls-tr{font-size:19px;font-weight:600;color:var(--acc);margin:6px 0 10px}
.ls-ex{font-family:'Literata',Georgia,serif;font-size:15px;line-height:1.6;color:var(--mut);border-left:3px solid var(--hl);padding-left:10px;margin:0 0 16px}
.ls-row{display:flex;gap:8px;flex-wrap:wrap}.ls-row>*{flex:1 1 180px}
.ls-lock{text-align:center;padding:10px 4px 4px;display:flex;flex-direction:column;align-items:center;gap:10px}
.ls-lock h3{font-size:20px;margin:4px 0 0}.ls-lock p{margin:0 0 6px;color:var(--mut);font-size:14.5px;line-height:1.55;max-width:40ch}
.ls-lock .lt-cta,.ls-lock .lt-ghost{width:100%;max-width:340px}
.ls-li{width:56px;height:56px;border-radius:18px;background:var(--hl);display:grid;place-items:center}.ls-li svg{width:26px;height:26px}
.ls-set{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--line)}
.ls-set>span{font-size:14.5px;font-weight:600}
.ls-fs{display:flex;align-items:center;gap:6px}
.ls-fs button{width:42px;height:38px;border:1px solid var(--line);background:var(--bg);border-radius:10px;font-weight:700}
.ls-fs button:first-child{font-size:13px}.ls-fs button:last-child{font-size:19px}
.ls-fs b{min-width:30px;text-align:center;font-variant-numeric:tabular-nums}
.ls-seg{display:flex;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:3px}
.ls-seg button{border:0;background:transparent;border-radius:9px;padding:7px 12px;font-size:13.5px;font-weight:600}
.ls-seg button.on{background:var(--sur);box-shadow:0 1px 3px rgba(0,0,0,.15)}
.ls-th{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;padding:4px 0 10px}
.ls-sub{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin:18px 0 4px}
.ls-fonts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:6px 0 12px}
.ls-fonts button{border:1px solid var(--line);background:var(--bg);border-radius:14px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:2px}
.ls-fonts b{font-size:26px;font-weight:500;line-height:1.1}.ls-fonts span{font-size:12px;font-weight:600;color:var(--mut)}
.ls-fonts button.on{border-color:var(--acc);box-shadow:0 0 0 1px var(--acc)}.ls-fonts button.on span{color:var(--acc)}
.ls-rg{display:flex;flex-direction:column;gap:8px;padding:12px 0;border-top:1px solid var(--line)}
.ls-rg span,.ls-tg span{display:flex;flex-direction:column;gap:2px}.ls-rg b,.ls-tg b{font-size:14.5px}.ls-rg small,.ls-tg small{font-size:12.5px;color:var(--mut)}
.ls-rg input{width:100%;accent-color:var(--acc)}
.ls-tg{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;border-top:1px solid var(--line);cursor:pointer}
.ls-tg input{position:absolute;opacity:0;width:0;height:0}
.ls-tg i{flex:0 0 auto;width:44px;height:26px;border-radius:99px;background:var(--line);position:relative;transition:background .2s}
.ls-tg i::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .2s}
.ls-tg input:checked+i{background:var(--acc)}.ls-tg input:checked+i::after{transform:translateX(18px)}
.ls-tg input:focus-visible+i{outline:2px solid var(--acc);outline-offset:2px}
@media (max-width:420px){.ls-th{grid-template-columns:repeat(3,1fr)}}
.ls-th button{border:1px solid var(--line);background:transparent;border-radius:12px;padding:6px 8px;font-size:12px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:54px}
.ls-th button i{width:26px;height:26px;border-radius:50%;border:1px solid rgba(0,0,0,.15)}
.ls-th .t-auto i{background:linear-gradient(135deg,#fff 50%,#1A1D21 50%)}.ls-th .t-light i{background:#fff}.ls-th .t-paper i{background:#F3EBDD}.ls-th .t-night i{background:#1A1D21}.ls-th .t-eye i{background:#CCE3C8}.ls-th .t-black i{background:#000}
.ls-th button.on{border-color:var(--acc);color:var(--acc)}
@media (max-width:820px){ .lr-pt{position:static;display:inline-grid;width:auto;height:auto;padding:4px 0;opacity:.6;margin-top:2px} .lr-pt::after{content:'Tarjima';font-size:12.5px;font-weight:600;margin-left:5px} .lr-pt{grid-auto-flow:column;align-items:center} }
@media (max-width:560px){
  .ll-hd h1{font-size:38px}
  .ll-row,.ll-caps{gap:0 10px;padding:0 4px}.ll-cap b{font-size:13px}.ll-cap em{font-size:10px;padding:2px 6px}
  .lw-hero{flex-direction:column;align-items:flex-start;gap:16px}
  .lc-l{width:130px}.lc-l .lc-t b{font-size:27px}.lc-l.lc-long .lc-t b{font-size:17px}
  .lw-info h1{font-size:36px}
  .lw-info .lt-cta{width:100%}
  .lr-art{padding:20px 18px 60px}
  .lr-hd h1{font-size:34px}
  .lw-dl{grid-template-columns:1fr;gap:2px}.lw-dl dd{margin-bottom:10px}
  .lr-nav{grid-template-columns:1fr}
}
body.lit-open #drop-overlay{z-index:3700}
@media (prefers-reduced-motion:reduce){ .ltz *{transition:none!important;animation:none!important} }
/* ===== v122: shisha javonlar, 3D kitob, boblar sahifasi ===== */
.ltz{--ljsh:rgba(70,48,20,.32)}
.ltz.th-night,.ltz.th-black{--ljsh:rgba(0,0,0,.7)}
.lj-col{--bw:clamp(98px,27vw,132px);padding-left:0;padding-right:0}
.lj-col .ll-hd{padding:10px 18px 18px}
.lj-col .ll-hd h1{font-size:46px}
.lj-col .ll-cont{width:calc(100% - 36px);margin:0 18px 18px;touch-action:manipulation}
.lj-ci{display:block;flex:0 0 auto;width:52px;aspect-ratio:2/3;height:auto;object-fit:cover;border-radius:3px 6px 6px 3px;box-shadow:0 6px 14px -6px var(--ljsh)}
.lj-col .ll-tools{margin:0 18px 8px}
.lj-col .ll-q{height:48px}.lj-col .ll-q input{font-size:16px}
.lj-col .ll-chips{margin:0 -18px;padding:0 18px 2px}
.lj-col .ll-chip{height:40px;padding:0 16px;font-size:14px;display:inline-flex;align-items:center;gap:7px}
.lj-col .ll-chip i{width:10px;height:10px;border-radius:50%;background:var(--g)}
.lj-col .ll-empty{padding:30px 20px}
.lj-col .ll-soon{margin:34px 18px 0;padding-top:0;border-top:0;text-align:center}
.lj-cat{margin-top:26px}
.lj-cat-h{display:flex;align-items:center;gap:4px;padding:0 10px 0 20px}
.lj-cat-h h2{flex:1;min-width:0;margin:0;font-size:20px;font-weight:700;letter-spacing:-.3px}
.lj-cat-h span{font-size:14px;color:var(--mut);margin-right:2px;white-space:nowrap}
.lj-cat-h .lt-ib{color:var(--mut)}
.lj-cat-h .lt-ib svg{width:18px;height:18px}
.lj-cat-h .lt-ib[disabled]{opacity:.3;cursor:default;background:transparent}
.lj-shelf{position:relative;margin-top:10px}
.lj-rail{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:14px 22px 12px;align-items:flex-end;overscroll-behavior-x:contain}
.lj-rail::-webkit-scrollbar{display:none}
.lj-bk{flex:0 0 auto;width:var(--bw);border:0;background:none;padding:0;scroll-snap-align:start;scroll-margin-left:22px;position:relative;touch-action:manipulation;transform-origin:50% 100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.lj-bk img{display:block;width:100%;aspect-ratio:2/3;height:auto;object-fit:cover;border-radius:2px 5px 5px 2px;box-shadow:5px 0 0 -1px #F3EAD8,6px 1px 0 -1px #D9CBB0,0 1px 2px rgba(0,0,0,.18),0 16px 20px -12px var(--ljsh);-webkit-user-drag:none}
.lj-bk .lc{width:100%}
.lj-bk::after{content:'';position:absolute;inset:0;border-radius:2px 5px 5px 2px;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.14) 3%,rgba(0,0,0,0) 8%)}
.lj-bk:focus-visible{outline:2px solid var(--acc);outline-offset:4px}
.lj-glass{position:absolute;left:12px;right:12px;bottom:4px;height:calc(var(--bw)*.5);border-radius:9px;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.38),rgba(255,255,255,.06) 22%,rgba(255,255,255,0) 60%,rgba(0,0,0,.06)),color-mix(in srgb,var(--g) 64%,transparent);
  -webkit-backdrop-filter:blur(2.5px) saturate(1.5);backdrop-filter:blur(2.5px) saturate(1.5);
  border:1px solid color-mix(in srgb,var(--g) 55%,#fff);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 0 rgba(0,0,0,.08),0 14px 26px -14px color-mix(in srgb,var(--g) 80%,#000)}
.lj-glass::before,.lj-glass::after{content:'';position:absolute;top:50%;width:13px;height:13px;margin-top:-6.5px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#fff,#C9CCD1 45%,#8B9098 100%);box-shadow:0 1px 2px rgba(0,0,0,.35),inset 0 -1px 1px rgba(0,0,0,.2)}
.lj-glass::before{left:10px}.lj-glass::after{right:10px}
.lj-hint{position:fixed;z-index:30;left:0;top:0;max-width:min(300px,calc(100vw - 24px));background:var(--ink);color:var(--bg);border-radius:16px;padding:10px 14px 11px;font-size:13.5px;line-height:1.35;box-shadow:0 12px 30px rgba(0,0,0,.25);
  opacity:0;transform:translateY(6px) scale(.97);transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.lj-hint.on{opacity:1;transform:none}
.lj-hint b{display:block;font-size:14px}
.lj-hint::after{content:'';position:absolute;left:var(--ax,50%);bottom:-6px;width:12px;height:12px;margin-left:-6px;background:var(--ink);transform:rotate(45deg);border-radius:2px}
.lj-hint.below::after{bottom:auto;top:-6px}
.lj-dots{display:flex;gap:6px;margin-top:7px}
.lj-dots i{width:22px;height:5px;border-radius:3px;background:color-mix(in srgb,var(--bg) 30%,transparent);transition:background .2s}
.lj-dots i.on{background:#F2B33D}
@media (min-width:700px){.lj-rail{padding-left:28px;padding-right:28px}.lj-cat-h{padding-left:28px}.lj-glass{left:16px;right:16px}}
/* 3D sahna */
.lj-ov{position:fixed;inset:0;z-index:3650;perspective:1600px;perspective-origin:50% 42%;opacity:0;pointer-events:none;transition:opacity .5s ease;font-family:'Inter',system-ui,sans-serif}
.lj-ov.on{opacity:1;pointer-events:auto}
.lj-ov.now{transition:none}
.lj-ov img{display:block}
.lj-scrim{position:absolute;inset:0;background:radial-gradient(75% 60% at 50% 44%,rgba(28,24,19,.84),rgba(6,7,9,.95))}
.lj-light{position:absolute;width:110vmin;height:110vmin;left:50%;top:44%;margin:-55vmin 0 0 -55vmin;border-radius:50%;background:radial-gradient(closest-side,rgba(255,238,210,.30),rgba(255,230,190,.10) 45%,rgba(255,230,190,0) 72%);opacity:0;pointer-events:none}
.lj-shd{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,0));opacity:0;pointer-events:none;filter:blur(6px)}
.lj-mote{position:absolute;width:3px;height:3px;margin:-1.5px;border-radius:50%;background:rgba(255,244,222,.9);box-shadow:0 0 6px rgba(255,236,200,.8);pointer-events:none;opacity:0}
.lj-fly{position:absolute;transform-style:preserve-3d}
.lj-rig{position:absolute;inset:0;transform-style:preserve-3d}
.lj-pg,.lj-cv,.lj-lf,.lj-bd,.lj-sp,.lj-ed{position:absolute;transform-style:preserve-3d}
.lj-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
.lj-face.lj-fb{transform:rotateY(180deg)}
.lj-sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(0,0,0,.08));opacity:0;pointer-events:none}
.lj-cv{inset:0;transform-origin:0 50%}
.lj-cv .lj-ff{border-radius:2px 5px 5px 2px;background:var(--bc)}
.lj-cv .lj-ff img{width:100%;height:100%;object-fit:cover}
.lj-cv .lj-ff::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,.16) 2.5%,rgba(0,0,0,.06) 5%,rgba(0,0,0,0) 9%),linear-gradient(125deg,rgba(255,255,255,.16),rgba(255,255,255,0) 38%)}
.lj-cloth{background:linear-gradient(135deg,rgba(255,255,255,.07),rgba(0,0,0,.12)),repeating-linear-gradient(45deg,rgba(255,255,255,.025) 0 2px,rgba(0,0,0,.03) 2px 4px),var(--bc)}
.lj-cv .lj-fb{border-radius:5px 2px 2px 5px}
.lj-cv .lj-fb .lj-ep{position:absolute;inset:var(--o) 0 var(--o) var(--o);border-radius:2px 0 0 2px;background:linear-gradient(270deg,rgba(0,0,0,.22),rgba(0,0,0,.05) 7%,rgba(0,0,0,0) 16%),#EEE6D6}
.lj-bd{inset:0;border-radius:2px 5px 5px 2px}
.lj-bd .lj-face{border-radius:inherit}
.lj-bd .lj-fb img{width:100%;height:100%;object-fit:cover;filter:brightness(.55) saturate(.8);transform:scaleX(-1)}
.lj-sp{left:0;top:0;bottom:0;transform-origin:0 50%;border-radius:3px}
.lj-ed{transform-origin:0 50%;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(0,0,0,.08)),repeating-linear-gradient(90deg,#F7F1E4 0 1px,#E4D9C4 1px 2px)}
.lj-paper{background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(0,0,0,.025)),#FAF6EE;color:#2A251E}
.lj-pg{left:0;top:var(--o);bottom:var(--o);right:var(--o);border-radius:0 3px 3px 0;box-shadow:1px 0 0 #EFE7D7,2px 0 0 #E2D7C2,3px .5px 0 #EFE7D7,4px 1px 0 #DCD0B8,0 2px 3px rgba(0,0,0,.25)}
.lj-pg::before,.lj-pin::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(60,40,10,.20),rgba(60,40,10,.07) 4%,rgba(60,40,10,0) 14%,rgba(255,255,255,.22) 20%,rgba(255,255,255,0) 32%)}
.lj-lf{left:0;top:var(--o);bottom:var(--o);right:var(--o);transform-origin:0 50%}
.lj-lf .lj-ff{border-radius:0 3px 3px 0}
.lj-lf .lj-fb{border-radius:3px 0 0 3px}
.lj-pin.lj-pb::before{background:linear-gradient(270deg,rgba(60,40,10,.20),rgba(60,40,10,.07) 4%,rgba(60,40,10,0) 14%,rgba(255,255,255,.18) 20%,rgba(255,255,255,0) 32%)}
.lj-tp{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:16% 12% 11%;font-size:calc(var(--W)*.058)}
.lj-au{font-family:'Inter',sans-serif;font-weight:600;font-size:.7em;letter-spacing:.2em;text-transform:uppercase;color:#7A6E5D}
.lj-tt{display:block;font-family:Literata,Georgia,serif;font-weight:600;font-size:1.55em;line-height:1.12;margin:1.1em 0 .45em;letter-spacing:-.01em;color:#221E18}
.lj-uz{font-family:Literata,Georgia,serif;font-style:italic;font-size:.92em;color:#5E5345}
.lj-rule{display:block;width:22%;height:1px;background:#CDBFA6;margin:1.2em 0 0}
.lj-imp{margin-top:auto;font-family:'Inter',sans-serif;font-weight:700;font-size:.62em;letter-spacing:.24em;color:#8A7D69}
.lj-imp span{display:block;font-weight:500;letter-spacing:.06em;margin-top:.35em;font-size:.95em}
.lj-vs{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:12% 13% 13% 13%;font-family:Literata,Georgia,serif;font-size:calc(var(--W)*.039);line-height:1.55;color:#6E6352}
.lj-vs p{margin:0 0 .7em}
.lj-vs b{font-weight:600;color:#4F4638}
.lj-rsv{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;transform:translateZ(.6px)}
.lj-pin{position:absolute;inset:0}
.lj-cl{position:absolute;inset:0;opacity:0;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,0) 30%,rgba(60,40,10,.16) 42%,rgba(255,250,238,.34) 50%,rgba(60,40,10,.12) 58%,rgba(0,0,0,0) 70%);background-size:300% 100%}
.lj-sweep{position:absolute;top:0;bottom:0;width:40%;left:-40%;pointer-events:none;opacity:0}
/* asar sahifasi (boblar) */
.lj-wk{--paper:#F7F3EA;--paper2:#FFFDF8;--ink2:#2B2620;--mut2:#7C7365;--rule:#E4DCCB;--tint:color-mix(in srgb,var(--bc,#444) 70%,var(--ink2));
  position:relative;flex:1;min-height:0;display:flex;flex-direction:column;background:var(--paper);color:var(--ink2)}
.th-night .lj-wk,.th-black .lj-wk{--paper:#13120F;--paper2:#1B1915;--ink2:#ECE6DA;--mut2:#9C9385;--rule:#2C2922}
.th-black .lj-wk{--paper:#000;--paper2:#0D0C0A}
.lj-wk .lt-top{position:absolute;left:0;right:0;top:0;z-index:3;background:color-mix(in srgb,var(--paper) 82%,transparent);border-bottom-color:transparent;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:border-color .3s,background .3s}
.lj-wk .lt-ib{color:var(--ink2)}
.lj-wk.scr .lt-top{border-bottom-color:var(--rule);background:color-mix(in srgb,var(--paper) 92%,transparent)}
.lj-wk .lt-top>b{opacity:0;transition:opacity .3s;font-family:Literata,Georgia,serif;font-weight:600}
.lj-wk.scr .lt-top>b{opacity:1}
.wk{max-width:760px;margin:0 auto}
.wk-hero{position:relative;isolation:isolate;overflow:hidden;padding:calc(76px + env(safe-area-inset-top)) 22px 26px;text-align:center}
.wk-bg{position:absolute;inset:-60px;z-index:-2;background-size:cover;background-position:center;filter:blur(44px) saturate(1.25);opacity:.5;transform:scale(1.15)}
.wk-hero::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,color-mix(in srgb,var(--paper) 35%,transparent),color-mix(in srgb,var(--paper) 70%,transparent) 55%,var(--paper))}
.wk-cv{position:relative;width:min(46vw,196px);margin:0 auto 22px;aspect-ratio:2/3;border-radius:3px 7px 7px 3px;
  box-shadow:4px 0 0 -1px #F4EDDF,5px 1px 0 -1px #D8CCB4,7px 2px 0 -2px #EFE6D4,0 2px 4px rgba(0,0,0,.12),0 26px 40px -18px rgba(30,20,8,.55)}
.wk-cv img{display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit}
.wk-cv .lc{width:100%;height:100%;border-radius:inherit}
.wk-cv::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.25),rgba(255,255,255,.18) 3%,rgba(0,0,0,.05) 6%,transparent 11%),linear-gradient(130deg,rgba(255,255,255,.18),transparent 40%)}
.wk-au{font-size:11.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--mut2);margin:0 0 10px}
.wk-hero h1{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:clamp(34px,9.5vw,52px);line-height:1.02;letter-spacing:-.5px;margin:0 0 8px;text-wrap:balance}
.wk-uz{font-family:Literata,Georgia,serif;font-style:italic;font-size:17px;color:var(--mut2);margin:0}
.wk-uz span{font-style:normal;font-size:14px}
.wk-orn{display:flex;align-items:center;justify-content:center;gap:10px;margin:18px auto 0;color:var(--tint);opacity:.7}
.wk-orn i{width:42px;height:1px;background:currentColor;opacity:.5}
.wk-orn b{width:5px;height:5px;transform:rotate(45deg);border:1px solid currentColor}
.wk-st{display:grid;grid-template-columns:repeat(4,1fr);margin:0 18px;padding:14px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.wk-st div{display:flex;flex-direction:column;align-items:center;gap:2px;border-left:1px solid var(--rule);padding:0 4px;text-align:center;min-width:0}
.wk-st div:first-child{border-left:0}
.wk-st b{font-family:Literata,Georgia,serif;font-weight:600;font-size:clamp(14px,4.2vw,17px);font-variant-numeric:lining-nums tabular-nums;white-space:nowrap}
.wk-st small{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--mut2)}
.wk-go{display:flex;flex-direction:column;gap:6px;margin:20px 18px 26px}
.wk-cta{display:flex;align-items:center;justify-content:center;gap:10px;min-height:54px;border:0;border-radius:16px;font-size:16px;font-weight:700;color:#FFFCF5!important;
  background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(0,0,0,.08)),var(--bc,#2B2620);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 10px 22px -12px var(--bc,#000);transition:transform .15s}
.wk-cta:active{transform:scale(.98)}
.wk-cta svg{width:18px;height:18px}
.wk-pr{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--mut2);padding:2px 4px}
.wk-pr>i{flex:1;height:3px;border-radius:3px;background:var(--rule);overflow:hidden}
.wk-pr>i>i{display:block;height:100%;background:var(--tint)}
.wk-warn{display:flex;align-items:center;justify-content:center;gap:7px;border:0;background:none;color:var(--mut2)!important;font-size:13px;font-weight:600;padding:8px}
.wk-warn svg{width:16px;height:16px;color:#C27A12}
.wk-tabs{display:flex;gap:4px;margin:0 18px 6px;padding:4px;border-radius:14px;background:color-mix(in srgb,var(--rule) 55%,transparent)}
.wk-tabs button{flex:1;min-height:42px;border:0;background:transparent;border-radius:11px;font-size:14.5px;font-weight:600;color:var(--mut2)!important;transition:background .25s,color .25s,box-shadow .25s}
.wk-tabs button.on{background:var(--paper2);color:var(--ink2)!important;box-shadow:0 1px 2px rgba(0,0,0,.08),0 4px 12px -6px rgba(0,0,0,.18)}
.wk-pane{padding:8px 18px calc(40px + env(safe-area-inset-bottom))}
.wk-part{display:flex;align-items:center;gap:12px;margin:22px 0 4px;font-size:11.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--tint)}
.wk-part::before,.wk-part::after{content:'';flex:1;height:1px;background:var(--rule)}
.wk-ch{display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 6px;min-height:64px;border:0;border-bottom:1px solid var(--rule);border-radius:0;background:none;color:var(--ink2)!important}
.lj-wk.anim .wk-ch{opacity:0;transform:translateY(10px);animation:ljChIn .55s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--i)*45ms + .2s)}
@keyframes ljChIn{to{opacity:1;transform:none}}
.wk-ch:active{background:color-mix(in srgb,var(--rule) 45%,transparent)}
.wk-n{font-family:'Instrument Serif',Georgia,serif;font-style:normal;font-size:26px;line-height:1;color:var(--tint);text-align:center;font-variant-numeric:lining-nums}
.wk-t{display:flex;flex-direction:column;gap:2px;min-width:0}
.wk-t b{font-family:Literata,Georgia,serif;font-weight:600;font-size:16px;line-height:1.3}
.wk-t small{font-size:13px;color:var(--mut2);line-height:1.35}
.wk-m{display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:12.5px;color:var(--mut2);font-variant-numeric:tabular-nums;white-space:nowrap}
.wk-lk{color:var(--mut2)}.wk-lk svg{width:17px;height:17px;display:block}
.wk-free{font-style:normal;font-size:11px;font-weight:700;color:#1F8A4C;background:rgba(31,138,76,.12);padding:2px 8px;border-radius:999px}
.wk-ch.lk .wk-t b{opacity:.8}
.wk-ch.done .wk-n{font-size:0}
.wk-ch.done .wk-n::before{content:'';display:inline-block;width:22px;height:22px;border-radius:50%;background:var(--tint) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 12 4 4 8-8'/%3E%3C/svg%3E") center/14px no-repeat}
.wk-ch.done .wk-t b{color:var(--mut2)}
.wk-ch.now{background:color-mix(in srgb,var(--tint) 8%,transparent);border-radius:12px;border-bottom-color:transparent}
.wk-ch.now .wk-m{color:var(--tint);font-weight:700}
.lj-wk .lw-pro{margin-top:22px;background:var(--ink2);color:var(--paper)}
.lj-wk .lw-pro button{background:var(--paper);color:var(--ink2)!important}
.wk-ab p.lead{font-family:Literata,Georgia,serif;font-size:18px;line-height:1.7;margin:18px 2px 22px}
.wk-ab p.lead::first-letter{float:left;font-family:'Instrument Serif',Georgia,serif;font-size:3.6em;line-height:.82;margin:.06em .1em 0 0;color:var(--tint)}
.wk-ab h3{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:26px;margin:28px 0 8px}
.wk-ab>p:not(.lead){font-family:Literata,Georgia,serif;font-size:16px;line-height:1.65;margin:0 0 12px}
.wk-dl{display:grid;grid-template-columns:auto 1fr;gap:0;margin:0;border-top:1px solid var(--rule)}
.wk-dl dt,.wk-dl dd{padding:12px 2px;border-bottom:1px solid var(--rule);margin:0}
.wk-dl dt{font-size:13px;font-weight:600;color:var(--mut2);padding-right:18px}
.wk-dl dd{font-family:Literata,Georgia,serif;font-size:15px;text-align:right}
.wk-cl{margin:0;border-top:1px solid var(--rule)}
.wk-cl dt{font-family:Literata,Georgia,serif;font-weight:600;font-size:15.5px;padding-top:12px}
.wk-cl dd{margin:3px 0 0;padding-bottom:12px;border-bottom:1px solid var(--rule);font-size:14.5px;line-height:1.55;color:var(--mut2)}
.wk-note{margin:22px 0 0;padding:14px 16px;border-radius:14px;background:var(--paper2);border:1px solid var(--rule)}
.wk-note b{display:block;font-size:13px;font-weight:700}
.wk-note p{margin:6px 0 0;font-size:14.5px;line-height:1.55;color:var(--mut2)}
.wk-note.warn{border-color:color-mix(in srgb,#C27A12 45%,var(--rule))}
@media (min-width:700px){.wk-hero{display:grid;grid-template-columns:auto 1fr;gap:34px;text-align:left;align-items:end;padding-left:28px;padding-right:28px}.wk-cv{margin:0;width:200px}.wk-orn{justify-content:flex-start}.wk-st,.wk-go,.wk-tabs{margin-left:28px;margin-right:28px}.wk-pane{padding-left:28px;padding-right:28px}}
@media (prefers-reduced-motion:reduce){.lj-wk.anim .wk-ch{opacity:1;transform:none}}
`;
  document.head.appendChild(s);
}

window.WDLit={open,close};
})();
