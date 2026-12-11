// Daftar qidiruvi: internetsiz, brauzerning o'zida. Yozuvlar va Formula atlasi bo'yicha.
// So'z, formula («a^2+b^2», «\frac», «x^2») va sinonim («pifagor» ↔ «pythagorean», «sinus» ↔ «sin») bo'yicha topadi,
// bitta harf xatosini kechiradi («pifagr»).

const SYN = [
  ['pifagor', 'pythagorean', 'pythagoras', 'gipotenuza', 'katet', 'a^2+b^2=c^2'],
  ['kvadrat', 'quadratic', 'kvadrat tenglama', 'diskriminant', 'parabola', 'vieta'],
  ['diskriminant', 'discriminant', 'b^2-4ac'],
  ['sinus', 'sin'], ['kosinus', 'cos'], ['tangens', 'tan'], ['trigonometriya', 'trig', 'sin', 'cos', 'tan', 'soh-cah-toa'],
  ['radian', 'radians', 'pi'], ['aylana', 'circle', 'doira', 'radius', 'diametr', 'yoy', 'sektor'],
  ['uchburchak', 'triangle'], ['burchak', 'angle'], ['yuza', 'area', 'maydon'], ['hajm', 'volume'], ['perimetr', 'perimeter'],
  ['foiz', 'percent', '%'], ['nisbat', 'ratio', 'proporsiya'], ['ehtimollik', 'probability'],
  ["o'rtacha", 'mean', 'average'], ['mediana', 'median'], ['moda', 'mode'], ['standart chetlanish', 'standard deviation', 'stdev'],
  ['ildiz', 'sqrt', 'root', 'radikal', 'radical'], ['daraja', 'power', 'exponent', 'ko\'rsatkich'],
  ['logarifm', 'log', 'ln'], ['tenglama', 'equation'], ['tengsizlik', 'inequality'], ['funksiya', 'function', 'f(x)'],
  ['qiyalik', 'slope', 'burchak koeffitsienti'], ['sistema', 'system'], ['kasr', 'fraction', 'frac'], ['modul', 'absolute value', '|x|'],
  ['ko\'phad', 'polynomial'], ['eksponent', 'exponential', 'o\'sish', 'growth', 'decay'],
  ['hosila', 'derivative'], ['integral', 'integral', '∫'], ['vektor', 'vector'], ['matritsa', 'matrix'],
];
const SYNMAP = new Map();
SYN.forEach((g) => g.forEach((w) => { const k = norm(w); SYNMAP.set(k, (SYNMAP.get(k) || []).concat(g.map(norm).filter((x) => x !== k))); }));

export function norm(s) {
  return String(s || '').toLowerCase()
    .replace(/[ʻʼ’‘`´]/g, "'").replace(/o'|o‘/g, 'o').replace(/g'/g, 'g')
    .normalize('NFD').replace(/[̀-ͯ]/g, '');
}
// LaTeX va formulalarni so'zlarga: \frac → frac kasr, \sqrt → sqrt ildiz, \sin → sin …
function texWords(s) {
  return String(s || '')
    .replace(/\\d?frac/g, ' frac kasr ').replace(/\\sqrt/g, ' sqrt ildiz ').replace(/\\(sin|cos|tan|log|ln|pi|angle|sum|int|infty|cdot|times)/g, ' $1 ')
    .replace(/\\(le|leq)\b/g, ' <= ').replace(/\\(ge|geq)\b/g, ' >= ').replace(/\\circ/g, ' gradus ')
    .replace(/\\[a-zA-Z]+/g, ' ');
}
const compact = (s) => norm(s).replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/[\s${}\\]|\\left|\\right/g, '').replace(/\*\*/g, '');
const words = (s) => norm(texWords(s)).replace(/\*\*|==|__+/g, ' ').split(/[^a-z0-9'^+\-=<>/%|()]+/i).map((w) => w.replace(/^['(]+|[')]+$/g, '')).filter((w) => w.length > 0);

function lev1(a, b, max) {   // Levenshtein (max dan oshsa erta to'xtaydi)
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, cur[j]); }
    if (best > max) return max + 1; prev = cur;
  }
  return prev[b.length];
}

// doc: { id, kind, title, text, tags[], extra }
export function buildIndex(docs) {
  return docs.map((d) => {
    const tw = words(d.title), bw = words(`${d.text} ${(d.tags || []).join(' ')} ${d.extra || ''}`);
    return { d, tw: new Set(tw), bw: new Set(bw), tc: compact(d.title), bc: compact(d.text) };
  });
}

export function search(index, q, limit = 60) {
  const raw = String(q || '').trim(); if (!raw) return [];
  const qc = compact(raw), qs = words(raw);
  const isFormula = /[\^=+/\\]|\d[a-z]|[a-z]\d/i.test(raw);
  const out = [];
  for (const it of index) {
    let score = 0, hit = 0;
    if (qc.length >= 2) { if (it.tc.includes(qc)) score += 14; else if (it.bc.includes(qc)) score += isFormula ? 10 : 6; }
    for (const w of qs) {
      let s = 0;
      const alts = [w, ...(SYNMAP.get(w) || [])];
      for (const a of alts) {
        const syn = a !== w ? 0.6 : 1;
        if (it.tw.has(a)) s = Math.max(s, 6 * syn);
        else if (it.bw.has(a)) s = Math.max(s, 2.5 * syn);
        else if (a.length >= 3) {
          for (const t of it.tw) if (t.startsWith(a)) { s = Math.max(s, 4 * syn); break; }
          if (s < 1.5) for (const t of it.bw) if (t.startsWith(a)) { s = Math.max(s, 1.5 * syn); break; }
        }
      }
      if (!s && w.length >= 4) {
        const max = w.length >= 8 ? 2 : 1;
        for (const t of it.tw) if (lev1(w, t, max) <= max) { s = 3; break; }
        if (!s) for (const t of it.bw) if (Math.abs(t.length - w.length) <= max && lev1(w, t, max) <= max) { s = 1; break; }
      }
      if (s) hit++; score += s;
    }
    if (!score) continue;
    if (qs.length > 1 && hit === qs.length) score *= 1.6;          // hamma so'z topilgan
    if (it.d.kind === 'note') score *= 1.25;                         // o'z yozuvlari birinchi
    out.push({ d: it.d, score });
  }
  out.sort((a, b) => b.score - a.score);
  return out.slice(0, limit).map((r) => r.d);
}

// Natijada qidirilgan so'z atrofidagi parcha
export function snippet(text, q, len = 150) {
  const t = String(text || '').replace(/\s+/g, ' ').trim(); if (!t) return '';
  const ws = words(q).filter((w) => w.length >= 2), low = norm(t);
  let at = -1; for (const w of ws) { const i = low.indexOf(w); if (i >= 0 && (at < 0 || i < at)) at = i; }
  if (at < 0 || t.length <= len) return t.length > len ? cut(t, 0, len) : t;
  const start = Math.max(0, at - 40);
  return (start ? '… ' : '') + cut(t, start, len);
}
function cut(t, a, len) {
  let s = t.slice(a, a + len);
  // formula ($…$) o'rtasidan kesilmasin
  if ((s.match(/\$/g) || []).length % 2) { const i = s.lastIndexOf('$'); s = s.slice(0, i); }
  return s + (a + len < t.length ? ' …' : '');
}
