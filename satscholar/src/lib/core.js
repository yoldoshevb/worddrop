// sat-core yuklovchisi: manifest.json dan hash'li fayl nomlarini o'qib, kerakli modullarni bir marta yuklaydi.
let manifestP = null; const loaded = {};
const manifest = () => (manifestP ||= fetch('/core/manifest.json', { cache: 'no-cache' }).then((r) => r.json()));
const script = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
export async function loadCore(...names) {
  window.SAT_VENDOR_BASE = '/vendor/';
  const m = await manifest();
  await Promise.all(names.map((n) => (loaded[n] ||= script('/core/' + m[n]))));
  if (names.includes('satm') && window.WDMath) await window.WDMath.ready();
  return { WDMath: window.WDMath, WDCalc: window.WDCalc, SATSkill: window.SATSkill, WDSolve: window.WDSolve, WDLearn: window.WDLearn, manifest: m };
}
export async function loadJson(name) { const m = await manifest(); return fetch('/core/' + m[name]).then((r) => r.json()); }

let contentP = null;
export const loadContent = () => (contentP ||= Promise.all([loadJson('words'), loadJson('rules'), loadJson('reading')]).then(([words, rules, reading]) => ({ words, rules, reading })));
