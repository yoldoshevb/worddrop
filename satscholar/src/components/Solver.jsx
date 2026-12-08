import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import SolveGraph, { Tex } from './SolveGraph.jsx';
import { askMentor, MENTOR } from '../lib/mentor.js';
import { loadCore } from '../lib/core.js';
import { richText } from '../lib/mdtext.js';

/* Qadamli yechuvchi: algebra (tenglama, tengsizlik, sistema, ifoda, funksiya) va masala turlari.
   Natija: javob, tekshiruv, javob ko'rinishlari, xossalar, bir necha usulda qadamlar va har doim grafik. */
const CATS = [['alg', 'Algebra'], ['percent', 'Foiz'], ['ratio', 'Nisbat'], ['units', 'Birliklar'], ['geometry', 'Geometriya'], ['coord', 'Koordinata'], ['stats', 'Statistika'], ['prob', 'Ehtimollik']];
const EX = [
  ['Chiziqli', '3(x-2)+4=2x+5'], ['Kvadrat', '6x^2+x-2=0'], ['Modulli', '|2x-3|=5'], ['Ildizli', 'sqrt(x+7)=x+1'], ["Ko'rsatkichli", '4^x=8'],
  ['Ratsional', '1/(x-1)=2/(x+1)'], ['Tengsizlik', 'x^2-x-6>=0'], ['Sistema', '2x+3y=12; 4x-y=10'], ['Funksiya', 'y=-x^2+4x+5'], ['Kasr', '(x^2-4)/(x-2)'], ['Hisob', '(3+4)*2^2-10/5'],
];
const MODES = [['auto', 'Avto'], ['simplify', 'Soddalashtirish'], ['expand', 'Qavs ochish'], ['factor', 'Ajratish']];
const HKEY = 'sx-hist';
const loadHist = () => { try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { return []; } };
const saveHist = (h) => { try { localStorage.setItem(HKEY, JSON.stringify(h.slice(0, 8))); } catch (e) { /* xotira yopiq */ } };
const plainTex = (t) => String(t || '').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\\sqrt\{([^{}]*)\}/g, '√$1').replace(/\\left|\\right|\\,/g, '').replace(/\\pi/g, 'π').replace(/[{}\\]/g, '');

// MathLive klaviaturasi: qatlamlar telefon kengligiga sig'adi (qatorda 9 tugma) va SAT'ga moslangan.
// Standart «∞≠∈» qatlami 12+ tugmali bo'lgani uchun telefonda siqilardi — u o'rniga «f(x)».
const KC = (latex, extra) => ({ latex, ...extra });
const FN = (n) => ({ label: n, insert: `\\${n}\\left(#0\\right)`, class: 'small' });
const SVGI = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ACT = {
  bs: { class: 'action', command: ['performWithFeedback', 'deleteBackward'], label: SVGI('<path d="M21 5H9l-6 7 6 7h12z"/><path d="M17 9l-6 6M11 9l6 6"/>'), width: 2, aria: "O'chirish" },
  left: { class: 'action', command: ['performWithFeedback', 'moveToPreviousChar'], label: SVGI('<path d="M15 5l-7 7 7 7"/>'), width: 2 },
  right: { class: 'action', command: ['performWithFeedback', 'moveToNextChar'], label: SVGI('<path d="M9 5l7 7-7 7"/>'), width: 2 },
  ret: { class: 'action', command: ['performWithFeedback', 'commit'], label: SVGI('<path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="M9 11l-4 4 4 4"/>'), width: 2 },
};
const ML_LAYOUTS = [
  { label: '123', tooltip: 'Raqamlar', rows: [
    [KC('x'), KC('y'), '[7]', '[8]', '[9]', KC('\\frac{#@}{#?}'), KC('#@^{2}'), KC('#@^{#?}'), ACT.bs],
    ['[(]', '[)]', '[4]', '[5]', '[6]', '[*]', KC('\\sqrt{#0}'), KC('\\left|#0\\right|'), ACT.left],
    [KC('<'), KC('>'), '[1]', '[2]', '[3]', '[-]', KC('\\le'), KC('\\ge'), ACT.right],
    [KC('\\pi'), { label: ',', insert: ',' }, '[0]', '[.]', '[=]', '[+]', { label: ';', insert: ';' }, { label: '%', insert: '\\%' }, ACT.ret],
  ] },
  { label: 'f(x)', tooltip: 'Funksiyalar', rows: [
    [FN('sin'), FN('cos'), FN('tan'), KC('\\theta'), FN('ln'), FN('log'), KC('e^{#?}'), KC('\\sqrt[#?]{#0}'), ACT.bs],
    [KC('a'), KC('b'), KC('c'), KC('t'), KC('#@!'), KC('\\ne'), KC('\\left[#0\\right]'), KC('\\div'), ACT.left],
    [KC('m'), KC('n'), KC('k'), KC('r'), KC('h'), KC('#@^{3}'), KC('\\sqrt[3]{#0}'), KC('\\infty'), ACT.right],
  ] },
  'alphabetic',
  { label: 'αβγ', tooltip: 'Belgilar va yunon harflari', rows: [
    [KC('\\alpha'), KC('\\beta'), KC('\\gamma'), KC('\\delta'), KC('\\theta'), KC('\\lambda'), KC('\\mu'), KC('\\sigma'), ACT.bs],
    [KC('\\Delta'), KC('\\phi'), KC('\\pm'), KC('\\approx'), KC('^{\\circ}'), KC('\\angle'), KC('\\parallel'), KC('\\perp'), ACT.left],
    [KC('\\overline{#0}'), KC('\\overrightarrow{#0}'), KC('\\in'), KC('\\cup'), KC('\\cap'), KC('\\varnothing'), KC('\\Rightarrow'), KC('\\cdot'), ACT.right],
    [KC('x_{#?}'), KC('\\left\\{#0\\right\\}'), KC('\\left(#0\\right)'), KC('['), KC(']'), KC('\\%'), KC('\\$'), KC(':'), ACT.ret],
  ] },
];
let mlReady = false;
function setupKeyboard() {
  if (mlReady || !window.mathVirtualKeyboard) return; mlReady = true;
  try { window.mathVirtualKeyboard.layouts = ML_LAYOUTS; } catch (e) { /* eski MathLive: standart qatlamlar qoladi */ }
}
function MathField({ value, onInput, onEnter, WDCalc, label }) {
  const host = useRef(null), mf = useRef(null), cur = useRef(value), cb = useRef({ onInput, onEnter }); const [fallback, setFallback] = useState(false);
  cur.current = value; cb.current = { onInput, onEnter };   // tinglovchilar har doim eng so'nggi holatni ko'radi
  useEffect(() => {
    let alive = true;
    WDCalc.loadMathLive().then(() => {
      if (!alive || !host.current) return;
      setupKeyboard();
      const el = document.createElement('math-field');
      el.setAttribute('aria-label', label || 'Ifoda');
      try { el.mathVirtualKeyboardPolicy = 'auto'; el.smartFence = true; el.defaultMode = 'math'; } catch (e) { /* eski MathLive */ }
      el.value = cur.current || '';
      el.addEventListener('input', () => { cur.current = el.value; cb.current.onInput(el.value); });
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); cb.current.onEnter(); } });
      // virtual klaviaturadagi ⏎ (commit) — MathLive buni insertLineBreak kiritishi sifatida yuboradi
      el.addEventListener('beforeinput', (e) => { if (e.inputType === 'insertLineBreak') { e.preventDefault(); cb.current.onEnter(); } });
      el.addEventListener('input', (e) => { if (e.inputType === 'insertLineBreak') cb.current.onEnter(); });
      host.current.appendChild(el); mf.current = el;
    }).catch(() => alive && setFallback(true));
    return () => { alive = false; };
  }, []);
  useEffect(() => { if (mf.current && mf.current.value !== value) mf.current.value = value || ''; }, [value]);
  if (fallback) return <input class="sx-plain" value={value} aria-label={label} onInput={(e) => onInput(e.currentTarget.value)} onKeyDown={(e) => e.key === 'Enter' && onEnter()} placeholder="masalan: 2x+3=7" />;
  return <div class="sx-mf" ref={host} />;
}

function WordForm({ cat, WD, item, setItem, data, setData }) {
  const group = WD.WORD[cat]; const it = group.items.find((i) => i.id === item) || group.items[0];
  const unitOpts = useMemo(() => Object.entries(WD.UNITS).map(([k, g]) => [g.title, Object.keys(g.u)]), [WD]);
  return (
    <div class="sx-word">
      <div class="sx-chips" role="tablist" aria-label="Masala turi">
        {group.items.map((i) => <button role="tab" aria-selected={i.id === it.id} class={i.id === it.id ? 'on' : ''} onClick={() => { setItem(i.id); setData(Object.fromEntries(i.fields.map((f) => [f.k, f.v]))); }}>{i.title}</button>)}
      </div>
      {it.hint && <p class="sx-hint">{it.hint}</p>}
      <div class="sx-fields">
        {it.fields.map((f) => (
          <label class={'sx-field' + (f.type === 'text' ? ' wide' : '')}>
            <span>{f.label}</span>
            {f.type === 'select' ? <select value={data[f.k]} onChange={(e) => setData({ ...data, [f.k]: e.currentTarget.value })}>{f.opts.map(([v, l]) => <option value={v}>{l}</option>)}</select>
              : f.type === 'unit' ? <select value={data[f.k]} onChange={(e) => setData({ ...data, [f.k]: e.currentTarget.value })}>{unitOpts.map(([t, us]) => <optgroup label={t}>{us.map((u) => <option value={u}>{WD.UNIT_NAMES[u] || u}</option>)}</optgroup>)}</select>
              : <input inputMode={f.type === 'text' ? 'text' : 'decimal'} value={data[f.k] ?? ''} onInput={(e) => setData({ ...data, [f.k]: e.currentTarget.value })} />}
          </label>
        ))}
      </div>
    </div>
  );
}

// «Bu qadam nega?» — Mentor faqat shu qadamni tushuntiradi (yechim tayyor va tekshirilgan)
function Why({ res, m, i }) {
  const [st, setSt] = useState(null);
  const ask = async () => {
    if (st && st.text) { setSt(null); return; }
    setSt({ busy: true });
    try {
      const s = m.steps[i]; const stepT = (x) => `${x.rule}${x.tex ? ': ' + x.tex : ''}`;
      const [d, core] = await Promise.all([askMentor({ mode: 'step', sec: 'math', q: res.input || res.title, ans: res.answer.tex, method: m.name, prev: m.steps.slice(0, i).map(stepT), step: stepT(s) }), loadCore('satm')]);
      setSt({ text: richText(core.WDMath, d.text) });
    } catch (e) { setSt({ err: /fetch|network/i.test(e.message || '') ? "Internetga ulanib bo'lmadi. Ulanishni tekshirib, qayta urinib ko'ring." : e.message || `${MENTOR} javob bera olmadi` }); }
  };
  return (
    <div class="sx-why">
      <button class="sx-whyb" aria-expanded={!!(st && st.text)} onClick={ask} disabled={st && st.busy}>{st && st.busy ? `${MENTOR} yozmoqda…` : st && st.text ? 'Yopish' : 'Bu qadam nega?'}</button>
      {st && st.text && <div class="sx-whyt md" dangerouslySetInnerHTML={{ __html: st.text }} />}
      {st && st.err && <p class="sx-whye" role="alert">{st.err}</p>}
    </div>
  );
}
function Steps({ m, res }) {
  return (
    <ol class="sx-steps">
      {m.steps.map((s, i) => (
        <li class={s.sub ? 'sub' : ''}>
          <p class="sx-rule">{s.rule.split(/\$([^$]+)\$/).map((part, k) => (k % 2 ? <Tex t={part} /> : part))}</p>
          {s.tex && <div class="sx-tex"><Tex t={s.tex} display /></div>}
          {s.note && <p class="sx-note">{s.note.split(/\$([^$]+)\$/).map((part, i) => (i % 2 ? <Tex t={part} /> : part))}</p>}
          {res && !s.sub && m.name !== 'Grafik usul' && m.name !== 'Qiymatlar jadvali' && <Why res={res} m={m} i={i} key={m.name + i} />}
        </li>
      ))}
    </ol>
  );
}

export default function Solver({ WDCalc, WD, onOpenGraph, initial }) {
  const [cat, setCat] = useState(initial?.cat || 'alg');
  const [lines, setLines0] = useState(initial?.lines || ['']); const linesRef = useRef(lines);
  const setLines = (l) => { linesRef.current = l; setLines0(l); };
  const [mode, setMode] = useState('auto');
  const [item, setItem] = useState(initial?.item || '');
  const [data, setData] = useState(initial?.data || {});
  const [res, setRes] = useState(null);
  const [mi, setMi] = useState(0), [gi, setGi] = useState(0);
  const [hist, setHist] = useState(loadHist());
  const [copied, setCopied] = useState(false);
  // MathLive «|» larni \\left| ... \\right| juftiga noto'g'ri bog'lashi mumkin: hammasini oddiy «|» ga keltirib, juftlashni tahlilchiga qoldiramiz
  const bars = (l) => String(l).replace(/\\(left|right|middle|bigl|bigr|Bigl|Bigr)\s*(\\vert|\\lvert|\\rvert|\\mid|\|)/g, '\\vert ').replace(/\\(lvert|rvert|mid)\b/g, '\\vert ');
  const plainOf = (ls) => ls.map((l) => (l.includes('\\') || l.includes('{') ? WDCalc.latexToPlain(bars(l)) : l)).map((s) => s.trim()).filter(Boolean).join('; ');
  const run = (ls = linesRef.current, md = mode) => {
    const src = plainOf(ls); if (!src) { setRes(null); return; }
    const r = WD.solve(src, md === 'auto' ? {} : { mode: md }); setRes(r); setMi(0); setGi(0);
    if (r.ok) { const h = [src, ...hist.filter((x) => x !== src)].slice(0, 8); setHist(h); saveHist(h); }
    try { const u = new URL(location.href); u.searchParams.set('q', src); u.searchParams.delete('w'); history.replaceState(null, '', u); } catch (e) { /* URL o'zgarmasa ham ishlaydi */ }
  };
  const runWord = (id = item, d = data) => { const r = WD.solve('', { word: id, data: d }); setRes(r); setMi(0); setGi(0); };
  // birinchi yuklash: havoladagi savol
  useEffect(() => {
    if (initial?.q) { const ls = initial.q.split(/;\s*/).map((s) => WDCalc.texRow(s) || s); setLines(ls); run(ls); }
  }, []);
  // masala turi tanlanganda birinchi forma
  useEffect(() => {
    if (cat === 'alg') return; const g = WD.WORD[cat]; const it = g.items.find((i) => i.id === item) || g.items[0];
    if (it.id !== item) { setItem(it.id); const d = Object.fromEntries(it.fields.map((f) => [f.k, f.v])); setData(d); runWord(it.id, d); }
  }, [cat]);
  // formadagi o'zgarish — darhol qayta hisoblash
  useEffect(() => { if (cat !== 'alg' && item) { const t = setTimeout(() => runWord(item, data), 250); return () => clearTimeout(t); } }, [data, item]);
  const ex = (p) => { const ls = p.split(/;\s*/).map((s) => WDCalc.texRow(s) || s); setLines(ls); setMode('auto'); run(ls, 'auto'); };
  const share = async () => { try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) { /* buferga ruxsat yo'q */ } };
  const methods = res?.ok ? res.methods.filter((m) => m.steps && m.steps.length) : [];
  const m = methods[Math.min(mi, methods.length - 1)];
  const graphs = res?.ok ? (res.graphs || []).filter(Boolean) : [];
  const g = graphs[Math.min(gi, graphs.length - 1)];
  const isExpr = res?.ok && (res.kind === 'expr' || res.kind === 'function');
  const badge = !res?.ok ? null : res.approx ? ['warn', 'Taqribiy javob'] : res.check == null || !(res.check.rows || []).length ? null : res.check.ok ? ['ok', 'Tekshirildi'] : ['bad', "Tekshiruvdan o'tmadi"];

  return (
    <div class="sx">
      <div class="sx-main">
        <section class="card sx-in" aria-label="Masala">
          <div class="sx-cats" role="tablist" aria-label="Bo'lim">
            {CATS.map(([k, l]) => <button role="tab" aria-selected={cat === k} class={cat === k ? 'on' : ''} onClick={() => { setCat(k); setRes(null); if (k === 'alg') run(lines); }}>{l}</button>)}
          </div>
          {cat === 'alg' ? (
            <>
              <div class="sx-lines">
                {lines.map((l, i) => (
                  <div class="sx-line">
                    <MathField WDCalc={WDCalc} value={l} label={lines.length > 1 ? `${i + 1}-tenglama` : 'Tenglama yoki ifoda'} onInput={(v) => { const n = linesRef.current.slice(); n[i] = v; setLines(n); }} onEnter={() => run()} />
                    {lines.length > 1 && <button class="sx-x" aria-label={`${i + 1}-qatorni olib tashlash`} onClick={() => { const n = lines.filter((_, j) => j !== i); setLines(n); }}>×</button>}
                  </div>
                ))}
              </div>
              <div class="sx-acts">
                <button class="btn btn-primary sx-go" onClick={() => run()}>Yechish</button>
                {lines.length < 3 && <button class="btn btn-ghost" onClick={() => setLines([...lines, ''])}>+ Tenglama</button>}
                <div class="sx-modes" role="group" aria-label="Ifoda bilan nima qilish">
                  {MODES.map(([k, l]) => <button class={mode === k ? 'on' : ''} aria-pressed={mode === k} onClick={() => { setMode(k); run(lines, k); }}>{l}</button>)}
                </div>
              </div>
              <div class="sx-ex" aria-label="Namunalar">
                {EX.map(([l, p]) => <button onClick={() => ex(p)} title={p}>{l}</button>)}
              </div>
              {hist.length > 0 && <div class="sx-hist"><span>Oxirgilar:</span>{hist.slice(0, 5).map((h) => <button onClick={() => ex(h)}>{h}</button>)}</div>}
            </>
          ) : <WordForm cat={cat} WD={WD} item={item} setItem={setItem} data={data} setData={setData} />}
        </section>

        {res && !res.ok && <p class="sx-err" role="alert">{res.error}</p>}

        {res?.ok && (
          <section class="card sx-ans" aria-live="polite">
            <div class="sx-ans-top"><span class="sx-kind">{res.title}</span>{badge && <span class={'sx-badge ' + badge[0]}>{badge[1]}</span>}</div>
            {res.input && <div class="sx-q"><Tex t={res.input} /></div>}
            <div class="sx-big"><Tex t={res.answer.tex} display /></div>
            {res.forms?.length > 0 && <div class="sx-forms">{res.forms.map((f) => <span><em>{f.label}</em><Tex t={f.tex} /></span>)}</div>}
            {res.props?.length > 0 && <dl class="sx-props">{res.props.map((p) => <div class={p.tex.length > 46 ? 'wide' : ''}><dt>{p.label}</dt><dd><Tex t={p.tex} /></dd></div>)}</dl>}
            {(res.notes || []).map((n) => <p class="sx-note2">{n}</p>)}
          </section>
        )}

        {res?.ok && m && (
          <section class="card sx-meth" aria-label="Yechim qadamlari">
            {methods.length > 1 ? (
              <div class="sx-tabs" role="tablist" aria-label="Usullar">
                {methods.map((mm, i) => <button role="tab" aria-selected={i === mi} class={i === mi ? 'on' : ''} onClick={() => setMi(i)}>{mm.name}</button>)}
              </div>
            ) : <h2 class="sx-mh">{m.name}</h2>}
            <Steps m={m} res={res} key={m.name} />
          </section>
        )}
      </div>

      {res?.ok && (
        <aside class="sx-side">
          {g && (
            <section class="card sx-graph" aria-label="Grafik">
              <div class="sx-gh">
                <h2>Grafik</h2>
                {graphs.length > 1 && <div class="sx-gtabs">{graphs.map((gg, i) => <button class={i === gi ? 'on' : ''} aria-pressed={i === gi} onClick={() => setGi(i)}>{{ plot: 'Koordinata', numline: "Son o'qi", stats: 'Diagramma', hist: 'Gistogramma', bars: 'Ustunlar', fig: 'Chizma' }[gg.kind] || 'Grafik'}</button>)}</div>}
              </div>
              <SolveGraph g={g.kind === 'numline' ? { ...g, marks: (g.marks || []).map((mk) => ({ ...mk, label: plainTex(mk.tex) })) } : g} WDCalc={WDCalc} />
              {g.kind === 'plot' && <button class="btn btn-ghost sx-open" onClick={() => onOpenGraph(g.exprs.map((e) => e.src).concat((g.points || []).map((p) => `(${+p.x.toFixed(6)},${+p.y.toFixed(6)})`)), g.bounds)}>Grafik kalkulyatorda ochish</button>}
            </section>
          )}
          {res.check && res.check.rows?.length > 0 && (
            <section class="card sx-check" aria-label="Tekshiruv">
              <h2>Tekshiruv</h2>
              <ul>{res.check.rows.map((r) => <li class={r.ok ? 'ok' : 'bad'}><svg viewBox="0 0 24 24" aria-hidden="true">{r.ok ? <path d="M5 12.5l4.2 4.2L19 7" /> : <path d="M6 6l12 12M18 6L6 18" />}</svg><span class="sr">{r.ok ? "to'g'ri" : "noto'g'ri"}</span><Tex t={r.tex} /></li>)}</ul>
              {isExpr && <p class="sx-note">Natija dastlabki ifoda bilan tasodifiy qiymatlarda solishtirildi.</p>}
            </section>
          )}
          {cat === 'alg' && <button class="btn btn-ghost sx-share" onClick={share}>{copied ? 'Havola nusxalandi' : 'Havolani nusxalash'}</button>}
        </aside>
      )}
    </div>
  );
}
