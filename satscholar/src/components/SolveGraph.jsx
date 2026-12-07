import { useEffect, useRef, useState } from 'preact/hooks';
import { figItem } from '../lib/fig.js';
import { drawItem } from '../lib/shapes.js';

/* Yechuvchi natijasining grafiklari: koordinata tekisligi (satcalc dvigateli), son o'qi, bar model,
   ustunli diagramma, ikki qatorli son o'qi, geometrik chizma (satfig), statistika, ehtimollik. */
const C = { a: '#5B3DF5', b: '#E5484D', c: '#0F8A55', d: '#E07A12', ink: '#15131F', mute: '#8A86A0', line: '#D5D0E6', soft: '#ECE8FF', y: '#FFC93C', pink: '#FFA8D4' };
const nn = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(+(+v).toPrecision(4)));
// SVG grafiklar konteyner kengligida chiziladi: telefonda yozuvlar maydalashib ketmasin
function useW(ref, def = 600) {
  const [w, setW] = useState(def);
  useEffect(() => { const el = ref.current; if (!el) return; const f = () => setW(Math.max(280, Math.round(el.clientWidth || def))); f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect(); }, []);
  return w;
}
export function Tex({ t, display, cls }) {
  const html = (() => { try { return window.katex ? window.katex.renderToString(String(t || ''), { throwOnError: false, displayMode: !!display, strict: 'ignore' }) : null; } catch (e) { return null; } })();
  return html ? <span class={cls} dangerouslySetInnerHTML={{ __html: html }} /> : <span class={cls}>{t}</span>;
}

function Plot({ g, WDCalc }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el || !WDCalc) return;
    const b = g.bounds || { xmin: -10, xmax: 10, ymin: -7, ymax: 7 };
    const w = el.clientWidth || 360, h = 300;
    const s = Math.max(0.5, Math.min(w / (b.xmax - b.xmin), h / (b.ymax - b.ymin)));
    const exprs = g.exprs.map((e) => ({ src: e.src, col: e.col, join: e.join }));
    (g.points || []).forEach((p) => exprs.push({ src: `(${+p.x.toFixed(6)},${+p.y.toFixed(6)})`, col: C.ink, labels: false }));
    (g.extra || []).forEach((p) => exprs.push({ src: `(${+p.x.toFixed(6)},${+p.y.toFixed(6)})`, col: p.hollow ? C.mute : C.b, labels: false }));
    el.innerHTML = '';
    try { WDCalc.graph(el, { exprs, view: { x: (b.xmin + b.xmax) / 2, y: (b.ymin + b.ymax) / 2, s }, legend: false, height: h }); } catch (e) { el.textContent = 'Grafikni chizib bo\'lmadi'; }
  }, [g]);
  return (
    <div class="sg-plot">
      <div ref={ref} class="sg-canvas" />
      <div class="sg-legend">
        {g.exprs.filter((e) => e.label).map((e) => <span><i style={{ background: e.col }} /><Tex t={e.label} /></span>)}
        {(g.points || []).length > 0 && <span><i class="dot" style={{ background: C.ink, borderColor: C.ink }} />{(g.points || []).map((p) => `${p.label ? p.label + ' ' : ''}(${nn(p.x)}; ${nn(p.y)})`).join(',  ')}</span>}
        {(g.extra || []).filter((p) => p.label).map((p) => <span><i class="dot" style={{ background: p.hollow ? '#fff' : C.b, borderColor: p.hollow ? C.mute : C.b }} />{p.label}: ({nn(p.x)}; {nn(p.y)})</span>)}
      </div>
    </div>
  );
}

function NumLine({ g }) {
  const box = useRef(null); const W = useW(box, 640), H = 96, pad = 36; const marks = g.marks || []; const vals = marks.map((m) => m.v).filter(isFinite);
  let lo = vals.length ? Math.min(...vals) : -5, hi = vals.length ? Math.max(...vals) : 5;
  if (hi - lo < 4) { const c = (hi + lo) / 2; lo = c - 3; hi = c + 3; }
  const span = hi - lo; lo -= span * 0.3; hi += span * 0.3;
  const X = (v) => pad + ((v - lo) / (hi - lo)) * (W - 2 * pad); const y = 44;
  const raw = (hi - lo) / Math.max(4, Math.floor(W / 64)); const p10 = Math.pow(10, Math.floor(Math.log10(raw))); const stepV = [1, 2, 5, 10].map((k) => k * p10).find((k) => k >= raw) || raw;
  const ticks = []; for (let v = Math.ceil(lo / stepV) * stepV; v <= hi + 1e-9; v += stepV) ticks.push(+v.toFixed(10));
  const segs = (g.set || []).map((I) => [Math.max(lo, I.lo === -Infinity ? lo : I.lo), Math.min(hi, I.hi === Infinity ? hi : I.hi), I]);
  return (
    <div ref={box}><svg class="sg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={g.caption}>
      <line x1={pad - 18} x2={W - pad + 18} y1={y} y2={y} stroke={C.ink} stroke-width="1.6" />
      <path d={`M${W - pad + 18} ${y} l-8 -5 v10z`} fill={C.ink} /><path d={`M${pad - 18} ${y} l8 -5 v10z`} fill={C.ink} />
      {ticks.map((t) => <g><line x1={X(t)} x2={X(t)} y1={y - 5} y2={y + 5} stroke={C.mute} stroke-width="1.2" />{!marks.some((m) => Math.abs(X(m.v) - X(t)) < 16) && <text x={X(t)} y={y + 22} text-anchor="middle" class="sg-t mute">{nn(t)}</text>}</g>)}
      {segs.map(([a, b, I]) => (a === b
        ? null
        : <g><line x1={X(a)} x2={X(b)} y1={y} y2={y} stroke={C.a} stroke-width="7" stroke-linecap="butt" opacity=".9" />{I.lo === -Infinity && <path d={`M${X(a) - 12} ${y} l12 -8 v16z`} fill={C.a} />}{I.hi === Infinity && <path d={`M${X(b) + 12} ${y} l-12 -8 v16z`} fill={C.a} />}</g>))}
      {marks.map((m) => <g><circle cx={X(m.v)} cy={y} r="7" fill={m.closed ? C.a : '#fff'} stroke={C.a} stroke-width="2.5" /><text x={X(m.v)} y={y + 26} text-anchor="middle" class="sg-t b">{m.label || nn(m.v)}</text></g>)}
      {g.variable && <text x={W - pad + 10} y={y - 12} class="sg-t i">{g.variable}</text>}
    </svg></div>
  );
}

function BarModel({ g }) {
  const tot = g.total || 1;
  return (
    <div class="sg-bm">
      <div class="sg-bm-bar">
        {g.parts.map((p) => <div class="sg-bm-seg" style={{ width: `${Math.max(2, Math.min(100, (p.v / tot) * 100))}%`, background: p.col }}><Tex t={p.label} /></div>)}
      </div>
      <div class="sg-bm-scale"><span>0</span><span>{nn(tot)} — 100%</span></div>
    </div>
  );
}
function Bars({ g }) {
  const box = useRef(null); const max = Math.max(...g.items.map((i) => Math.abs(i.v)), 1e-9); const W = Math.min(useW(box, 560), 640), H = 220, bw = Math.min(90, (W - 40) / g.items.length - 24);
  return (
    <div ref={box}><svg class="sg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={g.caption || 'Ustunli diagramma'}>
      <line x1="20" x2={W - 20} y1={H - 40} y2={H - 40} stroke={C.line} stroke-width="1.5" />
      {g.items.map((it, i) => { const x = 20 + ((W - 40) / g.items.length) * (i + 0.5) - bw / 2; const h = (Math.abs(it.v) / max) * (H - 80); return <g><rect x={x} y={H - 40 - h} width={bw} height={h} rx="8" fill={it.col || C.a} /><text x={x + bw / 2} y={H - 46 - h} text-anchor="middle" class="sg-t b">{nn(it.v)}</text><text x={x + bw / 2} y={H - 18} text-anchor="middle" class="sg-t">{it.label}</text></g>; })}
    </svg></div>
  );
}
function Hist({ g }) { return <Bars g={{ items: g.bins.map((b) => ({ label: b.label, v: b.v, col: C.a })), caption: g.caption }} />; }
function DNL({ g }) {
  const box = useRef(null); const W = Math.min(useW(box, 620), 700), H = 130, pad = 70; const tm = Math.max(...g.top.vals, 1e-9), bm = Math.max(...g.bottom.vals, 1e-9);
  const single = g.top.vals.length === 1;
  const X = (v, m) => (single ? W / 2 : pad + (v / m) * (W - pad - 30));
  return (
    <div ref={box}><svg class="sg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Ikki qatorli son o'qi">
      <line x1={pad - 10} x2={W - 20} y1="42" y2="42" stroke={C.ink} stroke-width="1.6" /><line x1={pad - 10} x2={W - 20} y1="92" y2="92" stroke={C.ink} stroke-width="1.6" />
      <text x="10" y="47" class="sg-t b">{g.top.label}</text><text x="10" y="97" class="sg-t b">{g.bottom.label}</text>
      {g.top.vals.map((v, i) => { const x = X(v, tm); const xb = X(g.bottom.vals[i], bm); const last = i === g.top.vals.length - 1; return <g><line x1={x} x2={x} y1="34" y2="50" stroke={last ? C.a : C.ink} stroke-width={last ? 3 : 1.6} /><line x1={xb} x2={xb} y1="84" y2="100" stroke={last ? C.a : C.ink} stroke-width={last ? 3 : 1.6} />{last && <line x1={x} x2={xb} y1="54" y2="80" stroke={C.a} stroke-width="1.5" stroke-dasharray="4 4" />}<text x={x} y="24" text-anchor="middle" class={'sg-t' + (last ? ' a' : '')}>{g.top.tex[i]}</text><text x={xb} y="120" text-anchor="middle" class={'sg-t' + (last ? ' a' : '')}>{g.bottom.tex[i]}</text></g>; })}
    </svg></div>
  );
}
function Fig({ g }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const paint = () => {
      const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; if (!r.width) return;
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, r.width, r.height);
      try { const { item } = figItem(g.spec, { x: 16, y: 16, w: r.width - 32, h: r.height - 32 }, { maxK: 60 }); if (item) item.parts.forEach((p) => drawItem(c, p)); } catch (e) { /* chizma chizilmasa, bo'sh qoladi */ }
    };
    paint(); const ro = new ResizeObserver(paint); ro.observe(cv); return () => ro.disconnect();
  }, [g]);
  return <div class="sg-fig grid-paper"><canvas ref={ref} aria-label={g.caption || 'Chizma'} role="img" /></div>;
}
function Stats({ g }) {
  const box = useRef(null); const W = Math.min(useW(box, 620), 760), H = 200, pad = 30; const vals = g.values; let lo = Math.min(...vals, g.added ?? Infinity), hi = Math.max(...vals, g.added ?? -Infinity); if (hi === lo) { lo -= 1; hi += 1; }
  const sp = hi - lo; lo -= sp * 0.06; hi += sp * 0.06; const X = (v) => pad + ((v - lo) / (hi - lo)) * (W - 2 * pad);
  const stack = new Map(); const dots = vals.map((v) => { const k = Math.round(v * 1e6); const n = stack.get(k) || 0; stack.set(k, n + 1); return [v, n]; });
  const outl = new Set(g.outliers || []); const inl = vals.filter((v) => !outl.has(v)); const wl = Math.min(...inl), wh = Math.max(...inl); const by = 150;
  return (
    <div ref={box}><svg class="sg-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={g.caption}>
      <line x1={pad} x2={W - pad} y1="96" y2="96" stroke={C.line} stroke-width="1.5" />
      {dots.map(([v, n]) => <circle cx={X(v)} cy={88 - n * 13} r="5.5" fill={C.a} />)}
      {g.added != null && <circle cx={X(g.added)} cy="88" r="6" fill="#fff" stroke={C.b} stroke-width="2.5" />}
      <path d={`M${X(g.mean)} 104 l-6 10 h12z`} fill={C.d} /><text x={X(g.mean)} y="128" text-anchor="middle" class="sg-t" fill={C.d}>o'rtacha</text>
      <line x1={X(wl)} x2={X(g.q1)} y1={by} y2={by} stroke={C.ink} stroke-width="1.6" /><line x1={X(g.q3)} x2={X(wh)} y1={by} y2={by} stroke={C.ink} stroke-width="1.6" />
      <line x1={X(wl)} x2={X(wl)} y1={by - 9} y2={by + 9} stroke={C.ink} stroke-width="1.6" /><line x1={X(wh)} x2={X(wh)} y1={by - 9} y2={by + 9} stroke={C.ink} stroke-width="1.6" />
      <rect x={X(g.q1)} y={by - 16} width={Math.max(2, X(g.q3) - X(g.q1))} height="32" rx="5" fill={C.soft} stroke={C.a} stroke-width="1.8" />
      <line x1={X(g.med)} x2={X(g.med)} y1={by - 16} y2={by + 16} stroke={C.a} stroke-width="3" />
      {(g.outliers || []).map((v) => <circle cx={X(v)} cy={by} r="5" fill="#fff" stroke={C.b} stroke-width="2" />)}
      {[['min', wl], ['Q₁', g.q1], ['median', g.med], ['Q₃', g.q3], ['max', wh]].map(([l, v], i) => <text x={X(v)} y={by + 34 + (i % 2) * 12} text-anchor="middle" class="sg-t mute">{l} {nn(v)}</text>)}
    </svg></div>
  );
}
function Grid({ g }) { const n = Math.max(1, Math.min(200, g.total)); return <div class="sg-grid" style={{ gridTemplateColumns: `repeat(${Math.min(n, n > 40 ? 20 : 10)}, 1fr)` }}>{Array.from({ length: n }, (_, i) => <i class={i < g.fill ? 'on' : ''} />)}</div>; }
function Mosaic({ g }) {
  return (
    <div class="sg-mos">
      {g.rows.map((r, i) => { const tot = g.M[i][0] + g.M[i][1] || 1; return <div class="sg-mos-r"><b>{r}</b><div class="sg-mos-bar"><span style={{ width: `${(g.M[i][0] / tot) * 100}%`, background: C.a }}>{g.cols[0]} {Math.round((g.M[i][0] / tot) * 100)}%</span><span style={{ width: `${(g.M[i][1] / tot) * 100}%`, background: C.pink, color: C.ink }}>{g.cols[1]} {Math.round((g.M[i][1] / tot) * 100)}%</span></div></div>; })}
    </div>
  );
}
function Slots({ g }) { return <div class="sg-slots">{g.slots.map((v, i) => <><span>{v}</span>{i < g.slots.length - 1 && <em>×</em>}</>)}</div>; }

export default function SolveGraph({ g, WDCalc }) {
  if (!g) return null;
  const body = g.kind === 'plot' ? <Plot g={g} WDCalc={WDCalc} /> : g.kind === 'numline' ? <NumLine g={g} /> : g.kind === 'barmodel' ? <BarModel g={g} /> : g.kind === 'bars' ? <Bars g={g} /> : g.kind === 'hist' ? <Hist g={g} />
    : g.kind === 'dnl' ? <DNL g={g} /> : g.kind === 'fig' ? <Fig g={g} /> : g.kind === 'stats' ? <Stats g={g} /> : g.kind === 'grid' ? <Grid g={g} /> : g.kind === 'mosaic' ? <Mosaic g={g} /> : g.kind === 'slots' ? <Slots g={g} />
    : g.kind === 'terms' ? <div class="sg-terms"><Tex t={g.tex} display /></div> : null;
  return <figure class="sg">{body}{g.caption && <figcaption>{g.caption}</figcaption>}</figure>;
}
