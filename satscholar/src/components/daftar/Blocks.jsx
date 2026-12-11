import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { richText } from '../../lib/mdtext.js';
import { bid } from '../../lib/notes.js';
import Surface3D from './Surface3D.jsx';

/* Daftar bloklari. Har bir blok ikki holatda: ko'rish (View) va tahrirlash (Edit).
   text  — matn: # sarlavha, > eslatma, ro'yxat, **qalin**, $formula$, $$alohida formula$$
   tex   — katta formula (MathLive bilan vizual yoziladi) + izoh
   graph — 2D grafik (to'liq grafik kalkulyator bilan tahrirlanadi)
   surf  — 3D sirt z = f(x, y)
   table — jadval (kataklarda $formula$ bo'lishi mumkin)
   draw  — qo'lda chizma (qalam, rang, katak fon)
   prob  — masala: savol, variantlar, javob va yechim (javob yashirin — o'zingizni sinash uchun) */

export const KINDS = [
  { t: 'text', l: 'Matn', d: 'Sarlavha, izoh, formula' },
  { t: 'tex', l: 'Formula', d: 'Katta formula, vizual yoziladi' },
  { t: 'graph', l: '2D grafik', d: 'Funksiya, nuqta, tengsizlik' },
  { t: 'surf', l: '3D sirt', d: 'z = f(x, y)' },
  { t: 'table', l: 'Jadval', d: 'Qiymatlar, formulalar' },
  { t: 'draw', l: 'Chizma', d: 'Qo\'lda chizish' },
  { t: 'prob', l: 'Masala', d: 'Savol, javob, yechim' },
];
export function newBlock(t) {
  const id = bid();
  if (t === 'tex') return { id, t, tex: '', cap: '' };
  if (t === 'graph') return { id, t, exprs: ['y=x^2'], view: null };
  if (t === 'surf') return { id, t, expr: 'e^(-(x^2+y^2))', xr: [-2, 2], yr: [-2, 2] };
  if (t === 'table') return { id, t, head: ['$x$', '$y$'], rows: [['', ''], ['', '']] };
  if (t === 'draw') return { id, t, paths: [], grid: true, h: 300 };
  if (t === 'prob') return { id, t, q: '', opts: [], ans: '', sol: '' };
  return { id, t: 'text', md: '' };
}

/* ───────── matn ───────── */
export function noteHtml(M, src) {
  const lines = String(src || '').replace(/\r/g, '').split('\n'), out = []; let buf = [];
  const flush = () => { if (buf.length) { out.push(richText(M, buf.join('\n'))); buf = []; } };
  for (const l of lines) {
    const h = l.match(/^(#{1,3})\s+(.*)$/), tip = l.match(/^>\s?(.*)$/);
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) { flush(); out.push('<hr class="nb-hr">'); }
    else if (h) { flush(); out.push(`<h${h[1].length + 2} class="nb-h">${M.md(h[2])}</h${h[1].length + 2}>`); }
    else if (tip) { flush(); out.push(`<div class="nb-tip">${M.md(tip[1])}</div>`); }
    else buf.push(l);
  }
  flush();
  return out.join('');
}
const SNIP = [['$ $', '$$', 1], ['$$ $$', '\n$$\n\n$$\n', 4], ['a/b', '\\frac{}{}', 6], ['√', '\\sqrt{}', 6], ['xⁿ', '^{}', 2], ['xₙ', '_{}', 2], ['π', '\\pi ', 4], ['≤', '\\le ', 4], ['≥', '\\ge ', 4], ['≠', '\\ne ', 4], ['°', '^\\circ', 6], ['∠', '\\angle ', 7], ['×', '\\cdot ', 6], ['∞', '\\infty ', 7], ['Σ', '\\sum_{}^{}', 6], ['∫', '\\int_{}^{}', 6], ['# Sarlavha', '# ', 2], ['> Eslatma', '> ', 2]];
export function Snips({ target, set, list = SNIP }) {
  return (
    <div class="nb-snip" role="group" aria-label="Formula belgilari">
      {list.map(([l, ins, c]) => (
        <button type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => {
          const el = target.current; if (!el) return;
          const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a, v = el.value;
          set(v.slice(0, a) + ins + v.slice(b));
          requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + c, a + c); });
        }}>{l}</button>))}
    </div>
  );
}
function TextEdit({ M, b, set }) {
  const ref = useRef(null);
  return (
    <div class="nb-te">
      <Snips target={ref} set={(md) => set({ md })} />
      <textarea ref={ref} class="nb-ta" rows={Math.min(14, Math.max(4, (b.md || '').split('\n').length + 1))} value={b.md} placeholder={'# Sarlavha\nMatn va formula: $a^2 + b^2 = c^2$\n> Eslatma: muhim narsa'} onInput={(e) => set({ md: e.currentTarget.value })} />
      {b.md && <div class="nb-pv rt" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.md) }} />}
    </div>
  );
}

/* ───────── katta formula (MathLive) ───────── */
function TexView({ M, b }) {
  return (
    <figure class="nb-tex">
      <div class="nb-tex-f" dangerouslySetInnerHTML={{ __html: b.tex ? M.tx(b.tex, true) : '' }} />
      {b.cap && <figcaption dangerouslySetInnerHTML={{ __html: M.md(b.cap) }} />}
    </figure>
  );
}
function TexEdit({ M, b, set, WDCalc }) {
  const box = useRef(null), [ok, setOk] = useState(false), [raw, setRaw] = useState(false);
  useEffect(() => {
    let mf = null, alive = true;
    WDCalc.loadMathLive().then(() => {
      if (!alive || !box.current) return;
      mf = document.createElement('math-field');
      mf.setAttribute('math-virtual-keyboard-policy', 'auto');
      mf.value = b.tex || '';
      mf.addEventListener('input', () => set({ tex: mf.value }));
      box.current.appendChild(mf); setOk(true);
    }, () => setRaw(true));
    return () => { alive = false; if (mf) mf.remove(); };
  }, [raw]);
  return (
    <div class="nb-texe">
      {!raw && <div ref={box} class="nb-mf" aria-label="Formula">{!ok && <span class="muted">Formula muharriri yuklanmoqda…</span>}</div>}
      {raw && <textarea class="nb-ta mono" rows={3} value={b.tex} onInput={(e) => set({ tex: e.currentTarget.value })} placeholder="a^2+b^2=c^2" />}
      <button type="button" class="nb-link" onClick={() => setRaw((v) => !v)}>{raw ? 'Vizual muharrir' : 'LaTeX ko\'rinishida yozish'}</button>
      {raw && b.tex && <div class="nb-pv" dangerouslySetInnerHTML={{ __html: M.tx(b.tex, true) }} />}
      <label class="nb-lab" for={'cap' + b.id}>Izoh (ixtiyoriy)</label>
      <input id={'cap' + b.id} class="nb-in" value={b.cap} onInput={(e) => set({ cap: e.currentTarget.value })} placeholder="Masalan: Pifagor teoremasi — faqat to'g'ri burchakli uchburchakda" />
    </div>
  );
}

/* ───────── 2D grafik ───────── */
function GraphView({ b, WDCalc }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.innerHTML = '';
    try { WDCalc.graph(el, { exprs: (b.exprs || []).filter((e) => (typeof e === 'string' ? e.trim() : e)), view: b.view || { x: 0, y: 0, s: 26 }, height: 300 }); }
    catch (e) { el.textContent = 'Grafikni chizib bo\'lmadi: ' + e.message; }
  }, [JSON.stringify(b.exprs), JSON.stringify(b.view)]);
  return <div ref={ref} class="nb-graph" />;
}
function GraphEdit({ b, set, WDCalc }) {
  const ref = useRef(null), api = useRef(null), last = useRef(JSON.stringify([b.exprs, b.view]));
  useEffect(() => {
    const el = ref.current; if (!el) return;
    api.current = WDCalc.mount(el, { exprs: b.exprs && b.exprs.length ? b.exprs : [''], view: b.view || undefined });
    const pull = () => {
      const A = api.current; if (!A) return;
      const exprs = A.rows.map((r) => (r.table ? { table: r.table } : r.src)).filter((e) => (typeof e === 'string' ? e.trim() : true));
      const v = A.plot && A.plot.view ? { x: +A.plot.view.x.toFixed(4), y: +A.plot.view.y.toFixed(4), s: +A.plot.view.s.toFixed(4) } : b.view;
      const j = JSON.stringify([exprs, v]);
      if (j !== last.current) { last.current = j; set({ exprs, view: v }); }   // faqat o'zgarganda saqlanadi
    };
    const t = setInterval(pull, 800);
    return () => { clearInterval(t); pull(); try { api.current.destroy(); } catch (e) {} };
  }, []);
  return <div ref={ref} class="nb-calc" />;
}

/* ───────── 3D ───────── */
function SurfView({ b, WDCalc, canvasRef }) {
  const [err, f] = useMemo(() => { try { return [null, WDCalc.fxy(b.expr)]; } catch (e) { return [e.message, null]; } }, [b.expr]);
  return err ? <p class="nb-err">3D: {err}</p> : <Surface3D f={f} xr={b.xr} yr={b.yr} label={'z = ' + String(b.expr || '').replace(/^\s*z\s*=\s*/, '')} canvasRef={canvasRef} />;
}
const SURF_EX = [['e^(-(x^2+y^2))', 'Gauss qalpoq'], ['x^2-y^2', 'Egar'], ['sin(x)cos(y)', 'To\'lqin'], ['x^2+y^2', 'Paraboloid'], ['sin(sqrt(x^2+y^2))', 'Suv to\'lqini'], ['x*y', 'Giperbolik']];
function SurfEdit({ b, set, WDCalc }) {
  const num = (v, d) => { const x = parseFloat(String(v).replace(',', '.')); return Number.isFinite(x) ? x : d; };
  return (
    <div class="nb-se">
      <label class="nb-lab" for={'sx' + b.id}>z = </label>
      <input id={'sx' + b.id} class="nb-in mono" value={b.expr} onInput={(e) => set({ expr: e.currentTarget.value })} placeholder="e^(-(x^2+y^2))" autoCapitalize="off" spellcheck={false} />
      <div class="nb-chips">{SURF_EX.map(([e, l]) => <button type="button" class="nb-chip" onClick={() => set({ expr: e })}>{l}</button>)}</div>
      <div class="nb-rng">
        <label>x: <input inputMode="decimal" value={b.xr[0]} onChange={(e) => set({ xr: [num(e.currentTarget.value, -2), b.xr[1]] })} aria-label="x boshlanishi" /> … <input inputMode="decimal" value={b.xr[1]} onChange={(e) => set({ xr: [b.xr[0], num(e.currentTarget.value, 2)] })} aria-label="x oxiri" /></label>
        <label>y: <input inputMode="decimal" value={b.yr[0]} onChange={(e) => set({ yr: [num(e.currentTarget.value, -2), b.yr[1]] })} aria-label="y boshlanishi" /> … <input inputMode="decimal" value={b.yr[1]} onChange={(e) => set({ yr: [b.yr[0], num(e.currentTarget.value, 2)] })} aria-label="y oxiri" /></label>
      </div>
      <SurfView b={b} WDCalc={WDCalc} />
    </div>
  );
}

/* ───────── jadval ───────── */
function TableView({ M, b }) {
  const cell = (s) => ({ __html: M.md(String(s || '')) });
  return (
    <div class="nb-tbl-w"><table class="nb-tbl">
      {b.head && b.head.some((h) => h) && <thead><tr>{b.head.map((h) => <th dangerouslySetInnerHTML={cell(h)} />)}</tr></thead>}
      <tbody>{(b.rows || []).map((r) => <tr>{r.map((c) => <td dangerouslySetInnerHTML={cell(c)} />)}</tr>)}</tbody>
    </table></div>
  );
}
function TableEdit({ M, b, set }) {
  const cols = Math.max(1, b.head.length);
  const setCell = (ri, ci, v) => set({ rows: b.rows.map((r, i) => (i === ri ? r.map((c, j) => (j === ci ? v : c)) : r)) });
  return (
    <div class="nb-tbe">
      <div class="nb-tbl-w"><table class="nb-tbl edit">
        <thead><tr>{b.head.map((h, ci) => <th><input value={h} aria-label={`${ci + 1}-ustun sarlavhasi`} onInput={(e) => set({ head: b.head.map((x, j) => (j === ci ? e.currentTarget.value : x)) })} /></th>)}</tr></thead>
        <tbody>{b.rows.map((r, ri) => <tr>{r.map((c, ci) => <td><input value={c} aria-label={`${ri + 1}-qator, ${ci + 1}-ustun`} onInput={(e) => setCell(ri, ci, e.currentTarget.value)} /></td>)}</tr>)}</tbody>
      </table></div>
      <div class="nb-tb-b">
        <button type="button" class="nb-chip" onClick={() => set({ rows: [...b.rows, Array(cols).fill('')] })}>+ Qator</button>
        <button type="button" class="nb-chip" onClick={() => set({ head: [...b.head, ''], rows: b.rows.map((r) => [...r, '']) })} disabled={cols >= 8}>+ Ustun</button>
        <button type="button" class="nb-chip" onClick={() => set({ rows: b.rows.slice(0, -1) })} disabled={b.rows.length <= 1}>− Qator</button>
        <button type="button" class="nb-chip" onClick={() => set({ head: b.head.slice(0, -1), rows: b.rows.map((r) => r.slice(0, -1)) })} disabled={cols <= 1}>− Ustun</button>
      </div>
      <p class="nb-hint">Katakda formula: <code>$x^2$</code>. Ko'rinishi:</p>
      <TableView M={M} b={b} />
    </div>
  );
}

/* ───────── qo'lda chizma ───────── */
const INKS = ['#15131F', '#5B3DF5', '#E5484D', '#0F8A55', '#E07A12'];
const VBW = 800;   // chizma koordinatalari doim 800 kenglikda saqlanadi — har qanday ekranda bir xil chiqadi
function DrawView({ b }) {
  const H = b.h || 300;
  return (
    <svg class="nb-draw" viewBox={`0 0 ${VBW} ${H}`} role="img" aria-label="Qo'lda chizma">
      {b.grid && <Grid h={H} />}
      {(b.paths || []).map((p) => <path d={p.d} fill="none" stroke={p.c} stroke-width={p.w} stroke-linecap="round" stroke-linejoin="round" />)}
    </svg>
  );
}
function Grid({ h }) {
  const L = []; for (let x = 0; x <= VBW; x += 25) L.push(<line x1={x} y1="0" x2={x} y2={h} stroke={x % 100 ? '#EEEAF8' : '#DED8F2'} stroke-width="1" />);
  for (let y = 0; y <= h; y += 25) L.push(<line x1="0" y1={y} x2={VBW} y2={y} stroke={y % 100 ? '#EEEAF8' : '#DED8F2'} stroke-width="1" />);
  return <g>{L}</g>;
}
function DrawEdit({ b, set }) {
  const svg = useRef(null), cur = useRef(null), [ink, setInk] = useState(INKS[0]), [wd, setWd] = useState(3), [live, setLive] = useState('');
  const H = b.h || 300;
  const pt = (e) => { const r = svg.current.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * VBW, ((e.clientY - r.top) / r.height) * H]; };
  const down = (e) => { e.preventDefault(); svg.current.setPointerCapture(e.pointerId); cur.current = [pt(e)]; setLive(''); };
  const move = (e) => { if (!cur.current) return; const p = pt(e), l = cur.current[cur.current.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.5) return; cur.current.push(p); setLive(toD(cur.current)); };
  const up = () => { const c = cur.current; cur.current = null; setLive(''); if (!c) return; if (c.length === 1) c.push([c[0][0] + 0.1, c[0][1]]); set({ paths: [...(b.paths || []), { d: toD(c), c: ink, w: wd }] }); };
  return (
    <div class="nb-de">
      <div class="nb-dtools">
        {INKS.map((c) => <button type="button" class={'nb-ink' + (c === ink ? ' on' : '')} style={{ background: c }} onClick={() => setInk(c)} aria-label="Rang" aria-pressed={c === ink} />)}
        <span class="nb-sep" />
        {[2, 3, 6].map((w) => <button type="button" class={'nb-wd' + (w === wd ? ' on' : '')} onClick={() => setWd(w)} aria-label={`Qalinlik ${w}`} aria-pressed={w === wd}><i style={{ height: w + 'px' }} /></button>)}
        <span class="nb-sep" />
        <button type="button" class="nb-chip" onClick={() => set({ paths: (b.paths || []).slice(0, -1) })} disabled={!(b.paths || []).length}>Orqaga</button>
        <button type="button" class="nb-chip" onClick={() => set({ grid: !b.grid })}>{b.grid ? 'Katak: bor' : 'Katak: yo\'q'}</button>
        <button type="button" class="nb-chip" onClick={() => set({ h: H >= 600 ? 300 : H + 150 })}>Balandlik</button>
        <button type="button" class="nb-chip" onClick={() => set({ paths: [] })} disabled={!(b.paths || []).length}>Tozalash</button>
      </div>
      <svg ref={svg} class="nb-draw edit" viewBox={`0 0 ${VBW} ${H}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label="Chizish maydoni">
        {b.grid && <Grid h={H} />}
        {(b.paths || []).map((p) => <path d={p.d} fill="none" stroke={p.c} stroke-width={p.w} stroke-linecap="round" stroke-linejoin="round" />)}
        {live && <path d={live} fill="none" stroke={ink} stroke-width={wd} stroke-linecap="round" stroke-linejoin="round" />}
      </svg>
    </div>
  );
}
function toD(P) {
  if (P.length < 3) return 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  // silliqlash: nuqtalar orasidan kvadratik egri
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 1; i < P.length - 1; i++) { const mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2; d += ` Q${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }
  const l = P[P.length - 1]; return d + ` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
}

/* ───────── masala ───────── */
const L = 'ABCDE';
function ProbView({ M, b }) {
  const [open, setOpen] = useState(false), [pick, setPick] = useState(null);
  const ai = b.opts && b.opts.length ? L.indexOf(String(b.ans || '').trim().toUpperCase()) : -1;
  return (
    <div class="nb-prob">
      <div class="nb-pq rt" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.q) }} />
      {b.opts && b.opts.length > 0 && <ol class="nb-po">{b.opts.map((o, i) => (
        <li><button type="button" class={(pick === i ? 'on' : '') + (open && i === ai ? ' ok' : '') + (open && pick === i && i !== ai ? ' bad' : '')} onClick={() => setPick(i)} aria-pressed={pick === i}>
          <b>{L[i]}</b><span dangerouslySetInnerHTML={{ __html: M.md(o) }} /></button></li>))}</ol>}
      {(b.ans || b.sol) && (open
        ? <div class="nb-psol">{b.ans && <p><b>Javob:</b> <span dangerouslySetInnerHTML={{ __html: M.md(String(b.ans)) }} /></p>}{b.sol && <div class="rt" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.sol) }} />}
          <button type="button" class="nb-link" onClick={() => setOpen(false)}>Yashirish</button></div>
        : <button type="button" class="nb-reveal" onClick={() => setOpen(true)}>{pick != null ? 'Tekshirish va yechim' : 'Javob va yechimni ko\'rish'}</button>)}
    </div>
  );
}
function ProbEdit({ M, b, set }) {
  const qr = useRef(null), sr = useRef(null);
  return (
    <div class="nb-pe">
      <label class="nb-lab">Savol</label>
      <Snips target={qr} set={(q) => set({ q })} />
      <textarea ref={qr} class="nb-ta" rows={4} value={b.q} onInput={(e) => set({ q: e.currentTarget.value })} />
      <label class="nb-lab" for={'po' + b.id}>Variantlar — har biri alohida qatorda (bo'lmasa bo'sh qoldiring)</label>
      <textarea id={'po' + b.id} class="nb-ta" rows={3} value={(b.opts || []).join('\n')} onInput={(e) => set({ opts: e.currentTarget.value.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 5) })} />
      <label class="nb-lab" for={'pa' + b.id}>Javob {b.opts && b.opts.length ? '(harf: A, B, C…)' : ''}</label>
      <input id={'pa' + b.id} class="nb-in" value={b.ans} onInput={(e) => set({ ans: e.currentTarget.value })} />
      <label class="nb-lab">Yechim</label>
      <Snips target={sr} set={(sol) => set({ sol })} />
      <textarea ref={sr} class="nb-ta" rows={5} value={b.sol} onInput={(e) => set({ sol: e.currentTarget.value })} />
      {b.q && <><p class="nb-hint">Ko'rinishi:</p><ProbView M={M} b={b} /></>}
    </div>
  );
}

/* ───────── umumiy ───────── */
export function BlockView({ M, WDCalc, b }) {
  if (b.t === 'tex') return <TexView M={M} b={b} />;
  if (b.t === 'graph') return <GraphView b={b} WDCalc={WDCalc} />;
  if (b.t === 'surf') return <SurfView b={b} WDCalc={WDCalc} />;
  if (b.t === 'table') return <TableView M={M} b={b} />;
  if (b.t === 'draw') return <DrawView b={b} />;
  if (b.t === 'prob') return <ProbView M={M} b={b} />;
  return b.md ? <div class="rt nb-text" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.md) }} /> : null;
}
// set(patch) — faqat o'zgargan maydonlar; yozuv eng so'nggi holatga qo'shib saqlaydi (eskirgan nusxa ustidan yozilmasin)
export function BlockEdit({ M, WDCalc, b, set }) {
  const up = (patch) => set(patch);
  if (b.t === 'tex') return <TexEdit M={M} b={b} set={up} WDCalc={WDCalc} />;
  if (b.t === 'graph') return <GraphEdit b={b} set={up} WDCalc={WDCalc} />;
  if (b.t === 'surf') return <SurfEdit b={b} set={up} WDCalc={WDCalc} />;
  if (b.t === 'table') return <TableEdit M={M} b={b} set={up} />;
  if (b.t === 'draw') return <DrawEdit b={b} set={up} />;
  if (b.t === 'prob') return <ProbEdit M={M} b={b} set={up} />;
  return <TextEdit M={M} b={b} set={up} />;
}
// Qidiruv uchun blokdan matn
export function blockText(b) {
  if (b.t === 'text') return b.md || '';
  if (b.t === 'tex') return `${b.tex || ''} ${b.cap || ''}`;
  if (b.t === 'graph') return (b.exprs || []).filter((e) => typeof e === 'string').join(' ');
  if (b.t === 'surf') return 'z=' + (b.expr || '') + ' 3d sirt';
  if (b.t === 'table') return [...(b.head || []), ...(b.rows || []).flat()].join(' ');
  if (b.t === 'prob') return `${b.q || ''} ${(b.opts || []).join(' ')} ${b.sol || ''}`;
  return '';
}
