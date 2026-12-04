import { useEffect, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';

// To'liq grafik kalkulyator (sat-core/satcalc): WordDrop'dagi bilan bir xil dvigatel.
export default function Calculator() {
  const el = useRef(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    let calc = null, alive = true;
    loadCore('satcalc').then(({ WDCalc }) => {
      if (!alive || !el.current) return;
      calc = WDCalc.mount(el.current, { exprs: ['y=x^2-2x-3', 'y=(1/2)x+1', ''], view: { x: 1, y: 0, s: 36 } });
    }).catch(() => setErr("Kalkulyator yuklanmadi. Sahifani yangilang."));
    return () => { alive = false; try { calc && calc.destroy(); } catch (e) {} };
  }, []);
  return <div class="calc-host">{err ? <p class="calc-err">{err}</p> : <div ref={el} class="calc-mount" />}</div>;
}
