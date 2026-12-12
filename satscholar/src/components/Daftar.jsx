import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import * as N from '../lib/notes.js';
import { buildIndex, search, snippet } from '../lib/search.js';
import { atlasDocs, atlasPage } from '../lib/atlas.js';
import { askMentor, MENTOR } from '../lib/mentor.js';
import { Block, KINDS, newBlock, upgrade, blockText, noteHtml, previewTex } from './daftar/Blocks.jsx';
import GraphLab from './plot/GraphLab.jsx';

/* «Daftar» — shaxsiy matematika ish joyi.
   Chapda: qidiruv va bo'limlar (Yozuvlar · Grafik laboratoriyasi · Formula atlasi · Takrorlash) va ro'yxat.
   O'ngda: tanlangan narsa — yozuv (bloklar joyida tahrirlanadi), laboratoriya, atlas sahifasi yoki takrorlash.
   Telefonda: ro'yxat va sahifa navbat bilan, «orqaga» tugmasi ishlaydi.
   Manzil: ?s=notes|lab|atlas|review, &n=<yozuv>, &a=<atlas> */

const I = {
  plus: <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>,
  back: <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>,
  search: <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>,
  x: <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  up: <svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg>,
  down: <svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6" /></svg>,
  copy: <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>,
  notes: <svg viewBox="0 0 24 24"><path d="M6 3.5h11A1.5 1.5 0 0 1 18.5 5v14A1.5 1.5 0 0 1 17 20.5H6z" /><path d="M6 3.5v17M10 8.5h5M10 12h5M10 15.5h3" /></svg>,
  lab: <svg viewBox="0 0 24 24"><path d="M4 20h16M4 20V4" /><path d="M6 16c3-9 6-9 8-4s4 3 6-5" /></svg>,
  atlas: <svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0z" /><path d="M12 5.5V19" /></svg>,
  loop: <svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" /></svg>,
  img: <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="9" cy="9.5" r="1.8" /><path d="M21 16l-5-5-8 9" /></svg>,
  pdf: <svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></svg>,
  spark: <svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></svg>,
  trash: <svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13" /></svg>,
  tg: <svg viewBox="0 0 24 24"><path d="M21 4.5L2.8 11.4c-.9.4-.9 1.6 0 1.9l4.4 1.5 1.7 5.2c.3.8 1.3 1 1.9.4l2.5-2.4 4.6 3.4c.7.5 1.7.1 1.9-.8L22.6 6c.3-1-.7-1.9-1.6-1.5z" /><path d="M7.2 14.8L18 7.5l-8.2 8.3" /></svg>,
  dl: <svg viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" /></svg>,
  code: <svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" /></svg>,
  cloud: <svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z" /></svg>,
};

const qs = () => (typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams());
function go(params, replace) {
  const u = new URL(location.href); u.search = '';
  Object.entries(params || {}).forEach(([k, v]) => v != null && v !== '' && u.searchParams.set(k, v));
  history[replace ? 'replaceState' : 'pushState']({ db: replace ? (history.state && history.state.db) || 0 : 1 }, '', u);
  window.dispatchEvent(new Event('daftar-nav'));
}
const back = (s) => (history.state && history.state.db ? history.back() : go(s ? { s } : {}));
const ago = (t) => { const d = Math.round((Date.now() - t) / 864e5); return d <= 0 ? 'bugun' : d === 1 ? 'kecha' : d < 30 ? `${d} kun oldin` : new Date(t).toLocaleDateString('uz'); };
const inDays = (t) => { const d = Math.ceil((t - Date.now()) / 864e5); return d <= 0 ? 'bugun' : d === 1 ? 'ertaga' : `${d} kundan keyin`; };
const Tx = ({ M, t, d, cls }) => <span class={cls} dangerouslySetInnerHTML={{ __html: M.tx(t, !!d) }} />;

function warm(manifest) {
  if (!('serviceWorker' in navigator)) return;
  import('html-to-image').catch(() => {});
  setTimeout(() => import('./plot/Plot3D.jsx').catch(() => {}), 2500);   // 3D internetsiz ham ochilsin
  navigator.serviceWorker.ready.then((reg) => {
    const urls = [location.pathname, ...[...document.querySelectorAll('script[src],link[rel=stylesheet],link[rel=modulepreload]')].map((e) => e.src || e.href),
      ...['satm', 'satcalc', 'satlearn'].map((k) => manifest && manifest[k] && '/core/' + manifest[k]).filter(Boolean),
      '/vendor/katex-0.19.1/katex.min.css', '/vendor/katex-0.19.1/katex.min.js', '/vendor/mathlive-0.111.4/mathlive.min.js', '/export/viewer.js'];
    (reg.active || navigator.serviceWorker.controller)?.postMessage({ type: 'warm', urls });
  }).catch(() => {});
}

export default function Daftar() {
  const [core, setCore] = useState(null);
  const [notes, setNotes] = useState(null);
  const [route, setRoute] = useState(() => Object.fromEntries(qs()));
  const [sync, setSync] = useState(N.status.state);
  // Drop AI bot tugmasidan (Telegram Mini App) ochilgan bo'lsa: Telegram orqali kirib, yozuvlarni tortib olamiz
  const viaTg = (() => { const q = qs(); return q.get('tg') === '1' || !!q.get('send'); })();
  const [tgReady, setTgReady] = useState(!viaTg);
  useEffect(() => {
    if (!viaTg) return;
    import('../lib/share.js').then((m) => m.tgLogin()).then(() => N.sync()).catch(() => {}).finally(() => setTgReady(true));
  }, []);
  useEffect(() => { loadCore('satm', 'satcalc', 'satlearn').then((c) => { setCore(c); warm(c.manifest); c.WDCalc.loadMathLive().catch(() => {}); }); }, []);
  useEffect(() => {
    const load = () => N.all().then(setNotes).then(() => setSync(N.status.state));
    load(); const off = N.onChange(load); N.sync().catch(() => {});
    const nav = () => setRoute(Object.fromEntries(qs()));
    window.addEventListener('popstate', nav); window.addEventListener('daftar-nav', nav);
    const vis = () => { if (document.visibilityState === 'visible') N.sync().catch(() => {}); };
    document.addEventListener('visibilitychange', vis);
    return () => { off(); window.removeEventListener('popstate', nav); window.removeEventListener('daftar-nav', nav); document.removeEventListener('visibilitychange', vis); };
  }, []);
  const atlas = useMemo(() => (core ? atlasDocs(core.WDLearn) : []), [core]);
  const index = useMemo(() => (notes ? buildIndex([...notes.map((n) => ({ id: n.id, kind: 'note', title: n.data.title || 'Nomsiz yozuv', text: n.data.blocks.map(blockText).join(' '), tags: n.data.tags || [], n })), ...atlas]) : []), [notes, atlas]);
  if (!core || !notes || !tgReady) return <div class="dx-load"><span /><p>{viaTg && !tgReady ? 'Telegram orqali kirilmoqda…' : 'Daftar ochilmoqda…'}</p></div>;

  const M = core.WDMath, WDCalc = core.WDCalc, L = core.WDLearn;
  const s = route.s || 'notes', open = !!(route.n || route.a || s === 'lab' || s === 'review');
  const due = notes.filter((n) => N.isDue(n));
  let main;
  if (route.n) { const n = notes.find((x) => x.id === route.n); main = n ? <NoteEditor key={n.id} M={M} WDCalc={WDCalc} note={n} /> : sync === 'syncing' ? <div class="dx-load"><span /><p>Yozuv yuklanmoqda…</p></div> : <Missing />; }
  else if (route.a) main = <AtlasPage key={route.a} M={M} L={L} id={route.a} />;
  else if (s === 'lab') main = <Lab M={M} WDCalc={WDCalc} />;
  else if (s === 'review') main = <Review M={M} WDCalc={WDCalc} notes={notes} />;
  else main = <Welcome M={M} notes={notes} due={due} />;

  return (
    <div class={'dx' + (open ? ' open' : '') + (s === 'lab' && !route.n ? ' lab' : '')}>
      <Side M={M} L={L} s={s} route={route} notes={notes} index={index} due={due} sync={sync} />
      <section class="dx-main">{main}</section>
    </div>
  );
}

/* ───────── chap panel ───────── */
async function createNote(extra) {
  const n = await N.save(N.blank(extra));
  go({ n: n.id, new: '1' });
}
function SyncBadge({ s }) {
  const t = { ok: 'Hisobga saqlangan', syncing: 'Saqlanmoqda…', offline: "Internet yo'q — keyin yuboriladi" }[s] || 'Shu qurilmada saqlanadi';
  return <span class={'dx-sync ' + s}>{I.cloud}{t}</span>;
}
function Side({ M, L, s, route, notes, index, due, sync }) {
  const [q, setQ] = useState('');
  const res = useMemo(() => search(index, q), [index, q]);
  const inp = useRef(null);
  useEffect(() => {
    const key = (e) => { const tag = document.activeElement?.tagName; if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'MATH-FIELD') { e.preventDefault(); inp.current?.focus(); } };
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key);
  }, []);
  const looksTex = /[\\^_]|frac|sqrt/.test(q);
  const nav = [['notes', 'Yozuvlar', I.notes, notes.length], ['lab', 'Grafik laboratoriyasi', I.lab, null], ['atlas', 'Formula atlasi', I.atlas, null], ['review', 'Takrorlash', I.loop, due.length || null]];
  const sorted = useMemo(() => [...notes].sort((a, b) => b.rev - a.rev), [notes]);
  const here = (k) => s === k && !route.n && !route.a;
  return (
    <aside class="dx-side" aria-label="Daftar bo'limlari">
      <div class="dx-brand">
        <h1>Daftar</h1>
        <button class="dx-new" onClick={() => createNote()}>{I.plus}<span>Yangi yozuv</span></button>
      </div>
      <div class="dx-search">
        {I.search}
        <input ref={inp} type="search" value={q} onInput={(e) => setQ(e.currentTarget.value)} placeholder="pifagor, x^2, sin, hajm…" aria-label="Yozuvlar va atlasdan qidirish" autoComplete="off" spellcheck={false} />
        {q && <button onClick={() => setQ('')} aria-label="Tozalash">{I.x}</button>}
      </div>
      {q && looksTex && <div class="dx-qtex"><Tx M={M} t={q.replace(/\$/g, '')} /></div>}
      {!q && (
        <nav class="dx-nav">
          {nav.map(([k, l, ic, c]) => (
            <button class={here(k) ? 'on' : s === k ? 'soft' : ''} onClick={() => go(k === 'notes' ? {} : { s: k })} aria-current={here(k) ? 'page' : undefined}>
              {ic}<span>{l}</span>{c != null && <em class={k === 'review' ? 'due' : ''}>{c}</em>}
            </button>))}
        </nav>
      )}
      <div class="dx-list">
        {q ? (
          <>
            <p class="dx-lh">{res.length} ta natija</p>
            {res.length ? res.map((d) => (d.kind === 'note' ? <NoteItem M={M} n={d.n} on={route.n === d.id} /> : <AtlasItem M={M} d={d} q={q} on={route.a === d.id} />))
              : <div class="dx-none"><p>«{q}» topilmadi.</p><button class="btn btn-ghost" onClick={() => createNote({ title: q })}>Shu nomda yozuv ochish</button></div>}
          </>
        ) : s === 'atlas' ? <><p class="dx-lh">Darslardagi barcha formula va qoidalar</p><AtlasTree M={M} L={L} on={route.a} /></>
          : <><p class="dx-lh">{sorted.length ? 'Oxirgi o\'zgarganlar' : ''}</p>{sorted.length ? sorted.map((n) => <NoteItem M={M} n={n} on={route.n === n.id} />) : <p class="dx-hint">Hali yozuv yo'q. «Yangi yozuv» tugmasini bosing yoki namunadan boshlang.</p>}</>}
      </div>
      <div class="dx-foot"><SyncBadge s={sync} /></div>
    </aside>
  );
}
function NoteItem({ M, n, on }) {
  const t = previewTex(n);
  return (
    <button class={'dx-item' + (on ? ' on' : '')} onClick={() => go({ n: n.id })}>
      <b>{n.data.title || 'Nomsiz yozuv'}</b>
      {t && <span class="dx-item-tex" dangerouslySetInnerHTML={{ __html: M.tx(t, false) }} />}
      <small>{ago(n.rev)}{n.data.srs && n.data.srs.on ? (N.isDue(n) ? ' · takrorlash vaqti' : ' · takrorlash ' + inDays(n.data.srs.due)) : ''}</small>
    </button>
  );
}
function AtlasItem({ M, d, q, on }) {
  return (
    <button class={'dx-item atlas' + (on ? ' on' : '')} onClick={() => go({ a: d.id, s: 'atlas' })}>
      <small class="k">Atlas · {d.ltitle}</small>
      <b dangerouslySetInnerHTML={{ __html: M.md(d.title) }} />
      <span class="dx-item-p" dangerouslySetInnerHTML={{ __html: M.md(snippet(d.text, q, 110)) }} />
    </button>
  );
}
function AtlasTree({ M, L, on }) {
  const lid = on ? on.split(':')[1] : null;
  const [open, setOpen] = useState(() => (lid && L.get(lid) ? L.get(lid).u : 'm0'));
  const units = (L.UNITS || []).filter((u) => u.tr === 'm');
  return (
    <div class="dx-tree">
      {units.map((u) => (
        <div class={'dx-unit' + (open === u.id ? ' open' : '')}>
          <button class="dx-unit-h" onClick={() => setOpen(open === u.id ? null : u.id)} aria-expanded={open === u.id}><span>{u.t}</span><i /></button>
          {open === u.id && L.LESSONS.filter((l) => l.u === u.id).map((l) => (
            <div class="dx-les">
              <p>{l.t}</p>
              {(l.s || []).map((sx, i) => <button class={on === `a:${l.id}:${i}` ? 'on' : ''} onClick={() => go({ a: `a:${l.id}:${i}`, s: 'atlas' })} dangerouslySetInnerHTML={{ __html: M.md(sx.h) }} />)}
              {(l.sum || []).length > 0 && <button class={'sum' + (on === `a:${l.id}:sum` ? ' on' : '')} onClick={() => go({ a: `a:${l.id}:sum`, s: 'atlas' })}>Qisqa xulosa</button>}
            </div>))}
        </div>))}
    </div>
  );
}
function Missing() { return <div class="dx-empty"><p>Bu yozuv topilmadi — o'chirilgan yoki boshqa hisobniki bo'lishi mumkin.</p><button class="btn btn-ghost" onClick={() => go({})}>Yozuvlarga qaytish</button></div>; }

/* ───────── bosh oyna ───────── */
const STARTERS = [
  { title: 'Pifagor teoremasi', tex: 'a^2+b^2=c^2', blocks: [{ t: 'tex', tex: 'a^2+b^2=c^2', cap: "Faqat to'g'ri burchakli uchburchakda; $c$ — gipotenuza" }, { t: 'text', md: '> Tez tanish uchliklar: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$' }] },
  { title: 'Gauss qalpog\'i', tex: 'z=e^{-(x^2+y^2)}', blocks: [{ t: 'graph', rows: [{ tex: 'z=e^{-\\left(x^2+y^2\\right)}' }], L: 2 }, { t: 'text', md: 'Markazda eng baland: $z(0,0)=1$. Markazdan uzoqlashgan sari $z\\to 0$.' }] },
  { title: 'Sfera tenglamasi', tex: 'x^2+y^2+z^2=r^2', blocks: [{ t: 'tex', tex: '(x-a)^2+(y-b)^2+(z-c)^2=r^2', cap: 'Markazi $(a,b,c)$, radiusi $r$' }, { t: 'graph', rows: [{ tex: 'x^2+y^2+z^2=4' }], L: 3 }] },
  { title: 'Kvadrat tenglama', tex: 'x=\\frac{-b\\pm\\sqrt{D}}{2a}', blocks: [{ t: 'tex', tex: 'x_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', cap: "$D=b^2-4ac$: $D>0$ — ikki ildiz, $D=0$ — bitta, $D<0$ — haqiqiy ildiz yo'q" }, { t: 'graph', rows: [{ tex: 'y=x^2-2x-3' }], L: 5 }] },
];
function mkStarter(st) {
  return { title: st.title, blocks: st.blocks.map((b) => { const nb = Object.assign(newBlock(b.t), b); if (b.t === 'graph') nb.rows = b.rows.map((r, i) => ({ id: Math.random().toString(36).slice(2, 9), color: ['#5B3DF5', '#E5484D'][i % 2], ...r })); return nb; }) };
}
function Welcome({ M, notes, due }) {
  return (
    <div class="dx-welcome">
      <header>
        <p class="dx-kick">Shaxsiy matematika daftari</p>
        <h2>Tushunganingizni yozib qo'ying — kerak bo'lganda bir zumda topiladi.</h2>
        <p class="dx-lead">Formula, misol, 2D va 3D grafik, jadval va chizma bir joyda. Internetsiz ham ishlaydi, unutilayotganini o'zi eslatadi.</p>
      </header>
      <div class="dx-acts">
        <button class="dx-act a1" onClick={() => createNote()}><Tx M={M} t="\int_a^b f(x)\,dx" cls="dx-act-tex" /><b>Yangi yozuv</b><span>Matn, formula, grafik, jadval — bloklardan</span></button>
        <button class="dx-act a2" onClick={() => go({ s: 'lab' })}><Tx M={M} t="z=f(x,y)" cls="dx-act-tex" /><b>Grafik laboratoriyasi</b><span>Istalgan formula — 2D yoki 3D grafik</span></button>
        <button class="dx-act a3" onClick={() => go({ s: 'review' })}><span class="dx-act-n">{due.length}</span><b>Takrorlash</b><span>{due.length ? `Bugun ${due.length} ta yozuv` : 'Bugun takrorlash yo\'q'}</span></button>
      </div>
      <section class="dx-starters">
        <h3>Namunadan boshlang</h3>
        <div>{STARTERS.map((st) => (<button onClick={() => createNote(mkStarter(st))}><Tx M={M} t={st.tex} d cls="dx-st-tex" /><b>{st.title}</b></button>))}</div>
      </section>
      {notes.length > 0 && <p class="dx-lead small">Yozuvlaringiz chap panelda. Qidirish uchun <kbd>/</kbd> tugmasini bosing.</p>}
    </div>
  );
}

/* ───────── yozuv muharriri ───────── */
// sarlavha uzun bo'lsa qatorga o'tadi (kesilib qolmaydi)
const fit = (el) => { if (el) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; } };
function NoteEditor({ M, WDCalc, note }) {
  const fresh = qs().get('new') === '1';
  const [n, setN] = useState(() => ({ ...note, data: { ...note.data, blocks: note.data.blocks.map(upgrade) } }));
  const [active, setActive] = useState(fresh && note.data.blocks.length === 1 ? note.data.blocks[0].id : null);
  const [ins, setIns] = useState(null);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const [menu, setMenu] = useState(null);     // 'mentor' | 'dl' | 'tg'
  const [tgLink, setTgLink] = useState(null);
  const paper = useRef(null), latest = useRef(n), dirty = useRef(false), saveT = useRef(null);
  const flush = () => { clearTimeout(saveT.current); if (!dirty.current) return Promise.resolve(); dirty.current = false; return N.save(latest.current); };
  useEffect(() => { const h = () => flush(); window.addEventListener('pagehide', h); return () => { window.removeEventListener('pagehide', h); flush(); }; }, []);
  useEffect(() => { if (fresh) go({ n: note.id }, true); }, []);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') { setActive(null); setIns(null); setMenu(null); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  // bot tugmasi: ?send=png|pdf|html — ochilishi bilan faylni tayyorlab botga yuboradi
  useEffect(() => {
    const k = qs().get('send'); if (!['png', 'pdf', 'html'].includes(k)) return;
    go({ n: note.id }, true);
    const t = setTimeout(() => file(k, 'tg', true), 1600);
    return () => clearTimeout(t);
  }, []);

  function put(next, now) { latest.current = next; setN(next); dirty.current = true; clearTimeout(saveT.current); saveT.current = setTimeout(flush, now ? 0 : 700); }
  const setData = (patch) => { const cur = latest.current; put({ ...cur, data: { ...cur.data, ...(typeof patch === 'function' ? patch(cur.data) : patch) } }); };
  const setBlock = (id, patch) => setData((d) => ({ blocks: d.blocks.map((x) => (x.id === id ? { ...x, ...(typeof patch === 'function' ? patch(x) : patch) } : x)) }));
  const move = (i, dir) => setData((d) => { const B = [...d.blocks], j = i + dir; if (j < 0 || j >= B.length) return {}; [B[i], B[j]] = [B[j], B[i]]; return { blocks: B }; });
  const del = (i) => { setData((d) => ({ blocks: d.blocks.filter((_, j) => j !== i) })); setActive(null); };
  const dup = (i) => setData((d) => { const B = [...d.blocks], c = JSON.parse(JSON.stringify(B[i])); c.id = Math.random().toString(36).slice(2, 10); B.splice(i + 1, 0, c); return { blocks: B }; });
  const add = (i, t) => { const b = newBlock(t); setData((d) => { const B = [...d.blocks]; B.splice(i, 0, b); return { blocks: B }; }); setIns(null); setActive(b.id); };

  const KL = { png: 'PNG rasm', pdf: 'PDF', html: 'HTML fayl' };
  async function file(kind, dest, auto) {
    setMenu(null); setBusy(kind + dest); setActive(null); setTgLink(null); setMsg(dest === 'tg' ? `${KL[kind]} tayyorlanib, Telegram'ga yuborilmoqda…` : '');
    await flush(); await new Promise((r) => setTimeout(r, 450));     // bloklar ko'rinish holatiga o'tib, grafiklar chizilsin
    try {
      const S = await import('../lib/share.js');
      const f = await S.makeFile(kind, { note: latest.current, paper: paper.current, M });
      if (dest === 'dl') { S.download(f); setMsg(kind === 'html' ? `HTML fayl tayyor (${(f.blob.size / 1048576).toFixed(1)} MB): internetsiz ochiladi, grafiklar aylantiriladi, masalalar tekshiriladi.` : ''); }
      else {
        const r = await S.sendTg(kind, f, latest.current);
        if (r.ok) {
          setMsg(`${KL[kind]} Drop AI botga yuborildi — Telegram'dagi chatni oching.`);
          if (auto && S.inTelegram()) setTimeout(() => { try { window.Telegram.WebApp.close(); } catch (e) {} }, 1800);
        } else if (r.error === 'not_linked') { setTgLink(r.link); setMsg(r.msg || "Avval Telegram'ni ulang: botni ochib «Start» ni bosing, so'ng qayta yuboring."); }
        else setMsg(r.msg || "Telegram'ga yuborish uchun hisobingizga kiring.");
      }
    } catch (e) { setMsg("Faylni tayyorlab bo'lmadi: " + (e.message || e)); }
    setBusy('');
  }
  function srs() {
    const next = n.data.srs && n.data.srs.on ? N.srsOff(latest.current) : N.srsOn(latest.current);
    put(next, true); setMsg(next.data.srs ? "Takrorlashga qo'shildi: ertaga, so'ng 3, 7, 21 va 60 kundan keyin eslatadi." : 'Takrorlashdan olindi.');
  }
  async function remove() {
    if (!confirm("Yozuv o'chirilsinmi? Bu barcha qurilmalarda o'chadi.")) return;
    clearTimeout(saveT.current); dirty.current = false; await N.remove(n.id); go({}, true);
  }
  async function mentor(mode) {
    setMenu(null); setBusy(mode); setMsg('');
    try {
      const text = latest.current.data.blocks.map((b) => `[${b.t}] ${blockText(b)}`).join('\n').slice(0, 6000);
      const d = await askMentor({ action: 'note', mode, title: latest.current.data.title, text });
      const head = mode === 'explain' ? `# ${MENTOR}: soddaroq` : mode === 'example' ? `# ${MENTOR}: yangi misol` : `# ${MENTOR}: tekshiruv`;
      const b = Object.assign(newBlock('text'), { md: `${head}\n${d.text}` });
      setData((cd) => ({ blocks: [...cd.blocks, b] }));
      setTimeout(() => document.getElementById('bk-' + b.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    } catch (e) { setMsg(e.message); }
    setBusy('');
  }
  const blocks = n.data.blocks, on = n.data.srs && n.data.srs.on;

  return (
    <article class="dx-note">
      <header class="dx-nh no-print">
        <button class="dx-back" onClick={() => back()} aria-label="Yozuvlar ro'yxati">{I.back}</button>
        <div class="dx-nh-acts">
          <button class={'dx-ic' + (on ? ' on' : '')} onClick={srs}>{I.loop}<span>{on ? 'Takrorlash ' + inDays(n.data.srs.due) : 'Takrorlash'}</span></button>
          <div class="dx-menu-w">
            <button class="dx-ic" onClick={() => setMenu(menu === 'mentor' ? null : 'mentor')} aria-expanded={menu === 'mentor'} disabled={['explain', 'example', 'check'].includes(busy)}>{I.spark}<span>{['explain', 'example', 'check'].includes(busy) ? 'Yozmoqda…' : MENTOR}</span></button>
            {menu === 'mentor' && (
              <div class="dx-menu" role="menu">
                <button role="menuitem" onClick={() => mentor('explain')}><b>Soddaroq tushuntir</b><span>Oddiy tilda, hayotiy misol bilan</span></button>
                <button role="menuitem" onClick={() => mentor('example')}><b>Yangi misol qo'sh</b><span>Yechimi va mashqi bilan</span></button>
                <button role="menuitem" onClick={() => mentor('check')}><b>Xatosini top</b><span>Formula va ta'riflarni tekshiradi</span></button>
              </div>
            )}
          </div>
          <div class="dx-menu-w">
            <button class="dx-ic" onClick={() => setMenu(menu === 'dl' ? null : 'dl')} aria-expanded={menu === 'dl'} disabled={busy.endsWith('dl')}>{I.dl}<span>{busy.endsWith('dl') ? 'Tayyorlanmoqda…' : 'Yuklab olish'}</span></button>
            {menu === 'dl' && (
              <div class="dx-menu" role="menu">
                <button role="menuitem" onClick={() => file('png', 'dl')}><b>PNG rasm</b><span>Butun yozuv bitta rasmda</span></button>
                <button role="menuitem" onClick={() => file('pdf', 'dl')}><b>PDF fayl</b><span>A4 sahifalarga bo'lingan</span></button>
                <button role="menuitem" onClick={() => file('html', 'dl')}><b>Interaktiv HTML</b><span>Internetsiz ochiladi, grafiklar aylanadi</span></button>
                <button role="menuitem" onClick={() => { setMenu(null); setActive(null); setTimeout(() => window.print(), 100); }}><b>Chop etish</b><span>Printer yoki «PDF sifatida saqlash»</span></button>
              </div>
            )}
          </div>
          <div class="dx-menu-w">
            <button class="dx-ic tg" onClick={() => setMenu(menu === 'tg' ? null : 'tg')} aria-expanded={menu === 'tg'} disabled={busy.endsWith('tg')}>{I.tg}<span>{busy.endsWith('tg') ? 'Yuborilmoqda…' : 'Botga'}</span></button>
            {menu === 'tg' && (
              <div class="dx-menu" role="menu">
                <p class="dx-menu-h">Drop AI botga (Telegram) yuborish</p>
                <button role="menuitem" onClick={() => file('png', 'tg')}><b>PNG rasm</b><span>Chatda darrov ko'rinadi</span></button>
                <button role="menuitem" onClick={() => file('pdf', 'tg')}><b>PDF fayl</b><span>A4 sahifalar</span></button>
                <button role="menuitem" onClick={() => file('html', 'tg')}><b>Interaktiv HTML</b><span>Telefonda ham internetsiz ochiladi</span></button>
              </div>
            )}
          </div>
          <button class="dx-ic danger" onClick={remove} aria-label="Yozuvni o'chirish">{I.trash}</button>
        </div>
      </header>
      {msg && <div class="dx-msg no-print" role="status"><span onClick={() => setMsg('')}>{msg}</span>{tgLink && <a class="btn btn-primary" href={tgLink} target="_blank" rel="noopener">Botni ochib ulash</a>}</div>}

      <div ref={paper} class="dx-paper">
        <textarea class="dx-title" rows={1} value={n.data.title} ref={fit} onInput={(e) => { fit(e.currentTarget); setData({ title: e.currentTarget.value.replace(/\n/g, ' ') }); }} onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault(); }} placeholder="Sarlavha" aria-label="Sarlavha" />
        <input class="dx-tags no-export" value={(n.data.tags || []).join(', ')} onInput={(e) => setData({ tags: e.currentTarget.value.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 8) })} placeholder="Teglar: algebra, 3D, fizika…" aria-label="Teglar" />
        <h1 class="dx-print-title">{n.data.title}</h1>
        {blocks.map((b, i) => (
          <div class="bk-w" key={b.id}>
            <Inserter i={i} M={M} open={ins === i} setOpen={setIns} add={add} />
            <section id={'bk-' + b.id} class={'bk t-' + b.t + (active === b.id ? ' act' : '')} onClick={() => { if (active !== b.id && b.t !== 'graph') setActive(b.id); }}>
              <div class="bk-tools no-export" onClick={(e) => e.stopPropagation()}>
                <span class="bk-kind">{KINDS.find((k) => k.t === b.t)?.l || 'Blok'}</span>
                <button onClick={() => move(i, -1)} disabled={!i} aria-label="Yuqoriga">{I.up}</button>
                <button onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label="Pastga">{I.down}</button>
                <button onClick={() => dup(i)} aria-label="Nusxa olish">{I.copy}</button>
                <button onClick={() => del(i)} aria-label="Blokni o'chirish">{I.x}</button>
                {active === b.id && <button class="bk-done" onClick={() => setActive(null)}>Tayyor</button>}
              </div>
              <Block M={M} WDCalc={WDCalc} b={b} set={(p) => setBlock(b.id, p)} active={active === b.id} />
            </section>
          </div>
        ))}
        <Inserter i={blocks.length} M={M} open={ins === blocks.length} setOpen={setIns} add={add} last />
      </div>
    </article>
  );
}
function Inserter({ i, M, open, setOpen, add, last }) {
  if (open) return (
    <div class="bk-pal no-export no-print" role="menu">
      {KINDS.map((k) => <button role="menuitem" onClick={() => add(i, k.t)}><Tx M={M} t={k.tex} cls="bk-pal-tex" /><b>{k.l}</b><span>{k.d}</span></button>)}
      <button class="bk-pal-x" onClick={() => setOpen(null)}>Bekor qilish</button>
    </div>
  );
  return last
    ? <button class="bk-add no-export no-print" onClick={() => setOpen(i)}>{I.plus}Blok qo'shish</button>
    : <button class="bk-ins no-export no-print" onClick={() => setOpen(i)} aria-label="Shu yerga blok qo'shish"><i />{I.plus}<i /></button>;
}

/* ───────── laboratoriya ───────── */
const LAB = 'satscholar-lab-v1';
function Lab({ M, WDCalc }) {
  const [st, setSt] = useState(() => { try { const v = JSON.parse(localStorage.getItem(LAB)); if (v && v.rows) return v; } catch (e) {} return { rows: [{ id: 'r1', tex: 'z=e^{-\\left(x^2+y^2\\right)}', color: '#5B3DF5' }], params: {}, L: 2.5 }; });
  useEffect(() => { try { localStorage.setItem(LAB, JSON.stringify(st)); } catch (e) {} }, [st]);
  const [h, setH] = useState(560);
  useEffect(() => { const f = () => setH(window.innerWidth >= 900 ? Math.max(480, window.innerHeight - 140) : Math.round(Math.max(320, Math.min(window.innerHeight * 0.52, 460)))); f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  async function save() {
    const first = (st.rows.find((r) => r.tex) || {}).tex || '';
    await createNote({ title: 'Grafik', blocks: [{ ...newBlock('graph'), rows: st.rows, params: st.params, L: st.L }, { ...newBlock('text'), md: first ? `Grafik: $${first}$` : '' }] });
  }
  return (
    <div class="dx-lab">
      <header class="dx-lab-h">
        <button class="dx-back" onClick={() => back()} aria-label="Orqaga">{I.back}</button>
        <div><h2>Grafik laboratoriyasi</h2><p>Istalgan formula: <Tx M={M} t="y=f(x)" />, <Tx M={M} t="z=f(x,y)" />, <Tx M={M} t="F(x,y,z)=0" />, <Tx M={M} t="(x(t),y(t),z(t))" />, <Tx M={M} t="\rho(\theta,\varphi)" /></p></div>
        <button class="btn btn-primary" onClick={save}>Daftarga saqlash</button>
      </header>
      <GraphLab M={M} WDCalc={WDCalc} rows={st.rows} setRows={(rows) => setSt((x) => ({ ...x, rows }))} params0={st.params} setParams={(params) => setSt((x) => ({ ...x, params }))} L0={st.L} setL={(L) => setSt((x) => ({ ...x, L }))} height={h} />
    </div>
  );
}

/* ───────── atlas sahifasi ───────── */
function Vis({ M, v }) {
  const el = useRef(null);
  useEffect(() => { if (el.current && v) { el.current.innerHTML = ''; try { M.vis(el.current, v); } catch (e) {} } }, [v]);
  return v ? <div ref={el} class="dx-vis" /> : null;
}
function AtlasPage({ M, L, id }) {
  const pg = atlasPage(L, id);
  if (!pg) return <Missing />;
  async function copy() {
    const blocks = [];
    if (pg.p) blocks.push({ ...newBlock('text'), md: pg.p });
    if (pg.v && pg.v.t === 'tex') blocks.push({ ...newBlock('tex'), tex: pg.v.f });
    if (pg.v && pg.v.t === 'graph') blocks.push({ ...newBlock('graph'), rows: (pg.v.exprs || []).map((e, i) => ({ id: Math.random().toString(36).slice(2, 9), tex: typeof e === 'string' ? e : e.src || '', color: ['#5B3DF5', '#E5484D', '#0F8A55'][i % 3] })), L: 6 });
    if (pg.sum) blocks.push({ ...newBlock('text'), md: [...pg.sum.map((x) => '- ' + x), ...pg.trap.map((t) => `> Tuzoq: ${Array.isArray(t) ? t[0] + ' — ' + t[1] : t}`)].join('\n') });
    blocks.push({ ...newBlock('text'), md: '# Mening izohim\n' });
    await createNote({ title: pg.title.replace(/\$([^$]*)\$/g, '$1'), topic: pg.l.id, tags: [pg.l.t], from: { atlas: id }, blocks });
  }
  return (
    <article class="dx-note dx-atlas">
      <header class="dx-nh"><button class="dx-back" onClick={() => back('atlas')} aria-label="Orqaga">{I.back}</button><div class="dx-nh-acts"><button class="btn btn-primary" onClick={copy}>Daftarimga nusxalash</button></div></header>
      <div class="dx-paper">
        <p class="dx-kick">Formula atlasi · <a href={`/learn/${pg.l.id}`}>{pg.l.t}</a></p>
        <h1 class="dx-h1" dangerouslySetInnerHTML={{ __html: M.md(pg.title) }} />
        {pg.p && <div class="rt nb-text" dangerouslySetInnerHTML={{ __html: noteHtml(M, pg.p) }} />}
        <Vis M={M} v={pg.v} />
        {pg.sum && <ul class="dx-sum">{pg.sum.map((x) => <li dangerouslySetInnerHTML={{ __html: M.md(x) }} />)}</ul>}
        {pg.trap && pg.trap.length > 0 && <div class="dx-traps"><b>Tipik tuzoqlar</b>{pg.trap.map((t) => <p dangerouslySetInnerHTML={{ __html: M.md(Array.isArray(t) ? `**${t[0]}** — ${t[1]}` : t) }} />)}</div>}
      </div>
    </article>
  );
}

/* ───────── takrorlash ───────── */
function Review({ M, WDCalc, notes }) {
  const [queue, setQueue] = useState(() => notes.filter((n) => N.isDue(n)).sort((a, b) => a.data.srs.due - b.data.srs.due));
  const [open, setOpen] = useState(false), [done, setDone] = useState(0);
  const cur = queue[0];
  async function rate(r) {
    await N.save(N.srsRate(cur, r)); setDone((d) => d + 1); setOpen(false);
    setQueue((q) => (r === 0 && !cur._again ? [...q.slice(1), { ...cur, _again: true }] : q.slice(1)));
  }
  if (!cur) return (
    <div class="dx-rev-end">
      <button class="dx-back" onClick={() => back()} aria-label="Orqaga">{I.back}</button>
      <h2>{done ? 'Bugungi takrorlash tugadi' : 'Bugun takrorlash yo\'q'}</h2>
      <p>{done ? `${done} ta yozuv takrorlandi. Keyingisini kerakli kunda o'zim eslataman.` : "Yozuvni ochib, yuqoridagi «Takrorlash» tugmasini bosing — u 1, 3, 7, 21 va 60 kundan keyin eslatiladi."}</p>
    </div>
  );
  const prob = cur.data.blocks.find((b) => b.t === 'prob');
  return (
    <article class="dx-note dx-rev">
      <header class="dx-nh"><button class="dx-back" onClick={() => back()} aria-label="Orqaga">{I.back}</button><span class="dx-rev-c">{done + 1} / {done + queue.length}</span></header>
      <div class="dx-paper">
        <p class="dx-kick">Eslab ko'ring</p>
        <h1 class="dx-h1">{cur.data.title || 'Nomsiz yozuv'}</h1>
        {!open && <p class="dx-lead">{prob ? "Masalani ichingizda yeching, so'ng oching." : "Formula, uning shartlari va bitta misolni ichingizda ayting yoki qog'ozga yozing — so'ng oching."}</p>}
        {(open ? cur.data.blocks.map(upgrade) : prob ? [prob] : []).map((b) => <section class={'bk t-' + b.t}><Block M={M} WDCalc={WDCalc} b={b} set={() => {}} active={false} /></section>)}
        {!open ? <button class="btn btn-primary dx-rev-open" onClick={() => setOpen(true)}>Ochish va solishtirish</button> : (
          <div class="dx-rate"><p>Qanchalik esladingiz?</p><div>
            <button class="r0" onClick={() => rate(0)}><b>Unutibman</b><span>ertaga yana</span></button>
            <button class="r1" onClick={() => rate(1)}><b>Qiynalib</b><span>tezroq qaytadi</span></button>
            <button class="r2" onClick={() => rate(2)}><b>Oson</b><span>uzoqroq oraliq</span></button>
          </div></div>
        )}
      </div>
    </article>
  );
}
