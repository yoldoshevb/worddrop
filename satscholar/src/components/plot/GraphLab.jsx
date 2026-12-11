import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { classify, compile, numTex, toCalcPlain, freeVars } from '../../lib/mathx.js';
// 3D dvigatel (three.js) faqat kerak bo'lganda yuklanadi — Daftar tez ochilsin
export const COLORS = ['#5B3DF5', '#E5484D', '#0F8A55', '#E07A12', '#0891B2', '#C026D3', '#15131F'];
let p3P = null;
function Lazy3D(props) {
  const [C, setC] = useState(null);
  useEffect(() => { (p3P ||= import('./Plot3D.jsx')).then((m) => setC(() => m.default)); }, []);
  return C ? <C {...props} /> : <div class="p3" style={{ height: props.height + 'px' }}><p class="gl-empty">3D sahna tayyorlanmoqda…</p></div>;
}

/* Grafik laboratoriyasi: ifodalar ro'yxati (har biri MathLive — yozilayotganda ham LaTeX) + ko'rinish.
   Har qator turi avtomatik aniqlanadi; birorta 3D qator bo'lsa — 3D sahna, aks holda 2D (WDCalc).
   Notanish harflar avtomatik parametr bo'ladi va slayder chiqadi. rows: [{ id, tex, color, off }], params: {a: 1}. */

const KIND = {
  surface: '3D sirt', implicit3: 'Oshkormas sirt', psurf: 'Parametrik sirt', curve3: 'Fazoviy egri', sph: 'Sferik', cyl: 'Silindrik',
  point3: '3D nuqta', point2: 'Nuqta', graph2: '2D grafik', param: 'Parametr', func: 'Funksiya', value: 'Qiymat', empty: '',
};
export const EXAMPLES = [
  { t: 'z=e^{-\\left(x^2+y^2\\right)}', l: 'Gauss qalpog\'i' },
  { t: 'x^2+y^2+z^2=4', l: 'Sfera' },
  { t: '\\left(\\left(2+\\cos v\\right)\\cos u,\\left(2+\\cos v\\right)\\sin u,\\sin v\\right)', l: 'Tor' },
  { t: '\\left(\\cos t,\\sin t,\\frac{t}{6}\\right)', l: 'Spiral' },
  { t: 'z=x^2-y^2', l: 'Egar' },
  { t: 'x^2+y^2-z^2=1', l: 'Giperboloid' },
  { t: 'z=\\sin\\left(\\sqrt{x^2+y^2}\\right)', l: 'To\'lqin' },
  { t: '\\rho=1+\\frac{1}{4}\\sin\\left(5\\theta\\right)\\sin\\left(4\\varphi\\right)', l: 'Sferik' },
  { t: '\\left(\\left(1+\\frac{v}{2}\\cos\\frac{u}{2}\\right)\\cos u,\\left(1+\\frac{v}{2}\\cos\\frac{u}{2}\\right)\\sin u,\\frac{v}{2}\\sin\\frac{u}{2}\\right)', l: 'Möbius', ur: [0, 6.2832], vr: [-1, 1] },
  { t: 'z=a\\sin\\left(x\\right)\\cos\\left(y\\right)', l: 'Parametrli' },
  { t: 'y=\\sin\\left(x\\right)', l: '2D sinus' },
  { t: 'x^2+y^2\\le9', l: '2D doira' },
];

let mlP = null;
const loadML = (WDCalc) => (mlP ||= WDCalc.loadMathLive());

export function MathField({ WDCalc, value, onInput, placeholder, label, autoFocus, onEnter, cls }) {
  const box = useRef(null), mf = useRef(null), [ok, setOk] = useState(false);
  const cb = useRef({}); cb.current = { onInput, onEnter };      // eng so'nggi ishlovchilar (eskirgan holat yozilmasin)
  useEffect(() => {
    let alive = true;
    loadML(WDCalc).then(() => {
      if (!alive || !box.current) return;
      const f = document.createElement('math-field');
      f.setAttribute('math-virtual-keyboard-policy', 'auto');
      if (label) f.setAttribute('aria-label', label);
      if (placeholder) f.setAttribute('placeholder', placeholder);
      f.value = value || '';
      f.addEventListener('input', () => cb.current.onInput(f.value));
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && cb.current.onEnter) { e.preventDefault(); cb.current.onEnter(); } });
      box.current.appendChild(f); mf.current = f; setOk(true);
      if (autoFocus) setTimeout(() => f.focus(), 30);
    }, () => {});
    return () => { alive = false; if (mf.current) mf.current.remove(); };
  }, []);
  // tashqaridan o'zgargan qiymat (masalan namuna bosilganda)
  useEffect(() => { const f = mf.current; if (f && f.value !== value) f.value = value || ''; }, [value]);
  return <div ref={box} class={'mx-field ' + (cls || '')}>{!ok && <span class="mx-wait" />}</div>;
}

// Qatorlardan: tur, parametrlar, funksiyalar
export function analyse(rows, params0) {
  const funcRows = rows.map((r) => ({ r, c: classify(r.tex) })).filter((x) => x.c.kind === 'func');
  const funcNames = new Set(funcRows.map((x) => x.c.name));
  const cls = rows.map((r) => ({ ...r, c: classify(r.tex, { funcNames }) }));
  const params = {}, explicit = new Set();
  // aniq berilgan parametrlar (a = 2) — tartib bilan hisoblanadi
  cls.forEach((x) => { if (x.c.kind === 'param') { explicit.add(x.c.name); try { const v = compile(x.c.ast, [], { params })([]); params[x.c.name] = Number.isFinite(v) ? v : 1; } catch (e) { params[x.c.name] = 1; } } });
  const auto = [];
  cls.forEach((x) => (x.c.unknown || []).forEach((u) => { if (!explicit.has(u) && !funcNames.has(u) && !auto.includes(u)) auto.push(u); }));
  cls.forEach((x) => { if (x.c.kind === 'func' || x.c.kind === 'param') freeVars(x.c.ast).forEach((u) => { if (!explicit.has(u) && !funcNames.has(u) && !x.c.args?.includes(u) && !'xyztuvrθφρe'.includes(u) && !auto.includes(u)) auto.push(u); }); });
  auto.forEach((u) => { params[u] = params0 && u in params0 ? params0[u] : 1; });
  const funcs = {};
  funcRows.forEach((x) => { const f = compile(x.c.ast, x.c.args, { params, funcs }); funcs[x.c.name] = (...a) => f(a); });
  return { cls, params, auto, funcs };
}

export default function GraphLab({ M, WDCalc, rows, setRows, params0, setParams, L0, setL, height = 520, compact }) {
  const [L, setLl] = useState(L0 || 3);
  const view2 = useRef(null), canvas = useRef(null);
  const A = useMemo(() => analyse(rows, params0), [rows, params0]);
  const items3 = A.cls.filter((x) => !x.off && x.c.dim === 3).map((x, i) => ({ ...x.c, color: x.color || COLORS[i % COLORS.length], ur: x.ur, vr: x.vr, tr: x.tr }));
  const has3 = items3.length > 0;
  const has2 = A.cls.some((x) => !x.off && (x.c.kind === 'graph2' || x.c.kind === 'point2'));
  const mode = has3 ? '3d' : '2d';

  const upd = (id, patch) => setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const add = (tex = '', extra = {}) => setRows([...rows, { id: Math.random().toString(36).slice(2, 9), tex, color: COLORS[rows.length % COLORS.length], ...extra }]);
  const del = (id) => setRows(rows.filter((r) => r.id !== id));
  const setP = (k, v) => {
    // aniq parametr qatori bo'lsa — qatorni yangilaymiz, aks holda avtomatik parametr qiymati
    const row = A.cls.find((x) => x.c.kind === 'param' && x.c.name === k);
    if (row) upd(row.id, { tex: `${k}=${+v.toFixed(3)}` }); else setParams({ ...(params0 || {}), [k]: v });
  };

  // 2D: WDCalc dvigateli (oshkormas egri, tengsizlik, qutb, parametrik — hammasi)
  useEffect(() => {
    if (mode !== '2d') return;
    const el = view2.current; if (!el) return;
    const exprs = [];
    Object.entries(A.params).forEach(([k, v]) => exprs.push({ src: `${k}=${v}`, hide: true }));
    A.cls.forEach((x, i) => {
      if (x.off || !x.tex || x.c.kind === 'param' || x.c.kind === 'value') return;
      if (x.c.kind === 'func' || x.c.kind === 'graph2' || x.c.kind === 'point2') exprs.push({ src: toCalcPlain(x.tex), col: x.color || COLORS[i % COLORS.length], label: x.tex });
    });
    el.innerHTML = '';
    try { WDCalc.graph(el, { exprs, view: { x: 0, y: 0, s: Math.max(8, (el.clientWidth || 600) / (2 * L * 1.6)) }, height, legend: false }); } catch (e) { /* qator xato bo'lsa ham boshqalari chiziladi */ }
  }, [mode, A, L, height]);

  const chL = (v) => { setLl(v); setL && setL(v); };
  const sliders = [...Object.keys(A.params)];

  return (
    <div class={'gl' + (compact ? ' compact' : '')}>
      <div class="gl-list">
        {A.cls.map((x, i) => (
          <div class={'gl-row' + (x.off ? ' off' : '')} key={x.id}>
            <button type="button" class="gl-dot" style={{ '--c': x.color || COLORS[i % COLORS.length] }} onClick={() => upd(x.id, { off: !x.off })} aria-label={x.off ? 'Ko\'rsatish' : 'Yashirish'} aria-pressed={!x.off} />
            <div class="gl-main">
              <MathField WDCalc={WDCalc} value={x.tex} onInput={(t) => upd(x.id, { tex: t })} label={`${i + 1}-ifoda`} placeholder="\text{formula yozing}" onEnter={() => add()} />
              <div class="gl-meta">
                {KIND[x.c.kind] && <span class={'gl-kind k-' + x.c.kind}>{KIND[x.c.kind]}</span>}
                {x.c.kind === 'value' && (() => { let v; try { v = compile(x.c.ast, [], { params: A.params, funcs: A.funcs })([]); } catch (e) { v = NaN; } return <span class="gl-val" dangerouslySetInnerHTML={{ __html: M.tx('=' + numTex(v), false) }} />; })()}
              </div>
            </div>
            <button type="button" class="gl-x" onClick={() => del(x.id)} aria-label="Ifodani o'chirish"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </div>
        ))}
        <button type="button" class="gl-add" onClick={() => add()}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>Ifoda qo'shish</button>
        {sliders.length > 0 && (
          <div class="gl-sl">
            {sliders.map((k) => (
              <label class="gl-s">
                <span dangerouslySetInnerHTML={{ __html: M.tx(`${k}=${numTex(A.params[k])}`, false) }} />
                <input type="range" min={-10} max={10} step={0.05} value={A.params[k]} onInput={(e) => setP(k, +e.currentTarget.value)} aria-label={`${k} parametri`} />
              </label>
            ))}
          </div>
        )}
        {!compact && (
          <div class="gl-ex">
            <p>Namunalar</p>
            <div>{EXAMPLES.map((e) => <button type="button" onClick={() => add(e.t, e.ur ? { ur: e.ur, vr: e.vr } : {})} title={e.l}><em>{e.l}</em>{e.t.length <= 48 && <span dangerouslySetInnerHTML={{ __html: M.tx(e.t, false) }} />}</button>)}</div>
          </div>
        )}
      </div>
      <div class="gl-view">
        {mode === '3d'
          ? <Lazy3D M={M} items={items3} params={A.params} funcs={A.funcs} L={L} onL={chL} height={height} canvasRef={canvas} />
          : <div class="gl-2d" style={{ height: height + 'px' }}>
              <div ref={view2} class="gl-2d-c" />
              <div class="p3-zoom">
                <button type="button" onClick={() => chL(Math.max(0.5, +(L / 1.5).toFixed(3)))} aria-label="Yaqinlashtirish">+</button>
                <button type="button" onClick={() => chL(Math.min(500, +(L * 1.5).toFixed(3)))} aria-label="Uzoqlashtirish">−</button>
              </div>
              {!has2 && <p class="gl-empty">Formula yozing — grafik shu yerda chiziladi. Masalan: <span dangerouslySetInnerHTML={{ __html: M.tx('y=x^2', false) }} />, <span dangerouslySetInnerHTML={{ __html: M.tx('z=xy', false) }} /> yoki <span dangerouslySetInnerHTML={{ __html: M.tx('x^2+y^2+z^2=4', false) }} /></p>}
            </div>}
        {has3 && has2 && <p class="gl-note">2D ifodalar 3D sahnada ko'rsatilmaydi — ularni alohida grafik blokiga qo'ying.</p>}
      </div>
    </div>
  );
}
