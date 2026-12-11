import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import * as N from '../lib/notes.js';
import { buildIndex, search, snippet } from '../lib/search.js';
import { atlasDocs, atlasPage } from '../lib/atlas.js';
import { askMentor, MENTOR } from '../lib/mentor.js';
import { BlockView, BlockEdit, KINDS, newBlock, blockText, noteHtml } from './daftar/Blocks.jsx';

/* «Daftar» — shaxsiy matematika xotirasi.
   Bosh sahifa: qidiruv (formula, so'z, sinonim — internetsiz), bugungi takrorlash, oxirgi yozuvlar, Formula atlasi.
   Yozuv: bloklardan iborat (matn, formula, 2D, 3D, jadval, chizma, masala); PNG / PDF; Mentor; takrorlash.
   Manzil: ?n=<yozuv>, ?a=<atlas sahifasi>, ?r=1 (takrorlash) — telefonning «orqaga» tugmasi ishlaydi. */

const IC = {
  plus: <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>,
  back: <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>,
  search: <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>,
  up: <svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></svg>,
  down: <svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6" /></svg>,
  x: <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  img: <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="9" cy="9.5" r="1.8" /><path d="M21 16l-5-5-8 9" /></svg>,
  pdf: <svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></svg>,
  loop: <svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" /></svg>,
  cloud: <svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z" /></svg>,
};

const qs = () => (typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams());
function go(params, replace) {
  const u = new URL(location.href); u.search = '';
  Object.entries(params || {}).forEach(([k, v]) => v != null && u.searchParams.set(k, v));
  history[replace ? 'replaceState' : 'pushState']({ db: replace ? (history.state && history.state.db) || 0 : 1 }, '', u);
  window.dispatchEvent(new Event('daftar-nav'));
}
// «Daftar» tugmasi: Daftar ichida ochilgan bo'lsa — orqaga, havoladan to'g'ridan-to'g'ri kelingan bo'lsa — ro'yxatga
const back = () => (history.state && history.state.db ? history.back() : go({}));
const ago = (t) => { const d = Math.round((Date.now() - t) / 864e5); return d <= 0 ? 'bugun' : d === 1 ? 'kecha' : d < 30 ? `${d} kun oldin` : new Date(t).toLocaleDateString('uz'); };
const inDays = (t) => { const d = Math.ceil((t - Date.now()) / 864e5); return d <= 0 ? 'bugun' : d === 1 ? 'ertaga' : `${d} kundan keyin`; };

export default function Daftar() {
  const [core, setCore] = useState(null);
  const [notes, setNotes] = useState(null);
  const [route, setRoute] = useState(() => Object.fromEntries(qs()));
  const [sync, setSync] = useState(N.status.state);

  useEffect(() => { loadCore('satm', 'satcalc', 'satlearn').then((c) => { setCore(c); warm(c.manifest); }); }, []);
  useEffect(() => {
    const load = () => N.all().then(setNotes).then(() => setSync(N.status.state));
    load(); const off = N.onChange(load);
    N.sync().catch(() => {});
    const nav = () => setRoute(Object.fromEntries(qs()));
    window.addEventListener('popstate', nav); window.addEventListener('daftar-nav', nav);
    const vis = () => { if (document.visibilityState === 'visible') N.sync().catch(() => {}); };
    document.addEventListener('visibilitychange', vis);
    return () => { off(); window.removeEventListener('popstate', nav); window.removeEventListener('daftar-nav', nav); document.removeEventListener('visibilitychange', vis); };
  }, []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [route.n, route.a, route.r]);

  const atlas = useMemo(() => (core ? atlasDocs(core.WDLearn) : []), [core]);
  const index = useMemo(() => {
    if (!notes) return [];
    const nd = notes.map((n) => ({ id: n.id, kind: 'note', title: n.data.title || 'Nomsiz yozuv', text: n.data.blocks.map(blockText).join(' '), tags: n.data.tags || [], n }));
    return buildIndex([...nd, ...atlas]);
  }, [notes, atlas]);

  if (!core || !notes) return <p class="muted pg-load">Daftar ochilmoqda…</p>;
  const M = core.WDMath, WDCalc = core.WDCalc, L = core.WDLearn;

  if (route.r) return <Review M={M} WDCalc={WDCalc} notes={notes} />;
  if (route.n) {
    const n = notes.find((x) => x.id === route.n);
    return n ? <NoteView key={n.id} M={M} WDCalc={WDCalc} note={n} fresh={route.e === '1'} /> : <Missing />;
  }
  if (route.a) return <AtlasView M={M} L={L} id={route.a} />;
  return <Home M={M} L={L} notes={notes} index={index} atlas={atlas} sync={sync} q0={route.q || ''} />;
}

// Internet borida Daftar uchun kerak bo'ladigan hamma narsa (formula shriftlari, muharrir, PNG moduli) oldindan keshlanadi
function warm(manifest) {
  if (!('serviceWorker' in navigator)) return;
  import('html-to-image').catch(() => {});
  navigator.serviceWorker.ready.then((reg) => {
    const urls = [location.pathname, ...[...document.querySelectorAll('script[src],link[rel=stylesheet],link[rel=modulepreload]')].map((e) => e.src || e.href),
      ...['satm', 'satcalc', 'satlearn'].map((k) => manifest && manifest[k] && '/core/' + manifest[k]).filter(Boolean),
      '/vendor/katex-0.19.1/katex.min.css', '/vendor/katex-0.19.1/katex.min.js', '/vendor/mathlive-0.111.4/mathlive.min.js'];
    (reg.active || navigator.serviceWorker.controller)?.postMessage({ type: 'warm', urls });
  }).catch(() => {});
}

function Missing() {
  return <div class="db-empty"><p>Bu yozuv topilmadi — o'chirilgan yoki boshqa hisobniki bo'lishi mumkin.</p><button class="btn btn-ghost" onClick={() => go({})}>Daftarga qaytish</button></div>;
}

/* ───────── bosh sahifa ───────── */
function SyncBadge({ s }) {
  const t = { ok: 'Hisobga saqlangan', syncing: 'Saqlanmoqda…', offline: "Internet yo'q — keyin yuboriladi", local: 'Shu qurilmada saqlanmoqda', noTable: 'Shu qurilmada saqlanmoqda', err: 'Shu qurilmada saqlandi, hisobga keyinroq' }[s] || 'Shu qurilmada';
  return <span class={'db-sync ' + s}>{IC.cloud}{t}</span>;
}

async function createNote(extra) {
  const n = await N.save(N.blank(extra));
  go({ n: n.id, e: '1' });
}

function Home({ M, L, notes, index, atlas, sync, q0 }) {
  const [q, setQ] = useState(q0);
  const [tab, setTab] = useState('all');
  const inp = useRef(null);
  const due = notes.filter((n) => N.isDue(n));
  const res = useMemo(() => search(index, q), [index, q]);
  const shown = tab === 'mine' ? res.filter((d) => d.kind === 'note') : tab === 'atlas' ? res.filter((d) => d.kind === 'atlas') : res;
  const recent = [...notes].sort((a, b) => b.rev - a.rev);
  const looksTex = /[\\^_]|\\frac|sqrt/.test(q);
  useEffect(() => {
    const key = (e) => { if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') { e.preventDefault(); inp.current?.focus(); } };
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => { const t = setTimeout(() => go(q ? { q } : {}, true), 400); return () => clearTimeout(t); }, [q]);

  return (
    <div class="db">
      <header class="db-head">
        <div>
          <h1>Daftar</h1>
          <p class="muted">Tushungan narsangizni yozib qo'ying — formula, misol, grafik, chizma. Kerak bo'lganda bir zumda topiladi, unutilayotganini o'zi eslatadi.</p>
        </div>
        <button class="btn btn-primary db-new" onClick={() => createNote()}>{IC.plus}Yangi yozuv</button>
      </header>

      <div class="db-search">
        <span class="db-s-ic" aria-hidden="true">{IC.search}</span>
        <input ref={inp} type="search" value={q} onInput={(e) => setQ(e.currentTarget.value)} placeholder="Qidirish: pifagor, x^2, sin, foiz…" aria-label="Daftar va atlasdan qidirish" autoComplete="off" spellcheck={false} />
        {q && <button class="db-s-x" onClick={() => { setQ(''); inp.current?.focus(); }} aria-label="Tozalash">{IC.x}</button>}
      </div>
      {q && looksTex && <div class="db-s-tex" aria-hidden="true" dangerouslySetInnerHTML={{ __html: M.tx(q.replace(/\$/g, ''), false) }} />}
      <div class="db-meta"><SyncBadge s={sync} /><span>{notes.length} ta yozuv · {atlas.length} ta atlas sahifasi · internetsiz ham ishlaydi</span></div>

      {q ? (
        <section class="db-res" aria-live="polite">
          <div class="db-tabs" role="tablist">
            {[['all', 'Hammasi', res.length], ['mine', 'Mening', res.filter((d) => d.kind === 'note').length], ['atlas', 'Atlas', res.filter((d) => d.kind === 'atlas').length]].map(([k, l, c]) => (
              <button role="tab" aria-selected={tab === k} class={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l} <span>{c}</span></button>))}
          </div>
          {shown.length ? <div class="db-list">{shown.map((d) => <Hit M={M} d={d} q={q} />)}</div>
            : <div class="db-empty"><p>«{q}» bo'yicha hech narsa topilmadi.</p><button class="btn btn-ghost" onClick={() => createNote({ title: q })}>«{q}» nomli yozuv ochish</button></div>}
        </section>
      ) : (
        <>
          {due.length > 0 && (
            <button class="db-due" onClick={() => go({ r: '1' })}>
              <span class="db-due-n">{due.length}</span>
              <span><b>Bugun takrorlash</b><span>{due.length} ta yozuvni eslab ko'ring — 2–3 daqiqa</span></span>
              <span class="db-due-go">Boshlash</span>
            </button>
          )}
          <section class="db-sec">
            <h2>Mening yozuvlarim</h2>
            {recent.length ? <div class="db-list">{recent.slice(0, 30).map((n) => <NoteCard M={M} n={n} />)}</div>
              : <Starter />}
          </section>
          <AtlasIndex L={L} />
        </>
      )}
    </div>
  );
}

function Starter() {
  const ex = [
    { title: 'Pifagor teoremasi', blocks: [{ t: 'tex', tex: 'a^2+b^2=c^2', cap: "Faqat to'g'ri burchakli uchburchakda; $c$ — gipotenuza" }, { t: 'text', md: '> Tez tanish: 3-4-5, 5-12-13, 8-15-17 uchliklari' }] },
    { title: 'Gauss qalpog\'i (3D)', blocks: [{ t: 'surf', expr: 'e^(-(x^2+y^2))', xr: [-2, 2], yr: [-2, 2] }, { t: 'text', md: 'Markazda eng baland ($z = 1$), markazdan uzoqlashgan sari tez nolga yaqinlashadi.' }] },
    { title: 'Parabola uchi', blocks: [{ t: 'graph', exprs: ['y=(x-2)^2-3'], view: { x: 1, y: 0, s: 30 } }, { t: 'text', md: '$y = a(x-h)^2 + k$ da uchi $(h; k)$. Bu yerda $(2; -3)$.' }] },
  ];
  return (
    <div class="db-start">
      <p>Hali yozuv yo'q. Boshlash uchun namunani oching va o'zingizcha o'zgartiring:</p>
      <div class="db-start-l">{ex.map((e) => (
        <button class="db-start-i" onClick={() => createNote({ title: e.title, blocks: e.blocks.map((b) => Object.assign(newBlock(b.t), b)) })}><b>{e.title}</b><span>{e.blocks.map((b) => KINDS.find((k) => k.t === b.t)?.l).join(' + ')}</span></button>))}</div>
    </div>
  );
}

function NoteCard({ M, n }) {
  const first = n.data.blocks.find((b) => b.t === 'tex' && b.tex) || n.data.blocks.find((b) => b.t === 'text' && b.md);
  const kinds = [...new Set(n.data.blocks.map((b) => b.t))].filter((t) => t !== 'text').map((t) => KINDS.find((k) => k.t === t)?.l).filter(Boolean);
  return (
    <button class="db-card" onClick={() => go({ n: n.id })}>
      <span class="db-card-t">{n.data.title || 'Nomsiz yozuv'}</span>
      {first && <span class="db-card-p" dangerouslySetInnerHTML={{ __html: first.t === 'tex' ? M.tx(first.tex, false) : M.md(snippet(first.md.replace(/^[#>]+\s*/gm, ''), '', 110)) }} />}
      <span class="db-card-m">
        {kinds.map((k) => <i>{k}</i>)}
        {n.data.srs && n.data.srs.on && <i class={N.isDue(n) ? 'due' : 'srs'}>{N.isDue(n) ? 'Takrorlash vaqti' : 'Takrorlash ' + inDays(n.data.srs.due)}</i>}
        <em>{ago(n.rev)}</em>
      </span>
    </button>
  );
}

function Hit({ M, d, q }) {
  if (d.kind === 'note') return <NoteCard M={M} n={d.n} />;
  return (
    <button class="db-card atlas" onClick={() => go({ a: d.id })}>
      <span class="db-card-k">Atlas · {d.ltitle}</span>
      <span class="db-card-t" dangerouslySetInnerHTML={{ __html: M.md(d.title) }} />
      <span class="db-card-p" dangerouslySetInnerHTML={{ __html: M.md(snippet(d.text, q, 140)) }} />
    </button>
  );
}

function AtlasIndex({ L }) {
  const [open, setOpen] = useState(null);
  const units = (L.UNITS || []).filter((u) => u.tr === 'm');
  return (
    <section class="db-sec db-atlas">
      <h2>Formula atlasi</h2>
      <p class="muted db-sub">Darslardagi barcha qoida va formulalar — mavzular bo'yicha. Istalganini daftaringizga nusxalab, o'z izohingizni qo'shing.</p>
      {units.map((u) => {
        const ls = L.LESSONS.filter((l) => l.u === u.id);
        return (
          <details class="db-unit" open={open === u.id} onToggle={(e) => e.currentTarget.open && setOpen(u.id)}>
            <summary><b>{u.t}</b><span>{ls.length} ta mavzu</span></summary>
            <ul>{ls.map((l) => (
              <li><span class="db-u-l">{l.t}</span>
                <span class="db-u-s">{(l.s || []).map((s, i) => <button onClick={() => go({ a: `a:${l.id}:${i}` })}>{s.h.replace(/\$[^$]*\$/g, (m) => m.slice(1, -1))}</button>)}{(l.sum || []).length > 0 && <button class="sum" onClick={() => go({ a: `a:${l.id}:sum` })}>Qisqa xulosa</button>}</span></li>))}</ul>
          </details>
        );
      })}
    </section>
  );
}

/* ───────── atlas sahifasi ───────── */
function Vis({ M, v }) {
  const el = useRef(null);
  useEffect(() => { if (el.current && v) { el.current.innerHTML = ''; try { M.vis(el.current, v); } catch (e) {} } }, [v]);
  return v ? <div ref={el} class="db-vis" /> : null;
}
function AtlasView({ M, L, id }) {
  const pg = atlasPage(L, id);
  if (!pg) return <Missing />;
  async function copy() {
    const blocks = [];
    if (pg.p) blocks.push({ t: 'text', md: pg.p });
    if (pg.v) blocks.push(pg.v.t === 'tex' ? { t: 'tex', tex: pg.v.f, cap: '' } : pg.v.t === 'graph' ? { t: 'graph', exprs: pg.v.exprs, view: pg.v.view || null } : { t: 'vis', v: pg.v });
    if (pg.sum) blocks.push({ t: 'text', md: [...pg.sum.map((s) => '- ' + s), ...pg.trap.map((t) => `> Tuzoq: ${Array.isArray(t) ? t[0] + ' — ' + t[1] : t}`)].join('\n') });
    blocks.push({ t: 'text', md: '# Mening izohim\n' });
    await createNote({ title: pg.title.replace(/\$([^$]*)\$/g, '$1'), topic: pg.l.id, tags: [pg.l.t], from: { atlas: id }, blocks: blocks.map((b) => Object.assign(newBlock(b.t === 'vis' ? 'text' : b.t), b)) });
  }
  return (
    <article class="db-note">
      <div class="db-bar"><button class="db-back" onClick={back}>{IC.back}Daftar</button></div>
      <p class="db-kick">Atlas · <a href={`/learn/${pg.l.id}`}>{pg.l.t}</a></p>
      <h1 class="db-title" dangerouslySetInnerHTML={{ __html: M.md(pg.title) }} />
      <div class="db-paper">
        {pg.p && <div class="rt nb-text" dangerouslySetInnerHTML={{ __html: noteHtml(M, pg.p) }} />}
        <Vis M={M} v={pg.v} />
        {pg.sum && <ul class="db-sum">{pg.sum.map((s) => <li dangerouslySetInnerHTML={{ __html: M.md(s) }} />)}</ul>}
        {pg.trap && pg.trap.length > 0 && <div class="db-traps"><b>Tipik tuzoqlar</b>{pg.trap.map((t) => <p dangerouslySetInnerHTML={{ __html: M.md(Array.isArray(t) ? `**${t[0]}** — ${t[1]}` : t) }} />)}</div>}
      </div>
      <div class="db-actions">
        <button class="btn btn-primary" onClick={copy}>Daftarimga nusxalash</button>
        <a class="btn btn-ghost" href={`/learn/${pg.l.id}`}>Darsni ochish</a>
      </div>
    </article>
  );
}

/* ───────── yozuv ───────── */
function NoteView({ M, WDCalc, note, fresh }) {
  const [n, setN] = useState(note);
  const [edit, setEdit] = useState(fresh);
  const [menu, setMenu] = useState(null);     // blok qo'shish menyusi qaysi joyda
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const paper = useRef(null), saveT = useRef(null), latest = useRef(note), dirty = useRef(false);
  const flush = () => { clearTimeout(saveT.current); if (!dirty.current) return Promise.resolve(); dirty.current = false; return N.save(latest.current); };
  // sahifadan chiqib ketilsa ham oxirgi o'zgarish yo'qolmasin
  useEffect(() => { const h = () => flush(); window.addEventListener('pagehide', h); return () => { window.removeEventListener('pagehide', h); flush(); }; }, []);

  function put(next, now) {
    latest.current = next; setN(next); dirty.current = true;
    clearTimeout(saveT.current);
    saveT.current = setTimeout(flush, now ? 0 : 700);
  }
  // Hamma o'zgarishlar eng so'nggi holat (latest) ustiga qo'llanadi: grafik muharriri kabi fon jarayonlari eskirgan nusxani yozib yubormasin
  const cur = () => latest.current.data;
  const setData = (patch) => put(Object.assign({}, latest.current, { data: Object.assign({}, cur(), typeof patch === 'function' ? patch(cur()) : patch) }));
  const setBlock = (id, patch) => setData((d) => ({ blocks: d.blocks.map((x) => (x.id === id ? Object.assign({}, x, patch) : x)) }));
  const move = (i, dir) => setData((d) => { const B = [...d.blocks], j = i + dir; if (j < 0 || j >= B.length) return {}; [B[i], B[j]] = [B[j], B[i]]; return { blocks: B }; });
  const del = (i) => setData((d) => ({ blocks: d.blocks.filter((_, j) => j !== i) }));
  const add = (i, t) => { setData((d) => { const B = [...d.blocks]; B.splice(i, 0, newBlock(t)); return { blocks: B }; }); setMenu(null); };

  async function png() {
    setBusy('png');
    try {
      const { toPng } = await import('html-to-image');
      const url = await toPng(paper.current, { pixelRatio: 2, preferredFontFormat: 'woff2', backgroundColor: '#ffffff', filter: (el) => !(el.classList && el.classList.contains('no-export')) });
      const a = document.createElement('a'); a.href = url; a.download = (n.data.title || 'daftar').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 60) + '.png'; a.click();
    } catch (e) { setMsg("Rasmga aylantirib bo'lmadi: " + (e.message || e)); }
    setBusy('');
  }
  async function srs() {
    const next = n.data.srs && n.data.srs.on ? N.srsOff(n) : N.srsOn(n);
    put(next, true); setMsg(next.data.srs ? "Takrorlashga qo'shildi: ertaga, keyin 3, 7, 21 va 60 kundan keyin eslatadi." : "Takrorlashdan olib tashlandi.");
  }
  async function remove() {
    if (!confirm("Yozuv o'chirilsinmi? Bu barcha qurilmalarda o'chadi.")) return;
    clearTimeout(saveT.current); dirty.current = false; await N.remove(n.id); go({}, true);
  }
  async function mentor(mode) {
    setBusy(mode); setMsg('');
    try {
      const text = n.data.blocks.map((b) => `[${b.t}] ${blockText(b)}`).join('\n').slice(0, 6000);
      const d = await askMentor({ action: 'note', mode, title: n.data.title, text });
      const head = mode === 'explain' ? '# Mentor tushuntirdi' : mode === 'example' ? '# Mentor misoli' : '# Mentor tekshiruvi';
      setData((cd) => ({ blocks: [...cd.blocks, Object.assign(newBlock('text'), { md: `${head}\n${d.text}` })] }));
      setTimeout(() => paper.current?.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    } catch (e) { setMsg(e.message); }
    setBusy('');
  }
  const blocks = n.data.blocks;
  const on = n.data.srs && n.data.srs.on;

  return (
    <article class={'db-note' + (edit ? ' editing' : '')}>
      <div class="db-bar no-print">
        <button class="db-back" onClick={back}>{IC.back}Daftar</button>
        <button class={'btn ' + (edit ? 'btn-primary' : 'btn-ghost') + ' db-editbtn'} onClick={() => { if (edit) put(latest.current, true); setEdit(!edit); setMenu(null); }}>{edit ? 'Tayyor' : 'Tahrirlash'}</button>
      </div>

      {edit
        ? <input class="db-title-in" value={n.data.title} onInput={(e) => setData({ title: e.currentTarget.value })} placeholder="Sarlavha, masalan: Kvadrat tenglama ildizlari" aria-label="Sarlavha" />
        : <h1 class="db-title">{n.data.title || 'Nomsiz yozuv'}</h1>}
      {edit
        ? <input class="db-tags-in" value={(n.data.tags || []).join(', ')} onInput={(e) => setData({ tags: e.currentTarget.value.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 8) })} placeholder="Teglar, vergul bilan: algebra, SAT, fizika" aria-label="Teglar" />
        : (n.data.tags || []).length > 0 && <p class="db-tags">{n.data.tags.map((t) => <span>{t}</span>)}</p>}

      <div ref={paper} class="db-paper">
        <h2 class="db-print-title">{n.data.title}</h2>
        {blocks.map((b, i) => (
          <section class={'db-blk t-' + b.t} key={b.id}>
            {edit && (
              <div class="db-blk-h no-export">
                <span>{KINDS.find((k) => k.t === b.t)?.l || 'Ko\'rinish'}</span>
                <button onClick={() => move(i, -1)} disabled={!i} aria-label="Yuqoriga">{IC.up}</button>
                <button onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label="Pastga">{IC.down}</button>
                <button onClick={() => del(i)} aria-label="Blokni o'chirish">{IC.x}</button>
              </div>
            )}
            {edit && b.t !== 'vis' ? <BlockEdit M={M} WDCalc={WDCalc} b={b} set={(patch) => setBlock(b.id, patch)} /> : b.t === 'vis' ? <Vis M={M} v={b.v} /> : <BlockView M={M} WDCalc={WDCalc} b={b} />}
          </section>
        ))}
        {!blocks.length && !edit && <p class="muted">Bo'sh yozuv. «Tahrirlash» ni bosing.</p>}
      </div>

      {edit && (
        <div class="db-add no-print">
          {menu === 'end'
            ? <div class="db-kinds">{KINDS.map((k) => <button onClick={() => add(blocks.length, k.t)}><b>{k.l}</b><span>{k.d}</span></button>)}<button class="db-kinds-x" onClick={() => setMenu(null)}>Bekor qilish</button></div>
            : <button class="db-add-b" onClick={() => setMenu('end')}>{IC.plus}Blok qo'shish</button>}
        </div>
      )}

      {!edit && (
        <div class="db-tools no-print">
          <button class={'db-tool' + (on ? ' on' : '')} onClick={srs}>{IC.loop}<span>{on ? 'Takrorlashda · ' + inDays(n.data.srs.due) : 'Takrorlashga qo\'shish'}</span></button>
          <button class="db-tool" onClick={png} disabled={busy === 'png'}>{IC.img}<span>{busy === 'png' ? 'Tayyorlanmoqda…' : 'PNG'}</span></button>
          <button class="db-tool" onClick={() => window.print()}>{IC.pdf}<span>PDF / chop etish</span></button>
        </div>
      )}
      {!edit && (
        <div class="db-mentor no-print">
          <p><b>{MENTOR}</b> — yozuvingiz bo'yicha (internet kerak)</p>
          <div class="nb-chips">
            <button class="nb-chip" disabled={!!busy} onClick={() => mentor('explain')}>{busy === 'explain' ? 'Yozmoqda…' : 'Soddaroq tushuntir'}</button>
            <button class="nb-chip" disabled={!!busy} onClick={() => mentor('example')}>{busy === 'example' ? 'Yozmoqda…' : 'Yangi misol qo\'sh'}</button>
            <button class="nb-chip" disabled={!!busy} onClick={() => mentor('check')}>{busy === 'check' ? 'Tekshirmoqda…' : 'Xatosini top'}</button>
          </div>
        </div>
      )}
      {msg && <p class="db-msg" role="status">{msg}</p>}
      {!edit && <button class="db-del no-print" onClick={remove}>Yozuvni o'chirish</button>}
    </article>
  );
}

/* ───────── takrorlash ───────── */
function Review({ M, WDCalc, notes }) {
  const [queue, setQueue] = useState(() => notes.filter((n) => N.isDue(n)).sort((a, b) => a.data.srs.due - b.data.srs.due));
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(0);
  const cur = queue[0];
  async function rate(r) {
    await N.save(N.srsRate(cur, r));
    setDone((d) => d + 1); setOpen(false);
    // «unutibman» — sessiya oxirida yana bir marta ko'rsatiladi
    setQueue((q) => (r === 0 && !cur._again ? [...q.slice(1), Object.assign({}, cur, { _again: true })] : q.slice(1)));
  }
  if (!cur) {
    return (
      <div class="db-rev-end">
        <h1>{done ? 'Bugungi takrorlash tugadi' : 'Bugun takrorlash yo\'q'}</h1>
        <p class="muted">{done ? `${done} ta yozuv takrorlandi. Keyingi safar ularni kerakli kunda o'zim eslataman.` : "Yozuvni ochib, «Takrorlashga qo'shish» ni bosing — u 1, 3, 7, 21 va 60 kundan keyin eslatiladi."}</p>
        <button class="btn btn-primary" onClick={() => go({})}>Daftarga qaytish</button>
      </div>
    );
  }
  const first = cur.data.blocks.find((b) => b.t === 'prob');
  return (
    <article class="db-note db-rev">
      <div class="db-bar"><button class="db-back" onClick={() => go({})}>{IC.back}Daftar</button><span class="db-rev-c">{done + 1} / {done + queue.length}</span></div>
      <p class="db-kick">Eslab ko'ring</p>
      <h1 class="db-title">{cur.data.title || 'Nomsiz yozuv'}</h1>
      {!open && <p class="muted db-rev-hint">{first ? "Masalani ichingizda yeching, so'ng oching." : "Bu mavzu haqida nimalarni bilasiz? Formulani, qachon ishlatilishini va bir misolni ichingizda ayting yoki qog'ozga yozing, so'ng oching."}</p>}
      {(open || first) && (
        <div class="db-paper">
          {(open ? cur.data.blocks : [first]).map((b) => <section class={'db-blk t-' + b.t}>{b.t === 'vis' ? <Vis M={M} v={b.v} /> : <BlockView M={M} WDCalc={WDCalc} b={b} />}</section>)}
        </div>
      )}
      {!open
        ? <button class="btn btn-primary db-rev-open" onClick={() => setOpen(true)}>Ochish va solishtirish</button>
        : (
          <div class="db-rate">
            <p>Qanchalik esladingiz?</p>
            <div>
              <button class="r0" onClick={() => rate(0)}><b>Unutibman</b><span>ertaga yana</span></button>
              <button class="r1" onClick={() => rate(1)}><b>Qiynalib</b><span>tezroq qaytadi</span></button>
              <button class="r2" onClick={() => rate(2)}><b>Oson esladim</b><span>uzoqroq oraliq</span></button>
            </div>
          </div>
        )}
    </article>
  );
}
