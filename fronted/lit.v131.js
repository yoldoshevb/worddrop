/* =====================================================================
   WordDrop v130 — «Adabiyot» rejimi (v130: telefonda yengil: orqadagi sahifa uxlaydi, shisha xiraligi oldindan tayyor, so'zlar bobning ko'ringan joyidagina bosiladigan qilinadi, lenta canvasda; v127: «Diniy kitoblar» javoni; meta.bob_in_part bo'lgan to'plamlarda boblar har kitob ichida alohida sanaladi; v125: javon shishasi va boblar sahifasi ranglari color-mix'siz ham chiqadi, ayrim Xiaomi brauzerlarida shisha rangsiz xira bo'lib qolmasligi uchun; v124: Pushti va Ko'k faqat bob matni joyida rangli shisha bo'lib chiqadi, javon va boshqa sahifalar ilova rangida qoladi; v123: so'z kartasi va bob lug'ati kitob uslubida, Takrorimga qo'shilganda kartochka qutiga tushadi; bob savollari har bobga o'z to'plami — tushunish, to'g'ri/noto'g'ri, bo'shliq, juftlash, tartib, qahramon, o'z so'zingiz bilan — bitta-bitta kartada; Pushti va Ko'k o'qish ranglari; v122: kitob javoni toifalar bo'yicha rangli shisha tokchalarda, kitobga bosilganda qimirlaydi, 3 marta tez bosilganda javondan 3D shaklda chiqib ochiladi va yangi boblar sahifasiga o'tadi, orqaga qaytganda joyiga uchib tushadi; kitob tovushlari Web Audio'da yaratiladi; v121: to'plamlarda part asar nomi bo'lsa (masalan, pyesa nomi), mundarijada va bob sarlavhasida shu nom chiqadi, iqtibos rasmi ostida to'plam emas, shu asar nomi va uning ichidagi bob raqami; v120: quote.v5.js; v119: quote.v4.js; v118: iqtibos rasmida haqiqiy sahifa raqami — quote.v3.js; v117: iqtibos rasmi quote.v2.js — 3D kitob sahifasi, qo'lda chizilgan belgilar; v116: matnni belgilab iqtibos rasmi — quote.v1.js; v115: shriftlar, ko'z himoyasi, ovozli o'qish, fokus)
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
  say:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  deck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7" width="13" height="13" rx="2.2"/><path d="M7.5 4h11a2 2 0 0 1 2 2v11"/><path d="M10 10.5v6M7 13.5h6"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></svg>',
  redo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/></svg>',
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
  const find=()=>{ const q=S.q.trim().toLowerCase(); return S.works.filter(w=>(S.filter==='all'||catOf(w)===S.filter)&&(!q||(w.title+' '+w.author+' '+((w.meta&&w.meta.title_uz)||'')).toLowerCase().includes(q))); };
  const empty=()=>`<div class="ll-empty">${S.works.length?'Bu so\'rov bo\'yicha asar topilmadi.':'Kitoblar yuklanmadi. Internetni tekshirib, qayta oching.'}</div>`, list=find();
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
    :empty()}</div>
    <p class="ll-soon">Javon to'lib bormoqda, yangi asarlar muntazam qo'shiladi.</p>
  </div></div>
  <div class="lj-hint" role="status"></div>`;
  $(el,'[data-back]').onclick=back;
  sndBind(el);
  const cb=$(el,'[data-cont]'); if(cb) cb.onclick=()=>jOpen(cb.dataset.cont,$(cb,'img'));
  $$(el,'[data-f]').forEach(b=>b.onclick=()=>{ S.filter=b.dataset.f; renderLib(); });
  const qi=$(el,'#ltQ'); let qt=0; qi.oninput=()=>{ S.q=qi.value; clearTimeout(qt); qt=setTimeout(()=>{ const b=$(el,'#ljShelves'); if(!qi.isConnected||!b) return; const L=find(); b.innerHTML=L.length?jShelves(L):empty(); jBind(el); },140); };
  jBind(el);
}

/* =====================================================================
   SHISHA JAVONLAR (v122): kitoblar toifalar bo'yicha rangli shisha
   tokchalarda; bosilganda qimirlaydi, 3 marta tez bosilganda javondan
   3D shaklda chiqib ochiladi va boblar sahifasiga o'tadi.
   Tovushlar kodda yaratiladi (Web Audio), fayl yuklanmaydi.
   ===================================================================== */
const JCOL={amber:'#FF9F0A',blue:'#0A84FF',green:'#30B35A',violet:'#AF52DE',ruby:'#C9374A'};
/* eski brauzerlar (ayrim Xiaomi/MIUI) color-mix()ni bilmaydi: shisha ranglari JSda tayyor hisoblanadi */
const jRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const jMix=(h,t,o)=>{ const a=jRgb(h),b=jRgb(o); return 'rgb('+a.map((v,i)=>Math.round(v*t+b[i]*(1-t))).join(',')+')'; };
const jGv=h=>{ const c=jRgb(h).join(','); return `--g:${h};--ga:rgba(${c},.64);--gb:${jMix(h,.55,'#ffffff')};--gs:${jMix(h,.8,'#000000')}`; };
const JCATS=[
  ['Ekzistensializm','amber',['the-stranger','kafka-the-trial','metamorphosis','kafka-the-castle','camus-the-fall','camus-the-plague','camus-exile-and-the-kingdom','camus-caligula-and-three-other-plays']],
  ['Antiutopiya','blue',['orwell-1984','orwell-animal-farm','huxley-brave-new-world','zamyatin-we']],
  ['Klassik nasr','green',['mary-shelley-frankenstein','pride-and-prejudice','melville-bartleby','tolstoy-death-of-ivan-ilyich','dostoevsky-notes-from-underground']],
  ['Falsafa','violet',['camus-myth-of-sisyphus','camus-the-rebel','nietzsche-joyful-wisdom','schopenhauer-art-of-controversy','hofstadter-godel-escher-bach']],
  ['Diniy kitoblar','ruby',['holy-bible','holy-bible-2']]
];
/* muqova matosi rangi (3D kitobning qattiq muqovasi va boblar sahifasidagi tugma) */
const JBC={"camus-the-fall":"#3c3c40","camus-exile-and-the-kingdom":"#333337","orwell-animal-farm":"#511b1c","kafka-the-castle":"#65120a","pride-and-prejudice":"#2c3944","camus-myth-of-sisyphus":"#17171d","camus-the-rebel":"#2c2c31","schopenhauer-art-of-controversy":"#110d08","camus-the-plague":"#181718","huxley-brave-new-world":"#1b1e35","nietzsche-joyful-wisdom":"#5b3718","melville-bartleby":"#4f4f2c","camus-caligula-and-three-other-plays":"#1f1f1e","the-stranger":"#3b333b","dostoevsky-notes-from-underground":"#545452","hofstadter-godel-escher-bach":"#080607","orwell-1984":"#451d14","kafka-the-trial":"#4d2d27","metamorphosis":"#391306","mary-shelley-frankenstein":"#4c1111","zamyatin-we":"#423b34","tolstoy-death-of-ivan-ilyich":"#544041"};
const JIDX={}; JCATS.forEach(([n,k,ids])=>ids.forEach((id,i)=>{ JIDX[id]={n,i}; }));
/* yangi asar ro'yxatda bo'lmasa, janriga qarab toifa tanlanadi */
function catOf(w){
  if(JIDX[w.id]) return JIDX[w.id].n;
  const g=w.genres||[];
  if(g.some(x=>x==='Muqaddas matn'||x==='Diniy adabiyot')) return 'Diniy kitoblar';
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
    return `<section class="lj-cat" data-cat="${esc(n)}" style="${jGv(JCOL[k])}"><div class="lj-cat-h"><h2>${esc(n)}</h2><span>${ws.length} ta kitob</span><button class="lt-ib" data-sc="-1" aria-label="Chapga">${I.back}</button><button class="lt-ib" data-sc="1" aria-label="O'ngga">${I.next}</button></div>
    <div class="lj-shelf"><div class="lj-rail">${ws.map(jBook).join('')}</div><i class="lj-glass" aria-hidden="true"></i></div></section>`; }).join('');
}
function jBook(w){ const s=covSrc(w);
  return `<button class="lj-bk" data-id="${esc(w.id)}" aria-label="${esc(w.title)}, ${esc(w.author)}. O'qish uchun 3 marta tez bosing">${s?`<img src="${esc(s)}" alt="" width="600" height="900" loading="lazy" decoding="async" draggable="false"><i class="lj-bl" aria-hidden="true"><img src="${esc(s)}" alt="" width="600" height="900" loading="lazy" decoding="async" draggable="false"></i>`:cover(w,'m')}</button>`; }
const jM=r=>[r.scrollLeft<4,r.scrollLeft+r.clientWidth>=r.scrollWidth-4];
function jArrows(r,m){ const c=r.closest('.lj-cat'); if(!c) return; m=m||jM(r); const [a,b]=$$(c,'[data-sc]'); if(a.disabled!==m[0]) a.disabled=m[0]; if(b.disabled!==m[1]) b.disabled=m[1]; }
/* siljitishda kadriga bir martadan ortiq ishlamasin */
const perFrame=f=>{ let q=0; return ()=>{ if(!q) q=requestAnimationFrame(()=>{ q=0; f(); }); }; };
function jBind(el){
  const box=$(el,'#ljShelves'); if(!box) return;
  box.onclick=e=>{
    const sc=e.target.closest('[data-sc]'); if(sc){ const r=$(sc.closest('.lj-cat'),'.lj-rail'); r.scrollBy({left:+sc.dataset.sc*r.clientWidth*.8,behavior:'smooth'}); return; }
    const bk=e.target.closest('.lj-bk'); if(!bk) return;
    if(e.detail===0){ jOpen(bk.dataset.id,$(bk,'img')); return; } // klaviatura (Enter/Space): darhol ochiladi
    jTap(bk);
  };
  const rs=$$(el,'.lj-rail'); requestAnimationFrame(()=>{ if(!box.isConnected) return; const ms=rs.map(jM); rs.forEach((r,i)=>jArrows(r,ms[i])); });
  rs.forEach(r=>r.addEventListener('scroll',perFrame(()=>{ jArrows(r); hideHint(); }),{passive:true}));
  const sc=$(el,'#ltSc'); if(sc&&!sc._h){ sc._h=1; sc.addEventListener('scroll',hideHint,{passive:true}); }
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
function hideHint(){ if(!J.hT) return; const h=S.el&&$(S.el,'.lj-hint'); if(h) h.classList.remove('on'); clearTimeout(J.hT); J.hT=0; }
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
  violet:[{c:[42,40,88],w:.052,rh:.25,x:.15,end:'swallow',gl:.25}],
  ruby:[{c:[172,134,62],w:.046,rh:.27,x:.15,end:'v',gl:.6}]
};
/* lenta erkin mato kabi: zanjir, og'irlik, havo tebranishi va buralish */
function ribSim(f,w,m){
  const pg=$(f,'.lj-pg'); if(!pg) return {kick(){}};
  const id=w.id, pw=m.W-m.o, ph=m.H-2*m.o, seed=[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7);
  const cw=Math.ceil(m.W*.28)+76, ch=Math.ceil(ph+m.W*.42+24), kd=Math.min(2.25,Math.max(1,devicePixelRatio||1)), cv=document.createElement('canvas'), g2=cv.getContext('2d');
  cv.className='lj-rsv'; cv.width=Math.round(cw*kd); cv.height=Math.round(ch*kd); cv.style.width=cw+'px'; cv.style.height=ch+'px'; cv.style.left='-40px'; cv.style.top='-4px'; pg.insertBefore(cv,$(pg,'.lj-sweep'));
  const R=(RIB[catKey(catOf(w))]||RIB.amber).map((c,k)=>{
    const N=24, len=ph+3+m.W*c.rh*(1+((seed>>k)%5)*.06), L=len/(N-1), x0=pw*c.x, wd=Math.max(4,m.W*c.w);
    const P=[...Array(N)].map((_,i)=>({x:x0,y:-3+i*L,px:x0,py:-3+i*L}));
    return {c,N,L,x0,w:wd,P,th:c.end==='fringe',ph:(seed%13)*.7+k*2.1,fr:[...Array(7)].map(()=>[Math.random(),2+Math.random()*4])};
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
  const poly=v=>{ g2.beginPath(); v.forEach((p,i)=>i?g2.lineTo(p[0],p[1]):g2.moveTo(p[0],p[1])); };
  function draw(){ g2.setTransform(kd,0,0,kd,40*kd,4*kd); g2.clearRect(-40,-4,cw,ch); g2.lineJoin=g2.lineCap='round';
    R.forEach(r=>{ const P=r.P, N=r.N, Lp=[], Rp=[], tw=[];
      for(let i=0;i<N;i++){ const a=P[Math.max(0,i-1)], b=P[Math.min(N-1,i+1)]; let tx=b.x-a.x, ty=b.y-a.y; const l=Math.hypot(tx,ty)||1; tx/=l; ty/=l;
        const hf=Math.min(1,Math.max(0,(P[i].y-ph)/(r.L*6))), u=i/N, ang=.08*Math.sin(t*.6+r.ph+u*2)+hf*.5*Math.sin(t*.8+r.ph+u*1.6);
        const hw=r.w/2*Math.max(.5,Math.abs(Math.cos(ang))); tw.push(ang);
        Lp.push([P[i].x-ty*hw,P[i].y+tx*hw]); Rp.push([P[i].x+ty*hw,P[i].y-tx*hw]); P[i].tx=tx; P[i].ty=ty; }
      const e=P[N-1], cut=r.c.end;
      let endL=Lp[N-1], endR=Rp[N-1], mid=null;
      if(cut==='v'||cut==='swallow'){ const dpt=r.w*(cut==='v'?.55:1.05); mid=[e.x-e.tx*dpt,e.y-e.ty*dpt]; }
      if(cut==='slant'){ endL=[endL[0]+e.tx*r.w*.9,endL[1]+e.ty*r.w*.9]; }
      g2.save(); g2.translate(1.3,2.2); poly(Lp.slice(0,N-1).concat([endL]).concat(mid?[mid]:[]).concat([endR]).concat(Rp.slice(0,N-1).reverse())); g2.closePath(); g2.fillStyle='rgba(40,24,6,.2)'; g2.fill(); g2.strokeStyle='rgba(40,24,6,.09)'; g2.lineWidth=2.4; g2.stroke(); g2.restore();
      g2.lineWidth=.7; for(let i=0;i<N-1;i++){ const lastQ=i===N-2, a=lastQ?endL:Lp[i+1], b=lastQ?endR:Rp[i+1];
        const pts=[Lp[i],a].concat(lastQ&&mid?[mid]:[]).concat([b,Rp[i]]);
        const g=Math.abs(Math.cos(tw[i])), fy=(P[i].y-ph)/(r.w*1.3), fold=1-.26*Math.exp(-fy*fy);
        const gloss=Math.pow(Math.max(0,Math.sin(tw[i]*2+.55)),3)*r.c.gl*.6;
        const c=col(r.c.c,(.62+.5*g)*fold,gloss); poly(pts); g2.closePath(); g2.fillStyle=g2.strokeStyle=c; g2.fill(); g2.stroke(); }
      if(r.th){ g2.beginPath(); r.fr.forEach(([u,l])=>{ const x=endL[0]+(endR[0]-endL[0])*u, y=endL[1]+(endR[1]-endL[1])*u, sw=Math.sin(t*.9+u*9)*.5; g2.moveTo(x,y); g2.lineTo(x+e.tx*l+sw,y+e.ty*l); });
        g2.lineWidth=.55; g2.strokeStyle=col(r.c.c,.8,.08); g2.stroke(); }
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
/* meta.bob_in_part bo'lsa (To'rt Injil), bob raqami umumiy tartibda emas, shu kitobning ichida sanaladi */
const inPart=(w,c)=>!!(w.meta&&w.meta.bob_in_part&&c&&namedPart(c.part));
const bobN=(w,i)=>{ const c=(w.toc||[])[i]; return inPart(w,c)?w.toc.slice(0,i+1).filter(t=>t.part===c.part).length:i+1; };
const bobP=(w,i)=>inPart(w,(w.toc||[])[i])?w.toc[i].part+', ':'';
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
      <i class="wk-n">${bobN(w,c.idx)}</i>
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
      <button class="wk-cta" data-start>${I.play}${started?`Davom ettirish · ${esc(bobP(w,p.cur||0))}${bobN(w,p.cur||0)}-bob`:"O'qishni boshlash"}</button>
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
  let was=false; sc.addEventListener('scroll',()=>{ const v=sc.scrollTop>150; if(v!==was) wk.classList.toggle('scr',was=v); },{passive:true});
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
/* she'r: meta.verse_lines bo'lgan asarda "\n" li xatboshi qator-qator ko'rsatiladi; matn (textContent) o'zgarmaydi */
function vLines(t,f){ return String(t).split('\n').map(l=>`<span class="lr-ln">${f(l)}</span>`).join('\n'); }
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

/* bobning ko'rinmagan qismi oddiy matn bo'lib turadi (minglab so'z tugunlari telefonni qotirmasin),
   ekranga yaqinlashganda so'zlari bosiladigan bo'ladi. Matn va joylashuv o'zgarmaydi. */
let liveObs=null;
function live(sc,ps,mk,vsW){ if(liveObs){ liveObs.disconnect(); liveObs=null; }
  const up=b=>{ if(b._m) return; b._m=1; const pp=ps[+b.dataset.i]; if(pp) $(b,'.lr-en').innerHTML=mk(pp,vsW&&String(pp.en||'').includes('\n')); };
  const bs=$$(sc,'.lr-p').slice(8); if(!('IntersectionObserver' in window)){ bs.forEach(up); return; }
  const sel=()=>{ try{ const s=getSelection(); return s&&!s.isCollapsed?s:null; }catch(e){ return null; } };
  liveObs=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; const s=sel(); if(s&&s.containsNode&&s.containsNode(e.target,true)) return; liveObs&&liveObs.unobserve(e.target); up(e.target); }),{root:sc,rootMargin:'900px 0px'});
  bs.forEach(b=>liveObs.observe(b));
  sc.addEventListener('pointerdown',e=>{ const b=e.target.closest&&e.target.closest('.lr-p'); if(b&&+b.dataset.i>=8&&!sel()) up(b); },{passive:true}); }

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
  const vsW=!!(w.meta&&w.meta.verse_lines), mk=(pp,vE)=>vE?vLines(pp.en,l=>markup(l,keys)):markup(pp.en||'',keys);
  const prev=w.toc[idx-1], next=w.toc[idx+1];
  sc.innerHTML=`<article class="${artCls()}" style="--fs:${S.set.fs}px">
    <div class="lr-pane"><header class="lr-hd"><span>${c.part?partName(c.part)+' · ':''}${bobN(w,idx)}-bob</span><h1>${esc(c.title)}</h1><p>${esc(c.title_uz)} · ${mins(c.words)} daqiqa</p></header>
    ${w.edition==='study'&&idx===0?`<p class="lr-ed">O'quv nashri: asar mazmuni WordDrop qayta hikoyasida, asl matn emas.</p>`:''}
    <div class="lr-body">${(body.paras||[]).map((pp,i)=>{ const vE=vsW&&String(pp.en||'').includes('\n'), vU=vsW&&String(pp.uz||'').includes('\n'); return `<div class="lr-p${pp.uz?'':' need'}${vE||vU?' lr-vs':''}" data-i="${i}"><p class="lr-en" lang="en">${i<8?mk(pp,vE):vE?vLines(pp.en,esc):esc(pp.en||'')}</p><p class="lr-uz">${pp.uz?(vU?vLines(pp.uz,esc):esc(pp.uz)):''}</p><button class="lr-pt" data-pt="${i}" aria-label="Tarjima">${I.tr}</button></div>`; }).join('')}</div></div>
    <p class="lr-hint">So'zni bosing — tarjimasi chiqadi. Jumlani belgilang — undan iqtibos rasmi yasaysiz.</p>
    ${body.recap_uz?`<section class="lr-box"><h2>Qisqacha</h2><p>${esc(body.recap_uz)}</p></section>`:''}
    ${(body.gloss||[]).length?glossHTML(body.gloss):''}
    ${(body.quiz||[]).length||(body.gloss||[]).length?`<section class="lr-box lq2" id="lrQuiz" style="--bc:${esc(boardC(w))}"></section>`:''}
    ${body.note_uz?`<section class="lr-box lr-note"><h2>Tahlil</h2><p>${esc(body.note_uz)}</p></section>`:''}
    <nav class="lr-nav">
      ${prev?`<button class="lr-nb" data-go="${idx-1}"><small>Oldingi bob</small><b>${esc(prev.title)}</b></button>`:'<span></span>'}
      ${next?`<button class="lr-nb nx" data-go="${idx+1}"><small>Keyingi bob${!next.free&&!isPro()?' · Pro':''}</small><b>${esc(next.title)}</b></button>`:`<button class="lr-nb nx" data-fin><small>Tamom</small><b>Asarni yakunlash</b></button>`}
    </nav>
  </article>`;
  live(sc,body.paras||[],mk,vsW);
  // so'zlar
  sc.addEventListener('click',e=>{
    if(selText()) return;
    const g=e.target.closest('.lr-g'); if(g){ const it=body.gloss[+g.dataset.g]; wordSheet(g.textContent,it,sentenceOf(g)); return; }
    const wd=e.target.closest('.lr-w'); if(wd){ wordSheet(wd.textContent,null,sentenceOf(wd)); return; }
    const pt=e.target.closest('[data-pt]'); if(pt){ const box=pt.parentElement; box.classList.toggle('show'); if(box.classList.contains('show')&&box.classList.contains('need')) needTr(id,idx,[box]); return; }
    const ga=e.target.closest('[data-ga]'); if(ga){ const g=body.gloss[+ga.dataset.ga]; if(inSrs(g.t)){ toast("Bu so'z Takrorimda allaqachon bor"); return; } if(addSrs(gTerm(g.t),g.uz,exOf(g,body),w,true)){ sayNew(gTerm(g.t)); cardFly(ga.closest('li'),ga); glossSync(sc,body.gloss); toast("Takrorimga qo'shildi"); } else toast("Qo'shib bo'lmadi"); return; }
    const gi=e.target.closest('[data-gi]'); if(gi){ const it=body.gloss[+gi.dataset.gi]; wordSheet(it.t,it,exOf(it,body)); return; }
  });
  const aa=$(sc,'[data-addall]'); if(aa) aa.onclick=()=>{ let n=0; body.gloss.forEach(g=>{ if(!inSrs(g.t)&&addSrs(gTerm(g.t),g.uz,exOf(g,body),w,true)) n++; }); glossSync(sc,body.gloss,true); toast(n?`${n} ta so'z Takrorimga qo'shildi`:"Bu so'zlar Takrorimda allaqachon bor"); };
  glossSync(sc,body.gloss||[]); if(window.__wdVoice&&'IntersectionObserver' in window){ const gl=$(sc,'#lrGl'); if(gl){ const io=new IntersectionObserver(E=>{ if(E.some(e=>e.isIntersecting)){ io.disconnect(); window.__wdVoice.warm((body.gloss||[]).map(g=>gTerm(g.t))); } },{root:sc,rootMargin:'300px'}); io.observe(gl); } }
  // savollar: har bobga o'z to'plami
  const qs=$(sc,'#lrQuiz'); if(qs) quizMount(qs,w,body,idx);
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
  // to'plamda part asar nomi bo'lsa (pyesalar), iqtibos ostida to'plam emas, shu asar nomi va uning ichidagi bob raqami;
  // meta.parts_are_sections bo'lsa (masalan, Karamazovlardagi «Book V»), part — kitob bo'limi, iqtibosda roman nomi qoladi
  const own=namedPart(c.part)&&!(w.meta&&w.meta.parts_are_sections), title=own?String(c.part):inPart(w,c)?`${w.title}: ${c.part}`:w.title, n=own?w.toc.slice(0,idx+1).filter(t=>t.part===c.part).length:bobN(w,idx);
  window.WDQuote.open({...q,author:w.author,title,retold:w.edition==='study',chap:{n,title:c.title},wBefore,prevWords,bleed:other.slice(0,2400)}); }
function sentenceOf(span){ const t=span.closest('.lr-en'); if(!t) return ''; const all=t.textContent, w=span.textContent;
  const parts=all.split(/(?<=[.!?])\s+/); return parts.find(s=>s.includes(w))||''; }
function markDone(id,idx){ const p=prog(id); p.done=p.done||[]; if(!p.done.includes(idx)) p.done.push(idx); saveProg(id,true); }
let scrollEl=null, scrollFn=null;
function trackScroll(sc,id){ stopScrollTrack(); scrollEl=sc;
  let lt=''; const bar=S.el&&$(S.el,'#lrBar'), lf=S.el&&$(S.el,'#lrLeft');
  scrollFn=perFrame(()=>{ if(scrollEl!==sc) return; const max=sc.scrollHeight-sc.clientHeight; const r=max>0?sc.scrollTop/max:1;
    if(bar) bar.style.transform=`scaleX(${Math.min(1,r).toFixed(4)})`;
    if(lf&&S.chWords){ const m=Math.ceil(S.chWords*(1-r)/200), x=r>0.97?' · tugadi':` · ~${m} daq`; if(x!==lt) lf.textContent=lt=x; }
    clearTimeout(S.scrollT); S.scrollT=setTimeout(()=>{ const p=prog(id); p.pos=r; if(r>0.97) markDone(id,S.chIdx); else saveProg(id,false); },400); });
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
  t=gTerm(t);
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
function gTerm(t){ return String(t||'').replace(/\s*\(.*?\)/g,'').trim(); }
function inSrs(t){ const s=window.__wdSrs||{}; return !!(s[gTerm(t).toLowerCase()]||s[String(t||'').trim().toLowerCase()]); }
const escRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function termRe(t){ const ws=gTerm(t).toLowerCase().split(/\s+/).filter(Boolean); if(!ws.length) return null;
  return new RegExp('(^|[^A-Za-z])('+ws.map(x=>escRe(x.length>4?x.replace(/(e|y)$/,''):x)+"[a-z’']*").join('[\\s-]+')+')(?![A-Za-z])','i'); }
function hiWord(sent,term){ const re=termRe(term), s=String(sent||''); const m=re&&s.match(re); if(!m) return esc(s);
  const at=m.index+m[1].length; return esc(s.slice(0,at))+'<mark>'+esc(m[2])+'</mark>'+esc(s.slice(at+m[2].length)); }
function exClean(x){ return String(x||'').trim().replace(/^…\s*[a-z’'-]*[,;:]?\s+/,'…').replace(/\s+\S*…$/,'…'); }
function exOf(g,body){ const re=termRe(g.t); if(re) for(const p of (body&&body.paras)||[]){ const m=sentsOf(p.en||'').find(x=>re.test(x)); if(m) return m; } return exClean(g.ex); }
function say(t,btn){ if(window.__wdVoice){ if(tts.on) ttsStop(); if(btn) btn.classList.add('on'); window.__wdVoice.speak(t).then(()=>{ if(btn) btn.classList.remove('on'); }); return; } if(!TTS) return; try{ if(tts.on) ttsStop(); speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); const v=ttsVoice(); if(v) u.voice=v; u.lang=v?v.lang:'en-GB'; u.rate=.9;
  if(btn){ btn.classList.add('on'); u.onend=u.onerror=()=>btn.classList.remove('on'); } speechSynthesis.speak(u); }catch(e){} }
/* ro'yxatga qo'shilgan so'z bir marta aytiladi (ovoz o'chirilgan bo'lsa — jim); faqat tayyor ovozi bor so'z */
function sayNew(t){ const V=window.__wdVoice; if(V&&window.__wdSoundOn!==false&&V.has(t)&&!tts.on) V.say(t); }
/* kartochka Takrorim qutisiga uchib tushadi */
function cardFly(from,to){ if(RM.matches||!from||!to||!from.animate) return; const a=from.getBoundingClientRect(), b=to.getBoundingClientRect(); if(!a.width) return;
  const g=document.createElement('div'); g.className='lx-fly'; g.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
  g.appendChild(from.cloneNode(true)); (S.el||document.body).appendChild(g);
  const dx=b.left+16-a.left, dy=b.top+b.height/2-10-a.top, k=Math.max(.06,26/a.width);
  g.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${dx*.35}px,${dy*.2-26}px) scale(.62) rotate(-4deg)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(-9deg)`,opacity:.15}],{duration:640,easing:'cubic-bezier(.45,0,.25,1)'}).onfinish=()=>g.remove(); }
function glossSync(sc,g,anim){ const box=sc&&$(sc,'#lrGl'); if(!box||!g) return; let n=0;
  $$(box,'li').forEach((li,i)=>{ if(!g[i]) return; const on=inSrs(g[i].t), was=li.classList.contains('in'); if(on) n++;
    li.classList.toggle('in',on); const b=$(li,'.lg2-a'); b.innerHTML=on?I.check:I.plus; b.setAttribute('aria-label',on?'Takrorimda bor':"Takrorimga qo'shish");
    if(anim&&on&&!was){ li.classList.add('pop'); setTimeout(()=>li.classList.remove('pop'),650); } });
  const c=$(box,'#lgC'); if(c) c.textContent=`${g.length} ta so'z · ${n?(n===g.length?'hammasi Takrorimda':`${n} tasi Takrorimda`):"hali Takrorimga qo'shilmagan"}`;
  const a=$(box,'[data-addall]'); if(a){ const all=n===g.length; a.classList.toggle('done',all); a.disabled=all; a.innerHTML=(all?I.check:I.deck)+`<span>${all?'Hammasi Takrorimda':"Hammasini qo'shish"}</span>`; } }
function glossHTML(g){
  return `<section class="lr-box lg2" id="lrGl" style="--bc:${esc(boardC(S.work||{}))}"><div class="lg2-hd"><div><small class="lx-k">Bob lug'ati</small><h2>Shu bobdagi so'zlar</h2><p class="lg2-c" id="lgC">${g.length} ta so'z</p></div><button class="lg2-all" data-addall>${I.deck}<span>Hammasini qo'shish</span></button></div>
  <ul class="lg2-l">${g.map((x,i)=>`<li><button class="lg2-w" data-gi="${i}"><b>${esc(gTerm(x.t))}</b><span>${esc(x.uz)}</span></button><button class="lg2-a" data-ga="${i}" aria-label="Takrorimga qo'shish">${I.plus}</button></li>`).join('')}</ul></section>`; }
function wordSheet(word,item,sent){
  const w=S.work, term=item?gTerm(item.t):String(word).replace(/[’]/g,"'").trim();
  const has=inSrs(term), src=w?`${esc(w.title)}${S.chIdx!=null?` · ${esc(bobP(w,S.chIdx))}${bobN(w,S.chIdx)}-bob`:''}`:"Lug'at";
  const base=item&&String(item.t).trim()!==term?String(item.t).trim():'';
  sheet(`<div class="lw2" style="--bc:${esc(w?boardC(w):'#2A2620')}">
    <div class="lw2-card">
      <small class="lx-k">${src}</small>
      <div class="lw2-hd"><b class="lw2-t" lang="en">${esc(term)}</b>${TTS||window.__wdVoice?`<button class="lw2-say" data-say aria-label="Talaffuzini eshitish">${I.say}</button>`:''}</div>
      ${base?`<small class="lw2-base">${esc(base)}</small>`:''}
      <i class="lw2-rule" aria-hidden="true"></i>
      <p class="lw2-tr" id="lsTr">${item?esc(item.uz):'<span class="lt-spin sm"></span> Tarjima qilinmoqda…'}</p>
      ${sent?`<blockquote class="lw2-ex" lang="en">${hiWord(sent,term)}</blockquote>`:''}
    </div>
    <div class="lw2-act"><button class="lw2-add${has?' done':''}" data-add ${item||has?'':'disabled'}>${has?I.check:I.deck}<span>${has?'Takrorimda bor':"Takrorimga qo'shish"}</span></button>
      <button class="lw2-ai" data-ai>${I.spark}<span>Drop AI'dan so'rash</span></button></div>
    <p class="lw2-note" id="lsNote">${has?"Bu so'z takrorlash ro'yxatingizda turibdi.":"Takrorim bu so'zni vaqti-vaqti bilan qaytarib so'raydi, toki eslab qolguningizcha."}</p>
  </div>`, async sh=>{
    let tr=item?item.uz:null; const ad=$(sh,'[data-add]');
    ad.onclick=()=>{ if(ad.classList.contains('done')){ closeSheet(); return; } if(!tr) return;
      if(addSrs(term,tr,sent,w,true)){ sayNew(term); cardFly($(sh,'.lw2-card'),ad); vib(12); SND.page(120);
        setTimeout(()=>{ ad.classList.add('done'); ad.innerHTML=I.check+"<span>Takrorimga qo'shildi</span>"; const n=$(sh,'#lsNote'); if(n) n.textContent="Endi bu so'z Takrorimda sizni kutadi."; },430);
        const sc=S.el&&$(S.el,'#ltSc'); if(sc&&S.ch) glossSync(sc,S.ch.gloss||[],true);
        setTimeout(closeSheet,1250); }
      else toast(!window.__wdSrsAdd?"Takrorim hozircha mavjud emas":inSrs(term)?"Bu so'z Takrorimda allaqachon bor":"Takrorim to'lgan, avval eski so'zlarni takrorlang"); };
    const sy=$(sh,'[data-say]'); if(sy) sy.onclick=()=>say(term,sy);
    $(sh,'[data-ai]').onclick=()=>{ closeSheet(); askDrop(`«${term}» so'zi quyidagi gapda nimani anglatadi? Gap: ${sent||term}`); };
    if(!item){ tr=await translate(term); const el=$(sh,'#lsTr'); if(!el) return;
      if(tr){ el.textContent=tr; if(!has) ad.disabled=false; } else el.textContent="Tarjima topilmadi. Internetni tekshiring yoki Drop AI'dan so'rang."; }
  });
}

function askDrop(q){
  const D=window.__wdDropAI;
  if(!D||!D.open){ try{ navigator.clipboard.writeText(q); }catch(e){} toast("Savol nusxalandi — Drop AI'ga joylang"); return; }
  D.open(); setTimeout(()=>{ const inp=document.getElementById('drop-input'); if(inp){ inp.value=q; inp.dispatchEvent(new Event('input',{bubbles:true})); try{ inp.focus(); }catch(e){} } },350);
}
/* ---------- bob savollari: har bobga o'z to'plami (bobning o'z matni, lug'ati va qahramonlaridan) ---------- */
function rng(seed){ let h=2166136261>>>0; for(let i=0;i<seed.length;i++){ h^=seed.charCodeAt(i); h=Math.imul(h,16777619)>>>0; }
  return ()=>{ h=(h+0x6D2B79F5)>>>0; let t=h; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
const shuf=(a,r)=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pickR=(a,r)=>a[Math.floor(r()*a.length)];
function sentsOf(t){ return String(t||'').replace(/\s+/g,' ').trim().split(/(?<=[.!?…]["”’)]?)\s+(?=["“‘(]?[A-Z])/).map(s=>s.trim()).filter(Boolean); }
function cutTo(s,n){ s=String(s); if(s.length<=n) return s; const k=s.lastIndexOf(' ',n-1); return s.slice(0,k>n*.6?k:n-1).replace(/[,;:—–\-\s]+$/,'')+'…'; }
function bookKind(w){ const g=w.genres||[]; if(g.includes('Pyesalar')) return 'play';
  if(/^(Falsafa|Esse|Insho|Aforizmlar|Ilm)$/.test(g[0]||'')||g.some(x=>/^(Esse|Insho|Aforizmlar|Ilm)$/.test(x))) return 'idea'; return 'story'; }
const shortUz=s=>cutTo(String(s||'').split(/\s+—\s+|;\s*/)[0].trim(),46);
const TITLES=/^(Mr|Mrs|Miss|Ms|Dr|Doctor|Madame|Monsieur|Mme|Herr|Frau|Fräulein|Lady|Lord|Sir|Captain|The|Father|Uncle|Aunt|Old)$/i;
function buildQuiz(w,body,idx,salt){
  const r=rng(w.id+'#'+idx+'#'+(salt||0)), kind=bookKind(w), main=[];
  const mc=(body.quiz||[]).filter(q=>q&&q.q&&Array.isArray(q.o)&&q.o.length>1&&q.o[q.a]!=null);
  let tf=-1; if(mc.length>=3||(mc.length===2&&r()<.6)) tf=Math.floor(r()*mc.length);
  mc.forEach((q,i)=>{ if(i===tf){ const yes=r()<.5, wr=q.o.map((_,k)=>k).filter(k=>k!==q.a);
      main.push({k:'tf',q:q.q,claim:q.o[yes?q.a:pickR(wr,r)],a:yes,right:q.o[q.a],why:q.why_uz||''}); }
    else main.push({k:'mc',q:q.q,o:q.o,a:q.a,why:q.why_uz||''}); });
  const paras=(body.paras||[]).map(p=>String(p.en||'')).filter(Boolean);
  const gl=(body.gloss||[]).filter(g=>g&&g.t&&g.uz); const terms=[...new Set(gl.map(g=>gTerm(g.t)))];
  const av={};
  // bo'shliqni to'ldirish: lug'at so'zi o'z gapida
  if(terms.length>=4){ const all=paras.flatMap(sentsOf); const cands=[];
    gl.forEach(g=>{ const re=termRe(g.t); if(!re) return;
      for(const c of [...all,exClean(g.ex)].filter(Boolean).map(x=>String(x).replace(/\s*…$/,''))){ const m=c.match(re); if(!m||c.length<30) continue;
        const at=m.index+m[1].length; let a=c.slice(0,at), b=c.slice(at+m[2].length);
        if(a.length>95) a='…'+a.slice(a.indexOf(' ',a.length-95)+1); if(b.length>95) b=cutTo(b,95);
        cands.push({g,a,word:m[2],b}); break; } });
    if(cands.length){ const c=pickR(cands,r), t=gTerm(c.g.t), o=shuf([t,...shuf(terms.filter(x=>x.toLowerCase()!==t.toLowerCase()),r).slice(0,3)],r);
      av.gap={k:'gap',a:c.a,b:c.b,word:c.word,clue:shortUz(c.g.uz),o,ans:o.indexOf(t)}; } }
  // juftlash: 4 so'z va ma'nosi
  if(gl.length>=4){ const seen=new Set(), four=[]; for(const g of shuf(gl,r)){ const u=shortUz(g.uz), t=gTerm(g.t); if(seen.has(u)||seen.has(t)) continue; seen.add(u); seen.add(t); four.push({t,u}); if(four.length===4) break; }
    if(four.length===4){ let ro=[0,1,2,3]; for(let t=0;t<6&&ro.some((v,i)=>v===i);t++) ro=shuf([0,1,2,3],r); av.match={k:'match',L:four.map(x=>x.t),R:ro.map(i=>four[i].u),map:four.map((_,i)=>ro.indexOf(i))}; } }
  // tartib: bobdan to'rt lavha
  const cand=[]; paras.forEach((p,i)=>{ const s=sentsOf(p)[0]||''; if(s.length>=38) cand.push({i,s:cutTo(s,150)}); });
  if(cand.length>=4&&paras.length>=5){ const qs=[.08,.36,.64,.92].map(f=>cand[Math.min(cand.length-1,Math.round(f*(cand.length-1)))]);
    if(new Set(qs.map(x=>x.i)).size===4){ let ord=[0,1,2,3]; for(let t=0;t<6&&ord.join()==='0,1,2,3';t++) ord=shuf(ord,r);
      av.order={k:'order',S:ord.map(i=>qs[i].s),pos:ord}; } }
  // qahramon: ta'rifdan ismni topish
  const chars=((w.meta||{}).characters||[]).filter(c=>c&&c.name&&c.uz);
  if(chars.length>=3){ const txt=paras.join(' ');
    const here=chars.filter(c=>c.name.split(/\s+/).map(x=>x.replace(/[.,]/g,'')).filter(x=>x.length>=3&&!TITLES.test(x)).some(x=>new RegExp('\\b'+escRe(x)+'\\b').test(txt)));
    if(here.length){ const c=pickR(here,r); let d=String(c.uz); if(/\s—\s/.test(d)) d=d.split(/\s—\s/).slice(1).join(' — ');
      d=d.charAt(0).toUpperCase()+d.slice(1); const o=shuf([c.name,...shuf(chars.filter(x=>x!==c).map(x=>x.name),r).slice(0,3)],r);
      av.who={k:'who',d:cutTo(d,190),o,ans:o.indexOf(c.name),full:c.uz}; } }
  const W={story:{order:3,who:3,gap:2,match:2},idea:{order:4,gap:3,match:3,who:1},play:{who:4,order:3,gap:2,match:2}}[kind];
  const need=Math.max(2,Math.min(3,5-main.length)), extra=[]; let keys=Object.keys(av);
  while(extra.length<need&&keys.length){ const tot=keys.reduce((s,k)=>s+W[k],0); let x=r()*tot, k=keys[0]; for(const kk of keys){ x-=W[kk]; if(x<=0){ k=kk; break; } } extra.push(av[k]); keys=keys.filter(z=>z!==k); }
  const items=shuf([...main,...extra],r);
  // birinchi karta — tushunish savoli bo'lsin (agar bor bo'lsa)
  const f=items.findIndex(x=>x.k==='mc'||x.k==='tf'); if(f>0) items.unshift(items.splice(f,1)[0]);
  if(items.length) items.push({k:'say'});
  return items;
}
const QI={
  mc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7M12 16.8h.01"/></svg>',
  tf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 8 16.5 14 8.5"/><path d="M15.5 12.5l4.5 4.5M20 12.5l-4.5 4.5"/></svg>',
  gap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7h6M15 7h6M3 12h18M3 17h4M11 17h5"/><path d="M9.5 18.5h1"/></svg>',
  match:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="6.5" r="2"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="18.5" cy="6.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/><path d="M7.5 7l9 10M7.5 17l9-10"/></svg>',
  order:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 5l1.5-1v5M3.8 13.5a1.6 1.6 0 1 1 2.6 1.3L4 17h2.8"/></svg>',
  who:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.3-3.6 4.1-5.5 7.5-5.5s6.2 1.9 7.5 5.5"/></svg>',
  say:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 10.5-10.5a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M13.5 7.5l3 3"/></svg>'
};
function qLabel(k,kind){ return {mc:'Tushunish',tf:"To'g'rimi?",gap:"Bo'shliqni to'ldiring",match:'Juftlang',order:kind==='idea'?'Fikr zanjiri':kind==='play'?'Sahnalar tartibi':'Voqealar tartibi',who:kind==='play'?'Qahramon':'Kim bu?',say:"O'z so'zingiz bilan"}[k]; }
const LS_SAY='wd_lit_say_v1';
function quizMount(box,w,body,idx){
  const kind=bookKind(w), p=prog(w.id), st={salt:0,i:0,res:[],items:[]};
  const scored=()=>st.items.filter(x=>x.k!=='say');
  const H=(right)=>`<div class="lq2-hd"><div><small class="lx-k">Bob savollari</small><h2>${kind==='idea'?'Fikrni tekshiring':kind==='play'?'Sahnani tekshiring':'Voqeani tekshiring'}</h2></div>${right||''}</div>`;
  function dots(){ return `<div class="lq2-dots" aria-hidden="true">${st.items.map((x,i)=>`<i class="${i<st.i?(st.res[i]===true?'ok':st.res[i]===false?'bad':'sk'):i===st.i?'on':''}"></i>`).join('')}</div>`; }
  function start(salt){ st.salt=salt; st.items=buildQuiz(w,body,idx,salt); st.i=0; st.res=[]; if(!st.items.length){ box.remove(); return; } draw(); }
  function body1(it){
    const q=`<p class="lq2-q">`;
    switch(it.k){
      case 'mc': return `${q}${esc(it.q)}</p><div class="lq2-o">${it.o.map((o,k)=>`<button data-o="${k}"><i>${'ABCDEF'[k]}</i><span>${esc(o)}</span></button>`).join('')}</div>`;
      case 'tf': return `${q}${esc(it.q)}</p><blockquote class="lq2-claim" lang="en">${esc(it.claim)}</blockquote><div class="lq2-tf"><button data-tf="1"><i>${I.check}</i>To'g'ri</button><button data-tf="0"><i>${I.x}</i>Noto'g'ri</button></div>`;
      case 'gap': return `${q}Gapga qaysi so'z mos keladi?</p><p class="lq2-gap" lang="en">${esc(it.a)}<span class="lq2-blank" aria-label="bo'sh joy">&nbsp;</span>${esc(it.b)}</p><p class="lq2-clue">Ma'nosi: <b>${esc(it.clue)}</b></p><div class="lq2-chips">${it.o.map((o,k)=>`<button data-o="${k}" lang="en">${esc(o)}</button>`).join('')}</div>`;
      case 'match': return `${q}Har bir so'zni o'z ma'nosi bilan juftlang.</p><div class="lq2-m"><div class="lq2-ml">${it.L.map((t,k)=>`<button data-l="${k}" lang="en">${esc(t)}</button>`).join('')}</div><div class="lq2-mr">${it.R.map((u,k)=>`<button data-r="${k}">${esc(u)}</button>`).join('')}</div></div><p class="lq2-tip">Avval so'zni, keyin ma'nosini bosing.</p>`;
      case 'order': return `${q}${kind==='idea'?'Muallif bu fikrlarni qaysi tartibda aytadi?':kind==='play'?'Bu lavhalar sahnada qaysi tartibda keladi?':'Bu lavhalar bobda qaysi tartibda keladi?'}</p><ol class="lq2-or">${it.S.map((s,k)=>`<li><button data-s="${k}"><i></i><span lang="en">${esc(s)}</span></button></li>`).join('')}</ol><p class="lq2-tip">Birinchisidan boshlab ketma-ket bosing. Xato bossangiz, raqamni yana bosib olib tashlang.</p>`;
      case 'who': return `${q}${kind==='play'?"Bu ta'rif qaysi qahramonga tegishli?":"Bu ta'rif kimga tegishli?"}</p><blockquote class="lq2-claim uz">${esc(it.d)}</blockquote><div class="lq2-chips">${it.o.map((o,k)=>`<button data-o="${k}" lang="en">${esc(o)}</button>`).join('')}</div>`;
      case 'say': { const sv=(ls(LS_SAY,{})[w.id+'#'+idx])||'';
        return `${q}${kind==='idea'?"Muallifning bu bobdagi asosiy fikri nima, siz bunga qo'shilasizmi? Ingliz tilida 1–2 gap yozing.":kind==='play'?"Bu sahnada kim nimani xohlaydi? Ingliz tilida 1–2 gap yozing.":"Bu bobda nima bo'ldi? Ingliz tilida 1–2 gap bilan qayta hikoya qiling."}</p>
          <textarea class="lq2-ta" rows="3" lang="en" spellcheck="true" placeholder="${kind==='idea'?'The author argues that…':kind==='play'?'In this scene…':'In this chapter…'}">${esc(sv)}</textarea>
          <div class="lq2-say"><button class="lq2-ai" data-ai>${I.spark}<span>Drop AI tekshirsin</span></button><button class="lq2-sv" data-sv>${I.check}<span>Saqlash</span></button></div>
          <p class="lq2-tip">Bu qism baholanmaydi: o'qiganingizni o'z so'zingiz bilan aytish mashqi.</p><button class="lq2-nx" data-skip>Natijani ko'rish${I.next}</button>`; }
    }
  }
  function draw(){
    if(st.i>=st.items.length) return finish();
    const it=st.items[st.i], n=st.items.length;
    box.innerHTML=H(`<em class="lq2-n">${st.i+1}<i>/</i>${n}</em>`)+dots()+`<div class="lq2-deck${st.i>=n-1?' last':''}"><div class="lq2-card in k-${it.k}"><small class="lx-k lq2-k">${QI[it.k]}${qLabel(it.k,kind)}</small>${body1(it)}<div class="lq2-fb" hidden></div>${it.k==='say'?'':`<button class="lq2-nx" data-next hidden>${st.items[st.i+1]&&st.items[st.i+1].k==='say'?'Oxirgi qadam':st.i===n-1?"Natijani ko'rish":'Keyingi savol'}${I.next}</button>`}</div></div>`;
    bind(it);
  }
  function answered(ok,html){ st.res[st.i]=ok; const c=$(box,'.lq2-card'); c.classList.add('ans',ok?'is-right':'is-wrong');
    const fb=$(box,'.lq2-fb'); fb.innerHTML=html; fb.hidden=false; const nx=$(box,'[data-next]'); if(nx){ nx.hidden=false; nx.onclick=next; }
    vib(ok?10:[18,40,18]); const d=$$(box,'.lq2-dots i')[st.i]; if(d) d.className=ok?'ok':'bad';
    requestAnimationFrame(()=>{ const sc=$(S.el,'#ltSc'), r=(nx||fb).getBoundingClientRect(), sr=sc&&sc.getBoundingClientRect(); if(sc&&r.bottom>sr.bottom-12) sc.scrollBy({top:r.bottom-sr.bottom+24,behavior:RM.matches?'auto':'smooth'}); }); }
  const why=(ok,extra,w2)=>`<b>${ok?"To'g'ri.":"Unday emas."}</b> ${extra?extra+' ':''}${esc(w2||'').replace(/\n/g,'<br>')}`;
  function next(){ const c=$(box,'.lq2-card'); SND.page(0); if(c&&!RM.matches){ c.classList.add('out'); setTimeout(()=>{ st.i++; draw(); },300); } else { st.i++; draw(); } }
  function bind(it){
    const c=$(box,'.lq2-card');
    if(it.k==='mc'||it.k==='gap'||it.k==='who'){ const right=it.k==='mc'?it.a:it.ans;
      $$(c,'[data-o]').forEach(b=>b.onclick=()=>{ if(c.classList.contains('ans')) return; const k=+b.dataset.o, ok=k===right;
        b.classList.add(ok?'is-ok':'is-bad'); if(!ok) $(c,`[data-o="${right}"]`).classList.add('is-ok');
        $$(c,'[data-o]').forEach(x=>{ if(x!==b&&+x.dataset.o!==right) x.classList.add('dim'); });
        if(it.k==='gap'){ const bl=$(c,'.lq2-blank'); bl.textContent=it.word; bl.classList.add(ok?'ok':'bad'); answered(ok,why(ok,ok?'':`To'g'ri so'z: <b lang="en">${esc(it.o[right])}</b>.`,'')); }
        else if(it.k==='who') answered(ok,why(ok,'',it.full));
        else answered(ok,why(ok,ok?'':`To'g'ri javob: <b lang="en">${esc(it.o[right])}</b>.`,it.why)); }); }
    if(it.k==='tf') $$(c,'[data-tf]').forEach(b=>b.onclick=()=>{ if(c.classList.contains('ans')) return; const v=b.dataset.tf==='1', ok=v===it.a;
      b.classList.add(ok?'is-ok':'is-bad'); if(!ok) $(c,`[data-tf="${it.a?1:0}"]`).classList.add('is-ok');
      answered(ok,why(ok,it.a?'':`Aslida: <b lang="en">${esc(it.right)}</b>.`,it.why)); });
    if(it.k==='match'){ let sel=null, miss=0, got=0;
      const L=$$(c,'[data-l]'), R=$$(c,'[data-r]');
      const tryPair=(l,r)=>{ const lb=L[l], rb=R[r]; if(it.map[l]===r){ got++; [lb,rb].forEach(x=>{ x.classList.remove('sel'); x.classList.add('done'); x.disabled=true; x.dataset.p=got; }); vib(8);
          if(got===4) answered(miss===0,miss===0?"<b>Xatosiz juftladingiz.</b> Bu so'zlar endi tanish.":`<b>${miss} ta xato bilan juftlandi.</b> Lug'atdagi kartochkalarni yana bir ko'zdan kechiring.`); }
        else { miss++; [lb,rb].forEach(x=>{ x.classList.remove('sel'); x.classList.add('shake'); setTimeout(()=>x.classList.remove('shake'),420); }); vib([14,30,14]); }
        sel=null; };
      L.forEach((b,l)=>b.onclick=()=>{ if(b.disabled||c.classList.contains('ans')) return; L.forEach(x=>x.classList.remove('sel')); if(sel&&sel.s==='r'){ tryPair(l,sel.k); return; } b.classList.add('sel'); sel={s:'l',k:l}; });
      R.forEach((b,r)=>b.onclick=()=>{ if(b.disabled||c.classList.contains('ans')) return; R.forEach(x=>x.classList.remove('sel')); if(sel&&sel.s==='l'){ tryPair(sel.k,r); return; } b.classList.add('sel'); sel={s:'r',k:r}; }); }
    if(it.k==='order'){ const seq=[], B=$$(c,'[data-s]');
      const ui=()=>B.forEach((b,k)=>{ const n=seq.indexOf(k); b.classList.toggle('set',n>=0); $(b,'i').textContent=n>=0?n+1:''; });
      B.forEach((b,k)=>b.onclick=()=>{ if(c.classList.contains('ans')) return; const n=seq.indexOf(k); if(n>=0) seq.splice(n); else seq.push(k); ui(); SND.tap(0);
        if(seq.length===4){ const ok=seq.every((k2,j)=>it.pos[k2]===j);
          B.forEach((b2,k2)=>{ const good=it.pos[k2]===seq.indexOf(k2); b2.classList.add(good?'is-ok':'is-bad'); if(!good) b2.insertAdjacentHTML('beforeend',`<em class="lq2-fix">${it.pos[k2]+1}</em>`); });
          answered(ok,ok?"<b>Tartib to'g'ri.</b> Bobning yo'lini yaxshi eslab qolgansiz.":"<b>Tartib boshqacha.</b> To'g'ri o'rin har bir lavhaning o'ng tomonida ko'rsatildi."); } }); }
    if(it.k==='say'){ const ta=$(c,'textarea'), key=w.id+'#'+idx;
      const save=()=>{ const o=ls(LS_SAY,{}); const v=ta.value.trim(); if(v) o[key]=v.slice(0,1200); else delete o[key]; const ks=Object.keys(o); if(ks.length>300) delete o[ks[0]]; lsSet(LS_SAY,o); };
      ta.oninput=()=>{ clearTimeout(st.tT); st.tT=setTimeout(save,500); };
      $(c,'[data-sv]').onclick=()=>{ save(); if(ta.value.trim()) toast('Saqlandi'); st.res[st.i]=null; st.i++; finish(); };
      $(c,'[data-skip]').onclick=()=>{ save(); st.i++; finish(); };
      $(c,'[data-ai]').onclick=()=>{ const v=ta.value.trim(); if(!v){ toast('Avval bir-ikki gap yozing'); ta.focus(); return; } save();
        askDrop(`Men «${w.title}» asarining ${bobP(w,idx)}${bobN(w,idx)}-bobi haqida ingliz tilida yozdim. Grammatika va so'z tanlovimni tekshirib, xatolarimni o'zbekcha tushuntirib bering, keyin to'g'rilangan variantini yozing:\n\n${v}`); }; }
  }
  function finish(){
    const sc=scored(), n=sc.length, s=st.items.reduce((a,x,i)=>a+(x.k!=='say'&&st.res[i]===true?1:0),0);
    p.quiz=p.quiz||{}; p.quiz[idx]=s; p.quizN=p.quizN||{}; p.quizN[idx]=n; markDone(w.id,idx); saveProg(w.id,true);
    result(s,n,true); toast(s===n?"Barchasi to'g'ri, zo'r!":`${s}/${n} to'g'ri`);
  }
  function result(s,n,fresh){
    const f=n?s/n:0, t=f===1?"Barchasi to'g'ri":f>=.7?'Yaxshi natija':f>=.4?'Yomon emas':"Bobga yana bir qarab chiqing";
    const sum=fresh?`<ul class="lq2-sum">${st.items.map((x,i)=>x.k==='say'?'':`<li class="${st.res[i]?'ok':'bad'}"><i>${st.res[i]?I.check:I.x}</i><span>${qLabel(x.k,kind)}</span></li>`).join('')}</ul>`:'';
    box.innerHTML=H()+`<div class="lq2-deck last"><div class="lq2-card lq2-res in"><div class="lq2-ring" style="--p:${f.toFixed(3)}"><b>${s}</b><small>/ ${n}</small></div><h3>${t}</h3><p>${fresh?`${n} ta savoldan ${s} tasiga to'g'ri javob berdingiz.`:'Bu bob savollarini avval ishlagansiz.'}</p>${sum}
      <button class="lq2-again" data-again>${I.redo}<span>Yangi savollar bilan qayta</span></button></div></div>`;
    $(box,'[data-again]').onclick=()=>{ SND.page(0); start(st.salt+1+(Date.now()%7)); };
  }
  const old=(p.quiz||{})[idx];
  if(old!=null){ st.items=buildQuiz(w,body,idx,0); const n=(p.quizN||{})[idx]||st.items.filter(x=>x.k!=='say').length||(body.quiz||[]).length; result(Math.min(old,n),n,false); }
  else start(0);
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
  sheet(`<h3 class="ls-h">${esc(w.title)}</h3><div class="ls-toc">${w.toc.map((c,i)=>{ const lk=!c.free&&!isPro();
    return `${inPart(w,c)&&(!i||w.toc[i-1].part!==c.part)?`<h3 class="wk-part">${partName(c.part)}</h3>`:''}<button class="lw-ch${done.has(c.idx)?' done':''}${lk?' lk':''}${c.idx===S.chIdx?' cur':''}" data-ch="${c.idx}"><i class="lw-n">${done.has(c.idx)?I.check:bobN(w,c.idx)}</i><span><b>${esc(c.title)}</b><small>${esc(c.title_uz)}</small></span>${lk?`<em class="lw-lk">${I.lock}</em>`:''}</button>`; }).join('')}</div>`,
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
    <div class="ls-th">${[['auto','Ilova'],['light','Oq'],['paper',"Qog'oz"],['eye',"Ko'z"],['night','Tun'],['black','Qora'],['pink','Pushti'],['blue',"Ko'k"]].map(([k,l])=>`<button data-th="${k}" class="t-${k}${s.theme===k?' on':''}"><i>Aa</i>${l}</button>`).join('')}</div>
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
function stopExtras(){ if(liveObs){ liveObs.disconnect(); liveObs=null; } quoteOff(); if(TTS&&tts.on) ttsStop(); if(focusObs){ focusObs.disconnect(); focusObs=null; } wakeOff(); restStop(); restSec=0; }
function finishSheet(w){
  const p=prog(w.id); const qs=Object.values(p.quiz||{}); const ok=qs.reduce((a,b)=>a+b,0);
  sheet(`<div class="ls-lock">${cover(w,'s')}<h3>«${esc(w.title)}» tugadi</h3>
    <p>${(p.done||[]).length}/${w.toc.length} bob o'qildi${qs.length?`, savollarda ${ok} ta to'g'ri javob`:''}. Lug'atdagi so'zlar Takrorimda sizni kutadi.</p>
    <button class="lt-cta" data-lib>Kitob javoniga qaytish</button></div>`, sh=>{ $(sh,'[data-lib]').onclick=()=>{ closeSheet(); while(S.stack.length>1){ S.stack.pop(); try{ history.back(); }catch(e){} } }; });
}
function applyTheme(){ if(!S.el) return; let t=S.set.theme, tz='';
  if(t==='pink'||t==='blue'){ tz=t; t='auto'; } // Pushti/Ko'k: faqat matn joyi rangli shisha, qolgan ekran ilova rangida
  if(t==='auto') t=document.body.classList.contains('dark')?'night':'light';
  S.el.classList.remove('th-light','th-paper','th-night','th-eye','th-black','th-pink','th-blue','tz-pink','tz-blue'); S.el.classList.add('th-'+t); if(tz) S.el.classList.add('tz-'+tz); applyFilter(); }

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
.lr-prog>i{display:block;height:100%;width:100%;transform:scaleX(0);transform-origin:0 50%;background:var(--acc)}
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
.lr-vs .lr-ln{display:block;padding-left:1.3em;text-indent:-1.3em}
.lr-vs .lr-en{text-align:left;hyphens:manual;-webkit-hyphens:manual}
.lr-vs .lr-uz .lr-ln{padding-left:1.1em;text-indent:-1.1em}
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
.ls-toc .wk-part{margin:16px 0 4px;color:var(--mut)}
.ls-toc .wk-part::before,.ls-toc .wk-part::after{background:var(--line)}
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
body.lit-open>#app,body.lit-open>#welcome,body.lit-open>#drop-fab{content-visibility:hidden}
@supports not (content-visibility:hidden){body.lit-open>#app,body.lit-open>#welcome{visibility:hidden}body.lit-open>#app *,body.lit-open>#welcome *{animation-play-state:paused!important}}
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
.lj-bk>.lj-bl{position:absolute;left:0;right:0;bottom:0;height:calc(var(--bw)*.5 - 7px);overflow:hidden;border-radius:0 0 5px 2px;pointer-events:none}
.lj-bk>.lj-bl img{position:absolute;left:0;bottom:0;border-radius:0;box-shadow:none;filter:blur(2.5px) saturate(1.5)}
.lj-bk .lc{width:100%}
.lj-bk::after{content:'';position:absolute;inset:0;border-radius:2px 5px 5px 2px;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.14) 3%,rgba(0,0,0,0) 8%)}
.lj-bk:focus-visible{outline:2px solid var(--acc);outline-offset:4px}
.lj-glass{position:absolute;left:12px;right:12px;bottom:4px;height:calc(var(--bw)*.5);border-radius:9px;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.38),rgba(255,255,255,.06) 22%,rgba(255,255,255,0) 60%,rgba(0,0,0,.06)),var(--ga);
  border:1px solid var(--gb);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 0 rgba(0,0,0,.08),0 14px 26px -14px var(--gs)}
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
/* color-mix() yo'q brauzerlar uchun zaxira ranglar (ayrim Xiaomi/MIUI) */
@supports not (color:color-mix(in srgb,red 50%,blue)){
.ltz{--qt:var(--bc,#5B4A36)}
.lj-dots i{background:rgba(128,128,128,.45)}
.lj-wk{--tint:var(--bc,#444)}
.lj-wk .lt-top{background:rgba(247,243,234,.84)}
.lj-wk.scr .lt-top{background:rgba(247,243,234,.94)}
.th-night .lj-wk .lt-top,.th-black .lj-wk .lt-top{background:rgba(19,18,15,.84)}
.th-night .lj-wk.scr .lt-top,.th-black .lj-wk.scr .lt-top{background:rgba(19,18,15,.94)}
.wk-hero::after{background:linear-gradient(180deg,rgba(247,243,234,.35),rgba(247,243,234,.7) 55%,var(--paper))}
.th-night .wk-hero::after,.th-black .wk-hero::after{background:linear-gradient(180deg,rgba(19,18,15,.35),rgba(19,18,15,.7) 55%,var(--paper))}
.wk-tabs{background:rgba(128,118,100,.16)}
.wk-ch:active{background:rgba(128,118,100,.14)}
.wk-ch.now{background:rgba(128,118,100,.08)}
.wk-note.warn{border-color:#D9A85C}
}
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
.lj-wk.scr .lt-top{border-bottom-color:var(--rule);background:var(--paper);-webkit-backdrop-filter:none;backdrop-filter:none}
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
/* ===== v123: so'z kartasi, bob lug'ati, bob savollari, Pushti va Ko'k ranglar ===== */
.ltz{--qt:color-mix(in srgb,var(--bc,#5B4A36) 72%,var(--ink));--okc:#2E7D4F;--badc:#C2452F}
.ltz.th-night,.ltz.th-black{--qt:color-mix(in srgb,var(--bc,#8A7A62) 55%,var(--ink));--okc:#5FBF86;--badc:#E8775F}
.lx-k{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--qt);line-height:1.3}
.lx-k svg{width:15px;height:15px;flex:0 0 auto}
.lx-fly{position:fixed;z-index:40;pointer-events:none;transform-origin:0 0;border-radius:18px;overflow:hidden;background:var(--sur);box-shadow:0 22px 44px -14px rgba(0,0,0,.45)}
.lx-fly>.lw2-card{margin:0;height:100%;box-sizing:border-box}
@keyframes lxPop{0%{transform:scale(.3)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
@keyframes lxLift{40%{transform:translateY(-6px) rotate(-1.2deg)}100%{transform:none}}
/* so'z kartasi */
.lw2{padding:2px 0 0}
.lw2-card{position:relative;margin-top:6px;padding:20px 18px 18px;border-radius:18px;border:1px solid var(--line);
  background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 40%),color-mix(in srgb,var(--sur) 55%,var(--bg));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 14px 30px -22px rgba(0,0,0,.45)}
.th-night .lw2-card,.th-black .lw2-card{background:color-mix(in srgb,var(--sur) 60%,var(--bg))}
.lw2-card::after,.lq2-card::after{content:'';position:absolute;right:22px;top:-1px;width:13px;height:30px;background:linear-gradient(90deg,rgba(0,0,0,.12),rgba(255,255,255,.12) 50%,rgba(0,0,0,.08)),var(--qt);clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%);opacity:.92}
.lw2-hd{display:flex;align-items:center;gap:12px;margin-top:10px}
.lw2-t{flex:1;min-width:0;font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:clamp(40px,11.5vw,54px);line-height:1;letter-spacing:-.5px;overflow-wrap:anywhere}
.lw2-say{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--sur);display:grid;place-items:center;color:var(--qt);transition:background .2s,color .2s}
.lw2-say svg{width:19px;height:19px}.lw2-say.on{background:var(--qt);color:var(--sur)}
.lw2-base{display:block;margin-top:6px;font-size:13px;color:var(--mut)}
.lw2-rule{display:block;width:46px;height:1px;background:var(--qt);opacity:.55;margin:16px 0 12px}
.lw2-tr{margin:0;font-family:'Literata',Georgia,serif;font-size:20px;line-height:1.45;font-weight:500;color:var(--ink)}
.lw2-ex{margin:16px 0 0;padding:14px 0 0;border-top:1px dashed var(--line);font-family:'Literata',Georgia,serif;font-style:italic;font-size:15px;line-height:1.62;color:var(--mut)}
.lw2-ex mark{background:none;color:var(--ink);font-style:normal;font-weight:600;box-shadow:inset 0 -.42em 0 var(--hl);border-radius:2px}
.lw2-act{display:flex;gap:8px;margin-top:14px}
.lw2-add{flex:1.5;display:flex;align-items:center;justify-content:center;gap:9px;min-height:54px;border:0;border-radius:16px;font-size:15.5px;font-weight:700;color:#FFFCF5!important;
  background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(0,0,0,.08)),var(--qt);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),0 12px 24px -14px var(--qt);transition:transform .15s,background .3s,color .3s}
.lw2-add svg{width:20px;height:20px}.lw2-add:active{transform:scale(.98)}.lw2-add:disabled{opacity:.5;cursor:default}
.lw2-add.done{background:color-mix(in srgb,var(--qt) 12%,var(--sur));color:var(--qt)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--qt) 40%,transparent)}
.lw2-add.done svg{animation:lxPop .5s cubic-bezier(.2,.9,.3,1)}
.lw2-ai{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;min-height:54px;border:1px solid var(--line);background:var(--sur);border-radius:16px;font-size:14px;font-weight:600;padding:0 12px}
.lw2-ai svg{width:18px;height:18px;color:var(--qt);flex:0 0 auto}
.lw2-note{margin:12px 4px 0;font-size:12.5px;line-height:1.45;color:var(--mut);text-align:center}
@media (max-width:380px){.lw2-act{flex-direction:column}.lw2-add,.lw2-ai{flex:none}}
/* bob lug'ati */
.lg2-hd,.lq2-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:14px}
.lg2-hd h2,.lq2-hd h2{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:30px;line-height:1.05;letter-spacing:-.3px;margin:6px 0 3px}
.lg2-c{margin:0;font-size:12.5px;color:var(--mut)}
.lg2-all{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;border:1px solid color-mix(in srgb,var(--qt) 40%,var(--line));background:var(--sur);color:var(--qt)!important;border-radius:999px;padding:0 15px;min-height:42px;font-size:13.5px;font-weight:700}
.lg2-all svg{width:17px;height:17px}.lg2-all.done{opacity:.8;cursor:default}
.lg2-l{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px}
.lg2-l li{position:relative;border-radius:14px;background:var(--sur);border:1px solid var(--line);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 10px 20px -16px rgba(0,0,0,.4);transition:border-color .3s}
.lg2-l li::before{content:'';position:absolute;left:14px;top:-1px;width:24px;height:3px;border-radius:0 0 3px 3px;background:var(--qt);opacity:.5;transition:opacity .3s,width .3s}
.lg2-l li.in{border-color:color-mix(in srgb,var(--qt) 38%,var(--line))}.lg2-l li.in::before{opacity:1;width:38px}
.lg2-l li.pop{animation:lxLift .6s cubic-bezier(.2,.8,.2,1)}
.lg2-w{width:100%;text-align:left;border:0;background:none;padding:15px 42px 13px 14px;display:flex;flex-direction:column;gap:4px;min-height:76px;border-radius:14px}
.lg2-w b{font-family:'Literata',Georgia,serif;font-weight:600;font-size:16px;line-height:1.25;overflow-wrap:anywhere}
.lg2-w span{font-size:12.5px;line-height:1.4;color:var(--mut);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.lg2-a{position:absolute;right:7px;top:7px;width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:var(--bg);display:grid;place-items:center;color:var(--mut);transition:background .25s,color .25s,border-color .25s}
.lg2-a svg{width:15px;height:15px}
.lg2-l li.in .lg2-a{background:var(--qt);border-color:var(--qt);color:var(--sur)}
.lg2-l li.pop .lg2-a svg{animation:lxPop .5s cubic-bezier(.2,.9,.3,1)}
/* bob savollari */
.lq2-n{font-family:'Instrument Serif',Georgia,serif;font-style:normal;font-size:28px;line-height:1;color:var(--qt);font-variant-numeric:lining-nums;white-space:nowrap}
.lq2-n i{font-style:normal;opacity:.45;margin:0 3px}
.lq2-dots{display:flex;gap:5px;margin:0 0 16px}
.lq2-dots i{flex:1;height:3px;border-radius:3px;background:var(--line);transition:background .35s}
.lq2-dots i.on{background:color-mix(in srgb,var(--qt) 45%,var(--line))}.lq2-dots i.ok{background:var(--okc)}.lq2-dots i.bad{background:var(--badc)}.lq2-dots i.sk{background:color-mix(in srgb,var(--mut) 45%,transparent)}
.lq2-deck{position:relative;padding-bottom:12px}
.lq2-deck::before,.lq2-deck::after{content:'';position:absolute;left:12px;right:12px;bottom:4px;height:40px;border-radius:0 0 18px 18px;background:var(--sur);border:1px solid var(--line);border-top:0;box-shadow:0 10px 18px -14px rgba(0,0,0,.35)}
.lq2-deck::after{left:24px;right:24px;bottom:-2px;opacity:.65}
.lq2-deck.last::after{display:none}
.lq2-card{position:relative;z-index:1;background:var(--sur);border:1px solid var(--line);border-radius:20px;padding:20px 18px 18px;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 18px 34px -24px rgba(0,0,0,.5)}
.lq2-card.in{animation:lqIn .48s cubic-bezier(.2,.8,.2,1)}
@keyframes lqIn{from{opacity:0;transform:translateY(16px) rotate(.8deg)}}
.lq2-card.out{transition:transform .3s ease-in,opacity .3s;transform:translateX(-40px) rotate(-3deg);opacity:0}
.lq2-q{font-family:'Literata',Georgia,serif;font-weight:500;font-size:18px;line-height:1.45;margin:12px 0 14px;text-wrap:pretty}
.lq2-o{display:grid;gap:8px}
.lq2-card button{-webkit-tap-highlight-color:transparent}
.lq2-o button,.lq2-tf button,.lq2-chips button,.lq2-m button,.lq2-or button{border:1px solid var(--line);background:var(--bg);border-radius:14px;min-height:48px;font-size:15px;line-height:1.4;text-align:left;transition:border-color .2s,background .2s,opacity .25s,transform .15s}
.lq2-o button:active,.lq2-tf button:active,.lq2-chips button:active,.lq2-m button:active,.lq2-or button:active{transform:scale(.985)}
.lq2-o button{display:flex;align-items:flex-start;gap:12px;padding:12px 14px}
.lq2-o i,.lq2-tf i{flex:0 0 auto;font-style:normal;width:24px;height:24px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-size:11.5px;font-weight:700;color:var(--mut);transition:background .2s,color .2s,border-color .2s}
.lq2-tf i svg{width:13px;height:13px}
.lq2-o span{padding-top:2px}
.lq2-card .is-ok{border-color:var(--okc)!important;background:color-mix(in srgb,var(--okc) 11%,var(--bg))!important}
.lq2-card .is-bad{border-color:var(--badc)!important;background:color-mix(in srgb,var(--badc) 10%,var(--bg))!important}
.lq2-card .is-ok i{background:var(--okc);border-color:var(--okc);color:#fff}.lq2-card .is-bad i{background:var(--badc);border-color:var(--badc);color:#fff}
.lq2-card .dim{opacity:.45}
.lq2-card.ans button{cursor:default}
.lq2-claim{margin:0 0 14px;padding:14px 16px;border-radius:14px;background:color-mix(in srgb,var(--qt) 8%,var(--bg));border-left:3px solid var(--qt);font-family:'Literata',Georgia,serif;font-size:16.5px;line-height:1.55}
.lq2-claim.uz{font-style:italic;font-size:16px}
.lq2-tf{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.lq2-tf button{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;padding:10px}
.lq2-gap{font-family:'Literata',Georgia,serif;font-size:17px;line-height:1.75;margin:0 0 8px}
.lq2-blank{display:inline-block;min-width:5em;border-bottom:2px solid var(--qt);margin:0 3px;padding:0 4px;text-align:center;font-weight:600;line-height:1.25;vertical-align:baseline;transition:color .3s,border-color .3s,background .3s}
.lq2-blank.ok{color:var(--okc);border-color:var(--okc);background:color-mix(in srgb,var(--okc) 10%,transparent);border-radius:4px 4px 0 0}
.lq2-blank.bad{color:var(--badc);border-color:var(--badc)}
.lq2-clue{margin:0 0 14px;font-size:13.5px;color:var(--mut)}.lq2-clue b{color:var(--ink);font-weight:600}
.lq2-chips{display:flex;flex-wrap:wrap;gap:8px}
.lq2-chips button{border-radius:999px!important;padding:10px 17px;min-height:46px;font-family:'Literata',Georgia,serif;font-weight:600;font-size:15.5px}
.lq2-m{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:8px}
.lq2-ml,.lq2-mr{display:grid;gap:8px;align-content:start}
.lq2-m button{position:relative;padding:10px 12px;min-height:52px}
.lq2-ml button{font-family:'Literata',Georgia,serif;font-weight:600;font-size:15px}
.lq2-mr button{font-size:13.5px;line-height:1.35}
.lq2-m button.sel{border-color:var(--qt);box-shadow:0 0 0 1px var(--qt);background:color-mix(in srgb,var(--qt) 7%,var(--bg))}
.lq2-m button.done{border-color:color-mix(in srgb,var(--okc) 55%,var(--line));background:color-mix(in srgb,var(--okc) 9%,var(--bg));color:var(--ink);opacity:1;cursor:default;padding-right:28px}
.lq2-m button.done::after{content:attr(data-p);position:absolute;right:8px;top:50%;margin-top:-9px;width:18px;height:18px;border-radius:50%;background:var(--okc);color:#fff;font-size:10.5px;font-weight:800;display:grid;place-items:center}
.lq2-m button.shake{animation:lqShake .4s}
@keyframes lqShake{20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
.lq2-tip{margin:12px 2px 0;font-size:12.5px;line-height:1.45;color:var(--mut)}
.lq2-or{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.lq2-or button{position:relative;width:100%;display:flex;align-items:flex-start;gap:12px;padding:12px 14px;font-family:'Literata',Georgia,serif;font-size:14.5px;line-height:1.55}
.lq2-or i{flex:0 0 auto;width:28px;height:28px;margin-top:-1px;border-radius:50%;border:1.5px dashed color-mix(in srgb,var(--qt) 45%,var(--line));display:grid;place-items:center;font-style:normal;font-family:'Instrument Serif',Georgia,serif;font-size:18px;line-height:1;color:var(--qt);transition:background .2s,border-color .2s}
.lq2-or button.set i{border:1.5px solid var(--qt);background:color-mix(in srgb,var(--qt) 12%,transparent)}
.lq2-or .is-ok i{background:var(--okc);border-color:var(--okc);color:#fff}.lq2-or .is-bad i{background:var(--badc);border-color:var(--badc);color:#fff}
.lq2-fix{position:absolute;right:10px;top:10px;font-style:normal;font-family:'Instrument Serif',Georgia,serif;font-size:16px;color:var(--okc);border:1px solid var(--okc);border-radius:999px;padding:1px 8px}
.lq2-or .is-bad span{padding-right:30px}
.lq2-ta{display:block;width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:14px;padding:12px 14px;font:16px/1.6 'Literata',Georgia,serif;resize:vertical;min-height:104px;outline:0}
.lq2-ta:focus{border-color:var(--qt);box-shadow:0 0 0 1px var(--qt)}
.lq2-ta::placeholder{color:var(--mut);opacity:.7;font-style:italic}
.lq2-say{display:flex;gap:8px;margin-top:10px}
.lq2-say button{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;min-height:48px;border:1px solid var(--line);background:var(--bg);border-radius:14px;font-size:14px;font-weight:600}
.lq2-say svg{width:17px;height:17px;color:var(--qt)}
.lq2-fb{margin-top:14px;padding:13px 15px;border-radius:14px;background:var(--bg);font-size:14px;line-height:1.6;color:var(--uzc);animation:lqIn .35s cubic-bezier(.2,.8,.2,1)}
.lq2-fb b{color:var(--ink)}
.is-right .lq2-fb{box-shadow:inset 3px 0 0 var(--okc)}.is-wrong .lq2-fb{box-shadow:inset 3px 0 0 var(--badc)}
.lq2-nx{margin-top:14px;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;border:0;border-radius:16px;font-size:15px;font-weight:700;background:var(--ink);color:var(--bg)!important}
.lq2-nx svg{width:18px;height:18px}
.lq2-nx[hidden]{display:none}
.lq2-res{display:flex;flex-direction:column;align-items:center;text-align:center;padding:26px 18px 20px}
.lq2-ring{position:relative;width:124px;height:124px;border-radius:50%;display:flex;align-items:baseline;justify-content:center;padding-top:36px;box-sizing:border-box;background:conic-gradient(var(--qt) calc(var(--p)*1turn),color-mix(in srgb,var(--line) 80%,transparent) 0)}
.lq2-ring::before{content:'';position:absolute;inset:6px;border-radius:50%;background:var(--sur)}
.lq2-ring b,.lq2-ring small{position:relative}
.lq2-ring b{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:50px;line-height:1;color:var(--ink)}
.lq2-ring small{font-family:'Instrument Serif',Georgia,serif;font-size:20px;color:var(--mut);margin-left:3px}
.lq2-res h3{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:30px;line-height:1.1;margin:16px 0 6px}
.lq2-res>p{margin:0;font-size:14px;color:var(--mut);max-width:34ch}
.lq2-sum{list-style:none;margin:18px 0 6px;padding:0;width:100%;max-width:340px;text-align:left;border-top:1px solid var(--line)}
.lq2-sum li{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid var(--line);font-size:14px}
.lq2-sum i{flex:0 0 auto;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;color:#fff;background:var(--okc)}
.lq2-sum li.bad i{background:var(--badc)}.lq2-sum i svg{width:12px;height:12px}
.lq2-again{margin-top:16px;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border:1px solid var(--line);background:var(--bg);border-radius:999px;font-size:14.5px;font-weight:600}
.lq2-again svg{width:17px;height:17px;color:var(--qt)}
@media (max-width:380px){.lq2-m{grid-template-columns:1fr}.lq2-card{padding:18px 14px 16px}.lq2-hd h2,.lg2-hd h2{font-size:26px}}
/* Pushti va Ko'k: faqat bob matni turgan joy rangli shisha bo'ladi (javon tokchalari kabi), qolgan ekran o'zgarmaydi */
.tz-pink .lr-pane,.tz-blue .lr-pane{position:relative;margin:0 -6px;padding:24px 20px 18px;border-radius:24px;color:var(--ink);isolation:isolate;
  background:linear-gradient(160deg,rgba(255,255,255,.34),rgba(255,255,255,0) 38%),linear-gradient(180deg,var(--gl1),var(--gl2));
  border:1px solid var(--glb);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(0,0,0,.05),0 24px 48px -30px var(--gls);
  -webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5)}
.tz-pink .lr-pane::before,.tz-blue .lr-pane::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;
  background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.22) 45%,transparent 58%)}
.tz-pink .lr-pane{--gl1:rgba(255,0,144,.17);--gl2:rgba(255,0,144,.09);--glb:rgba(255,0,144,.32);--gls:rgba(255,0,144,.55);
  --ink:#0000C8;--mut:#4A3FA6;--uzc:#3B33A0;--acc:#0000FE;--accs:rgba(0,0,254,.09);--hl:rgba(0,0,254,.16);--line:rgba(0,0,200,.22)}
.tz-blue .lr-pane{--gl1:rgba(0,0,254,.11);--gl2:rgba(0,0,254,.05);--glb:rgba(0,0,254,.26);--gls:rgba(0,0,254,.5);
  --ink:#C8006F;--mut:#9C3A74;--uzc:#A3236C;--acc:#FF0090;--accs:rgba(255,0,144,.1);--hl:rgba(255,0,144,.2);--line:rgba(200,0,111,.24)}
.tz-pink.th-night .lr-pane,.tz-pink.th-black .lr-pane{--gl1:rgba(255,0,144,.26);--gl2:rgba(255,0,144,.13);--glb:rgba(255,80,180,.38);--gls:rgba(255,0,144,.4);
  --ink:#B9B9FF;--mut:#9C9CF0;--uzc:#A6A6F5;--acc:#8F8FFF;--accs:rgba(143,143,255,.14);--hl:rgba(143,143,255,.26);--line:rgba(170,170,255,.26)}
.tz-blue.th-night .lr-pane,.tz-blue.th-black .lr-pane{--gl1:rgba(40,40,255,.32);--gl2:rgba(40,40,255,.16);--glb:rgba(110,110,255,.42);--gls:rgba(0,0,254,.45);
  --ink:#FFB0DA;--mut:#F28CC4;--uzc:#FF9ACF;--acc:#FF5CB5;--accs:rgba(255,92,181,.14);--hl:rgba(255,0,144,.32);--line:rgba(255,140,200,.28)}
.tz-pink.th-night .lr-pane,.tz-pink.th-black .lr-pane,.tz-blue.th-night .lr-pane,.tz-blue.th-black .lr-pane{box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 24px 48px -30px var(--gls);background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,0) 38%),linear-gradient(180deg,var(--gl1),var(--gl2))}
.tz-pink .lr-pane .lr-hd h1{color:#0000FE}.tz-blue .lr-pane .lr-hd h1{color:#FF0090}
.tz-pink.th-night .lr-pane .lr-hd h1,.tz-pink.th-black .lr-pane .lr-hd h1{color:#A3A3FF}.tz-blue.th-night .lr-pane .lr-hd h1,.tz-blue.th-black .lr-pane .lr-hd h1{color:#FF5CB5}
.tz-pink .lr-pane .lr-en ::selection,.tz-blue .lr-pane .lr-en ::selection{background:var(--hl)}
@media (min-width:821px){.tz-pink .lr-pane,.tz-blue .lr-pane{padding-right:52px}}
@media (max-width:520px){.tz-pink .lr-pane,.tz-blue .lr-pane{margin:0 -8px;padding:20px 16px 14px;border-radius:20px}}
/* rang tanlagich */
.ls-th{grid-template-columns:repeat(4,1fr)!important}
.ls-th button i{width:32px;height:32px;display:grid;place-items:center;font-family:'Instrument Serif',Georgia,serif;font-style:normal;font-size:15px;line-height:1}
.ls-th .t-auto i{color:#7A7D82}.ls-th .t-light i{color:#191A1C}.ls-th .t-paper i{color:#2B241B}.ls-th .t-eye i{color:#1F2B1E}.ls-th .t-night i{color:#E7E4DD}.ls-th .t-black i{color:#D9D6CF}
.ls-th .t-pink i{background:#FF0090;color:#0000FE;border-color:rgba(0,0,0,.08)}
.ls-th .t-blue i{background:#0000FE;color:#FF0090;border-color:rgba(0,0,0,.08)}
`;
  document.head.appendChild(s);
}

window.WDLit={open,close};
})();
