import { useEffect, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import Solver from './Solver.jsx';

/* Kalkulyator sahifasi: «Yechuvchi» (qadamli yechim, javob kartasi, grafik) va «Grafik» (satcalc to'liq grafik kalkulyatori). */
function Graph({ WDCalc, exprs, view }) {
  const el = useRef(null);
  useEffect(() => {
    if (!el.current) return; let calc = null;
    try { calc = WDCalc.mount(el.current, { exprs: exprs && exprs.length ? [...exprs, ''] : ['y=x^2-2x-3', 'y=(1/2)x+1', ''], view: view || { x: 1, y: 0, s: 36 } }); } catch (e) { /* bo'sh qoladi */ }
    return () => { try { calc && calc.destroy(); } catch (e) { /* allaqachon yopilgan */ } };
  }, [exprs, view]);
  return <div class="cs-graph"><div ref={el} class="calc-mount" /></div>;
}

export default function CalcPage() {
  const [core, setCore] = useState(null), [err, setErr] = useState('');
  const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();
  const [tab, setTab] = useState(params.get('mode') === 'graph' ? 'graph' : 'solve');
  const [gx, setGx] = useState(null);
  useEffect(() => {
    loadCore('satcalc', 'satsolve').then(async (c) => { try { await c.WDCalc.loadKatex(); } catch (e) { /* KaTeX'siz ham ishlaydi */ } setCore(c); }).catch(() => setErr('Kalkulyator yuklanmadi. Sahifani yangilang.'));
  }, []);
  const openGraph = (exprs, b) => {
    const w = Math.min(window.innerWidth, 1100) - 40, h = Math.max(320, window.innerHeight - 240);
    const view = b ? { x: (b.xmin + b.xmax) / 2, y: (b.ymin + b.ymax) / 2, s: Math.max(0.5, Math.min(w / (b.xmax - b.xmin), h / (b.ymax - b.ymin))) } : null;
    setGx({ exprs, view }); setTab('graph'); try { window.scrollTo({ top: 0 }); } catch (e) { /* eski brauzer */ }
  };
  return (
    <div class="pad cs">
      <header class="cs-head">
        <h1>Kalkulyator</h1>
        <div class="seg cs-seg" role="tablist" aria-label="Rejim">
          <button role="tab" aria-selected={tab === 'solve'} class={tab === 'solve' ? 'on' : ''} onClick={() => setTab('solve')}>Yechuvchi</button>
          <button role="tab" aria-selected={tab === 'graph'} class={tab === 'graph' ? 'on' : ''} onClick={() => setTab('graph')}>Grafik</button>
        </div>
      </header>
      {err ? <p class="calc-err">{err}</p> : !core ? <p class="muted cs-load">Yuklanmoqda…</p>
        : tab === 'solve' ? <Solver WDCalc={core.WDCalc} WD={core.WDSolve} onOpenGraph={openGraph} initial={{ q: params.get('q') || '' }} />
        : <Graph WDCalc={core.WDCalc} exprs={gx?.exprs} view={gx?.view} />}
    </div>
  );
}
