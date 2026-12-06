import { useEffect, useRef, useState } from 'preact/hooks';
import { recognize, drawItem, dist, hitFillable, hitStroke, bounds, mapItem, CELL } from '../lib/shapes.js';
import { downloadPng, cardPng, createShare, shareUrl, tgShare, figureText, fromShapes, fromFig, aiChizma } from '../lib/chizma.js';
import { FIG_MENU, figItem } from '../lib/fig.js';
import { richText } from '../lib/mdtext.js';
import MentorMark from './MentorMark.jsx';
import { loadCore } from '../lib/core.js';

/* «Chizma» studiyasi: shakllar o'zi tanilib tekislanadi, ichi bo'yaladi, harf va sonlar yoziladi, o'lchamlar avtomatik.
   Pastda masala (oddiy yoki test). PNG yuklab olish yoki jonli havola bilan do'stga yuborish.
   Mentor (AI): chizmadan masala tuzadi yoki matnli masaladan chizma chizadi; test javobi alohida tekshiriladi. */
const LEVELS = [['easy', 'Oson'], ['medium', "O'rta"], ['hard', 'Qiyin']];
const DRAW_IDEAS = ["Asoslari 4 va 10, balandligi 6 bo'lgan teng yonli trapetsiya", "Radiusi 3, balandligi 8 bo'lgan silindr hajmi", "Konus: radiusi 5, balandligi 12, yasovchisini toping", "Ikki parallel to'g'ri chiziq va kesuvchi, bir burchak 65°", "y = x² − 4x + 3 parabolasining uchi va x o'qi bilan kesishish nuqtalari", "y = 2x + 1 va y = −x + 4 to'g'ri chiziqlarining kesishish nuqtasi"];
const INK = ['#12172B', '#2F6FED', '#C8333A', '#0F8A55', '#E07A12', '#6A4CE0'];
const FILL = ['#BFD4FF', '#FFD0D0', '#C6F0D8', '#FFE3A6', '#DDD2FF', '#FFD3EC', null];
const HOLD_MS = 450;
const KEY = 'satscholar-chizma-draft';

const TEMPLATES = [
  { t: 'Pifagor', make: () => ({ items: [
    { t: 'poly', p: [[96, 312], [96, 168], [288, 312]], right: [0], col: '#12172B', w: 2.8, fill: '#BFD4FF' },
    { t: 'text', x: 78, y: 330, s: 'C', size: 20, col: '#12172B', b: 1 }, { t: 'text', x: 78, y: 154, s: 'A', size: 20, col: '#12172B', b: 1 }, { t: 'text', x: 306, y: 330, s: 'B', size: 20, col: '#12172B', b: 1 },
    { t: 'text', x: 70, y: 240, s: '6', size: 18, col: '#1B4FCB', b: 1 }, { t: 'text', x: 192, y: 336, s: '8', size: 18, col: '#1B4FCB', b: 1 }], measure: false,
    q: "To'g'ri burchakli uchburchakning katetlari 6 va 8 ga teng. AB gipotenuzani toping.", kind: 'test', opts: ['10', '12', '14', '$2\\sqrt{7}$'], correct: 0 }) },
  { t: 'Doira yuzasi', make: () => ({ items: [
    { t: 'ell', c: [240, 216], rx: 96, ry: 96, col: '#12172B', w: 2.8, fill: '#C6F0D8' },
    { t: 'line', p: [[240, 216], [336, 216]], col: '#C8333A', w: 2.6 }, { t: 'text', x: 288, y: 200, s: 'r = 4', size: 18, col: '#C8333A', b: 1 }], measure: false,
    q: 'Radiusi 4 ga teng doiraning yuzasini toping.', kind: 'test', opts: ['$16\\pi$', '$8\\pi$', '$4\\pi$', '$64\\pi$'], correct: 0 }) },
  { t: 'Burchaklar', make: () => ({ items: [
    { t: 'poly', p: [[72, 312], [312, 312], [168, 120]], col: '#12172B', w: 2.8, fill: '#FFE3A6' },
    { t: 'text', x: 112, y: 292, s: '50°', size: 18, col: '#6A4CE0', b: 1 }, { t: 'text', x: 276, y: 292, s: '60°', size: 18, col: '#6A4CE0', b: 1 }, { t: 'text', x: 168, y: 164, s: 'x', size: 20, col: '#C8333A', b: 1 }], measure: false,
    q: "Uchburchakning ikki burchagi 50° va 60°. x burchakni toping.", kind: 'test', opts: ['70°', '80°', '60°', '110°'], correct: 0 }) },
];

const IC = {
  pen: <svg viewBox="0 0 24 24"><path d="M5 19l1-4L16 5l3 3L9 18z" /><path d="M14 7l3 3" /></svg>,
  shape: <svg viewBox="0 0 24 24"><path d="M4 20L12 5l8 15z" /><circle cx="17" cy="8" r="3.5" /></svg>,
  fill: <svg viewBox="0 0 24 24"><path d="M5 12l7-7 7 7-7 7z" /><path d="M19 15c1 1.6 1.5 2.6 1.5 3.3a1.5 1.5 0 0 1-3 0c0-.7.5-1.7 1.5-3.3z" /></svg>,
  text: <svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6" /></svg>,
  er: <svg viewBox="0 0 24 24"><path d="M16 4l4 4-10 10H6l-2-2z" /><path d="M9 21h11" /></svg>,
  undo: <svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>,
  redo: <svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 0 0 0 12h3" /></svg>,
  grid: <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 10h16M4 15h16M10 4v16M15 4v16" /></svg>,
  ruler: <svg viewBox="0 0 24 24"><path d="M3 17L17 3l4 4L7 21z" /><path d="M7 13l2 2M10 10l2 2M13 7l2 2" /></svg>,
  trash: <svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>,
  dl: <svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>,
  link: <svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>,
  tg: <svg viewBox="0 0 24 24"><path d="M21 4L3 11l6 2 2 6 3-4 5 4z" /><path d="M9 13l9-7" /></svg>,
  share: <svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6" /></svg>,
  sel: <svg viewBox="0 0 24 24"><path d="M5 3.5l13 7.2-5.6 1.6 3.4 6.3-2.6 1.4-3.4-6.3L5.6 17.5z" /></svg>,
  copy2: <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>,
  edit: <svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>,
  figs: <svg viewBox="0 0 24 24"><path d="M4 9l4-4h11v11l-4 4H4z" /><path d="M4 9h11v11M15 9l4-4" /></svg>,
  down: <svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5" /></svg>,
  close: <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  copy: <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>,
};

// «Shakllar» menyusidagi kichik ko'rinish
function FigThumb({ spec }) {
  const ref = useRef(null);
  useEffect(() => { const cv = ref.current; if (!cv) return; const d = window.devicePixelRatio || 1; cv.width = 64 * d; cv.height = 52 * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    const { item } = figItem(Object.assign({}, spec, { names: '' }), { x: 4, y: 4, w: 56, h: 44 }, { maxK: 8 }); if (item) item.parts.filter((p) => p.t !== 'text').forEach((p) => drawItem(c, Object.assign({}, p, p.w ? { w: Math.min(p.w, 1.6) } : {}))); }, []);
  return <canvas ref={ref} style="width:64px;height:52px" aria-hidden="true" />;
}

const TOOLS = [['sel', 'Tanlash', IC.sel, "Bosing va suring, burchagidan kattalashtiring; yozuvni qayta bosib o'zgartiring"], ['pen', 'Qalam', IC.pen, "Chizing; oxirida bir lahza ushlab tursangiz shakl tekislanadi"], ['shape', 'Shakl', IC.shape, "Har chizgan narsangiz tekis shaklga aylanadi"], ['fill', "Bo'yash", IC.fill, "Rangni tanlab, shakl ichiga bosing"], ['text', 'Matn', IC.text, "Varaqqa bosing va harf yoki son yozing"], ['er', "O'chirish", IC.er, "O'chirmoqchi bo'lgan chiziq ustidan yuring"]];

// shakl yozuvi o'zgarganda uslubi yangi matnga mos: son — ko'k, bitta harf — kursiv, «?»/x — qizil; uch nomlari (qora) o'zgarmaydi
function restyle(q, v) {
  const n = Object.assign({}, q, { s: v }); if (q.col === '#12172B' && !q.it) return n;
  const unk = /\?/.test(v) || /^[xy]$/.test(v), letter = /^[a-z]$/.test(v);
  n.col = unk ? '#C8333A' : '#1B4FCB'; n.it = letter ? 1 : 0; n.size = letter ? 22 : 18; n.b = 1; return n;
}
// tanlov uchun ramka: matnda haqiqiy kenglik, qolganida bounds + bo'shliq
const textBox = (t) => { const z = t.size || 20, w = String(t.s).length * z * 0.56 + 10, h = z * 1.3; return { x0: t.x - w / 2, y0: t.y - h / 2, x1: t.x + w / 2, y1: t.y + h / 2 }; };
const inBox = (b, p, pad = 0) => p[0] >= b.x0 - pad && p[0] <= b.x1 + pad && p[1] >= b.y0 - pad && p[1] <= b.y1 + pad;
function selBox(it) { if (it.t === 'text') return textBox(it); const b = bounds([it]); if (!b) return { x0: 0, y0: 0, x1: 0, y1: 0 }; const pad = 10; return { x0: b.x0 - pad, y0: b.y0 - pad, x1: b.x1 + pad, y1: b.y1 + pad }; }
const corners = (b) => [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]];
// nuqtadagi element (eng ustidagisi): matn, shakl yozuvi, chiziq yoki yopiq shakl ichi
function pick(items, p) {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i]; if (it.er) continue;
    if (it.t === 'text') { if (inBox(textBox(it), p, 4)) return { i }; continue; }
    if (it.t === 'fig') { const j = it.parts.findIndex((q) => q.t === 'text' && q.s && inBox(textBox(q), p, 2)); if (j >= 0) return { i, j }; if (hitStroke(it, p, 14)) return { i }; const b = bounds([it]); if (b && inBox(b, p)) return { i }; continue; }
    if (hitStroke(it, p, 14) || hitFillable([it], p)) return { i };
  }
  return null;
}
// shakl yangi masshtabda o'z tavsifidan qayta quriladi — yozuvlar va chiziq qalinligi buzilmaydi
function refit(live, orig, k) {
  if (!orig.spec || !orig.k) return live;
  const { item } = figItem(orig.spec, { x: 0, y: 0, w: 10, h: 10 }, { k: orig.k * k }); if (!item) return live;
  const a = bounds([live]), b = bounds([item]); if (!a || !b) return live;
  const dx = (a.x0 + a.x1) / 2 - (b.x0 + b.x1) / 2, dy = (a.y0 + a.y1) / 2 - (b.y0 + b.y1) / 2;
  const out = mapItem(item, (q) => [q[0] + dx, q[1] + dy]);
  if (orig.ai) out.ai = 1; if (orig.edits) { out.edits = orig.edits; Object.entries(orig.edits).forEach(([j, v]) => { if (out.parts[j] && out.parts[j].t === 'text') out.parts[j] = Object.assign({}, out.parts[j], { s: v }); }); }
  out.desc = orig.desc; return out;
}

export default function Studio() {
  const cvRef = useRef(null), boxRef = useRef(null), sideRef = useRef(null);
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } })();
  const [items, setItems] = useState(saved ? saved.items : []);
  const [past, setPast] = useState([]);         // tarix (orqaga/qaytarish): elementlar ro'yxatining nusxalari
  const [future, setFuture] = useState([]);
  const [sel, setSel] = useState(-1);           // tanlangan element
  const [tool, setTool] = useState('pen');
  const [ink, setInk] = useState(INK[0]);
  const [fill, setFill] = useState(FILL[0]);
  const [grid, setGrid] = useState(true);
  const [measure, setMeasure] = useState(saved ? !!saved.measure : true);
  const [toast, setToast] = useState('');
  const [txt, setTxt] = useState(null);         // { x, y, v }
  const [menu, setMenu] = useState(false);
  const [pal, setPal] = useState(false);
  const [tab, setTab] = useState('ai');
  const [kind, setKind] = useState(saved ? saved.kind : 'test');
  const [q, setQ] = useState(saved ? saved.q : '');
  const [opts, setOpts] = useState(saved ? saved.opts : ['', '', '', '']);
  const [correct, setCorrect] = useState(saved ? saved.correct : 0);
  const [note, setNote] = useState(saved ? saved.note || '' : '');
  const [sol, setSol] = useState(saved ? saved.sol || '' : '');
  const [ed, setEd] = useState(-1);             // tahrirlanayotgan variant (formulasi ko'rinib turadi)
  const [aiMode, setAiMode] = useState('draw');
  const [level, setLevel] = useState('medium');
  const [idea, setIdea] = useState('');
  const [aiText, setAiText] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiErr, setAiErr] = useState('');
  const [aiLeft, setAiLeft] = useState(null);
  const [unsure, setUnsure] = useState(false);
  const [solEdit, setSolEdit] = useState(false);
  const [M, setM] = useState(null);
  const [busy, setBusy] = useState('');
  const [link, setLink] = useState(null);
  const [err, setErr] = useState('');
  const st = useRef({ cur: null, dpr: 1, W: 0, H: 0, penSeen: false });

  useEffect(() => { loadCore('satm').then((c) => setM(c.WDMath)).catch(() => {}); }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ items, measure, kind, q, opts, correct, note, sol })); } catch (e) {} setLink(null); }, [items, measure, kind, q, opts, correct, note, sol]);
  useEffect(() => { if (!menu) return; const f = (e) => { if (!e.target.closest('.cz-menu') && !e.target.closest('.cz-figs-b')) setMenu(false); }; const k = (e) => { if (e.key === 'Escape') setMenu(false); }; document.addEventListener('pointerdown', f); document.addEventListener('keydown', k); return () => { document.removeEventListener('pointerdown', f); document.removeEventListener('keydown', k); }; }, [menu]);

  const itemsRef = useRef(items); itemsRef.current = items;
  useEffect(() => {   // klaviatura: Ctrl+Z / Ctrl+Shift+Z, Delete, Esc, Ctrl+D, strelkalar (Shift — 10 px)
    const k = (e) => {
      if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
      const mod = e.ctrlKey || e.metaKey, key = e.key.toLowerCase();
      if (mod && key === 'z') { e.preventDefault(); if (e.shiftKey) redoF(); else undo(); return; }
      if (mod && key === 'y') { e.preventDefault(); redoF(); return; }
      if (sel < 0 || !items[sel]) return;
      if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); delSel(); }
      else if (e.key === 'Escape') setSel(-1);
      else if (mod && key === 'd') { e.preventDefault(); dupSel(); }
      else if (e.key.startsWith('Arrow')) { e.preventDefault(); const d = e.shiftKey ? 10 : 1, v = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key]; commit(items.map((x, j) => (j === sel ? mapItem(x, (q) => [q[0] + v[0], q[1] + v[1]]) : x))); }
    };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  });
  const measRef = useRef(measure); measRef.current = measure;
  const selRef = useRef(sel); selRef.current = sel < items.length ? sel : -1;
  useEffect(() => { if (sel >= items.length) setSel(-1); }, [items, sel]);
  function redraw() {
    const cv = cvRef.current; if (!cv) return; const c = cv.getContext('2d'), s = st.current;
    c.setTransform(s.dpr, 0, 0, s.dpr, 0, 0); c.clearRect(0, 0, s.W, s.H);
    itemsRef.current.concat(s.cur ? [s.cur] : []).forEach((it) => drawItem(c, it, { measure: measRef.current }));
    const si = selRef.current, it = itemsRef.current[si];
    if (si >= 0 && it) {   // tanlov ramkasi va burchak tutqichlari
      const b = selBox(it); c.save(); c.strokeStyle = '#2F6FED'; c.lineWidth = 1.5; c.setLineDash([6, 4]); c.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0); c.setLineDash([]);
      c.restore();
    }
  }
  function size() { const box = boxRef.current, cv = cvRef.current; if (!box || !cv) return; const r = box.getBoundingClientRect(), s = st.current; s.dpr = window.devicePixelRatio || 1; s.W = r.width; s.H = r.height; cv.width = Math.round(s.W * s.dpr); cv.height = Math.round(s.H * s.dpr); redraw(); }
  useEffect(() => { size(); const ro = new ResizeObserver(size); ro.observe(boxRef.current); return () => ro.disconnect(); }, []);
  useEffect(() => redraw());

  const pos = (e) => { const r = cvRef.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const flash = (t, ms) => { setToast(t); clearTimeout(st.current.tt); st.current.tt = setTimeout(() => setToast(''), ms || 1300); };
  const commit = (list, merge) => { if (!merge) setPast((p) => p.slice(-59).concat([itemsRef.current])); setFuture([]); setItems(list); };
  function snap() {
    const s = st.current, it = s.cur; if (!it || it.t !== 'free') return false;
    const r = recognize(it.pts); if (!r) return false;
    delete it.pts; Object.assign(it, r); s.snapped = true; redraw(); flash(r.name); return true;
  }
  function down(e) {
    const s = st.current; if (e.pointerType === 'pen') s.penSeen = true; if (s.penSeen && e.pointerType === 'touch') return;
    e.preventDefault(); const p = pos(e); setMenu(false); setPal(false);
    const ae = document.activeElement; if (ae && ae !== document.body && ae.closest && ae.closest('input,textarea')) ae.blur();   // klaviatura yorliqlari varaqqa o'tsin
    if (tool === 'fill') { const hit = hitFillable(items, p); if (hit) { const nx = items.map((it) => (it === hit ? Object.assign({}, it, { fill }) : it)); commit(nx); flash(fill ? "Bo'yaldi" : "Rang olib tashlandi"); } else flash("Yopiq shakl ichiga bosing"); return; }
    if (tool === 'text') { const h = pick(items, p); if (h && (h.j != null || items[h.i].t === 'text')) { editAt(h.i, h.j); return; } setTxt({ x: p[0], y: p[1], v: '' }); return; }
    try { cvRef.current.setPointerCapture(e.pointerId); } catch (x) {}
    if (tool === 'sel') {
      const cur = sel >= 0 ? items[sel] : null, b = cur && selBox(cur);
      const h = pick(items, p);
      if (cur && (inBox(b, p) || (h && h.i === sel))) { s.g = { mode: 'move', i: sel, orig: cur, start: p, moved: false, hit: h, fresh: false }; return; }
      if (h) { setSel(h.i); s.g = { mode: 'move', i: h.i, orig: items[h.i], start: p, moved: false, hit: h, fresh: true }; return; }
      setSel(-1); s.g = null; return;
    }
    if (tool === 'er') { s.erasing = true; const nx = items.filter((it) => !hitStroke(it, p)); if (nx.length !== items.length) commit(nx); return; }
    s.cur = { t: 'free', col: ink, w: e.pointerType === 'pen' ? 2.2 + (e.pressure || 0.5) * 1.6 : 2.8, pts: [p], id: e.pointerId }; s.still = p; s.snapped = false;
    clearTimeout(s.hold); s.hold = setTimeout(() => { if (s.cur && !s.snapped) snap(); }, HOLD_MS);
    redraw();
  }
  function grab(e, ci) {   // burchak tutqichidan kattalashtirish
    e.preventDefault(); e.stopPropagation(); const s = st.current, cur = items[sel]; if (!cur) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
    const b = selBox(cur), cs = corners(b), p0 = pos(e); s.g = { mode: 'scale', i: sel, orig: cur, start: p0, A: cs[(ci + 2) % 4], C0: p0, moved: false };   // C0 — barmoq bosilgan joy (tutqich chetga surilgan bo'lishi mumkin)
  }
  function move(e) {
    const s = st.current; const p = pos(e);
    if (s.erasing) { e.preventDefault(); const nx = items.filter((it) => !hitStroke(it, p)); if (nx.length !== items.length) { commit(nx, s.erased); s.erased = true; } return; }
    if (s.g) {
      e.preventDefault(); const g = s.g, dx = p[0] - g.start[0], dy = p[1] - g.start[1];
      if (!g.moved && Math.hypot(dx, dy) < 4) return;
      let n;
      if (g.mode === 'move') n = mapItem(g.orig, (q) => [q[0] + dx, q[1] + dy]);
      else { const d0 = dist(g.C0, g.A) || 1, k = Math.max(0.25, Math.min(6, dist(p, g.A) / d0)); g.k = k; n = mapItem(g.orig, (q) => [g.A[0] + (q[0] - g.A[0]) * k, g.A[1] + (q[1] - g.A[1]) * k], k); if (n.t === 'text') n.size = Math.max(10, Math.min(80, (g.orig.size || 20) * k)); }
      commit(items.map((x, j) => (j === g.i ? n : x)), g.moved); g.moved = true; return;
    }
    if (!s.cur || e.pointerId !== s.cur.id || s.snapped) return; e.preventDefault();
    const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev : [e]).forEach((x) => s.cur.pts.push(pos(x)));
    if (dist(p, s.still) > 5) { s.still = p; clearTimeout(s.hold); s.hold = setTimeout(() => { if (s.cur && !s.snapped) snap(); }, HOLD_MS); }
    redraw();
  }
  function up() {
    const s = st.current; clearTimeout(s.hold); s.erasing = false; s.erased = false;
    if (s.g) {
      const g = s.g; s.g = null;
      if (g.moved && g.mode === 'scale' && g.orig.t === 'fig' && g.k && Math.abs(g.k - 1) > 0.01) { const nx = itemsRef.current.map((x, j) => (j === g.i ? refit(x, g.orig, g.k) : x)); commit(nx, true); }
      if (!g.moved && g.hit && !g.fresh) { const it = items[g.i]; if (g.hit.j != null || it.t === 'text') editAt(g.i, g.hit.j); }
      else if (!g.moved && g.fresh && g.hit && g.hit.j != null) flash("Yozuvni o'zgartirish uchun yana bosing");
      return;
    }
    if (s.cur) { if (!s.snapped && tool === 'shape') snap(); const it = s.cur; s.cur = null; commit(items.concat([it])); }
  }
  function addText() {
    if (!txt) return; const v = txt.v.trim().slice(0, 24);
    if (txt.edit) {
      const { i, j } = txt.edit, it = items[i]; setTxt(null); if (!it) return;
      if (j < 0) { if (v === it.s) return; commit(v ? items.map((x, k) => (k === i ? Object.assign({}, x, { s: v }) : x)) : items.filter((_, k) => k !== i)); return; }
      const old = it.parts[j].s; if (v === old) return;
      const parts = it.parts.map((q, k) => (k === j ? restyle(q, v) : q));
      const n = Object.assign({}, it, { parts, edits: Object.assign({}, it.edits, { [j]: v }), desc: `${it.desc || ''} O'quvchi yozuvni «${old}» dan «${v || '(o\'chirildi)'}» ga o'zgartirdi.` });
      commit(items.map((x, k) => (k === i ? n : x))); return;
    }
    if (v) commit(items.concat([{ t: 'text', x: txt.x, y: txt.y, s: v, size: 20, col: ink, b: 1 }]));
    setTxt(null);
  }
  const undo = () => { if (!past.length) return; setFuture([items].concat(future)); setItems(past[past.length - 1]); setPast(past.slice(0, -1)); setSel(-1); };
  const redoF = () => { if (!future.length) return; setPast(past.concat([items])); setItems(future[0]); setFuture(future.slice(1)); setSel(-1); };
  const resetHist = () => { setPast([]); setFuture([]); setSel(-1); };
  function delSel() { if (sel < 0) return; commit(items.filter((_, j) => j !== sel)); setSel(-1); flash("O'chirildi"); }
  function dupSel() { if (sel < 0) return; const c = mapItem(items[sel], (q) => [q[0] + 24, q[1] + 24]); commit(items.concat([c])); setSel(items.length); flash('Nusxa olindi'); }
  function editAt(i, j) {   // yozuvni tahrirlash maydonini ochish
    const it = items[i], t = j != null ? it.parts[j] : it; if (!t || t.t !== 'text') return;
    setTxt({ x: t.x, y: t.y, v: t.s, edit: { i, j: j == null ? -1 : j } });
  }
  function pickTool(k) { setTool(k); setTxt(null); setMenu(false); if (k !== 'sel') setSel(-1); if (window.innerWidth < 700) flash(TOOLS.find((t) => t[0] === k)[3], 2200); }
  function loadTpl(t) { const d = t.make(); setItems(d.items); resetHist(); setMeasure(d.measure); setQ(d.q); setKind(d.kind); setOpts(d.opts); setCorrect(d.correct); setNote(''); setSol(''); setUnsure(false); flash(t.t); }
  function insertFig([name, spec]) {
    const s0 = st.current, W = s0.W || 600, H = s0.H || 420, b = bounds(items);
    let box = null;   // mavjud chizma bo'lsa — bo'sh tomonga (o'ng/chap/past/tepa, eng kattasi)
    if (b) { const r = [{ x: b.x1 + 12, y: 0, w: W - b.x1 - 12, h: H }, { x: 0, y: 0, w: b.x0 - 12, h: H }, { x: 0, y: b.y1 + 12, w: W, h: H - b.y1 - 12 }, { x: 0, y: 0, w: W, h: b.y0 - 12 }].filter((q) => q.w > 0 && q.h > 0).sort((p, q) => Math.min(q.w, q.h * 1.2) - Math.min(p.w, p.h * 1.2))[0]; if (r && Math.min(r.w, r.h) > 150) box = r; }
    if (b && !box && !window.confirm(`Varaqda bo'sh joy yo'q. Hozirgi chizma ${name.toLowerCase()} bilan almashtiriladi. Davom etasizmi?`)) { setMenu(false); return; }
    const keep = b && box ? items : [];
    const big = spec.fig === 'coord', fr = big ? 0.92 : 0.62, mk = big ? 40 : 30;   // koordinata tekisligi kattaroq bo'lsin — raqamlar o'qilsin
    const { item } = box ? fromFig(spec, box.w + CELL * 2, box.h + CELL * 2, { frac: big ? 0.95 : 0.8, maxK: mk }) : fromFig(spec, W, H, { frac: fr, maxK: mk });
    if (item && box) { const dx = box.x - CELL, dy = box.y - CELL, mv = (it) => (it.p ? Object.assign({}, it, { p: it.p.map((q) => [q[0] + dx, q[1] + dy]) }) : it.c ? Object.assign({}, it, { c: [it.c[0] + dx, it.c[1] + dy] }) : it.t === 'text' ? Object.assign({}, it, { x: it.x + dx, y: it.y + dy }) : it); item.parts = item.parts.map(mv); item.feats = item.feats.map(mv); }
    setMenu(false); if (!item) return;
    commit(keep.concat([item])); setMeasure(false); setTool('sel'); setSel(keep.length); flash(`${name} qo'shildi — surib joylang`);
  }
  function reset() { if (items.length && !window.confirm("Chizma va masala o'chiriladi. Davom etasizmi?")) return; setItems([]); resetHist(); setQ(''); setOpts(['', '', '', '']); setCorrect(0); setNote(''); setSol(''); setUnsure(false); }

  const data = () => ({ items, measure, kind, q, opts, correct, note, sol });
  function applyQ(r) {
    setQ(r.q || ''); setSol(r.sol || ''); setUnsure(!!r.unsure); setSolEdit(false); setEd(-1);
    if (kind === 'test') { setOpts(r.opts); setCorrect(r.correct); } else setNote(r.answer || '');
    if (r.left != null) setAiLeft(r.left);
  }
  const toQ = () => { setTab('q'); if (window.innerWidth < 1100 && sideRef.current) setTimeout(() => sideRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
  async function aiMake() {
    if (aiBusy) return; setAiErr(''); setAiBusy(true);
    try { applyQ(await aiChizma({ mode: 'make', kind, level, figure: figureText(items), measure, q: q.trim() || undefined, idea: idea.trim() || undefined })); flash('Masala tayyor'); toQ(); }
    catch (e) { setAiErr(e.message); }
    setAiBusy(false);
  }
  async function aiDraw() {
    if (aiBusy || !aiText.trim()) return;
    if (items.length && !window.confirm('Hozirgi chizma yangisi bilan almashtiriladi. Davom etasizmi?')) return;
    setAiErr(''); setAiBusy(true);
    try {
      const r = await aiChizma({ mode: 'draw', kind, level, text: aiText.trim() });
      const s0 = st.current, W = s0.W || 600, H = s0.H || 420;
      let its = [];
      if (r.fig) { const f = fromFig(r.fig, W, H, { ai: 1 }); if (f.item) its = [f.item]; }
      else its = fromShapes(r.shapes || [], W, H);
      if (!its.length) throw new Error("Mentor chizmani tushunarli chiza olmadi. Masalani boshqacharoq yozib ko'ring.");
      commit(its); setSel(-1); setMeasure(false); applyQ(r); flash('Chizma tayyor'); setTab('q');
      if (window.innerWidth < 1100 && boxRef.current) boxRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (e) { setAiErr(e.message); }
    setAiBusy(false);
  }
  const ready = items.length > 0 && (kind === 'plain' || (q.trim() && opts.every((o) => o.trim())));
  const why = !items.length ? 'Avval biror narsa chizing.' : kind === 'test' && !q.trim() ? 'Savol matnini yozing.' : kind === 'test' && !opts.every((o) => o.trim()) ? "To'rtta variantni ham to'ldiring." : '';
  async function png() { setErr(''); setBusy('png'); try { await downloadPng(Object.assign(data(), { url: link ? shareUrl(link) : null }), `chizma-${Date.now()}.png`); } catch (e) { setErr("Rasmni saqlab bo'lmadi."); } setBusy(''); }
  async function makeLink() { setErr(''); setBusy('link'); try { const id = await createShare(data()); setLink(id); } catch (e) { setErr(e.message); } setBusy(''); }
  async function nativeShare() {
    const url = shareUrl(link), text = kind === 'test' ? 'Shu masalani yecha olasizmi?' : 'Mening chizmam';
    try {
      const blob = await cardPng(Object.assign(data(), { url })); const file = new File([blob], 'chizma.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], text: `${text} ${url}` });
      else if (navigator.share) await navigator.share({ url, text });
      else { await navigator.clipboard.writeText(url); flash('Havola nusxalandi'); }
    } catch (e) {}
  }
  const copy = async () => { try { await navigator.clipboard.writeText(shareUrl(link)); flash('Havola nusxalandi'); } catch (e) {} };
  const prev = (s) => (M ? M.md(s) : s);
  const curTool = TOOLS.find((t) => t[0] === tool);
  const selIt = tool === 'sel' && sel >= 0 && !txt ? items[sel] : null, selB = selIt && selBox(selIt);
  const barBelow = !!(selB && selB.y0 - 58 < 4);
  const acts = (<>
    <span class="cz-sep" />
          <button class="cz-t ic" onClick={undo} disabled={!past.length} aria-label="Orqaga qaytarish" title="Orqaga">{IC.undo}</button>
          <button class="cz-t ic" onClick={redoF} disabled={!future.length} aria-label="Qaytarish" title="Qaytarish">{IC.redo}</button>
          <button class={'cz-t ic' + (grid ? ' on' : '')} onClick={() => setGrid(!grid)} aria-pressed={grid} aria-label="Katak" title="Katak">{IC.grid}</button>
          <button class={'cz-t ic' + (measure ? ' on' : '')} onClick={() => setMeasure(!measure)} aria-pressed={measure} aria-label="O'lchamlar: tomon uzunligi va burchaklar" title="O'lchamlar (katakda)">{IC.ruler}</button>
          <button class="cz-t ic" onClick={reset} aria-label="Hammasini tozalash" title="Tozalash">{IC.trash}</button>
  </>);

  return (
    <div class="cz">
      <section class="cz-board card">
        <div class="cz-tools" role="toolbar" aria-label="Chizish asboblari">
          {TOOLS.map(([k, t, ic]) => (
            <button class={'cz-t' + (tool === k ? ' on' : '')} aria-pressed={tool === k} aria-label={t} title={t} onClick={() => pickTool(k)}>{ic}<span>{t}</span></button>))}
          <span class="cz-sep" />
          <button class={'cz-t cz-figs-b' + (menu ? ' on' : '')} aria-expanded={menu} aria-haspopup="true" aria-label="Shakllar: trapetsiya, kub, silindr, konus va boshqalar" title="Tayyor shakllar" onClick={() => setMenu(!menu)}>{IC.figs}<span>Shakllar</span></button>
          <span class="cz-a1">{acts}</span>
        </div>
        <div class="cz-pal">
          <button class="cz-cur" onClick={() => setPal(!pal)} aria-expanded={pal} aria-label="Rang tanlash"><i style={`--c:${tool === 'fill' ? fill || '#fff' : ink}`} />{IC.down}</button>
          <div class={'cz-sws' + (pal ? ' open' : '')} aria-label="Ranglar">
            {tool === 'fill'
              ? FILL.map((c) => <button class={'cz-sw' + (fill === c ? ' on' : '') + (c ? '' : ' none')} style={c ? `--c:${c}` : ''} onClick={() => { setFill(c); setPal(false); }} aria-label={c ? "Bo'yoq rangi" : "Rangsiz"} />)
              : INK.map((c) => <button class={'cz-sw' + (ink === c ? ' on' : '')} style={`--c:${c}`} onClick={() => { setInk(c); setPal(false); if (tool === 'er' || tool === 'fill') setTool('pen'); }} aria-label="Qalam rangi" />)}
          </div>
          <span class="cz-tip">{curTool[3]}</span>
          <span class="cz-a2">{acts}</span>
        </div>
        {menu && (
          <div class="cz-menu" role="menu" aria-label="Tayyor shakllar">
            <div class="cz-menu-h"><b>Tayyor shakllar</b><span>Haqiqiy nisbatda chiziladi; yozuvlarni o'zingiz qo'shasiz</span><button class="cz-t ic" onClick={() => setMenu(false)} aria-label="Yopish">{IC.close}</button></div>
            <div class="cz-menu-g">{FIG_MENU.map((f) => <button role="menuitem" class="cz-fig" onClick={() => insertFig(f)}><FigThumb spec={f[1]} /><span>{f[0]}</span></button>)}</div>
          </div>)}
        <div class={'cz-paper' + (grid ? ' grid' : '') + (barBelow ? ' tb' : '')} ref={boxRef}>
          <canvas ref={cvRef} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onTouchMove={(e) => e.preventDefault()} />
          {tool === 'sel' && sel >= 0 && items[sel] && !txt && corners(selBox(items[sel])).map(([x, y], ci) => (
            <button class={'cz-h h' + ci} style={`left:${Math.max(16, Math.min((st.current.W || 600) - 16, x))}px;top:${Math.max(16, Math.min((st.current.H || 400) - 16, y))}px`} aria-label="Kattalashtirish yoki kichraytirish" onPointerDown={(e) => grab(e, ci)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />))}
          {tool === 'sel' && sel >= 0 && items[sel] && !txt && (() => {
            const it = items[sel], b = selBox(it), W = st.current.W || 600, H = st.current.H || 400, w = it.t === 'text' ? 156 : 108;
            const x = Math.max(6, Math.min(W - w - 6, (b.x0 + b.x1) / 2 - w / 2)), y = b.y0 - 58 >= 4 ? b.y0 - 58 : Math.min(H - 54, b.y1 + 10);
            return (
              <div class="cz-selbar" style={`left:${x}px;top:${y}px`} role="toolbar" aria-label="Tanlangan element">
                {it.t === 'text' && <button onClick={() => editAt(sel)} aria-label="Matnni o'zgartirish" title="O'zgartirish">{IC.edit}</button>}
                <button onClick={dupSel} aria-label="Nusxa olish" title="Nusxa (Ctrl+D)">{IC.copy2}</button>
                <button onClick={delSel} aria-label="O'chirish" title="O'chirish (Delete)">{IC.trash}</button>
              </div>);
          })()}
          {toast && <div class="sp-toast">{toast}</div>}
          {aiBusy && <div class="cz-busy" role="status"><MentorMark /><span>{aiMode === 'draw' ? 'Mentor chizmoqda…' : 'Mentor masala tuzmoqda…'}</span></div>}
          {txt && <form class="cz-txt" style={`left:${txt.x}px;top:${txt.y}px`} onSubmit={(e) => { e.preventDefault(); addText(); }}><input ref={(el) => el && document.activeElement !== el && setTimeout(() => el.focus(), 0)} value={txt.v} maxLength={24} placeholder="A, 5 sm, 60°" onInput={(e) => setTxt(Object.assign({}, txt, { v: e.currentTarget.value }))} onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); st.current.cancel = true; setTxt(null); } }} onBlur={() => { if (st.current.cancel) { st.current.cancel = false; return; } addText(); }} /></form>}
          {!items.length && !txt && (
            <div class="cz-empty">
              <p>Chizing, «Shakllar»dan oling yoki Mentorga yozing. Namunalar:</p>
              <div>{TEMPLATES.map((t) => <button class="mn-chip" onClick={() => loadTpl(t)}>{t.t}</button>)}</div>
            </div>)}
        </div>
      </section>

      <section class="cz-side card" ref={sideRef}>
        <div class="cz-tabs" role="tablist" aria-label="Chizma bo'limlari">
          {[['ai', 'Mentor'], ['q', 'Masala'], ['share', 'Ulashish']].map(([k, t]) => (
            <button role="tab" aria-selected={tab === k} class={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{k === 'ai' && <MentorMark />}{t}{k === 'q' && q.trim() && <i class="cz-dot" aria-hidden="true" />}</button>))}
        </div>

        {tab === 'ai' && (
          <div class="cz-pane cz-ai" role="tabpanel">
            <div class="seg cz-mode" role="radiogroup" aria-label="Mentor rejimi">
              <button role="radio" aria-checked={aiMode === 'draw'} class={aiMode === 'draw' ? 'on' : ''} onClick={() => setAiMode('draw')}>Matndan chizma</button>
              <button role="radio" aria-checked={aiMode === 'make'} class={aiMode === 'make' ? 'on' : ''} onClick={() => setAiMode('make')}>Chizmadan masala</button>
            </div>
            {aiMode === 'make'
              ? <label class="cz-l">Istak (ixtiyoriy)<input value={idea} maxLength={200} onInput={(e) => setIdea(e.currentTarget.value)} placeholder="Masalan: hajmini so'rasin, javob butun son bo'lsin" /></label>
              : <>
                  <label class="cz-l">Masala yoki g'oya<textarea rows={3} value={aiText} maxLength={600} onInput={(e) => setAiText(e.currentTarget.value)} placeholder="Masalan: konusning radiusi 5, balandligi 12. Yasovchisini toping" /></label>
                  {!aiText && <div class="cz-ideas">{DRAW_IDEAS.map((t) => <button class="mn-chip" onClick={() => setAiText(t)}>{t}</button>)}</div>}
                  <p class="cz-hint">Uchburchak, to'rtburchaklar, trapetsiya, aylana, parallel chiziqlar, koordinata tekisligi (to'g'ri chiziq, parabola, tengsizlik), kub, prizma, piramida, silindr, konus va shar.</p>
                </>}
            <div class="cz-row">
              <div class="seg cz-lv" role="radiogroup" aria-label="Qiyinlik">{LEVELS.map(([k, t]) => <button role="radio" class={level === k ? 'on' : ''} aria-checked={level === k} onClick={() => setLevel(k)}>{t}</button>)}</div>
              <div class="seg cz-kind" role="radiogroup" aria-label="Masala turi"><button role="radio" aria-checked={kind === 'test'} class={kind === 'test' ? 'on' : ''} onClick={() => setKind('test')}>Test</button><button role="radio" aria-checked={kind === 'plain'} class={kind === 'plain' ? 'on' : ''} onClick={() => setKind('plain')}>Oddiy</button></div>
            </div>
            <button class="btn btn-primary cz-go" disabled={aiBusy || (aiMode === 'make' ? !items.length : !aiText.trim())} onClick={aiMode === 'make' ? aiMake : aiDraw}>
              {aiBusy ? (aiMode === 'make' ? 'Masala tuzilmoqda…' : 'Chizilmoqda…') : aiMode === 'make' ? (q.trim() ? 'Masalani qayta tuzish' : 'Masala tuzish') : 'Chizib berish'}
            </button>
            {aiMode === 'make' && !items.length && <p class="muted cz-why">Avval biror shakl chizing yoki «Shakllar»dan oling.</p>}
            {aiErr && <p class="sp-err">{aiErr}</p>}
            {aiLeft != null && <p class="muted cz-why">Bugun yana {aiLeft} ta so'rov qoldi.</p>}
          </div>)}

        {tab === 'q' && (
          <div class="cz-pane cz-q" role="tabpanel">
            <div class="seg cz-kind" role="radiogroup" aria-label="Masala turi"><button role="radio" aria-checked={kind === 'test'} class={kind === 'test' ? 'on' : ''} onClick={() => setKind('test')}>Test</button><button role="radio" aria-checked={kind === 'plain'} class={kind === 'plain' ? 'on' : ''} onClick={() => setKind('plain')}>Oddiy</button></div>
            <label class="cz-l">Savol matni<textarea rows={3} value={q} maxLength={400} onInput={(e) => setQ(e.currentTarget.value)} placeholder={"Masalan: AB gipotenuzani toping. Formula uchun $...$ — masalan $\\sqrt{2}$"} /></label>
            {q.includes('$') && M && <div class="cz-prev" dangerouslySetInnerHTML={{ __html: prev(q) }} />}
            {kind === 'test' ? (
              <div class="cz-opts">
                <span class="cz-l">Variantlar — to'g'risini belgilang</span>
                {opts.map((o, i) => (
                  <div class={'cz-opt' + (correct === i ? ' ok' : '')}>
                    <button class="cz-r" onClick={() => setCorrect(i)} aria-pressed={correct === i} aria-label={`${'ABCD'[i]} — to'g'ri javob`}>{'ABCD'[i]}</button>
                    {M && o.includes('$') && ed !== i
                      ? <button class="cz-ov" onClick={() => setEd(i)} aria-label={`${'ABCD'[i]} variantni tahrirlash`} dangerouslySetInnerHTML={{ __html: prev(o) }} />
                      : <input value={o} maxLength={60} ref={(el) => el && ed === i && document.activeElement !== el && setTimeout(() => el.focus(), 0)} onBlur={() => setEd(-1)} onInput={(e) => { const n = opts.slice(); n[i] = e.currentTarget.value; setOpts(n); }} placeholder={`${'ABCD'[i]} variant`} aria-label={`${'ABCD'[i]} variant`} />}
                  </div>))}
              </div>
            ) : (
              <label class="cz-l">Javob (ixtiyoriy, do'stingiz bosib ko'radi)<input value={note} maxLength={160} onInput={(e) => setNote(e.currentTarget.value)} placeholder="Masalan: 10, chunki 6² + 8² = 100" /></label>
            )}
            {unsure && kind === 'test' && <p class="cz-warn">Mentor javobni ikkinchi marta yechganda boshqa natija chiqdi. To'g'ri variantni o'zingiz bir tekshirib qo'ying.</p>}
            {(sol || solEdit) && (
              <div class="cz-sol">
                <div class="cz-sol-h"><b>Yechim</b><span>{kind === 'test' ? "Do'stingiz javob bergach ko'radi" : "Javob bilan birga ochiladi"}</span><button class="btn btn-ghost btn-sm" onClick={() => setSolEdit(!solEdit)}>{solEdit ? 'Tayyor' : 'Tahrirlash'}</button></div>
                {solEdit
                  ? <textarea rows={6} value={sol} maxLength={3000} onInput={(e) => setSol(e.currentTarget.value)} aria-label="Yechim matni" />
                  : <div class="cz-sol-b rt" dangerouslySetInnerHTML={{ __html: M ? richText(M, sol) : sol }} />}
              </div>)}
            <div class="cz-foot">
              {!sol && !solEdit && <button class="cz-add" onClick={() => setSolEdit(true)}>+ Yechim qo'shish</button>}
              <button class="btn btn-primary btn-sm" onClick={() => setTab('share')} disabled={!ready}>Ulashishga o'tish</button>
            </div>
          </div>)}

        {tab === 'share' && (
          <div class="cz-pane cz-share" role="tabpanel">
            {why && <p class="muted cz-why">{why}</p>}
            <div class="cz-acts">
              <button class="btn btn-ghost" disabled={!items.length || busy} onClick={png}>{IC.dl}{busy === 'png' ? 'Tayyorlanmoqda…' : 'PNG yuklab olish'}</button>
              <button class="btn btn-primary" disabled={!ready || busy || link} onClick={makeLink}>{IC.link}{busy === 'link' ? 'Yaratilmoqda…' : link ? 'Havola tayyor' : 'Jonli havola'}</button>
            </div>
            {err && <p class="sp-err">{err}</p>}
            {link && (
              <div class="cz-link">
                <div class="cz-url"><span>{shareUrl(link).replace(/^https?:\/\//, '')}</span><button class="bb-ib" onClick={copy} aria-label="Nusxalash">{IC.copy}</button></div>
                <div class="cz-acts">
                  <a class="btn btn-tg" href={tgShare(shareUrl(link), kind === 'test' ? 'Shu masalani yecha olasizmi?' : 'Mening chizmam')} target="_blank" rel="noopener">{IC.tg}Telegram</a>
                  <button class="btn btn-ghost" onClick={nativeShare}>{IC.share}Boshqa ilova</button>
                  <a class="btn btn-ghost" href={shareUrl(link)} target="_blank" rel="noopener">Ochib ko'rish</a>
                </div>
              </div>)}
            <p class="muted cz-why">{kind === 'test' ? "Do'stingiz javob beradi va nechta kishi to'g'ri topganini ko'radi. To'g'ri javob oldindan ko'rinmaydi." : "Havolani ochgan har kim chizmani va masalani ko'radi."}</p>
          </div>)}
      </section>
    </div>
  );
}
