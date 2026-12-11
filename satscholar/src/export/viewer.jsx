/* Daftardan yuklab olingan HTML faylning «jonli» qismi (internetsiz ishlaydi).
   Fayl ichida: KaTeX, WDCalc (2D) va shu skript (Preact + three.js + mathx + Plot3D) bor.
   [data-graph] — grafik bloklari: 3D bo'lsa aylantiriladigan sahna, 2D bo'lsa suriladigan grafik.
   [data-prob]  — masalalar: variant tanlash, tekshirish, yechimni ochish. */
import { render } from 'preact';
import { useState } from 'preact/hooks';
import Plot3D, { COLORS } from '../components/plot/Plot3D.jsx';
import { classify, compile, toCalcPlain } from '../lib/mathx.js';
import { analyse } from '../components/plot/GraphLab.jsx';

const M = { tx: (t, d) => { try { return window.katex.renderToString(String(t || ''), { displayMode: !!d, throwOnError: false, strict: 'ignore' }); } catch (e) { return String(t); } } };

function Graph({ cfg }) {
  const [L, setL] = useState(cfg.L || 3);
  const A = analyse(cfg.rows || [], cfg.params || {});
  const items3 = A.cls.filter((x) => !x.off && x.c.dim === 3).map((x, i) => ({ ...x.c, color: x.color || COLORS[i % COLORS.length], ur: x.ur, vr: x.vr, tr: x.tr }));
  return <Plot3D M={M} items={items3} params={A.params} funcs={A.funcs} L={L} onL={setL} height={cfg.h || 460} />;
}
function graph2(el, cfg) {
  const A = analyse(cfg.rows || [], cfg.params || {});
  const exprs = [];
  Object.entries(A.params).forEach(([k, v]) => exprs.push({ src: `${k}=${v}`, hide: true }));
  A.cls.forEach((x, i) => { if (!x.off && x.tex && ['func', 'graph2', 'point2'].includes(x.c.kind)) exprs.push({ src: toCalcPlain(x.tex), col: x.color || COLORS[i % COLORS.length] }); });
  el.innerHTML = '';
  const L = cfg.L || 5, w = el.clientWidth || 600;
  window.WDCalc.graph(el, { exprs, view: { x: 0, y: 0, s: Math.max(8, w / (2 * L * 1.6)) }, height: cfg.h || 420, legend: false });
}
function boot() {
  document.querySelectorAll('[data-graph]').forEach((el) => {
    let cfg; try { cfg = JSON.parse(el.getAttribute('data-graph')); } catch (e) { return; }
    const is3 = (cfg.rows || []).some((r) => !r.off && classify(r.tex).dim === 3);
    const box = el.querySelector('.xg-live'); if (!box) return;
    try {
      if (is3) render(<Graph cfg={cfg} />, box);
      else if (window.WDCalc) graph2(box, cfg);
      else return;
      el.classList.add('live');
    } catch (e) { /* rasm nusxasi ko'rinishda qoladi */ }
  });
  document.querySelectorAll('[data-prob]').forEach((el) => {
    const ans = el.getAttribute('data-ans'); let pick = null;
    const opts = [...el.querySelectorAll('.xp-o')], btn = el.querySelector('.xp-go'), sol = el.querySelector('.xp-sol');
    opts.forEach((o, i) => o.addEventListener('click', () => { pick = i; opts.forEach((x) => x.classList.toggle('on', x === o)); }));
    if (btn) btn.addEventListener('click', () => {
      if (sol) sol.hidden = !sol.hidden;
      const ai = 'ABCDE'.indexOf(String(ans || '').trim().toUpperCase());
      opts.forEach((x, i) => { x.classList.toggle('ok', !sol.hidden && i === ai); x.classList.toggle('bad', !sol.hidden && i === pick && i !== ai); });
      btn.textContent = sol && !sol.hidden ? 'Yashirish' : (pick != null ? 'Tekshirish va yechim' : "Javob va yechimni ko'rish");
    });
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
void compile;
