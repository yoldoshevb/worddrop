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
export function plain(s) {
  let t = String(s == null ? '' : s).replace(/\$/g, '').trim();
  for (let k = 0; k < 4; k++) t = t.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, a, b) => `${/^\w+$/.test(a) ? a : `(${a})`}/${/^\w+$/.test(b) ? b : `(${b})`}`)
    .replace(/\\sqrt\{([^{}]+)\}/g, (_, a) => (/^[\d.]+$|^\w$/.test(a) ? `√${a}` : `√(${a})`));
  return t.replace(/\^\{?\\circ\}?|\\circ|\\degree/g, '°').replace(/\\pi/g, 'π').replace(/\\cdot|\\times/g, '·').replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³')
    .replace(/\\(text|mathrm)\{([^{}]*)\}/g, '$2').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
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
  F.lab = (s, pos, dir, kind) => {
    const txt = kind === 'name' ? show(String(s)) : plain(s); if (!txt) return;
    const hw = Math.max(1, txt.length) * 0.22 + 0.1, hh = 0.4;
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

export const FIG_TYPES = Object.keys(B);
export function buildFigure(spec0) {
  const spec = spec0 && typeof spec0 === 'object' ? JSON.parse(JSON.stringify(spec0)) : {};
  const t = String(spec.fig || spec.type || '').toLowerCase(), alias = { rectangle: 'rect', trapezium: 'trapezoid', cuboid: 'box', prism_rect: 'box', rectangular_prism: 'box', parallel: 'transversal', lines: 'transversal', tri: 'triangle', polygon: 'regular' }, k = alias[t] || t;
  if (!B[k]) return { parts: [], errors: [`noma'lum shakl turi «${t}»`], desc: '', feats: [] };
  const F = ctx(spec); spec.fig = k;
  let err; try { err = B[k](F); } catch (e) { err = 'shaklni qurib bo\'lmadi: ' + (e && e.message); }
  if (err) return { parts: [], errors: [err], desc: '', feats: [], fig: k };
  const bad = F.parts.some((p) => JSON.stringify(p).match(/NaN|Infinity|null/));
  if (bad) return { parts: [], errors: ["o'lchamlar noto'g'ri (son bo'lmagan qiymat)"], desc: '', feats: [], fig: k };
  const given = F.given.length ? ` Chizmada yozilgan: ${F.given.join('; ')}.` : '';
  return { fig: k, name: F.name, parts: F.parts, feats: F.feats, desc: F.desc + given, errors: F.errors, spec: F.spec };
}

// Studio «Shakllar» menyusi: tayyor shakllar (katakda haqiqiy o'lcham, yozuvsiz)
export const FIG_MENU = [
  ['Trapetsiya', { fig: 'trapezoid', a: 10, b: 5, h: 5 }],
  ["To'g'ri trapetsiya", { fig: 'trapezoid', a: 9, b: 5, h: 5, type: 'right' }],
  ['Parallelogramm', { fig: 'parallelogram', a: 9, b: 6, angle: 60 }],
  ['Romb', { fig: 'rhombus', a: 6, angle: 60 }],
  ['Oltiburchak', { fig: 'regular', n: 6, a: 4, center: 'O' }],
  ['Kesuvchi', { fig: 'transversal', angle: 60, lines: ['l', 'm'] }],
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
  const P = (p) => [p[0] * k + ox, p[1] * k + oy], C = FIG_COL;
  return res.parts.map((q) => {
    if (q.t === 'poly') return { t: 'poly', p: q.p.map(P), col: C.ink, w: q.w || 2.6, ...(q.fill ? { fill: q.fill } : {}), ...(q.nostroke ? { nostroke: 1 } : {}) };
    if (q.t === 'line') return { t: 'line', p: q.p.map(P), col: q.col === 'aux' ? C.aux : C.ink, w: q.w || 2.6, ...(q.dash ? { dash: 1 } : {}) };
    if (q.t === 'ell') return { t: 'ell', c: P(q.c), rx: q.rx * k, ry: q.ry * k, col: C.ink, w: q.w || 2.6, ...(q.a0 != null ? { a0: q.a0, a1: q.a1 } : {}), ...(q.dash ? { dash: 1 } : {}), ...(q.fill ? { fill: q.fill } : {}) };
    if (q.t === 'arc') return { t: 'arc', p: q.p.map(P), col: C.arc, rad: Math.max(14, Math.min(34, (q.r || 0.85) * k)) };
    if (q.t === 'rmark') return { t: 'rmark', p: q.p.map(P), col: C.ink };
    if (q.t === 'dot') return { t: 'dot', c: P(q.c), col: C.ink };
    if (q.t === 'par') return { t: 'par', p: q.p.map(P), n: q.n || 1, col: C.ink };
    if (q.t === 'label') { const [x, y] = P([q.x, q.y]); return { t: 'text', x, y, s: q.s, size: q.kind === 'name' ? 20 : 18, col: q.kind === 'name' ? C.ink : q.kind === 'unk' ? C.unk : C.val, b: 1, ...(q.kind !== 'name' && /^[a-z]$/.test(q.s) ? { it: 1, size: 22 } : {}) }; }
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
  return { res, item: { t: 'fig', fig: res.fig, name: res.name, desc: res.desc, spec: res.spec, feats, parts: figToPx(res, k, ox, oy) } };
}
