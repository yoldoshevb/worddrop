// AVTOMATIK NUSXA: manba sat-core/src/satfig.mjs (node scripts/build-sat.mjs). Bu yerda tahrirlamang.
// sat-core — parametrik shakllar: tur va o'lchamlardan aniq geometriyali chizma.
// Chizma AI (sat-api, "draw" rejimi) va Studio'dagi «Shakllar» menyusi ishlatadi.
// buildFigure(spec) → { parts, desc, feats, errors, name }
//   parts  — chizma bo'laklari «ko'rsatish katagi»da (y pastga o'sadi, eng katta o'lcham ≈ 12):
//            poly, line(dash), ell(a0,a1,dash), arc, rmark, dot, par, label(kind: name|val|unk)
//   desc   — shaklning o'zbekcha aniq tavsifi (AI tekshiruvi va «Chizmadan masala» uchun)
//   errors — yozuvdagi son shaklning haqiqiy o'lchamiga mos kelmasa (masalan yon tomon 6.71, yozuv «5»)
// Bog'liqliksiz, brauzer va Deno'da bir xil ishlaydi.

const D2R = Math.PI / 180, TARGET = 12;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]), dot = (a, b) => a[0] * b[0] + a[1] * b[1], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const nrm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
const dist = (a, b) => len(sub(a, b));
const angDeg = (A, O, B) => { const u = sub(A, O), v = sub(B, O); return Math.acos(Math.max(-1, Math.min(1, dot(u, v) / ((len(u) * len(v)) || 1)))) / D2R; };
const num = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : null; };
export const fmt = (v) => String(Math.round(v * 100) / 100);

// LaTeX/matnni chizmadagi oddiy yozuvga: $3\sqrt{5}$ → 3√5, 60^\circ → 60°
export function plain(s, max = 14) {
  let t = String(s == null ? '' : s).replace(/\$/g, '').trim();
  for (let k = 0; k < 4; k++) t = t.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, a, b) => `${/^\w+$/.test(a) ? a : `(${a})`}/${/^\w+$/.test(b) ? b : `(${b})`}`)
    .replace(/\\sqrt\{([^{}]+)\}/g, (_, a) => (/^[\d.]+$|^\w$/.test(a) ? `√${a}` : `√(${a})`));
  return t.replace(/\^\{?\\circ\}?|\\circ|\\degree/g, '°').replace(/\\pi/g, 'π').replace(/\\cdot|\\times/g, '·').replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³')
    .replace(/\\(text|mathrm)\{([^{}]*)\}/g, '$2').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}
// Yozuvdagi son: «6», «6,5», «3√5», «√(45)», «4π», «65°», «8 sm». Son bo'lmasa — null.
export function valOf(src) {
  let t = plain(src).replace(/\s+/g, '').replace(/(sm|cm|mm|dm|km|m|in|ft|birlik|units?)$/i, '').replace(/°$/, '').replace(/^[a-zA-Z]{1,2}=/, '');
  if (!t || /[a-zA-Z?]/.test(t)) return null;
  t = t.replace(/(\d),(\d)/g, '$1.$2').replace(/√\(([^()]+)\)/g, 'S($1)').replace(/√([\d.]+)/g, 'S($1)').replace(/π/g, 'P').replace(/²/g, '**2').replace(/³/g, '**3').replace(/·|×/g, '*');
  t = t.replace(/(\d|\))(?=[(SP])/g, '$1*').replace(/P(?=[\d(S])/g, 'P*');
  if (/[^\d.+\-*/()SP]/.test(t)) return null;
  try { const v = Function('S', 'P', `"use strict";return (${t});`)(Math.sqrt, Math.PI); return typeof v === 'number' && Number.isFinite(v) ? v : null; } catch (e) { return null; }
}
const isUnk = (t) => /\?/.test(t) || /^[xy]$/.test(t);
// Nomlar: "ABCD", "ABCDA1B1C1D1", ["A","B"] → tokenlar; ko'rinishda raqam pastki indeksga aylanadi (A1 → A₁)
const toks = (s) => (Array.isArray(s) ? s.map(String) : String(s || '').match(/[A-Z](?:_?\d|'|₁|₂)?/g) || []).map((x) => x.replace('_', ''));
const show = (n) => n.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
const PASTEL = { blue: '#BFD4FF', green: '#C6F0D8', yellow: '#FFE3A6', pink: '#FFD3EC', purple: '#DDD2FF', orange: '#FFD0D0' };
const BASE = { blue: '#2F6FED', green: '#0F8A55', yellow: '#D99A06', pink: '#D9488F', purple: '#6A4CE0', orange: '#E07A12' };
function mix(hex, t) {   // hex → oq tomon t ulushda
  const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * t));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

function ctx(spec) {
  const F = { parts: [], labels: [], feats: [], errors: [], given: [], spec };
  F.add = (p) => { F.parts.push(p); return p; };
  F.lab = (s, pos, dir, kind, max) => {
    const txt = kind === 'name' ? show(String(s)) : plain(s, max || 14); if (!txt) return;
    const hw = Math.max(1, txt.length) * (kind && kind[0] === 'g' ? 0.19 : 0.22) + 0.1, hh = 0.4;
    let p = add(pos, mul(dir, 0.28 + Math.abs(dir[0]) * hw + Math.abs(dir[1]) * hh));
    const hit = (q) => F.labels.some((L) => Math.abs(L.x - q[0]) < L.hw + hw && Math.abs(L.y - q[1]) < 0.8);
    for (let k = 0; k < 4 && hit(p); k++) p = add(p, mul(dir.every((v) => !v) ? [0, -1] : dir, 0.55));
    const L = { t: 'label', x: p[0], y: p[1], s: txt, kind: kind || (isUnk(txt) ? 'unk' : 'val'), hw };
    F.labels.push(L); F.parts.push(L);
  };
  F.check = (txt, val, what, deg) => {
    F.given.push(`${what} — «${plain(txt)}»`);
    const v = valOf(txt); if (v == null || val == null) return;
    const ok = Math.abs(v - val) <= Math.max(0.05, Math.abs(val) * 0.015) + (deg ? 0.6 : 0);
    if (!ok) F.errors.push(`${what}: yozuvda «${plain(txt)}», lekin shu o'lchamlar bo'yicha ${fmt(val)}${deg ? '°' : ''}`);
  };
  // tomon yozuvi: o'rtadan shakl markaziga teskari tomonga
  F.edge = (a, b, txt, c, what, val) => {
    if (txt == null || txt === '') return;
    const m = mid(a, b); let n = nrm([-(b[1] - a[1]), b[0] - a[0]]); if (dot(n, sub(m, c)) < 0) n = mul(n, -1);
    F.lab(txt, m, n); F.check(txt, val, what);
  };
  F.vname = (name, p, dir) => { F.lab(name, p, dir, 'name'); };
  // burchak: yoy (yoki 90° belgisi) va yozuv bissektrisa bo'ylab
  F.ang = (A, O, B, txt, val, what) => {
    const u = nrm(sub(A, O)), v = nrm(sub(B, O)), right = Math.abs(val - 90) < 0.5;
    if (right && (!txt || /^90/.test(plain(txt)))) F.add({ t: 'rmark', p: [A, O, B] });
    else F.add({ t: 'arc', p: [A, O, B], r: val < 30 ? 1.3 : 0.85 });
    if (!txt) return;
    let bis = add(u, v); bis = len(bis) < 1e-6 ? [-u[1], u[0]] : nrm(bis);
    const d = Math.min(2.8, Math.max(1.35, 0.85 / Math.sin(Math.max(0.15, (val * D2R) / 2))));
    const t = plain(txt), hw = t.length * 0.22 + 0.1; let p = add(O, mul(bis, d));
    for (let k = 0; k < 3 && F.labels.some((L) => Math.abs(L.x - p[0]) < L.hw + hw && Math.abs(L.y - p[1]) < 0.8); k++) p = add(p, mul(bis, 0.5));
    const L = { t: 'label', x: p[0], y: p[1], s: t, kind: isUnk(t) ? 'unk' : 'val', hw }; F.labels.push(L); F.parts.push(L);
    F.check(txt, val, what, true);
  };
  return F;
}
// model nuqtalarini ko'rsatish katagiga: eng katta o'lcham TARGET ga
function scaler(pts, target = TARGET) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const k = target / Math.max(w, h, 1e-9);
  return { k, P: (p) => [p[0] * k, p[1] * k] };
}
const centroid = (ps) => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
const outDir = (ps, i) => { const n = ps.length, o = ps[i], u = nrm(sub(ps[(i + n - 1) % n], o)), v = nrm(sub(ps[(i + 1) % n], o)), b = add(u, v); return len(b) < 1e-6 ? nrm(sub(o, centroid(ps))) : mul(nrm(b), -1); };

/* ───────── tekis shakllar ───────── */
// V: nom → nuqta (ko'rsatish katagida), M: nom → model nuqta (haqiqiy o'lcham), order: ko'pburchak uchlari
function planar(F, V, M, order, o = {}) {
  const s = F.spec, ps = order.map((n) => V[n]), c = centroid(ps), fill = PASTEL[s.fill];
  F.add({ t: 'poly', p: ps, ...(fill ? { fill } : {}) });
  (o.par || []).forEach(([a, b], i) => F.add({ t: 'par', p: [V[a], V[b]], n: 1 }));
  order.forEach((n, i) => { F.feats.push({ n: `${n} uchi`, p: V[n] }); const m = order[(i + 1) % order.length]; F.feats.push({ n: `${n}${m} tomon`, a: V[n], b: V[m] }); });
  decorate(F, V, M, order, c);
  if (s.names !== '' && s.names !== false) order.forEach((n, i) => F.vname(n, V[n], outDir(ps, i)));
}
// sides/diags/angles/right — barcha shakllar uchun umumiy yozuvlar
function decorate(F, V, M, order, c) {
  const s = F.spec, has = (n) => V[n] != null, pair = (k) => { const t = toks(k); return t.length === 2 && has(t[0]) && has(t[1]) ? t : null; };
  const isEdge = (a, b) => { const i = order.indexOf(a), j = order.indexOf(b); return i >= 0 && j >= 0 && (Math.abs(i - j) === 1 || Math.abs(i - j) === order.length - 1); };
  const drawn = new Set();
  const seg = (a, b, dash) => { const k = [a, b].sort().join('-'); if (drawn.has(k) || isEdge(a, b)) return; drawn.add(k); F.add({ t: 'line', p: [V[a], V[b]], ...(dash ? { dash: 1 } : {}) }); F.feats.push({ n: `${a}${b} kesma`, a: V[a], b: V[b] }); };
  (Array.isArray(s.diags) ? s.diags : Array.isArray(s.segs) ? s.segs : []).forEach((k) => { const t = pair(k); if (t) seg(t[0], t[1]); });
  Object.entries(s.sides || {}).forEach(([k, txt]) => { const t = pair(k); if (t) seg(t[0], t[1]); });
  const many = drawn.size > 1;
  Object.entries(s.sides || {}).forEach(([k, txt]) => {
    const t = pair(k); if (!t) return; const a = V[t[0]], b = V[t[1]];
    if (many && !isEdge(t[0], t[1]) && order.length) { const q = add(a, mul(sub(b, a), 0.28)); let n = nrm([-(b[1] - a[1]), b[0] - a[0]]); if (n[1] > 0) n = mul(n, -1); F.lab(txt, q, n); F.check(txt, dist(M[t[0]], M[t[1]]), `${t[0]}${t[1]}`); }
    else F.edge(a, b, txt, c, `${t[0]}${t[1]}`, dist(M[t[0]], M[t[1]]));
  });
  const tri = (k) => { const t = toks(k); if (t.length === 3 && t.every(has)) return t; if (t.length === 1 && has(t[0])) { const i = order.indexOf(t[0]); if (i >= 0) return [order[(i + order.length - 1) % order.length], t[0], order[(i + 1) % order.length]]; } return null; };
  Object.entries(s.angles || {}).forEach(([k, txt]) => { const t = tri(k); if (t) F.ang(V[t[0]], V[t[1]], V[t[2]], txt, angDeg(M[t[0]], M[t[1]], M[t[2]]), `${t.join('')} burchak`); });
  (Array.isArray(s.right) ? s.right : []).forEach((k) => { const t = tri(k); if (t && !Object.keys(s.angles || {}).some((a) => tri(a) && tri(a)[1] === t[1])) F.add({ t: 'rmark', p: [V[t[0]], V[t[1]], V[t[2]]] }); });
}
// balandlik: uch → qarshi (a–b) to'g'ri chiziqqa perpendikulyar, asos tashqarisiga tushsa — davomi uzuq chiziq
function altitude(F, top, a, b, txt, val, what) {
  const d = nrm(sub(b, a)), t = dot(sub(top, a), d), foot = add(a, mul(d, t)), L = dist(a, b);
  F.add({ t: 'line', p: [top, foot], dash: 1 });
  if (t < 0) F.add({ t: 'line', p: [a, foot], dash: 1 }); if (t > L) F.add({ t: 'line', p: [b, foot], dash: 1 });
  F.add({ t: 'rmark', p: [top, foot, t < L / 2 ? b : a] });
  F.feats.push({ n: 'balandlik', a: top, b: foot });
  if (txt) { const m = mid(top, foot), bm = mid(a, b), dd = sub(bm, foot); F.lab(txt, m, len(dd) < 1e-6 ? d : nrm(dd)); F.check(txt, val, what); }
}

function solveTri(s, g) {   // s=[a,b,c] (BC, CA, AB), g=[A,B,C] gradus; null — noma'lum
  for (let it = 0; it < 8; it++) {
    const ka = g.filter((x) => x != null).length, ks = s.filter((x) => x != null).length;
    if (ka === 2) { const i = g.findIndex((x) => x == null); g[i] = 180 - g.reduce((t, x) => t + (x || 0), 0); continue; }
    if (ks === 3) { for (let i = 0; i < 3; i++) if (g[i] == null) { const x = s[i], y = s[(i + 1) % 3], z = s[(i + 2) % 3]; g[i] = Math.acos(Math.max(-1, Math.min(1, (y * y + z * z - x * x) / (2 * y * z)))) / D2R; } return; }
    if (ka === 3 && ks >= 1) { const i = s.findIndex((x) => x != null), k = s[i] / Math.sin(g[i] * D2R); for (let j = 0; j < 3; j++) if (s[j] == null) s[j] = k * Math.sin(g[j] * D2R); return; }
    if (ks === 2) {
      const i = s.findIndex((x) => x == null);
      if (g[i] != null) { const y = s[(i + 1) % 3], z = s[(i + 2) % 3]; s[i] = Math.sqrt(y * y + z * z - 2 * y * z * Math.cos(g[i] * D2R)); continue; }
      const j = [0, 1, 2].find((t) => t !== i && g[t] != null); if (j == null) return;
      const o = 3 - i - j, sn = (s[o] * Math.sin(g[j] * D2R)) / s[j]; if (sn > 1 + 1e-9) return;
      g[o] = Math.asin(Math.min(1, sn)) / D2R; continue;
    }
    return;
  }
}

const B = {};
B.triangle = (F) => {
  let s = F.spec; const nm = toks(s.names || 'ABC').concat(['A', 'B', 'C']).slice(0, 3);
  const S = [num(s.a), num(s.b), num(s.c)], G = [num(s.A), num(s.B), num(s.C)];
  if (s.right && toks(s.right).length) { const i = nm.indexOf(toks(s.right)[0]); if (i >= 0) G[i] = 90; }
  if (S.every((x) => x != null) && (S[0] + S[1] <= S[2] * 1.0001 || S[1] + S[2] <= S[0] * 1.0001 || S[0] + S[2] <= S[1] * 1.0001)) return "bunday tomonli uchburchak mavjud emas (uchburchak tengsizligi)";
  solveTri(S, G);
  if (S.some((x) => x == null) || G.some((x) => x == null || x <= 0.5)) return "uchburchak uchun yetarli o'lcham yo'q (3 tomon, 2 tomon va burchak yoki 2 burchak va tomon kerak) yoki bunday uchburchak mavjud emas";
  if (S[0] + S[1] <= S[2] * 1.0001 || S[1] + S[2] <= S[0] * 1.0001 || S[0] + S[2] <= S[1] * 1.0001) return "bunday tomonli uchburchak mavjud emas";
  // joylash: to'g'ri burchak — chap pastda, katetlar o'qlar bo'ylab; aks holda eng uzun tomon pastda
  const M = {}, r = G.findIndex((x) => Math.abs(x - 90) < 0.01);
  if (r >= 0) {
    const legs = [0, 1, 2].filter((j) => j !== r), j = S[legs[0]] >= S[legs[1]] ? legs[0] : legs[1], jv = 3 - r - j;
    M[nm[r]] = [0, 0]; M[nm[3 - r - j]] = [S[j], 0]; M[nm[j]] = [0, -S[jv]];
  } else {
    const m = S.indexOf(Math.max(...S)), u = (m + 1) % 3, w = (m + 2) % 3;
    M[nm[u]] = [0, 0]; M[nm[w]] = [S[m], 0]; M[nm[m]] = [S[w] * Math.cos(G[u] * D2R), -S[w] * Math.sin(G[u] * D2R)];
  }
  const sc = scaler(Object.values(M)), V = Object.fromEntries(nm.map((n) => [n, sc.P(M[n])]));
  if (r >= 0 && !(s.angles || {})[nm[r]]) F.spec = s = Object.assign({}, s, { right: [nm[r]].concat(Array.isArray(s.right) ? s.right : []) });
  const top = Object.keys(M).find((n) => M[n][1] < -1e-9 && !(r >= 0 && n === nm[r])) || nm[2];
  const base = nm.filter((n) => n !== top);
  if ((s.labels || {}).h) { const hv = Math.abs(M[top][1]); altitude(F, V[top], V[base[0]], V[base[1]], s.labels.h, hv, 'balandlik'); }
  planar(F, V, M, nm);
  const kind = r >= 0 ? "To'g'ri burchakli uchburchak" : Math.abs(S[0] - S[1]) < 1e-6 && Math.abs(S[1] - S[2]) < 1e-6 ? 'Teng tomonli uchburchak' : Math.abs(S[0] - S[1]) < 1e-6 || Math.abs(S[1] - S[2]) < 1e-6 || Math.abs(S[0] - S[2]) < 1e-6 ? 'Teng yonli uchburchak' : 'Uchburchak';
  F.name = kind;
  F.desc = `${kind} ${nm.join('')}: ${nm[1]}${nm[2]} = ${fmt(S[0])}, ${nm[2]}${nm[0]} = ${fmt(S[1])}, ${nm[0]}${nm[1]} = ${fmt(S[2])}; burchaklar ${nm[0]} = ${fmt(G[0])}°, ${nm[1]} = ${fmt(G[1])}°, ${nm[2]} = ${fmt(G[2])}°.${(s.labels || {}).h ? ` ${top} uchidan tushirilgan balandlik = ${fmt(Math.abs(M[top][1]))}.` : ''}`;
};
function quad(F, M, kind, desc, o = {}) {
  const s = F.spec, nm = toks(s.names || 'ABCD').concat(['A', 'B', 'C', 'D']).slice(0, 4), ks = ['A', 'B', 'C', 'D'];
  const MM = Object.fromEntries(ks.map((k, i) => [nm[i], M[k]])), sc = scaler(Object.values(MM)), V = Object.fromEntries(nm.map((n) => [n, sc.P(MM[n])]));
  if ((s.labels || {}).h) {
    const lo = Math.min(MM[nm[0]][0], MM[nm[1]][0]), hi = Math.max(MM[nm[0]][0], MM[nm[1]][0]), inAB = (x) => x >= lo - 1e-9 && x <= hi + 1e-9;
    const H = Math.abs(MM[nm[3]][1]);
    if (inAB(MM[nm[3]][0])) altitude(F, V[nm[3]], V[nm[0]], V[nm[1]], s.labels.h, H, 'balandlik');
    else if (inAB(MM[nm[2]][0])) altitude(F, V[nm[2]], V[nm[0]], V[nm[1]], s.labels.h, H, 'balandlik');
    else { const x = MM[nm[0]][0], d0 = Math.min(MM[nm[3]][0], MM[nm[2]][0]), d1 = Math.max(MM[nm[3]][0], MM[nm[2]][0]); const up = x >= d0 && x <= d1 ? nm[0] : nm[1]; altitude(F, V[up], V[nm[3]], V[nm[2]], s.labels.h, H, 'balandlik'); }   // pastki asos kichik — pastdan yuqori asosga
  }
  if (o.right) {
    let rr = o.right;
    if (o.anyRight) { const busy = new Set((Array.isArray(s.diags) ? s.diags : []).concat(Object.keys(s.sides || {})).flatMap((k) => { const t = toks(k); const i = nm.indexOf(t[0]), j = nm.indexOf(t[1]); return t.length === 2 && i >= 0 && j >= 0 && Math.abs(i - j) === 2 ? t : []; }).concat(Object.keys(s.angles || {}).flatMap(toks))); const f = [3, 0, 2, 1].find((i) => !busy.has(nm[i])); rr = f == null ? [] : [f]; }
    F.spec = Object.assign({}, F.spec, { right: rr.map((i) => nm[i]).concat(Array.isArray(s.right) ? s.right : []) });
  }
  planar(F, V, MM, nm, { par: (o.par || []).map(([i, j]) => [nm[i], nm[j]]) });
  const L = (i, j) => fmt(dist(MM[nm[i]], MM[nm[j]]));
  F.name = kind;
  F.desc = `${kind} ${nm.join('')} (${nm[0]} — chap past, ${nm[1]} — o'ng past, ${nm[2]} — o'ng yuqori, ${nm[3]} — chap yuqori): ${nm[0]}${nm[1]} = ${L(0, 1)}, ${nm[1]}${nm[2]} = ${L(1, 2)}, ${nm[2]}${nm[3]} = ${L(2, 3)}, ${nm[3]}${nm[0]} = ${L(3, 0)}; burchak ${nm[0]} = ${fmt(angDeg(MM[nm[3]], MM[nm[0]], MM[nm[1]]))}°, ${nm[1]} = ${fmt(angDeg(MM[nm[0]], MM[nm[1]], MM[nm[2]]))}°; balandlik ${fmt(Math.abs(MM[nm[3]][1]))}; diagonallar ${nm[0]}${nm[2]} = ${L(0, 2)}, ${nm[1]}${nm[3]} = ${L(1, 3)}.${desc ? ' ' + desc : ''}`;
}
B.rect = (F) => { const w = num(F.spec.w) || num(F.spec.a), h = num(F.spec.h) || num(F.spec.b); if (!w || !h) return "to'g'ri to'rtburchak uchun w va h kerak"; quad(F, { A: [0, 0], B: [w, 0], C: [w, -h], D: [0, -h] }, "To'g'ri to'rtburchak", '', { right: [0], anyRight: 1 }); };
B.square = (F) => { const a = num(F.spec.a); if (!a) return 'kvadrat uchun a kerak'; quad(F, { A: [0, 0], B: [a, 0], C: [a, -a], D: [0, -a] }, 'Kvadrat', '', { right: [0], anyRight: 1 }); };
B.parallelogram = (F) => {
  const s = F.spec, a = num(s.a), b = num(s.b), th = num(s.angle) || 60; if (!a || !b || th >= 180) return "parallelogramm uchun a, b va angle (0–180) kerak";
  const D = [b * Math.cos(th * D2R), -b * Math.sin(th * D2R)]; quad(F, { A: [0, 0], B: [a, 0], C: add([a, 0], D), D }, 'Parallelogramm', '', { right: Math.abs(th - 90) < 0.01 ? [0] : [] });
};
B.rhombus = (F) => {
  const s = F.spec; let a = num(s.a), th = num(s.angle);
  if (num(s.d1) && num(s.d2)) { a = Math.hypot(s.d1 / 2, s.d2 / 2); th = 2 * Math.atan(s.d2 / s.d1) / D2R; }
  if (!a || !th || th >= 180) return "romb uchun a va angle yoki d1, d2 kerak";
  const D = [a * Math.cos(th * D2R), -a * Math.sin(th * D2R)]; quad(F, { A: [0, 0], B: [a, 0], C: add([a, 0], D), D }, 'Romb', `Diagonallar o'zaro perpendikulyar.`);
};
B.trapezoid = (F) => {
  const s = F.spec, a = num(s.a), b = num(s.b); let h = num(s.h) || num(s.hv), x;
  if (!a || !b) return "trapetsiya uchun a (pastki asos AB) va b (yuqori asos DC) kerak";
  const type = s.type === 'right' ? 'right' : s.x != null && Number.isFinite(Number(s.x)) ? 'free' : 'iso';
  if (!h && num(s.leg) && type === 'iso') { const q = s.leg * s.leg - ((a - b) / 2) ** 2; if (q <= 0) return "bunday yon tomonli teng yonli trapetsiya mavjud emas"; h = Math.sqrt(q); }
  if (!h && num(s.leg) && type === 'right') { const q = s.leg * s.leg - (a - b) ** 2; if (q <= 0) return "bunday trapetsiya mavjud emas"; h = Math.sqrt(q); }
  if (!h && num(s.angle) && type === 'iso' && s.angle < 90 && a > b) h = ((a - b) / 2) * Math.tan(s.angle * D2R);
  if (!h) return "trapetsiya uchun h (balandlik soni) yoki leg yoki angle kerak";
  x = type === 'iso' ? (a - b) / 2 : type === 'right' ? 0 : Number(s.x);
  const kind = type === 'iso' ? 'Teng yonli trapetsiya' : type === 'right' ? "To'g'ri burchakli trapetsiya" : 'Trapetsiya';
  quad(F, { A: [0, 0], B: [a, 0], C: [x + b, -h], D: [x, -h] }, kind, `Asoslar AB ∥ DC.`, { par: [[0, 1], [3, 2]], right: type === 'right' ? [0, 3] : [] });
};
B.regular = (F) => {
  const s = F.spec, n = Math.round(Number(s.n)); let a = num(s.a); if (!(n >= 3 && n <= 12)) return 'muntazam ko\'pburchak uchun n 3..12';
  if (!a && num(s.R)) a = 2 * s.R * Math.sin(Math.PI / n); if (!a) return "muntazam ko'pburchak uchun a (tomon) kerak";
  const R = a / (2 * Math.sin(Math.PI / n)), def = 'ABCDEFGHIJKL'.slice(0, n), nm = toks(s.names || def).concat(def.split('')).slice(0, n);
  const M = {}; nm.forEach((k, i) => { const t = Math.PI / 2 + Math.PI / n - (2 * Math.PI * i) / n; M[k] = [R * Math.cos(t), R * Math.sin(t)]; });
  const O = [0, 0], sc = scaler(Object.values(M)), V = Object.fromEntries(nm.map((k) => [k, sc.P(M[k])]));
  if (s.center) { const cn = toks(s.center)[0] || 'O'; V[cn] = [0, 0]; M[cn] = O; F.add({ t: 'dot', c: [0, 0] }); F.vname(cn, [0, 0], [0.6, -0.8]); }
  planar(F, V, M, nm);
  const names = { 3: 'Teng tomonli uchburchak', 4: 'Kvadrat', 5: 'Muntazam beshburchak', 6: 'Muntazam oltiburchak', 8: 'Muntazam sakkizburchak' };
  F.name = names[n] || `Muntazam ${n}-burchak`;
  F.desc = `${F.name} ${nm.join('')}: tomoni ${fmt(a)}, ichki burchagi ${fmt(180 - 360 / n)}°, tashqi chizilgan aylana radiusi ${fmt(R)}, apofema ${fmt(R * Math.cos(Math.PI / n))}.`;
};
B.circle = (F) => {
  const s = F.spec, r = num(s.r) || (num(s.d) ? s.d / 2 : null); if (!r) return 'aylana uchun r kerak';
  const cn = s.center === '' || s.center === false ? null : toks(s.center || 'O')[0] || 'O';
  const M = {}, pts = {};
  if (s.inscribed) { const n = Math.round(Number(s.inscribed)); if (n >= 3 && n <= 12) { const nm = toks(s.names || 'ABCDEFGHIJKL'.slice(0, n)).slice(0, n); nm.forEach((k, i) => { pts[k] = (270 - 180 / n + (360 * i) / n) % 360; }); if (!s.polys) s.polys = [nm.join('')]; } }
  Object.entries(s.points || {}).forEach(([k, deg]) => { const t = toks(k)[0]; if (t && Number.isFinite(Number(deg))) pts[t] = Number(deg); });
  Object.entries(pts).forEach(([k, deg]) => { M[k] = [r * Math.cos(deg * D2R), -r * Math.sin(deg * D2R)]; });
  if (cn) M[cn] = [0, 0];
  const outer = s.outer === 'square' ? r : 0, sc = scaler([[-r - outer * 0, -r], [r, r]]), k = sc.k, V = Object.fromEntries(Object.keys(M).map((n) => [n, sc.P(M[n])])), R = r * k;
  if (s.outer === 'square') { const sq = [[-R, R], [R, R], [R, -R], [-R, -R]]; F.add({ t: 'poly', p: sq }); }
  if (s.sector) { const t = toks(s.sector); if (t.length === 3 && pts[t[0]] != null && pts[t[2]] != null) { let a0 = pts[t[0]], a1 = pts[t[2]]; while (a1 < a0) a1 += 360; const arr = [[0, 0]]; for (let i = 0; i <= 40; i++) { const d = (a0 + ((a1 - a0) * i) / 40) * D2R; arr.push([R * Math.cos(d), -R * Math.sin(d)]); } F.add({ t: 'poly', p: arr, fill: PASTEL[s.fill] || PASTEL.blue, nostroke: 1 }); if (!(s.segs || []).length) s.segs = []; s.segs = s.segs.concat([`${cn || 'O'}${t[0]}`, `${cn || 'O'}${t[2]}`]); if (!cn) { V.O = [0, 0]; M.O = [0, 0]; } } }
  F.add({ t: 'ell', c: [0, 0], rx: R, ry: R, ...(s.fill && !s.sector ? { fill: PASTEL[s.fill] } : {}) });
  F.feats.push({ n: 'aylana', c: [0, 0], r: R });
  (Array.isArray(s.polys) ? s.polys : []).forEach((pn) => { const t = toks(pn).filter((x) => V[x]); if (t.length >= 3) F.add({ t: 'poly', p: t.map((x) => V[x]) }); t.forEach((x, i) => F.feats.push({ n: `${x}${t[(i + 1) % t.length]} vatar`, a: V[x], b: V[t[(i + 1) % t.length]] })); });
  // radius/diametr: nuqtalardan bo'sh yo'nalishda
  const used = Object.values(pts).map((d) => d * D2R), free = [-30, 30, 150, 210, 0, 180, 90, 270].map((d) => d * D2R).sort((x, y) => Math.min(...used.map((u) => Math.abs(Math.atan2(Math.sin(y - u), Math.cos(y - u))))) - Math.min(...used.map((u) => Math.abs(Math.atan2(Math.sin(x - u), Math.cos(x - u))))))[0];
  if (s.labels?.r) { const t = s.labels.r, e = [R * Math.cos(free), -R * Math.sin(free)]; F.add({ t: 'line', p: [[0, 0], e] }); F.feats.push({ n: 'radius', a: [0, 0], b: e }); const n = nrm([-e[1], e[0]]); F.lab(t, mid([0, 0], e), n[1] < 0 ? n : mul(n, -1)); F.check(t, r, 'radius'); }
  if (s.labels?.d) { const t = s.labels.d, e = [R * Math.cos(free + Math.PI / 2), -R * Math.sin(free + Math.PI / 2)]; F.add({ t: 'line', p: [mul(e, -1), e] }); F.feats.push({ n: 'diametr', a: mul(e, -1), b: e }); const n = nrm([-e[1], e[0]]); F.lab(t, mul(e, 0.5), n[1] < 0 ? n : mul(n, -1)); F.check(t, 2 * r, 'diametr'); }
  if (cn) { F.add({ t: 'dot', c: [0, 0] }); }
  Object.entries(s.arcs || {}).forEach(([key, txt]) => { const t = toks(key); if (t.length !== 2 || pts[t[0]] == null || pts[t[1]] == null) return; let a0 = pts[t[0]], a1 = pts[t[1]]; let d = ((a1 - a0) % 360 + 360) % 360; if (d > 180) { [a0, a1] = [a1, a0]; d = 360 - d; } const m = (a0 + d / 2) * D2R, dir = [Math.cos(m), -Math.sin(m)]; F.lab(txt, mul(dir, R), dir); F.check(txt, d, `${t.join('')} yoy`, true); });
  decorate(F, V, M, [], [0, 0]);
  if (cn) { const dirs = Object.values(pts).map((d) => d * D2R).concat(s.labels?.r ? [free] : []).concat(s.labels?.d ? [free + Math.PI / 2, free - Math.PI / 2] : []); const gap = (x) => Math.min(...dirs.map((u) => Math.abs(Math.atan2(Math.sin(x - u), Math.cos(x - u))))); let best = -Math.PI * 0.75, bg = -1; for (let i = 0; i < 16; i++) { const x = -Math.PI * 0.75 + (i * Math.PI) / 8, g = dirs.length ? gap(x) : 1; if (g > bg + 1e-6) { bg = g; best = x; } } F.vname(cn, [0, 0], [Math.cos(best), -Math.sin(best)]); }
  Object.keys(pts).forEach((n) => { F.feats.push({ n: `${n} nuqta`, p: V[n] }); if (s.names !== '') F.vname(n, V[n], nrm(V[n])); });
  F.name = 'Aylana';
  const ps = Object.entries(pts).map(([n, d]) => `${n} (${fmt(d)}°)`).join(', ');
  F.desc = `Aylana: markazi ${cn || 'O'}, radiusi ${fmt(r)}, diametri ${fmt(2 * r)}.${ps ? ` Aylanadagi nuqtalar (markazdan qaraganda yo'nalish, 0° — o'ngga, soat miliga teskari): ${ps}.` : ''}${s.outer === 'square' ? ` Aylana tomoni ${fmt(2 * r)} bo'lgan kvadratga ichki chizilgan.` : ''}${s.inscribed ? ` Aylanaga muntazam ${s.inscribed}-burchak ichki chizilgan.` : ''}${s.sector ? ` ${s.sector} sektori bo'yalgan.` : ''}`;
  const segL = (Array.isArray(s.segs) ? s.segs : []).concat(Object.keys(s.sides || {})).map((k) => toks(k)).filter((t) => t.length === 2 && M[t[0]] && M[t[1]]);
  if (segL.length) F.desc += ' Kesmalar: ' + [...new Set(segL.map((t) => `${t.join('')} = ${fmt(dist(M[t[0]], M[t[1]]))}`))].join(', ') + '.';
};
B.transversal = (F) => {
  const s = F.spec, th = num(s.angle) || 60; if (th >= 180) return "angle 0..180 bo'lsin";
  const G = 5, u = [Math.cos(th * D2R), -Math.sin(th * D2R)], I1 = [0, 0], I2 = add(I1, mul(u, -G / Math.sin(th * D2R)));
  const sh = -(I1[0] + I2[0]) / 2, J1 = [I1[0] + sh, 0], J2 = [I2[0] + sh, G];
  const x0 = Math.min(J1[0], J2[0]) - 6, x1 = Math.max(J1[0], J2[0]) + 6, T0 = add(J1, mul(u, 3)), T1 = add(J2, mul(u, -3));
  const sc = scaler([[x0, -3], [x1, G + 3], T0, T1]), P = sc.P;
  const l1 = [P([x0, 0]), P([x1, 0])], l2 = [P([x0, G]), P([x1, G])], tt = [P(T0), P(T1)], j1 = P(J1), j2 = P(J2);
  F.add({ t: 'line', p: l1 }); F.add({ t: 'line', p: l2 }); F.add({ t: 'line', p: tt });
  F.add({ t: 'par', p: [P([x1 - 2.5, 0]), P([x1 - 1.5, 0])], n: 1 }); F.add({ t: 'par', p: [P([x1 - 2.5, G]), P([x1 - 1.5, G])], n: 1 });
  const ln = Array.isArray(s.lines) ? s.lines : [];
  if (ln[0]) F.lab(ln[0], l1[0], [-1, 0], 'name'); if (ln[1]) F.lab(ln[1], l2[0], [-1, 0], 'name'); if (ln[2]) F.lab(ln[2], tt[0], nrm(sub(tt[0], tt[1])), 'name');
  F.feats.push({ n: `${ln[0] || 'yuqori'} to'g'ri chiziq`, a: l1[0], b: l1[1] }, { n: `${ln[1] || 'pastki'} to'g'ri chiziq`, a: l2[0], b: l2[1] }, { n: 'kesuvchi', a: tt[0], b: tt[1] });
  const R = [1, 0], L = [-1, 0], U = u, Dn = mul(u, -1), pos = [[R, U], [U, L], [L, Dn], [Dn, R]], val = [th, 180 - th, th, 180 - th];
  Object.entries(s.marks || {}).forEach(([k, txt]) => { const i = Number(k) - 1; if (!(i >= 0 && i < 8)) return; const O = i < 4 ? j1 : j2, [a, b] = pos[i % 4]; F.ang(add(O, a), O, add(O, b), txt, val[i % 4], `${k}-burchak`); });
  F.name = 'Ikki parallel to\'g\'ri chiziq va kesuvchi';
  F.desc = `${ln[0] || 'Yuqori'} ∥ ${ln[1] || 'pastki'} gorizontal parallel to'g'ri chiziqlar, ularni ${ln[2] || 'kesuvchi'} kesadi. Burchaklar raqamlari: yuqori kesishmada 1 — o'ng-yuqori, 2 — chap-yuqori, 3 — chap-pastki, 4 — o'ng-pastki; pastki kesishmada 5–8 xuddi shu tartibda. Qiymatlar: 1, 3, 5, 7 = ${fmt(th)}°; 2, 4, 6, 8 = ${fmt(180 - th)}°.`;
};

/* ───────── fazoviy shakllar (qiya proyeksiya: chuqurlik 40° yuqori-o'ngga, 0.5 qisqargan) ───────── */
const KD = 0.5, CA = Math.cos(40 * D2R), SA = Math.sin(40 * D2R), VIEW = [KD * CA, -1, KD * SA];
const proj = (v) => [v[0] + KD * v[1] * CA, -(v[2] + KD * v[1] * SA)];
const s3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], d3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const x3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l3 = (a) => Math.hypot(...a);
function solid(F, V3, faces, names) {
  const s = F.spec, P0 = V3.map(proj), sc = scaler(P0), P = P0.map(sc.P), C = V3.reduce((t, v) => [t[0] + v[0] / V3.length, t[1] + v[1] / V3.length, t[2] + v[2] / V3.length], [0, 0, 0]);
  const base = s.fill === 'none' ? null : BASE[s.fill] || BASE.blue, vis = [], edges = new Map();
  faces.forEach((f, fi) => {
    let n = x3(s3(V3[f[1]], V3[f[0]]), s3(V3[f[2]], V3[f[0]])); const fc = f.reduce((t, i) => [t[0] + V3[i][0] / f.length, t[1] + V3[i][1] / f.length, t[2] + V3[i][2] / f.length], [0, 0, 0]);
    if (d3(n, s3(fc, C)) < 0) n = n.map((x) => -x); n = n.map((x) => x / (l3(n) || 1));
    const v = d3(n, VIEW) > 1e-6; vis[fi] = v;
    if (v && base) { const lt = Math.max(0, d3(n, [-0.35, -0.55, 0.76])); F.add({ t: 'poly', p: f.map((i) => P[i]), fill: mix(base, 0.9 - 0.12 * (1 - lt)), nostroke: 1 }); }
    f.forEach((a, i) => { const b = f[(i + 1) % f.length], k = a < b ? `${a}-${b}` : `${b}-${a}`; const e = edges.get(k) || { a, b, v: false }; e.v = e.v || v; edges.set(k, e); });
  });
  [...edges.values()].forEach((e) => { if (!e.v) F.add({ t: 'line', p: [P[e.a], P[e.b]], dash: 1, w: 1.8 }); });
  [...edges.values()].forEach((e) => { if (e.v) F.add({ t: 'line', p: [P[e.a], P[e.b]] }); });
  const c2 = centroid(P);
  const nm = toks(names).slice(0, V3.length), V = {}, M = {};
  nm.forEach((n, i) => { V[n] = P[i]; M[n] = V3[i]; F.feats.push({ n: `${n} uchi`, p: P[i] }); F.vname(n, P[i], nrm(sub(P[i], c2))); });
  return { P, k: sc.k, c: c2, V, M, P3: (v) => sc.P(proj(v)) };
}
const d3len = (a, b) => l3(s3(a, b));
function labels3(F, S, list) {   // [[kalit, a3, b3, nom, qiymat]]
  const L = F.spec.labels || {};
  list.forEach(([key, a, b, what, val, ref]) => { const txt = L[key]; F.feats.push({ n: what, a: S.P3(a), b: S.P3(b) }); if (txt == null || txt === '') return; if (Array.isArray(ref) && ref.length === 2) { F.lab(txt, mid(S.P3(a), S.P3(b)), ref); F.check(txt, val, what); } else F.edge(S.P3(a), S.P3(b), txt, ref ? S.P3(ref) : S.c, what, val); });
  // nomli kesmalar (sides) va qo'shimcha kesmalar
  const s = F.spec, seg = (k) => { const t = toks(k); return t.length === 2 && S.M[t[0]] && S.M[t[1]] ? t : null; };
  (Array.isArray(s.segs) ? s.segs : []).concat(Object.keys(s.sides || {})).forEach((k) => { const t = seg(k); if (t) F.add({ t: 'line', p: [S.V[t[0]], S.V[t[1]]], w: 2.2, col: 'aux' }); });
  Object.entries(s.sides || {}).forEach(([k, txt]) => { const t = seg(k); if (t) F.edge(S.V[t[0]], S.V[t[1]], txt, S.c, `${t.join('')}`, d3len(S.M[t[0]], S.M[t[1]])); });
}
B.box = (F) => {
  const s = F.spec, l = num(s.l) || num(s.a), w = num(s.w) || num(s.a), h = num(s.h) || num(s.a); if (!l || !w || !h) return "parallelepiped uchun l, w, h kerak";
  const V3 = [[0, 0, 0], [l, 0, 0], [l, w, 0], [0, w, 0], [0, 0, h], [l, 0, h], [l, w, h], [0, w, h]];
  const S = solid(F, V3, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], s.names || '');
  const cube = Math.abs(l - w) < 1e-9 && Math.abs(w - h) < 1e-9;
  if (F.spec.labels?.d) F.add({ t: 'line', p: [S.P3(V3[0]), S.P3(V3[6])], dash: 1, col: 'aux' });
  const fc = [l / 2, 0, h / 2];
  labels3(F, S, [['l', V3[0], V3[1], cube ? 'qirra' : 'uzunlik', l, fc], ['a', V3[0], V3[1], 'qirra', l, fc], ['h', V3[0], V3[4], 'balandlik', h, fc], ['w', V3[1], V3[2], 'eni', w], ['d', V3[0], V3[6], 'fazoviy diagonal', Math.hypot(l, w, h)]]);
  F.name = cube ? 'Kub' : "To'g'ri burchakli parallelepiped";
  F.desc = `${F.name}: uzunligi ${fmt(l)}, eni ${fmt(w)}, balandligi ${fmt(h)}; hajmi ${fmt(l * w * h)}, to'la sirti ${fmt(2 * (l * w + l * h + w * h))}, fazoviy diagonali ${fmt(Math.hypot(l, w, h))}. Ko'rinmas qirralar uzuq chiziq.`;
};
B.cube = (F) => { const a = num(F.spec.a); if (!a) return 'kub uchun a kerak'; F.spec = Object.assign({}, F.spec, { l: a, w: a, h: a }); return B.box(F); };
B.prism = (F) => {
  const s = F.spec, a = num(s.a), b = num(s.b), L = num(s.L) || num(s.l), ap = Number.isFinite(Number(s.apex)) ? Math.max(0, Math.min(1, Number(s.apex))) : 0;
  if (!a || !b || !L) return "uchburchakli prizma uchun a (asos), b (uchburchak balandligi), L (uzunlik) kerak";
  const V3 = [[0, 0, 0], [a, 0, 0], [ap * a, 0, b], [0, L, 0], [a, L, 0], [ap * a, L, b]];
  const S = solid(F, V3, [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]], s.names || '');
  if (ap > 0 && s.labels?.b) { F.add({ t: 'line', p: [S.P3(V3[2]), S.P3([ap * a, 0, 0])], dash: 1 }); F.add({ t: 'rmark', p: [S.P3(V3[2]), S.P3([ap * a, 0, 0]), S.P3(V3[1])] }); }
  if (ap === 0) F.add({ t: 'rmark', p: [S.P3(V3[2]), S.P3(V3[0]), S.P3(V3[1])] });
  const fc = [(a * (1 + ap)) / 3, 0, b / 3];
  labels3(F, S, [['a', V3[0], V3[1], 'uchburchak asosi', a, fc], ['b', ap > 0 ? [ap * a, 0, 0] : V3[0], V3[2], 'uchburchak balandligi', b, ap > 0 ? [1, 0] : fc], ['L', V3[1], V3[4], 'prizma uzunligi', L], ['c', V3[1], V3[2], 'uchburchak yon tomoni', Math.hypot(a * (1 - ap), b), [0.75, -0.66]]]);
  F.name = 'Uchburchakli prizma';
  F.desc = `Uchburchakli prizma: asosdagi uchburchak — asosi ${fmt(a)}, balandligi ${fmt(b)}${ap === 0 ? " (to'g'ri burchakli, katetlari " + fmt(a) + ' va ' + fmt(b) + ', gipotenuzasi ' + fmt(Math.hypot(a, b)) + ')' : ''}, yuzasi ${fmt((a * b) / 2)}; prizma uzunligi ${fmt(L)}; hajmi ${fmt((a * b * L) / 2)}.`;
};
B.pyramid = (F) => {
  const s = F.spec, l = num(s.l) || num(s.a), w = num(s.w) || num(s.a), h = num(s.h); if (!l || !w || !h) return "piramida uchun a (asos tomoni) va h kerak";
  const V3 = [[0, 0, 0], [l, 0, 0], [l, w, 0], [0, w, 0], [l / 2, w / 2, h]];
  const S = solid(F, V3, [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], s.names || '');
  const O = [l / 2, w / 2, 0], Mf = [l / 2, 0, 0];
  if (s.labels?.h || s.showH) { F.add({ t: 'line', p: [S.P3(V3[4]), S.P3(O)], dash: 1 }); F.add({ t: 'rmark', p: [S.P3(V3[4]), S.P3(O), S.P3(Mf)] }); F.add({ t: 'dot', c: S.P3(O) }); }
  if (s.labels?.s) F.add({ t: 'line', p: [S.P3(V3[4]), S.P3(Mf)], w: 2, col: 'aux' });
  const slant = Math.hypot(h, w / 2), edge = Math.hypot(l / 2, w / 2, h);
  labels3(F, S, [['a', V3[0], V3[1], 'asos tomoni', l], ['w', V3[1], V3[2], 'asos eni', w], ['h', V3[4], O, 'balandlik', h, [1, 0]], ['s', V3[4], Mf, 'apofema (yon yoq balandligi)', slant, [-1, 0]], ['e', V3[1], V3[4], 'yon qirra', edge]]);
  F.name = Math.abs(l - w) < 1e-9 ? "Muntazam to'rtburchakli piramida" : "To'rtburchakli piramida";
  F.desc = `${F.name}: asosi ${fmt(l)} × ${fmt(w)}, balandligi ${fmt(h)}, apofemasi (old yoq balandligi) ${fmt(slant)}, yon qirrasi ${fmt(edge)}; hajmi ${fmt((l * w * h) / 3)}.`;
};
// aylanma jismlar
const RY = 0.3;
function ellPts(c, rx, ry, a0, a1, n = 36) { const out = []; for (let i = 0; i <= n; i++) { const t = a0 + ((a1 - a0) * i) / n; out.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return out; }
function shade(F, p, t) { const s = F.spec, base = s.fill === 'none' ? null : BASE[s.fill] || BASE.blue; if (base) F.add({ t: 'poly', p, fill: mix(base, t), nostroke: 1 }); }
function radiusLine(F, c, R, txt, val, dash, what, below) { const e = [c[0] + R, c[1]]; F.add({ t: 'line', p: [c, e], ...(dash ? { dash: 1 } : {}), w: 2.2 }); F.add({ t: 'dot', c }); F.feats.push({ n: what || 'radius', a: c, b: e }); if (txt) { F.lab(txt, mid(c, e), [0, below ? 1 : -1]); F.check(txt, val, what || 'radius'); } }
B.cylinder = (F) => {
  const s = F.spec, r = num(s.r) || (num(s.d) ? s.d / 2 : null), h = num(s.h); if (!r || !h) return 'silindr uchun r va h kerak';
  const k = TARGET / Math.max(2 * r, h + 2 * r * RY), R = r * k, H = h * k, ry = R * RY, top = [0, -H], L = s.labels || {};
  shade(F, [[-R, -H], [R, -H]].concat(ellPts([0, 0], R, ry, 0, Math.PI)), 0.88);
  shade(F, ellPts(top, R, ry, 0, 2 * Math.PI), 0.8);
  F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: Math.PI, a1: 2 * Math.PI, dash: 1, w: 1.8 });
  F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: 0, a1: Math.PI }); F.add({ t: 'ell', c: top, rx: R, ry });
  F.add({ t: 'line', p: [[-R, 0], [-R, -H]] }); F.add({ t: 'line', p: [[R, 0], [R, -H]] });
  if (L.r) radiusLine(F, top, R, L.r, r, false, 'radius', true);
  if (L.d) { F.add({ t: 'line', p: [[-R, -H], [R, -H]], w: 2.2 }); F.lab(L.d, [0, -H - ry], [0, -1]); F.check(L.d, 2 * r, 'diametr'); F.feats.push({ n: 'diametr', a: [-R, -H], b: [R, -H] }); }
  if (L.h) { F.lab(L.h, [R, -H / 2], [1, 0]); F.check(L.h, h, 'balandlik'); }
  F.feats.push({ n: 'balandlik', a: [R, 0], b: [R, -H] });
  F.name = 'Silindr';
  F.desc = `Silindr: asos radiusi ${fmt(r)} (diametri ${fmt(2 * r)}), balandligi ${fmt(h)}; hajmi ${fmt(Math.PI * r * r * h)} (= ${fmt(r * r * h)}π), yon sirti ${fmt(2 * r * h)}π.`;
};
B.cone = (F) => {
  const s = F.spec, L = s.labels || {}; let r = num(s.r) || (num(s.d) ? s.d / 2 : null), h = num(s.h);
  if (r && !h && num(s.l) && s.l > r) h = Math.sqrt(s.l * s.l - r * r); if (h && !r && num(s.l) && s.l > h) r = Math.sqrt(s.l * s.l - h * h);
  if (!r || !h) return 'konus uchun r va h (yoki l) kerak';
  const k = TARGET / Math.max(2 * r, h + r * RY), R = r * k, H = h * k, ry = R * RY, A = [0, -H];
  const t1 = Math.asin(Math.max(-1, -ry / H)), t2 = Math.PI - t1, T1 = [R * Math.cos(t1), ry * Math.sin(t1)], T2 = [R * Math.cos(t2), ry * Math.sin(t2)];
  shade(F, [A].concat(ellPts([0, 0], R, ry, t1, t2)), 0.86);
  F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: t2, a1: t1 + 2 * Math.PI, dash: 1, w: 1.8 }); F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: t1, a1: t2 });
  F.add({ t: 'line', p: [A, T1] }); F.add({ t: 'line', p: [A, T2] });
  if (L.h || s.showH) { F.add({ t: 'line', p: [A, [0, 0]], dash: 1, w: 2 }); F.add({ t: 'rmark', p: [A, [0, 0], [R, 0]] }); if (L.h) { F.lab(L.h, [0, -H / 2], [-1, 0]); F.check(L.h, h, 'balandlik'); } F.feats.push({ n: 'balandlik', a: A, b: [0, 0] }); }
  if (L.r) radiusLine(F, [0, 0], R, L.r, r, true, 'radius', true);
  if (L.l) { F.edge(A, T1, L.l, [0, -H / 2], 'yasovchi', Math.hypot(r, h)); }
  F.feats.push({ n: 'yasovchi', a: A, b: T1 });
  F.name = 'Konus';
  F.desc = `Konus: asos radiusi ${fmt(r)}, balandligi ${fmt(h)}, yasovchisi ${fmt(Math.hypot(r, h))}; hajmi ${fmt((Math.PI * r * r * h) / 3)} (= ${fmt((r * r * h) / 3)}π).`;
};
B.sphere = (F) => {
  const s = F.spec, L = s.labels || {}, r = num(s.r) || (num(s.d) ? s.d / 2 : null); if (!r) return 'shar uchun r kerak';
  const R = TARGET / 2, ry = R * RY;
  shade(F, ellPts([0, 0], R, R, 0, 2 * Math.PI, 60), 0.86);
  F.add({ t: 'ell', c: [0, 0], rx: R, ry: R });
  F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: Math.PI, a1: 2 * Math.PI, dash: 1, w: 1.6 }); F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: 0, a1: Math.PI, w: 2 });
  if (L.r || !L.d) radiusLine(F, [0, 0], R, L.r, r);
  if (L.d) { F.add({ t: 'line', p: [[-R, 0], [R, 0]], w: 2.2 }); F.lab(L.d, [-R / 2, 0], [0, -1]); F.check(L.d, 2 * r, 'diametr'); }
  F.feats.push({ n: 'shar', c: [0, 0], r: R });
  F.name = 'Shar';
  F.desc = `Shar: radiusi ${fmt(r)}; hajmi ${fmt((4 / 3) * Math.PI * r ** 3)} (= ${fmt((4 / 3) * r ** 3)}π), sirti ${fmt(4 * r * r)}π.`;
};
B.hemisphere = (F) => {
  const s = F.spec, L = s.labels || {}, r = num(s.r) || (num(s.d) ? s.d / 2 : null); if (!r) return 'yarim shar uchun r kerak';
  const R = TARGET / 2, ry = R * RY;
  shade(F, ellPts([0, 0], R, R, Math.PI, 2 * Math.PI, 40).concat(ellPts([0, 0], R, ry, 0, Math.PI, 30)), 0.86);
  F.add({ t: 'ell', c: [0, 0], rx: R, ry: R, a0: Math.PI, a1: 2 * Math.PI });
  F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: Math.PI, a1: 2 * Math.PI, dash: 1, w: 1.8 }); F.add({ t: 'ell', c: [0, 0], rx: R, ry, a0: 0, a1: Math.PI });
  radiusLine(F, [0, 0], R, L.r, r, true);
  F.name = 'Yarim shar';
  F.desc = `Yarim shar: radiusi ${fmt(r)}; hajmi ${fmt((2 / 3) * Math.PI * r ** 3)} (= ${fmt((2 / 3) * r ** 3)}π).`;
};

/* ───────── koordinata tekisligi ───────── */
// {"fig":"coord","x":[-6,6],"y":[-4,8],"graphs":[{"f":"line","m":2,"b":1}, {"f":"quad","a":1,"h":2,"k":-1,"marks":["vertex","roots"]}, ...],
//  "points":{"A":[2,5]},"coords":true,"segs":["AB"],"polys":["ABC"]}
export const GCOL = ['#2F6FED', '#C8333A', '#0F8A55', '#6A4CE0', '#C27A00'];
const neg = (v) => (v < 0 ? '−' : ''), nf = (v) => fmt(Math.abs(v)), sv = (v) => neg(v) + nf(v);
const term = (c, x, first) => { if (Math.abs(c) < 1e-12) return ''; const a = Math.abs(c), k = a === 1 && x ? '' : fmt(a); return first ? `${neg(c)}${k}${x}` : ` ${c < 0 ? '−' : '+'} ${k}${x}`; };
function polyEq(cs) {   // cs: [c0, c1, c2, ...] → "y = x² − 4x + 3"
  const sup = ['', '', '²', '³', '⁴', '⁵']; let out = '';
  for (let i = cs.length - 1; i >= 0; i--) { const t = term(cs[i], i === 0 ? '' : i === 1 ? 'x' : 'x' + sup[i], !out); if (t) out += t; }
  return 'y = ' + (out || '0');
}
const pt = (x, y) => `(${sv(x)}, ${sv(y)})`;
function graphOf(g) {
  const f = String(g.f || g.type || '').toLowerCase(), N = (v) => (v == null || v === '' ? null : Number(v)), ok = (...a) => a.every((v) => Number.isFinite(v));
  if (f === 'vline' || (f === 'line' && g.x != null && g.m == null && !g.p)) { const x0 = N(g.x); if (!ok(x0)) return null; return { kind: 'vline', x0, eq: `x = ${sv(x0)}`, key: [[x0, 0]], d: `vertikal to'g'ri chiziq x = ${sv(x0)}` }; }
  if (f === 'line' || f === 'ineq') {
    let m = N(g.m), b = N(g.b);
    if (Array.isArray(g.p) && g.p.length === 2) { const [[x1, y1], [x2, y2]] = g.p.map((q) => q.map(Number)); if (!ok(x1, y1, x2, y2) || x1 === x2) return null; m = (y2 - y1) / (x2 - x1); b = y1 - m * x1; }
    if (!ok(m, b)) return null;
    const eq = polyEq([b, m]), key = [[0, b]].concat(m ? [[-b / m, 0]] : []);
    if (f === 'ineq') { const op = ['>', '>=', '<', '<='].includes(g.op) ? g.op : '>='; const sym = { '>': '>', '>=': '≥', '<': '<', '<=': '≤' }[op]; return { kind: 'ineq', m, b, op, f: (x) => m * x + b, eq: eq.replace('=', sym), key, d: `${eq.replace('=', sym)} tengsizligi: chegara to'g'ri chiziq ${op.length === 1 ? 'uzuq (kirmaydi)' : 'yaxlit (kiradi)'}, ${op[0] === '>' ? 'yuqori' : 'pastki'} soha bo'yalgan` }; }
    return { kind: 'line', m, b, f: (x) => m * x + b, eq, key, d: `${eq} — to'g'ri chiziq, burchak koeffitsienti ${sv(m)}, y o'qini ${pt(0, b)} da${m ? `, x o'qini ${pt(-b / m, 0)} da` : ''} kesadi` };
  }
  if (f === 'quad' || f === 'parabola') {
    let a = N(g.a), b = N(g.b), c = N(g.c);
    if (g.h != null || g.k != null) { const h = N(g.h) || 0, k = N(g.k) || 0; if (!ok(a)) return null; b = -2 * a * h; c = a * h * h + k; }
    if (!ok(a, b, c) || a === 0) return null;
    const h = -b / (2 * a), k = c - (b * b) / (4 * a), D = b * b - 4 * a * c, roots = D < -1e-12 ? [] : D < 1e-12 ? [h] : [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((p, q) => p - q);
    return { kind: 'quad', f: (x) => a * x * x + b * x + c, eq: polyEq([c, b, a]), key: [[h, k], [0, c]].concat(roots.map((r) => [r, 0])), vertex: [h, k], roots, yint: c,
      d: `${polyEq([c, b, a])} — parabola, shoxlari ${a > 0 ? 'yuqoriga' : 'pastga'}, uchi ${pt(h, k)}, simmetriya o'qi x = ${sv(h)}, ${roots.length ? `x o'qini ${roots.map((r) => sv(r)).join(' va ')} da kesadi` : "x o'qini kesmaydi"}, y o'qini ${pt(0, c)} da` };
  }
  if (f === 'abs') { const a = N(g.a) ?? 1, h = N(g.h) || 0, k = N(g.k) || 0; if (!ok(a, h, k) || !a) return null; const eq = `y = ${a === 1 ? '' : a === -1 ? '−' : sv(a)}|x${h ? ` ${h > 0 ? '−' : '+'} ${nf(h)}` : ''}|${k ? ` ${k < 0 ? '−' : '+'} ${nf(k)}` : ''}`; return { kind: 'abs', f: (x) => a * Math.abs(x - h) + k, eq, key: [[h, k], [0, a * Math.abs(h) + k]], vertex: [h, k], d: `${eq} — modul grafigi, uchi ${pt(h, k)}` }; }
  if (f === 'exp') { const a = N(g.a) ?? 1, b = N(g.b), k = N(g.k) || 0; if (!ok(a, b, k) || b <= 0 || b === 1 || !a) return null; const eq = `y = ${a === 1 ? '' : sv(a) + '·'}${fmt(b)}ˣ${k ? ` ${k < 0 ? '−' : '+'} ${nf(k)}` : ''}`; return { kind: 'exp', f: (x) => a * Math.pow(b, x) + k, eq, key: [[0, a + k]], yint: a + k, d: `${eq} — ko'rsatkichli funksiya, y o'qini ${pt(0, a + k)} da kesadi, ${b > 1 ? "o'suvchi" : 'kamayuvchi'}${k ? `, asimptota y = ${sv(k)}` : ''}` }; }
  if (f === 'poly') { const cs = (Array.isArray(g.c) ? g.c : []).map(Number); if (!cs.length || cs.length > 6 || !cs.every(Number.isFinite)) return null; const fx = (x) => cs.reduce((s2, c, i) => s2 + c * Math.pow(x, i), 0); const roots = []; for (let x = -12; x < 12; x += 0.01) { const y1 = fx(x), y2 = fx(x + 0.01); if (y1 === 0) roots.push(x); else if (y1 * y2 < 0) roots.push(x + (0.01 * y1) / (y1 - y2)); } const rr = roots.map((r) => Math.round(r * 1000) / 1000); return { kind: 'poly', f: fx, eq: polyEq(cs), key: [[0, cs[0]]].concat(rr.map((r) => [r, 0])), roots: rr, yint: cs[0], d: `${polyEq(cs)} — ko'phad grafigi, y o'qini ${pt(0, cs[0])} da${rr.length ? `, x o'qini ${rr.map((r) => sv(r)).join(', ')} da` : ''} kesadi` }; }
  if (f === 'circle') { const h = N(g.h) || 0, k = N(g.k) || 0, r = N(g.r); if (!ok(h, k, r) || r <= 0) return null; const eq = `(x${h ? ` ${h > 0 ? '−' : '+'} ${nf(h)}` : ''})² + (y${k ? ` ${k > 0 ? '−' : '+'} ${nf(k)}` : ''})² = ${fmt(r * r)}`; return { kind: 'circle', h, k, r, eq: (h ? eq : eq.replace('(x)²', 'x²')).replace('(y)²', 'y²'), key: [[h - r, k], [h + r, k], [h, k - r], [h, k + r], [h, k]], d: `aylana, markazi ${pt(h, k)}, radiusi ${fmt(r)}` }; }
  return null;
}
// grafik yozuvi (masalan «y = 2x + 1») haqiqiy grafikka mosmi — bir nechta nuqtada solishtiriladi
function exprFn(label) {
  let t = plain(label, 60).replace(/\s+/g, '').replace(/^(y|f\(x\)|g\(x\)|h\(x\))=/, '');
  if (!t || /[=<>≤≥]/.test(t)) return null;
  t = t.replace(/−/g, '-').replace(/·|×/g, '*').replace(/²/g, '^2').replace(/³/g, '^3').replace(/ˣ/g, '^x').replace(/\|([^|]+)\|/g, 'A($1)').replace(/\^/g, '**').replace(/(\d),(\d)/g, '$1.$2');
  t = t.replace(/(\d|\))(?=[x(A])/g, '$1*').replace(/x(?=[\d(A])/g, 'x*').replace(/\)(?=\d)/g, ')*');
  if (/[^\dx+\-*/().A]/.test(t)) return null;
  try { const fn = Function('x', 'A', `"use strict";return (${t});`); fn(1.3, Math.abs); return (x) => fn(x, Math.abs); } catch (e) { return null; }
}
B.coord = (F) => {
  const s = F.spec, gs = [];
  for (const g of Array.isArray(s.graphs) ? s.graphs.slice(0, 5) : []) { const G = graphOf(g || {}); if (!G) return `grafik noto'g'ri berilgan: ${JSON.stringify(g).slice(0, 80)}`; G.src = g; gs.push(G); }
  const P0 = {}; Object.entries(s.points || {}).forEach(([k, v]) => { const n = toks(k)[0]; if (n && Array.isArray(v) && v.length === 2 && v.every((q) => Number.isFinite(Number(q)))) P0[n] = [Number(v[0]), Number(v[1])]; });
  if (!gs.length && !Object.keys(P0).length && !(Array.isArray(s.x) && Array.isArray(s.y))) return "koordinata tekisligida kamida bitta grafik yoki nuqta kerak";
  // oyna: berilgan bo'lsa shu, aks holda muhim nuqtalar + 2
  let [x0, x1] = Array.isArray(s.x) ? s.x.map(Number) : [NaN, NaN], [y0, y1] = Array.isArray(s.y) ? s.y.map(Number) : [NaN, NaN];
  if (!(x1 > x0 && y1 > y0)) {
    const ks = gs.flatMap((g) => g.key).concat(Object.values(P0)).filter((q) => Math.abs(q[0]) < 60 && Math.abs(q[1]) < 60);
    const xs = ks.map((q) => q[0]).concat([0]), ys = ks.map((q) => q[1]).concat([0]);
    x0 = Math.floor(Math.min(...xs)) - 2; x1 = Math.ceil(Math.max(...xs)) + 2; y0 = Math.floor(Math.min(...ys)) - 2; y1 = Math.ceil(Math.max(...ys)) + 2;
    const grow = (a, b, n) => { const d = n - (b - a); return d > 0 ? [a - Math.floor(d / 2), b + Math.ceil(d / 2)] : [a, b]; };
    [x0, x1] = grow(x0, x1, 8); [y0, y1] = grow(y0, y1, 8);
  }
  if (x1 - x0 > 80 || y1 - y0 > 80) return "oyna juda katta (x va y oralig'i 80 dan oshmasin)";
  const span = Math.max(x1 - x0, y1 - y0), step = span <= 16 ? 1 : span <= 32 ? 2 : span <= 70 ? 5 : 10, k = 14 / span;
  const P = (x, y) => [x * k, -y * k], inside = (x, y) => x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9;
  // 1) tengsizlik sohalari
  gs.forEach((g, i) => { if (g.kind !== 'ineq') return; const up = g.op[0] === '>'; const yb = up ? y1 : y0, arr = []; for (let j = 0; j <= 60; j++) { const x = x0 + ((x1 - x0) * j) / 60; arr.push(P(x, Math.max(y0, Math.min(y1, g.f(x))))); } arr.push(P(x1, yb), P(x0, yb)); F.add({ t: 'poly', p: arr, fill: mix(GCOL[i], 0.86), nostroke: 1 }); });
  // 2) katak va o'qlar
  const first = (a) => Math.ceil(a / step - 1e-9) * step;
  for (let x = first(x0); x <= x1 + 1e-9; x += step) if (Math.abs(x) > 1e-9) F.add({ t: 'line', p: [P(x, y0), P(x, y1)], col: 'grid', w: 1 });
  for (let y = first(y0); y <= y1 + 1e-9; y += step) if (Math.abs(y) > 1e-9) F.add({ t: 'line', p: [P(x0, y), P(x1, y)], col: 'grid', w: 1 });
  const ax = Math.max(y0, Math.min(y1, 0)), ay = Math.max(x0, Math.min(x1, 0)), A = 0.32;
  F.add({ t: 'line', p: [P(x0, ax), add(P(x1, ax), [A, 0])], w: 1.8 }); F.add({ t: 'poly', p: [add(P(x1, ax), [A + 0.42, 0]), add(P(x1, ax), [A, -0.2]), add(P(x1, ax), [A, 0.2])], fill: '#12172B', nostroke: 1 });
  F.add({ t: 'line', p: [P(ay, y0), add(P(ay, y1), [0, -A])], w: 1.8 }); F.add({ t: 'poly', p: [add(P(ay, y1), [0, -A - 0.42]), add(P(ay, y1), [-0.2, -A]), add(P(ay, y1), [0.2, -A])], fill: '#12172B', nostroke: 1 });
  F.parts.push({ t: 'label', ...{ x: P(x1, ax)[0] + 0.35, y: P(x1, ax)[1] + 0.55, s: 'x', kind: 'axis', hw: 0.25 } }, { t: 'label', x: P(ay, y1)[0] + 0.5, y: P(ay, y1)[1] - 0.25, s: 'y', kind: 'axis', hw: 0.25 });
  const every = (x1 - x0) / step > 16 || (y1 - y0) / step > 16 ? 2 : 1, tick = (v) => Math.round(v / step) % every === 0;
  for (let x = first(x0); x <= x1 - step / 2; x += step) { if (Math.abs(x) < 1e-9 || !tick(x)) continue; const q = P(x, ax); F.add({ t: 'line', p: [add(q, [0, -0.12]), add(q, [0, 0.12])], w: 1.5 }); const L = { t: 'label', x: q[0], y: q[1] + 0.48, s: sv(x), kind: 'tick', hw: sv(x).length * 0.15 }; F.parts.push(L); F.labels.push(L); }
  for (let y = first(y0); y <= y1 - step / 2; y += step) { if (Math.abs(y) < 1e-9 || !tick(y)) continue; const q = P(ay, y); F.add({ t: 'line', p: [add(q, [-0.12, 0]), add(q, [0.12, 0])], w: 1.5 }); const t = sv(y), L = { t: 'label', x: q[0] - 0.22 - t.length * 0.14, y: q[1], s: t, kind: 'tick', hw: t.length * 0.15 }; F.parts.push(L); F.labels.push(L); }
  if (ax === 0 && ay === 0) { const L = { t: 'label', x: -0.36, y: 0.42, s: 'O', kind: 'tick', hw: 0.2 }; F.parts.push(L); F.labels.push(L); }
  F.feats.push({ n: "x o'qi", a: P(x0, ax), b: P(x1, ax) }, { n: "y o'qi", a: P(ay, y0), b: P(ay, y1) });
  // 3) grafiklar (oyna bilan kesilgan)
  const edge = (a, b) => { let lo = 0, hi = 1; for (let it = 0; it < 22; it++) { const m = (lo + hi) / 2, q = [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m]; if (inside(q[0], q[1])) lo = m; else hi = m; } return [a[0] + (b[0] - a[0]) * lo, a[1] + (b[1] - a[1]) * lo]; };
  const runs = (pts) => { const out = []; let cur = null; for (let j = 0; j < pts.length; j++) { const q = pts[j], inn = q && Number.isFinite(q[1]) && inside(q[0], q[1]), pv = pts[j - 1]; if (inn) { if (!cur) { cur = []; if (pv && Number.isFinite(pv[1])) cur.push(edge(q, pv)); } cur.push(q); } else if (cur) { if (q && Number.isFinite(q[1])) cur.push(edge(pv, q)); out.push(cur); cur = null; } } if (cur) out.push(cur); return out.filter((r) => r.length > 1); };
  const vis = [];
  gs.forEach((g, i) => {
    let pts;
    if (g.kind === 'vline') pts = [[g.x0, y0 - 1], [g.x0, y1 + 1]].map((q) => q);
    else if (g.kind === 'circle') { pts = []; for (let j = 0; j <= 240; j++) { const t = (2 * Math.PI * j) / 240; pts.push([g.h + g.r * Math.cos(t), g.k + g.r * Math.sin(t)]); } }
    else { pts = []; for (let j = 0; j <= 600; j++) { const x = x0 + ((x1 - x0) * j) / 600; pts.push([x, g.f(x)]); } }
    const rs = g.kind === 'vline' ? (g.x0 >= x0 && g.x0 <= x1 ? [[[g.x0, y0], [g.x0, y1]]] : []) : runs(pts);
    rs.forEach((r) => { F.add({ t: 'open', p: r.map((q) => P(q[0], q[1])), col: 'g' + i, w: 3, ...(g.kind === 'ineq' && g.op.length === 1 ? { dash: 1 } : {}) }); for (let j = 0; j + 1 < r.length; j += 30) F.feats.push({ n: `${g.eq} grafigi`, a: P(...r[j]), b: P(...r[Math.min(r.length - 1, j + 30)]) }); });
    vis.push(rs);
    if (!rs.length) F.errors.push(`${g.eq} grafigi oynaga tushmadi`);
  });
  // 4) belgilangan nuqtalar: uch, ildizlar, y o'qi bilan kesishish, grafiklar kesishmasi
  const dots = [], addDot = (x, y, why) => { if (!inside(x, y) || dots.some((d) => Math.abs(d[0] - x) < 1e-6 && Math.abs(d[1] - y) < 1e-6)) return; dots.push([x, y, why]); };
  gs.forEach((g, i) => { const mk = Array.isArray(g.src.marks) ? g.src.marks : []; if (mk.includes('vertex') && g.vertex) addDot(g.vertex[0], g.vertex[1], 'uchi'); if (mk.includes('roots')) (g.roots || (g.kind === 'line' && g.m ? [-g.b / g.m] : [])).forEach((r) => addDot(r, 0, "x o'qi bilan kesishish")); if (mk.includes('yint') && g.f) addDot(0, g.f(0), "y o'qi bilan kesishish"); if (mk.includes('center') && g.kind === 'circle') addDot(g.h, g.k, 'markaz'); });
  if (s.intersections) for (let i = 0; i < gs.length; i++) for (let j = i + 1; j < gs.length; j++) { const a = gs[i], b = gs[j]; if (!a.f || !b.f) continue; const d = (x) => a.f(x) - b.f(x); for (let t = 0; t < 1200; t++) { const xa = x0 + ((x1 - x0) * t) / 1200, xb = x0 + ((x1 - x0) * (t + 1)) / 1200, da = d(xa), db = d(xb); if (Math.abs(da) < 1e-9) addDot(xa, a.f(xa), 'kesishish'); else if (da * db < 0) { let lo = xa, hi = xb; for (let it = 0; it < 40; it++) { const m = (lo + hi) / 2; if (d(lo) * d(m) <= 0) hi = m; else lo = m; } const xr = Math.round(((lo + hi) / 2) * 1e6) / 1e6; addDot(xr, a.f(xr), 'kesishish'); } } }
  // yozuvlarni joylash: bir necha joy sinab, chiziqlar va boshqa yozuvlardan eng bo'sh joy tanlanadi
  const avoid = [], W0 = P(x0, y1), W1 = P(x1, y0);
  F.parts.forEach((q) => { if ((q.t === 'open' || q.t === 'line' || q.t === 'poly') && q.col !== 'grid' && !q.nostroke) { const ps = q.t === 'poly' ? q.p.concat([q.p[0]]) : q.p; for (let j = 0; j + 1 < ps.length; j++) { const a2 = ps[j], b2 = ps[j + 1], n = Math.max(1, Math.ceil(dist(a2, b2) / 0.2)); for (let t = 0; t <= n; t++) avoid.push([a2[0] + ((b2[0] - a2[0]) * t) / n, a2[1] + ((b2[1] - a2[1]) * t) / n]); } } });
  const DIRS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [Math.cos((i * Math.PI) / 4 - Math.PI / 4), Math.sin((i * Math.PI) / 4 - Math.PI / 4)]);
  const score = (c, hw, hh) => { let sc = 0; for (const q of avoid) if (Math.abs(q[0] - c[0]) < hw + 0.12 && Math.abs(q[1] - c[1]) < hh + 0.1) sc += 6; for (const L of F.labels) if (Math.abs(L.x - c[0]) < L.hw + hw + 0.05 && Math.abs(L.y - c[1]) < 0.82) sc += 60; if (c[0] - hw < W0[0] - 0.2 || c[0] + hw > W1[0] + 0.6 || c[1] - hh < W0[1] - 0.3 || c[1] + hh > W1[1] + 0.3) sc += 40; return sc; };
  const place = (txt, anchors, kind, max, hwK) => {   // anchors: [[nuqta, [yo'nalishlar]]]
    const t = kind === 'name' ? show(txt) : plain(txt, max || 24); if (!t) return; const hw = t.length * (hwK || 0.2) + 0.12, hh = 0.42;
    let best = null;
    anchors.forEach(([q, dirs, bias]) => dirs.forEach((d) => [0, 0.45].forEach((extra) => { const off = 0.22 + Math.abs(d[0]) * hw + Math.abs(d[1]) * hh + extra, c = add(q, mul(d, off)), sc = score(c, hw, hh) + extra * 4 + (bias || 0); if (!best || sc < best.sc) best = { sc, c }; })));
    const L = { t: 'label', x: best.c[0], y: best.c[1], s: t, kind, hw }; F.labels.push(L); F.parts.push(L);
  };
  dots.forEach(([x, y]) => { F.add({ t: 'dot', c: P(x, y), r: 4.2 }); if (s.coords) place(pt(x, y), [[P(x, y), DIRS]], 'val'); });
  // 5) nomli nuqtalar, kesmalar, ko'pburchaklar
  const V = {}, M = {}; Object.entries(P0).forEach(([n, q]) => { V[n] = P(q[0], q[1]); M[n] = q; });
  const segs = (Array.isArray(s.segs) ? s.segs : []).map(toks).filter((t) => t.length === 2 && V[t[0]] && V[t[1]]);
  (Array.isArray(s.polys) ? s.polys : []).forEach((pn) => { const t = toks(pn).filter((x) => V[x]); if (t.length >= 3) F.add({ t: 'poly', p: t.map((x) => V[x]), ...(PASTEL[s.fill] ? { fill: PASTEL[s.fill] } : {}), w: 2.6 }); });
  segs.forEach(([a, b]) => F.add({ t: 'line', p: [V[a], V[b]], w: 2.6 }));
  const cen = Object.keys(V).length ? centroid(Object.values(V)) : [0, 0];
  Object.entries(V).forEach(([n, q]) => {
    F.add({ t: 'dot', c: q, r: 4.2 }); F.feats.push({ n: `${n} nuqta`, p: q });
    const lbl = (s.labels || {})[n], txt = lbl != null && lbl !== '' ? `${n}${plain(lbl, 20)}` : s.coords ? `${n}${pt(M[n][0], M[n][1])}` : n;
    const d0 = sub(q, cen), dir = len(d0) < 1e-6 ? [0.7, -0.7] : nrm([d0[0] || 0.5, Math.min(d0[1], -0.2)]);
    place(txt, [[q, [dir].concat(DIRS), 0]], txt === n ? 'name' : 'val', 24, txt === n ? 0.22 : 0.2);
    if (lbl) { const m = plain(lbl, 30).match(/\(\s*(−?-?[\d.,√π/]+)\s*[,;]\s*(−?-?[\d.,√π/]+)\s*\)/); if (m) { const vx = valOf(m[1].replace('−', '-')), vy = valOf(m[2].replace('−', '-')); if ((vx != null && Math.abs(vx - M[n][0]) > 0.02) || (vy != null && Math.abs(vy - M[n][1]) > 0.02)) F.errors.push(`${n} nuqta yozuvi «${plain(lbl, 30)}», lekin nuqta ${pt(M[n][0], M[n][1])}`); } }
  });
  segs.forEach(([a, b]) => { const txt = (s.sides || {})[a + b] ?? (s.sides || {})[b + a]; if (txt) { F.edge(V[a], V[b], txt, cen, `${a}${b}`, dist(M[a], M[b])); } });
  // 6) grafik yozuvlari: faqat masalada tenglama berilgan bo'lsa ("label": "auto" yoki matn)
  gs.forEach((g, i) => {
    const lab = g.src.label; if (lab == null || lab === '') return;
    const txt = lab === 'auto' ? g.eq : String(lab);
    if (lab !== 'auto' && g.f) { const fn = exprFn(txt); if (fn) { const xsT = [x0 + 0.3, (x0 + x1) / 2 + 0.17, x1 - 0.3, 0.5]; const bad = xsT.some((x) => { const v1 = fn(x), v2 = g.f(x); return Number.isFinite(v1) && Number.isFinite(v2) && Math.abs(v1 - v2) > Math.max(0.02, Math.abs(v2) * 0.01); }); if (bad) F.errors.push(`grafik yozuvi «${plain(txt, 40)}», lekin chizilgan grafik ${g.eq}`); } }
    const rs = vis[i]; if (!rs.length) return;
    const r = rs.reduce((a, b) => (b.length > a.length ? b : a)), anchors = [];
    [0.86, 0.72, 0.58, 0.3, 0.16, 0.44].forEach((fr, ix) => { const j = Math.min(r.length - 2, Math.max(1, Math.round(r.length * fr))), a = P(...r[j - 1]), b = P(...r[j + 1]); const nv = nrm([-(b[1] - a[1]), b[0] - a[0]]); anchors.push([P(...r[j]), [nv, mul(nv, -1)], ix * 0.8]); });
    place(txt, anchors, 'g' + i, 30, 0.19);
  });
  F.name = 'Koordinata tekisligi';
  F.desc = `Koordinata tekisligi: x ${sv(x0)} dan ${sv(x1)} gacha, y ${sv(y0)} dan ${sv(y1)} gacha, katak ${step}.${gs.length ? ' Grafiklar: ' + gs.map((g, i) => `${i + 1}) ${g.d}${g.src.label ? ` (chizmada yozilgan: «${g.src.label === 'auto' ? g.eq : plain(g.src.label, 40)}»)` : ' (tenglamasi chizmada yozilmagan)'}`).join('; ') + '.' : ''}${Object.keys(M).length ? ' Nuqtalar: ' + Object.entries(M).map(([n, q]) => `${n}${pt(q[0], q[1])}`).join(', ') + '.' : ''}${dots.length ? ' Belgilangan nuqtalar: ' + dots.map((d) => `${pt(d[0], d[1])} — ${d[2]}`).join(', ') + '.' : ''}`;
};

export const FIG_TYPES = Object.keys(B);
export function buildFigure(spec0) {
  const spec = spec0 && typeof spec0 === 'object' ? JSON.parse(JSON.stringify(spec0)) : {};
  const t = String(spec.fig || spec.type || '').toLowerCase(), alias = { rectangle: 'rect', trapezium: 'trapezoid', cuboid: 'box', prism_rect: 'box', rectangular_prism: 'box', parallel: 'transversal', lines: 'transversal', tri: 'triangle', polygon: 'regular', graph: 'coord', coordinate: 'coord', plane: 'coord' }, k = alias[t] || t;
  if (!B[k]) return { parts: [], errors: [`noma'lum shakl turi «${t}»`], desc: '', feats: [] };
  const F = ctx(spec); spec.fig = k;
  let err; try { err = B[k](F); } catch (e) { err = 'shaklni qurib bo\'lmadi: ' + (e && e.message); }
  if (err) return { parts: [], errors: [err], desc: '', feats: [], fig: k };
  const bad = F.parts.some((p) => JSON.stringify(p).match(/NaN|Infinity|null/));
  if (bad) return { parts: [], errors: ["o'lchamlar noto'g'ri (son bo'lmagan qiymat)"], desc: '', feats: [], fig: k };
  const given = F.given.length ? ` Chizmada yozilgan: ${F.given.join('; ')}.` : '';
  // chizish tartibi: bo'yalgan sohalar → chiziqlar → yozuvlar (yozuv hech qachon fon ostida qolmaydi)
  const rank = (q) => (q.t === 'label' ? 2 : q.t === 'poly' && q.fill ? 0 : 1);
  const parts = F.parts.map((q, i) => [rank(q), i, q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
  return { fig: k, name: F.name, parts, feats: F.feats, desc: F.desc + given, errors: F.errors, spec: F.spec };
}

// Studio «Shakllar» menyusi: tayyor shakllar (katakda haqiqiy o'lcham, yozuvsiz)
export const FIG_MENU = [
  ['Trapetsiya', { fig: 'trapezoid', a: 10, b: 5, h: 5 }],
  ["To'g'ri trapetsiya", { fig: 'trapezoid', a: 9, b: 5, h: 5, type: 'right' }],
  ['Parallelogramm', { fig: 'parallelogram', a: 9, b: 6, angle: 60 }],
  ['Romb', { fig: 'rhombus', a: 6, angle: 60 }],
  ['Oltiburchak', { fig: 'regular', n: 6, a: 4, center: 'O' }],
  ['Kesuvchi', { fig: 'transversal', angle: 60, lines: ['l', 'm'] }],
  ['Koordinata', { fig: 'coord', x: [-6, 6], y: [-6, 6] }],
  ["To'g'ri chiziq", { fig: 'coord', x: [-6, 6], y: [-6, 6], graphs: [{ f: 'line', m: 0.5, b: 1 }] }],
  ['Parabola', { fig: 'coord', x: [-6, 6], y: [-6, 6], graphs: [{ f: 'quad', a: 0.5, h: 0, k: -3, marks: ['vertex'] }] }],
  ['Kub', { fig: 'cube', a: 6, fill: 'blue' }],
  ['Parallelepiped', { fig: 'box', l: 8, w: 5, h: 5, fill: 'blue' }],
  ['Prizma', { fig: 'prism', a: 6, b: 5, L: 7, fill: 'green' }],
  ['Piramida', { fig: 'pyramid', a: 7, h: 7, fill: 'yellow', showH: 1 }],
  ['Silindr', { fig: 'cylinder', r: 3, h: 7, fill: 'blue' }],
  ['Konus', { fig: 'cone', r: 3.5, h: 7, fill: 'purple', showH: 1 }],
  ['Shar', { fig: 'sphere', r: 4, fill: 'pink' }],
  ['Yarim shar', { fig: 'hemisphere', r: 4, fill: 'green' }],
];

/* ───────── pikselga: Studio, ulashish kartasi va WordDrop uchun ───────── */
export const FIG_COL = { ink: '#12172B', aux: '#1B4FCB', arc: '#6A4CE0', val: '#1B4FCB', unk: '#C8333A' };
export function figBounds(parts) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const a = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  parts.forEach((q) => { if (q.t === 'label') { a(q.x - q.hw, q.y - 0.45); a(q.x + q.hw, q.y + 0.45); } else if (q.t === 'ell') { a(q.c[0] - q.rx, q.c[1] - q.ry); a(q.c[0] + q.rx, q.c[1] + q.ry); } else if (q.t === 'dot') a(q.c[0], q.c[1]); else (q.p || []).forEach((p) => a(p[0], p[1])); });
  return { x0, y0, x1, y1 };
}
export function figToPx(res, k, ox, oy) {
  const P = (p) => [p[0] * k + ox, p[1] * k + oy], C = FIG_COL, kept = [];
  // o'q raqamlari: piksel oralig'i tor bo'lsa bir-biriga yopishmasin — ustma-ust tushadiganlari tashlanadi
  const tickOk = (x, y, t) => { const w = t.length * 7.6 + 8, h = 16; if (kept.some((b) => Math.abs(b.x - x) < (b.w + w) / 2 && Math.abs(b.y - y) < h)) return false; kept.push({ x, y, w }); return true; };
  return res.parts.map((q) => {
    if (q.t === 'poly') return { t: 'poly', p: q.p.map(P), col: C.ink, w: q.w || 2.6, ...(q.fill ? { fill: q.fill } : {}), ...(q.nostroke ? { nostroke: 1 } : {}) };
    const col = (c) => (c === 'aux' ? C.aux : c === 'grid' ? '#D5DEEE' : c && c[0] === 'g' && GCOL[+c.slice(1)] ? GCOL[+c.slice(1)] : C.ink);
    if (q.t === 'line') return { t: 'line', p: q.p.map(P), col: col(q.col), w: q.w || 2.6, ...(q.dash ? { dash: 1 } : {}) };
    if (q.t === 'open') return { t: 'open', p: q.p.map(P), col: col(q.col), w: q.w || 2.6, ...(q.dash ? { dash: 1 } : {}) };
    if (q.t === 'ell') return { t: 'ell', c: P(q.c), rx: q.rx * k, ry: q.ry * k, col: C.ink, w: q.w || 2.6, ...(q.a0 != null ? { a0: q.a0, a1: q.a1 } : {}), ...(q.dash ? { dash: 1 } : {}), ...(q.fill ? { fill: q.fill } : {}) };
    if (q.t === 'arc') return { t: 'arc', p: q.p.map(P), col: C.arc, rad: Math.max(14, Math.min(34, (q.r || 0.85) * k)) };
    if (q.t === 'rmark') return { t: 'rmark', p: q.p.map(P), col: C.ink };
    if (q.t === 'dot') return { t: 'dot', c: P(q.c), col: C.ink, ...(q.r ? { r: q.r } : {}) };
    if (q.t === 'par') return { t: 'par', p: q.p.map(P), n: q.n || 1, col: C.ink };
    if (q.t === 'label' && (q.kind === 'tick' || q.kind === 'axis' || q.kind[0] === 'g')) { const [x, y] = P([q.x, q.y]); return q.kind === 'tick' ? (tickOk(x, y, q.s) ? { t: 'text', x, y, s: q.s, size: 13, fw: 500, col: '#5B6478', halo: 3 } : null) : q.kind === 'axis' ? { t: 'text', x, y, s: q.s, size: 20, it: 1, col: C.ink } : { t: 'text', x, y, s: q.s, size: 16, fw: 700, col: GCOL[+q.kind.slice(1)] || C.ink, halo: 4 }; }
    if (q.t === 'label') { const [x, y] = P([q.x, q.y]); return { t: 'text', x, y, s: q.s, size: q.kind === 'name' ? 20 : 18, col: q.kind === 'name' ? C.ink : q.kind === 'unk' ? C.unk : C.val, b: 1, halo: 4, ...(q.kind !== 'name' && /^[a-z]$/.test(q.s) ? { it: 1, size: 22 } : {}) }; }
    return null;
  }).filter(Boolean);
}
// spec → bitta «fig» element: box (piksel to'rtburchak) ichiga sig'diriladi; maxK — 1 katak necha piksel bo'lishi mumkin
export function figItem(spec, box, opt = {}) {
  const res = buildFigure(spec); if (!res.parts.length) return { res, item: null };
  const b = figBounds(res.parts), w = b.x1 - b.x0 || 1, h = b.y1 - b.y0 || 1;
  const k = opt.k || Math.min(box.w / w, box.h / h, opt.maxK || 34);
  let ox = box.x + (box.w - w * k) / 2 - b.x0 * k, oy = box.y + (box.h - h * k) / 2 - b.y0 * k;
  if (opt.snap) { ox = Math.round(ox / opt.snap) * opt.snap; oy = Math.round(oy / opt.snap) * opt.snap; }
  const pk = (p) => [p[0] * k + ox, p[1] * k + oy];
  const feats = res.feats.map((f) => (f.p ? { n: f.n, p: pk(f.p) } : f.c ? { n: f.n, c: pk(f.c), r: f.r * k } : { n: f.n, a: pk(f.a), b: pk(f.b) }));
  return { res, item: { t: 'fig', fig: res.fig, name: res.name, desc: res.desc, spec: res.spec, k, feats, parts: figToPx(res, k, ox, oy) } };
}
