import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { recognize, drawItem as drawShape, dist } from '../lib/shapes.js';

/* Qoralama: 1) «Chizish» — katakli varaqda qalam bilan yozish; chizib turib barmoqni ushlab tursangiz (yoki «Shakl»
   rejimida har doim) chiziq, aylana, uchburchak, to'rtburchak avtomatik tanib olinib tekis shaklga aylanadi.
   2) «Ustun» — qo'shish, ayirish, ko'paytirish va bo'lishni daftardagidek ustun shaklida kataklarga yozib ishlash. */

const COLS = ['#12172B', '#2F6FED', '#C8333A'];
const HOLD_MS = 450;

/* ───────── Chizish ───────── */
function Draw({ store }) {
  const cvRef = useRef(null), boxRef = useRef(null);
  const [tool, setTool] = useState('pen');      // pen | shape | eraser
  const [col, setCol] = useState(COLS[0]);
  const [grid, setGrid] = useState(true);
  const [toast, setToast] = useState('');
  const st = useRef({ cur: null, dpr: 1, W: 0, H: 0, penSeen: false, hold: 0, still: null });
  const items = store.items || (store.items = []);
  const redo = store.redo || (store.redo = []);
  const [, force] = useState(0);

  function ctx() { return cvRef.current && cvRef.current.getContext('2d'); }
  const drawItem = (c, it) => drawShape(c, it);
  function redraw() {
    const c = ctx(); if (!c) return; const s = st.current;
    c.setTransform(s.dpr, 0, 0, s.dpr, 0, 0); c.clearRect(0, 0, s.W, s.H);
    items.forEach((it) => drawItem(c, it));
  }
  function size() {
    const box = boxRef.current, cv = cvRef.current; if (!box || !cv) return;
    const r = box.getBoundingClientRect(); if (!r.width) return; const s = st.current;
    s.dpr = window.devicePixelRatio || 1; s.W = r.width; s.H = r.height; cv.width = Math.round(s.W * s.dpr); cv.height = Math.round(s.H * s.dpr); redraw();
  }
  useEffect(() => { size(); const ro = new ResizeObserver(size); ro.observe(boxRef.current); return () => ro.disconnect(); }, []);
  useEffect(() => { redraw(); });

  const pos = (e) => { const r = cvRef.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function flash(t) { setToast(t); clearTimeout(st.current.tt); st.current.tt = setTimeout(() => setToast(''), 1100); }
  function snapCur() {
    const s = st.current, it = s.cur; if (!it || it.t !== 'free' || it.er) return false;
    const r = recognize(it.pts); if (!r) return false;
    Object.assign(it, r, { pts: undefined }); delete it.pts; it.t = r.t; redraw(); flash(r.name); return true;
  }
  function down(e) {
    const s = st.current;
    if (e.pointerType === 'pen') s.penSeen = true; if (s.penSeen && e.pointerType === 'touch') return;   // kaft tegsa chizilmaydi
    e.preventDefault(); try { cvRef.current.setPointerCapture(e.pointerId); } catch (x) {}
    const er = tool === 'eraser';
    s.cur = { t: 'free', col, w: er ? 26 : e.pointerType === 'pen' ? 2.2 + (e.pressure || 0.5) * 1.6 : 2.8, er, pts: [pos(e)], id: e.pointerId };
    items.push(s.cur); redo.length = 0; s.still = pos(e); s.snapped = false;
    clearTimeout(s.hold); if (!er) s.hold = setTimeout(() => { if (s.cur && !s.snapped) s.snapped = snapCur(); }, HOLD_MS);
    redraw();
  }
  function move(e) {
    const s = st.current; if (!s.cur || e.pointerId !== s.cur.id) return; e.preventDefault();
    if (s.snapped) return;   // shakl tanildi — barmoq qo'yib yuborilguncha o'zgarmaydi
    const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev : [e]).forEach((x) => s.cur.pts.push(pos(x)));
    const p = pos(e); if (dist(p, s.still) > 5) { s.still = p; clearTimeout(s.hold); if (!s.cur.er) s.hold = setTimeout(() => { if (s.cur && !s.snapped) s.snapped = snapCur(); }, HOLD_MS); }
    redraw();
  }
  function up() {
    const s = st.current; clearTimeout(s.hold);
    if (s.cur && !s.snapped && tool === 'shape') snapCur();
    s.cur = null; force((x) => x + 1);
  }
  const undo = () => { if (items.length) { redo.push(items.pop()); redraw(); force((x) => x + 1); } };
  const redoF = () => { if (redo.length) { items.push(redo.pop()); redraw(); force((x) => x + 1); } };
  const clear = () => { if (!items.length) return; redo.length = 0; store.items = []; items.length = 0; redraw(); force((x) => x + 1); };
  useEffect(() => { const k = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redoF() : undo(); } }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); });

  return (
    <div class="sp-draw">
      <div class="sp-tools" role="toolbar" aria-label="Chizish asboblari">
        <button class={'sp-t' + (tool === 'pen' ? ' on' : '')} onClick={() => setTool('pen')} aria-pressed={tool === 'pen'} title="Qalam: chizib, oxirida ushlab tursangiz shaklga aylanadi">
          <svg viewBox="0 0 24 24"><path d="M5 19l1-4L16 5l3 3L9 18z" /><path d="M14 7l3 3" /></svg><span>Qalam</span></button>
        <button class={'sp-t' + (tool === 'shape' ? ' on' : '')} onClick={() => setTool('shape')} aria-pressed={tool === 'shape'} title="Shakl: har chizilgan narsa tekis shaklga aylanadi">
          <svg viewBox="0 0 24 24"><path d="M4 20L12 5l8 15z" /><circle cx="17" cy="8" r="3.5" /></svg><span>Shakl</span></button>
        <button class={'sp-t' + (tool === 'eraser' ? ' on' : '')} onClick={() => setTool('eraser')} aria-pressed={tool === 'eraser'} title="O'chirg'ich">
          <svg viewBox="0 0 24 24"><path d="M16 4l4 4-10 10H6l-2-2z" /><path d="M9 21h11" /></svg><span>O'chirg'ich</span></button>
        <span class="sp-sep" />
        {COLS.map((c) => <button class={'sp-sw' + (col === c && tool !== 'eraser' ? ' on' : '')} style={`--c:${c}`} onClick={() => { setCol(c); if (tool === 'eraser') setTool('pen'); }} aria-label="Rang" />)}
        <span class="sp-sep" />
        <button class="sp-t ic" onClick={undo} disabled={!items.length} aria-label="Orqaga qaytarish"><svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg></button>
        <button class="sp-t ic" onClick={redoF} disabled={!redo.length} aria-label="Qaytarish"><svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 0 0 0 12h3" /></svg></button>
        <button class={'sp-t ic' + (grid ? ' on' : '')} onClick={() => setGrid(!grid)} aria-pressed={grid} aria-label="Katak"><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 10h16M4 15h16M10 4v16M15 4v16" /></svg></button>
        <button class="sp-t ic" onClick={clear} disabled={!items.length} aria-label="Hammasini o'chirish"><svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg></button>
      </div>
      <div class={'sp-paper' + (grid ? ' grid' : '')} ref={boxRef}>
        <canvas ref={cvRef} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} onTouchMove={(e) => e.preventDefault()} />
        {toast && <div class="sp-toast">{toast}</div>}
        {!items.length && <p class="sp-hint">{tool === 'shape' ? 'Chizing: chiziq, aylana, uchburchak yoki to\'rtburchak o\'zi tekislanadi.' : "Yozing va chizing. Chizib bo'lgach barmoqni bir lahza ushlab tursangiz, shakl tekislanadi."}</p>}
      </div>
    </div>
  );
}

/* ───────── Ustun ───────── */
const OPS = [['add', '+'], ['sub', '−'], ['mul', '×'], ['div', '÷']];
function guess(stem) {
  const t = String(stem || '').replace(/\\times|\\cdot/g, '×').replace(/\\div|:/g, '÷').replace(/[{}$\\]/g, ' ');
  const m = t.match(/(\d+(?:\.\d+)?)\s*([+\-−×÷])\s*(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const op = { '+': 'add', '-': 'sub', '−': 'sub', '×': 'mul', '÷': 'div' }[m[2]];
  return { op, a: m[1], b: m[3] };
}
function Column({ M, store, stem }) {
  const g = useMemo(() => guess(stem), [stem]);
  const [op, setOp] = useState(store.op || (g && g.op) || 'add');
  const [a, setA] = useState(store.a || (g && g.a) || '');
  const [b, setB] = useState(store.b || (g && g.b) || '');
  const [model, setModel] = useState(store.model || null);
  const [vals, setVals] = useState(store.vals || {});
  const [chk, setChk] = useState(false);
  const [err, setErr] = useState('');
  const refs = useRef({});
  useEffect(() => { Object.assign(store, { op, a, b, model, vals }); });

  function build() {
    setErr(''); setChk(false);
    const A = parseFloat(a), B = parseFloat(b);
    if (!isFinite(A) || !isFinite(B) || A < 0 || B < 0) return setErr('Ikkala sonni kiriting (musbat son yoki o\'nli kasr).');
    if (String(a).replace('.', '').length > 7 || String(b).replace('.', '').length > 6) return setErr('Sonlar juda uzun: ustunda 7 xonagacha.');
    if (op === 'sub' && B > A) return setErr("Ayirishda birinchi son katta bo'lishi kerak.");
    if (op === 'div' && (!Number.isInteger(A) || !Number.isInteger(B) || B === 0)) return setErr("Bo'lish uchun butun sonlar kiriting (bo'luvchi 0 emas).");
    const s = op === 'add' ? { t: 'add', a: [A, B] } : op === 'sub' ? { t: 'sub', a: A, b: B } : op === 'mul' ? { t: 'mul', a: A, b: B } : { t: 'div', a: A, b: B, dec: A % B ? 2 : 0 };
    const m = M.colworkModel(s); if (!m) return setErr("Bu misolni ustunda ko'rsatib bo'lmadi.");
    // qaysi kataklar beriladi, qaysilari to'ldiriladi
    const firstOp = m.rows.findIndex((r) => r.some((c) => c && /\bop\b/.test(c.cls || '')));
    m.cells = m.rows.map((r, ri) => r.map((c, ci) => {
      if (!c || c.c == null || c.c === '') return { k: 'empty', cls: c ? c.cls || '' : '' };
      const cls = c.cls || '';
      if (/\bop\b/.test(cls)) return { k: 'given', c: c.c, cls };
      if (/\bsm\b/.test(cls)) return { k: 'carry', c: c.c, cls, id: `${ri}-${ci}` };
      const given = op === 'div' ? ri === 0 : ri <= firstOp;
      return given ? { k: 'given', c: c.c, cls } : { k: 'in', c: c.c, cls, id: `${ri}-${ci}`, q: /\bq\b/.test(cls) };
    }));
    setModel(m); setVals({});
    setTimeout(() => { const first = firstInput(m); if (first && refs.current[first]) refs.current[first].focus(); }, 50);
  }
  function inputsOrder(m) {   // natija qatorlari o'ngdan chapga, bo'linma chapdan o'ngga
    const out = [];
    m.cells.forEach((r) => { const ins = r.filter((c) => c.k === 'in'); const q = ins.filter((c) => c.q), o = ins.filter((c) => !c.q); out.push(...q, ...o.reverse()); });
    return out.map((c) => c.id);
  }
  const firstInput = (m) => inputsOrder(m)[0];
  function type(id, v) {
    v = v.replace(/[^0-9]/g, '').slice(-1);
    const nv = Object.assign({}, vals, { [id]: v }); setVals(nv); setChk(false);
    if (v) { const ord = inputsOrder(model), i = ord.indexOf(id); const nx = ord[i + 1]; if (nx && refs.current[nx]) refs.current[nx].focus(); }
  }
  function key(id, e) {
    if (e.key === 'Backspace' && !vals[id]) { const ord = inputsOrder(model), i = ord.indexOf(id), pv = ord[i - 1]; if (pv && refs.current[pv]) { e.preventDefault(); refs.current[pv].focus(); } }
  }
  const all = model ? model.cells.flat().filter((c) => c.k === 'in') : [];
  const filled = all.filter((c) => vals[c.id]).length, right = all.filter((c) => vals[c.id] === c.c).length;
  function reveal() { const nv = {}; all.forEach((c) => (nv[c.id] = c.c)); setVals(nv); setChk(true); }

  return (
    <div class="sp-col">
      <div class="sp-form">
        <input class="sp-num" inputMode="decimal" value={a} onInput={(e) => setA(e.currentTarget.value.replace(/[^0-9.]/g, '').slice(0, 9))} placeholder="Son" aria-label="Birinchi son" />
        <div class="sp-ops" role="radiogroup" aria-label="Amal">{OPS.map(([k, s]) => <button role="radio" aria-checked={op === k} class={op === k ? 'on' : ''} onClick={() => setOp(k)}>{s}</button>)}</div>
        <input class="sp-num" inputMode="decimal" value={b} onInput={(e) => setB(e.currentTarget.value.replace(/[^0-9.]/g, '').slice(0, 9))} placeholder="Son" aria-label="Ikkinchi son" />
        <button class="btn btn-primary sp-go" onClick={build}>Ustunga yozish</button>
      </div>
      {g && !model && <p class="sp-note">Savoldagi misol olindi: {g.a} {OPS.find((o) => o[0] === g.op)[1]} {g.b}</p>}
      {err && <p class="sp-err">{err}</p>}
      {model && (
        <>
          <div class="sp-cw-wrap">
            <div class={'sp-cw' + (op === 'div' ? ' div' : '')} style={`--w:${model.W}`}>
              {model.cells.flat().map((c) => {
                const cls = (c.cls || '').split(/\s+/).filter(Boolean).map((x) => 'c-' + x).join(' ');
                if (c.k === 'in') { const v = vals[c.id] || '', st = chk && v ? (v === c.c ? ' ok' : ' bad') : ''; return <i class={cls + ' inp' + st}><input ref={(el) => (refs.current[c.id] = el)} value={v} inputMode="numeric" maxLength={2} aria-label="Raqam" onInput={(e) => type(c.id, e.currentTarget.value)} onKeyDown={(e) => key(c.id, e)} /></i>; }
                if (c.k === 'carry') return <i class={cls + ' carry'}><input value={vals[c.id] || ''} maxLength={1} inputMode="numeric" aria-label="O'tkazma" onInput={(e) => setVals(Object.assign({}, vals, { [c.id]: e.currentTarget.value.slice(-1) }))} /></i>;
                return <i class={cls}>{c.k === 'given' ? c.c : ''}</i>;
              })}
            </div>
          </div>
          <p class="sp-note">{op === 'div' ? "Bo'linmani o'ng tomonga, ayirish qatorlarini chap tomonga yozing." : "Natijani o'ngdan chapga yozing: kursor o'zi keyingi katakka o'tadi. Tepadagi kichik kataklar — o'tkaziladigan o'nliklar uchun."}</p>
          <div class="sp-acts">
            <button class="btn btn-primary" disabled={!filled} onClick={() => setChk(true)}>Tekshirish</button>
            <button class="btn btn-ghost" onClick={reveal}>Yechimni ko'rsatish</button>
            <button class="btn btn-ghost" onClick={() => { setVals({}); setChk(false); }}>Tozalash</button>
          </div>
          {chk && <p class={'sp-res ' + (right === all.length ? 'ok' : 'bad')}>{right === all.length ? "Hammasi to'g'ri." : `${all.length} katakdan ${right} tasi to'g'ri. Qizil kataklarni qayta tekshiring.`}</p>}
        </>
      )}
    </div>
  );
}

export default function Scratch({ M, it, onClose }) {
  const store = it.scratch || (it.scratch = { draw: {}, col: {} });
  const [tab, setTab] = useState(store.tab || 'draw');
  useEffect(() => { store.tab = tab; }, [tab]);
  return (
    <aside class="sp" aria-label="Qoralama">
      <div class="sp-h">
        <b>Qoralama</b>
        <div class="sp-tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'draw'} class={tab === 'draw' ? 'on' : ''} onClick={() => setTab('draw')}>Chizish</button>
          <button role="tab" aria-selected={tab === 'col'} class={tab === 'col' ? 'on' : ''} onClick={() => setTab('col')}>Ustun</button>
        </div>
        <button class="bb-ib" onClick={onClose} aria-label="Qoralamani yopish"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
      </div>
      <div class="sp-q" dangerouslySetInnerHTML={{ __html: it.sec === 'm' ? M.md(String(it.stem || '').replace(/\\frac/g, '\\dfrac')) : '' }} />
      {tab === 'draw' ? <Draw store={store.draw} /> : <Column M={M} store={store.col} stem={it.stem} />}
    </aside>
  );
}
