// sat-core — shakllar (SATScholar «Chizma» va qoralama, WordDrop SAT qoralamasi uchun umumiy).
// Tanish: chiziq, aylana, ellips, uchburchak (to'g'ri burchakli, teng tomonli), to'g'ri to'rtburchak, kvadrat, parallelogramm,
// to'rtburchak, besh/oltiburchak (muntazam ham), burchak, siniq chiziq. Chizish (bo'yalgan ichi bilan), nuqtadagi shaklni topish,
// o'lchamlar (uzunlik, burchak, to'g'ri burchak belgisi). Koordinatalar piksel; 1 katak = CELL piksel = 1 birlik.
export const CELL = 24;
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function segDist(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; if (!L) return dist(p, a); let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L; t = Math.max(0, Math.min(1, t)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
function rdp(pts, eps) {
  if (pts.length < 3) return pts.slice();
  let dmax = 0, idx = 0; for (let i = 1; i < pts.length - 1; i++) { const d = segDist(pts[i], pts[0], pts[pts.length - 1]); if (d > dmax) { dmax = d; idx = i; } }
  if (dmax > eps) { const a = rdp(pts.slice(0, idx + 1), eps), b = rdp(pts.slice(idx), eps); return a.slice(0, -1).concat(b); }
  return [pts[0], pts[pts.length - 1]];
}
const pathLen = (p) => p.reduce((s, q, i) => (i ? s + dist(q, p[i - 1]) : 0), 0);
function snapAngle(a, b) {   // 0/45/90 darajaga yaqin bo'lsa tekislash
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = dist(a, b), step = Math.PI / 4, k = Math.round(ang / step);
  if (Math.abs(ang - k * step) < (8 * Math.PI) / 180) return [a[0] + L * Math.cos(k * step), a[1] + L * Math.sin(k * step)];
  return b;
}
const snapPt = (p) => { const g = CELL / 2, x = Math.round(p[0] / g) * g, y = Math.round(p[1] / g) * g; return Math.hypot(x - p[0], y - p[1]) < 7 ? [x, y] : p; };
export const angleAt = (a, o, b) => { const u = [a[0] - o[0], a[1] - o[1]], v = [b[0] - o[0], b[1] - o[1]]; const c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1); return (Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI; };

// Uchburchakda 90° ga yaqin burchak bo'lsa, uni aniq 90° qilib to'g'rilaydi.
function squareTriangle(v) {
  for (let i = 0; i < 3; i++) {
    const o = v[i], a = v[(i + 2) % 3], b = v[(i + 1) % 3];
    if (Math.abs(angleAt(a, o, b) - 90) < 10) {
      const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r = dist(a, b) / 2, d = dist(o, c) || 1;   // Fales: o ni a–b diametrli aylanaga
      const o2 = [c[0] + ((o[0] - c[0]) * r) / d, c[1] + ((o[1] - c[1]) * r) / d];
      const ax = Math.abs(a[1] - o2[1]) < 10 || Math.abs(a[0] - o2[0]) < 10;   // katetlar o'qlarga yaqin — aniq gorizontal/vertikal
      const out = v.slice(); out[i] = ax ? (Math.abs(a[1] - o2[1]) < Math.abs(a[0] - o2[0]) ? [b[0], a[1]] : [a[0], b[1]]) : o2;
      return { v: out, right: i };
    }
  }
  return { v, right: -1 };
}
function regularize(v) {   // tomonlari deyarli teng bo'lsa — muntazam ko'pburchak
  const n = v.length, c = [v.reduce((s, p) => s + p[0], 0) / n, v.reduce((s, p) => s + p[1], 0) / n];
  const sides = v.map((p, i) => dist(p, v[(i + 1) % n])), m = sides.reduce((s, x) => s + x, 0) / n;
  if (sides.every((s) => Math.abs(s - m) < m * 0.1)) {
    const R = v.reduce((s, p) => s + dist(p, c), 0) / n, a0 = Math.atan2(v[0][1] - c[1], v[0][0] - c[0]);
    const dir = (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]) > 0 ? 1 : -1;
    return { v: v.map((_, k) => [c[0] + R * Math.cos(a0 + (dir * 2 * Math.PI * k) / n), c[1] + R * Math.sin(a0 + (dir * 2 * Math.PI * k) / n)]), regular: true };
  }
  return { v, regular: false };
}

export function recognize(pts) {
  if (!pts || pts.length < 4) return null;
  const L = pathLen(pts), a = pts[0], z = pts[pts.length - 1], D = dist(a, z);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), bw = x1 - x0, bh = y1 - y0, diag = Math.hypot(bw, bh);
  if (diag < 14) return null;
  const dev = Math.max(...pts.map((p) => segDist(p, a, z)));
  if (D > 18 && dev <= Math.max(5, D * 0.07) && L < D * 1.15) { const A = snapPt(a); return { t: 'line', p: [A, snapAngle(A, snapPt(z))], name: 'Chiziq' }; }
  const closed = D < Math.max(18, L * 0.18);
  const simp = rdp(closed ? pts.concat([a]) : pts, Math.max(6, diag * 0.08));
  if (closed) {
    let v = simp.slice(0, -1); if (v.length > 1 && dist(v[0], v[v.length - 1]) < diag * 0.15) v = v.slice(0, -1);
    // deyarli to'g'ri (150° dan katta) burchakdagi ortiqcha uchlarni olib tashlash
    for (let guard = 0; v.length > 3 && guard < 10; guard++) { const n = v.length; const k = v.findIndex((o, i) => angleAt(v[(i + n - 1) % n], o, v[(i + 1) % n]) > 150); if (k < 0) break; v.splice(k, 1); }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const rs = pts.map((p) => Math.hypot((p[0] - cx) / (bw / 2 || 1), (p[1] - cy) / (bh / 2 || 1)));
    const mean = rs.reduce((s, r) => s + r, 0) / rs.length, sd = Math.sqrt(rs.reduce((s, r) => s + (r - mean) ** 2, 0) / rs.length);
    if (v.length === 3) {
      const t = squareTriangle(v.map(snapPt));
      if (t.right >= 0) return { t: 'poly', p: t.v, right: [t.right], name: "To'g'ri burchakli uchburchak" };
      const r = regularize(t.v); return { t: 'poly', p: r.v, name: r.regular ? 'Teng tomonli uchburchak' : 'Uchburchak' };
    }
    if (v.length === 4) {
      const axis = v.every((p, i) => { const q = v[(i + 1) % 4], ang = Math.abs(Math.atan2(q[1] - p[1], q[0] - p[0])) % (Math.PI / 2); return ang < 0.2 || ang > Math.PI / 2 - 0.2; });
      if (axis) {
        let A = snapPt([x0, y0]), B = snapPt([x1, y1]);
        const w = B[0] - A[0], h = B[1] - A[1], sq = Math.abs(w - h) < Math.max(w, h) * 0.12;
        if (sq) { const s = (w + h) / 2; B = [A[0] + s, A[1] + s]; }
        return { t: 'poly', p: [A, [B[0], A[1]], B, [A[0], B[1]]], right: [0, 1, 2, 3], name: sq ? 'Kvadrat' : "To'g'ri to'rtburchak" };
      }
      const q = v.map(snapPt), par = Math.abs(dist(q[0], q[1]) - dist(q[2], q[3])) < dist(q[0], q[1]) * 0.15 && Math.abs(dist(q[1], q[2]) - dist(q[3], q[0])) < dist(q[1], q[2]) * 0.15;
      if (par) { q[3] = [q[0][0] + q[2][0] - q[1][0], q[0][1] + q[2][1] - q[1][1]]; return { t: 'poly', p: q, name: 'Parallelogramm' }; }
      // trapetsiya: bir juft qarama-qarshi tomon deyarli parallel (≤ 8°) — aniq parallel qilinadi, asoslar gorizontalga yaqin bo'lsa tekislanadi
      const dirOf = (i) => Math.atan2(q[(i + 1) % 4][1] - q[i][1], q[(i + 1) % 4][0] - q[i][0]);
      const pd = (i) => { let d = Math.abs(dirOf(i) - dirOf(i + 2)) % Math.PI; return Math.min(d, Math.PI - d); };
      const k = [0, 1].sort((x, y) => pd(x) - pd(y))[0];
      if (pd(k) < (8 * Math.PI) / 180 && pd(1 - k) > (15 * Math.PI) / 180) {
        let th = dirOf(k); const hz = Math.abs(Math.sin(th)) < Math.sin((8 * Math.PI) / 180); if (hz) th = Math.cos(th) > 0 ? 0 : Math.PI;
        const u = [Math.cos(th), Math.sin(th)], A = q[k], B = q[(k + 1) % 4], C = q[(k + 2) % 4], D = q[(k + 3) % 4];
        const on = (o, p) => { const t = (p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]; return [o[0] + u[0] * t, o[1] + u[1] * t]; };
        const m1 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], m2 = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2], out = q.slice();
        out[k] = on(m1, A); out[(k + 1) % 4] = on(m1, B); out[(k + 2) % 4] = on(m2, C); out[(k + 3) % 4] = on(m2, D);
        return { t: 'poly', p: out, name: 'Trapetsiya' };
      }
      return { t: 'poly', p: q, name: "To'rtburchak" };
    }
    // aylana yoki ko'pburchak: qaysi model nuqtalarga yaqinroq (o'rtacha og'ish, piksel)
    const R = (bw + bh) / 4, circErr = (rs.reduce((s, r) => s + Math.abs(r - 1), 0) / rs.length) * R;
    const polyErr = v.length >= 3 ? pts.reduce((s, p) => s + Math.min(...v.map((q, i) => segDist(p, q, v[(i + 1) % v.length]))), 0) / pts.length : Infinity;
    const pname = (r) => (r.regular ? 'Muntazam ' + (v.length === 5 ? 'beshburchak' : 'oltiburchak') : v.length === 5 ? 'Beshburchak' : 'Oltiburchak');
    if (v.length >= 5 && v.length <= 6 && polyErr < circErr * 0.85) { const r = regularize(v.map(snapPt)); return { t: 'poly', p: r.v, name: pname(r) }; }
    if (sd / mean < 0.2 || v.length > 6) {
      const round = Math.abs(bw - bh) < Math.max(bw, bh) * 0.22, r = (bw + bh) / 4;
      return round ? { t: 'ell', c: snapPt([cx, cy]), rx: r, ry: r, name: 'Aylana' } : { t: 'ell', c: snapPt([cx, cy]), rx: bw / 2, ry: bh / 2, name: 'Ellips' };
    }
    if (v.length === 5 || v.length === 6) { const r = regularize(v.map(snapPt)); return { t: 'poly', p: r.v, name: pname(r) }; }
    return null;
  }
  if (simp.length >= 3 && simp.length <= 5 && simp.every((p, i) => i === 0 || dist(p, simp[i - 1]) > 14)) {
    const q = simp.map(snapPt); for (let i = 1; i < q.length; i++) q[i] = snapAngle(q[i - 1], q[i]);
    return { t: 'open', p: q, name: simp.length === 3 ? 'Burchak' : 'Siniq chiziq' };
  }
  return null;
}

/* ───────── chizish ───────── */
const unit = (v) => Math.round((v / CELL) * 10) / 10;
function label(c, x, y, text, col, size) {
  c.save(); c.font = `700 ${size || 13}px Inter, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const w = c.measureText(text).width + 10; c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); if (c.roundRect) c.roundRect(x - w / 2, y - 10, w, 20, 6); else c.rect(x - w / 2, y - 10, w, 20); c.fill();
  c.fillStyle = col; c.fillText(text, x, y); c.restore();
}
function rightMark(c, o, a, b, col) {
  const s = 11, u = [(a[0] - o[0]) / dist(a, o), (a[1] - o[1]) / dist(a, o)], v = [(b[0] - o[0]) / dist(b, o), (b[1] - o[1]) / dist(b, o)];
  c.save(); c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.moveTo(o[0] + u[0] * s, o[1] + u[1] * s); c.lineTo(o[0] + (u[0] + v[0]) * s, o[1] + (u[1] + v[1]) * s); c.lineTo(o[0] + v[0] * s, o[1] + v[1] * s); c.stroke(); c.restore();
}
function arcMark(c, o, a, b, col, txt, rad = 18) {
  const a1 = Math.atan2(a[1] - o[1], a[0] - o[0]), a2 = Math.atan2(b[1] - o[1], b[0] - o[0]); let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  c.save(); c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.arc(o[0], o[1], rad, a1, a1 + d, d < 0); c.stroke(); c.restore();
  if (txt == null) return;
  const m = a1 + d / 2; label(c, o[0] + Math.cos(m) * 36, o[1] + Math.sin(m) * 36, txt, col, 12);
}
const ARCC = '#6A4CE0';
function parMark(c, a, b, n, col) {   // parallellik belgisi: tomon o'rtasida «>»
  const d = dist(a, b) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], v = [-u[1], u[0]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  c.save(); c.strokeStyle = col; c.lineWidth = 2; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let i = 0; i < (n || 1); i++) { const o = [m[0] + u[0] * (i * 6 - 3), m[1] + u[1] * (i * 6 - 3)]; c.beginPath(); c.moveTo(o[0] - u[0] * 6 + v[0] * 5, o[1] - u[1] * 6 + v[1] * 5); c.lineTo(o[0], o[1]); c.lineTo(o[0] - u[0] * 6 - v[0] * 5, o[1] - u[1] * 6 - v[1] * 5); c.stroke(); }
  c.restore();
}
export function drawItem(c, it, opt = {}) {
  if (it.t === 'fig') { (it.parts || []).forEach((p) => drawItem(c, p, { markCol: opt.markCol })); return; }   // parametrik shakl (bo'laklardan)
  if (it.t === 'rmark') { const [A, O, B] = it.p; rightMark(c, O, A, B, it.col || '#C8333A'); return; }
  if (it.t === 'dot') { c.save(); c.fillStyle = it.col || '#12172B'; c.beginPath(); c.arc(it.c[0], it.c[1], it.r || 3.2, 0, 7); c.fill(); if (it.r) { c.lineWidth = 2; c.strokeStyle = '#FDFEFF'; c.stroke(); } c.restore(); return; }
  if (it.t === 'par') { parMark(c, it.p[0], it.p[1], it.n, it.col || '#12172B'); return; }
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = it.col; c.fillStyle = it.col; c.lineWidth = it.w || 2.8;
  if (it.er) c.globalCompositeOperation = 'destination-out';
  const path = () => {
    c.beginPath();
    if (it.t === 'ell') c.ellipse(it.c[0], it.c[1], Math.max(1, it.rx), Math.max(1, it.ry), 0, it.a0 || 0, it.a1 == null ? Math.PI * 2 : it.a1);
    else if (it.t === 'free') { const p = it.pts; c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; c.quadraticCurveTo(p[i][0], p[i][1], mx, my); } c.lineTo(p[p.length - 1][0], p[p.length - 1][1]); }
    else { it.p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (it.t === 'poly') c.closePath(); }
  };
  if (it.t === 'arc') { const [A, O, B] = it.p; c.restore(); arcMark(c, O, A, B, it.col || ARCC, null, it.rad || 20); return; }   // burchak belgisi (yoy)
  if (it.t === 'text') {
    c.font = it.it ? `italic 600 ${it.size || 20}px KaTeX_Main, 'Times New Roman', serif` : `${it.fw || (it.b ? 800 : 600)} ${it.size || 20}px Inter, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (it.halo) { c.lineWidth = it.halo; c.strokeStyle = '#FDFEFF'; c.lineJoin = 'round'; c.strokeText(it.s, it.x, it.y); }   // katak/soya ustida ham o'qilsin
    c.fillText(it.s, it.x, it.y); c.restore(); return;
  }
  if (it.t === 'free' && it.pts.length === 1) { c.beginPath(); c.arc(it.pts[0][0], it.pts[0][1], (it.w || 2.8) / 2, 0, 7); c.fill(); c.restore(); return; }
  if (it.fill && (it.t === 'poly' || it.t === 'ell' || it.t === 'free')) { path(); c.globalAlpha = 0.85; c.fillStyle = it.fill; c.fill(); c.globalAlpha = 1; }
  if (!it.nostroke) { if (it.dash) c.setLineDash([7, 6]); path(); c.stroke(); }
  c.restore();
  const mc = opt.markCol || '#C8333A';
  if (it.t === 'poly' && it.right) it.right.forEach((i) => { const n = it.p.length; rightMark(c, it.p[i], it.p[(i + n - 1) % n], it.p[(i + 1) % n], mc); });
  if (opt.measure) {
    if (it.t === 'line') { const [a, b] = it.p; label(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 14, String(unit(dist(a, b))), '#1B4FCB'); }
    if (it.t === 'open') { for (let i = 1; i < it.p.length - 1; i++) arcMark(c, it.p[i], it.p[i - 1], it.p[i + 1], '#5236C4', Math.round(angleAt(it.p[i - 1], it.p[i], it.p[i + 1])) + '°'); }
    if (it.t === 'poly') {
      const n = it.p.length, cx = it.p.reduce((s, p) => s + p[0], 0) / n, cy = it.p.reduce((s, p) => s + p[1], 0) / n;
      it.p.forEach((a, i) => { const b = it.p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.hypot(m[0] - cx, m[1] - cy) || 1; label(c, m[0] + ((m[0] - cx) / d) * 16, m[1] + ((m[1] - cy) / d) * 16, String(unit(dist(a, b))), '#1B4FCB'); });
      if (n === 3) it.p.forEach((o, i) => { if (it.right && it.right.includes(i)) return; const g = Math.round(angleAt(it.p[(i + 2) % 3], o, it.p[(i + 1) % 3])); const d = Math.hypot(cx - o[0], cy - o[1]) || 1; label(c, o[0] + ((cx - o[0]) / d) * 30, o[1] + ((cy - o[1]) / d) * 30, g + '°', '#5236C4', 12); });
    }
    if (it.t === 'ell' && Math.abs(it.rx - it.ry) < 1) {
      c.save(); c.setLineDash([5, 4]); c.strokeStyle = '#1B4FCB'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(it.c[0], it.c[1]); c.lineTo(it.c[0] + it.rx, it.c[1]); c.stroke(); c.restore();
      c.save(); c.fillStyle = '#1B4FCB'; c.beginPath(); c.arc(it.c[0], it.c[1], 3, 0, 7); c.fill(); c.restore(); label(c, it.c[0] + it.rx / 2, it.c[1] - 13, 'r = ' + unit(it.rx), '#1B4FCB');
    }
  }
}

/* ───────── surish / kattalashtirish ─────────
   f: nuqta → nuqta, k: o'lcham koeffitsienti (radiuslar uchun). Matn o'lchami o'zgarmaydi (shakl yozuvlari bir xil bo'lib qoladi). */
export function mapItem(it, f, k = 1) {
  const o = Object.assign({}, it);
  if (o.p) o.p = o.p.map(f);
  if (o.pts) o.pts = o.pts.map(f);
  if (o.c) o.c = f(o.c);
  if (o.t === 'text') { const q = f([o.x, o.y]); o.x = q[0]; o.y = q[1]; }
  if (o.rx != null) o.rx *= k; if (o.ry != null) o.ry *= k;
  if (o.parts) o.parts = o.parts.map((q) => mapItem(q, f, k));
  if (o.feats) o.feats = o.feats.map((e) => { const n = Object.assign({}, e); ['p', 'a', 'b', 'c'].forEach((key) => { if (n[key]) n[key] = f(n[key]); }); if (n.r != null) n.r *= k; return n; });
  return o;
}
/* ───────── nuqtadagi shakl ───────── */
function inPoly(p, v) { let ins = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1] || 1e-9) + a[0]) ins = !ins; } return ins; }
export function isClosedFree(it) { return it.t === 'free' && it.pts.length > 8 && dist(it.pts[0], it.pts[it.pts.length - 1]) < Math.max(20, pathLen(it.pts) * 0.15); }
export function hitFillable(items, p) {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i]; if (it.er) continue;
    if (it.t === 'poly' && inPoly(p, it.p)) return it;
    if (it.t === 'ell' && ((p[0] - it.c[0]) / it.rx) ** 2 + ((p[1] - it.c[1]) / it.ry) ** 2 <= 1) return it;
    if (isClosedFree(it) && inPoly(p, it.pts)) return it;
  }
  return null;
}
// O'chirg'ich uchun: nuqta shaklning chizig'iga (yoki matnga) yaqinmi
export function hitStroke(it, p, tol = 12) {
  if (it.er) return false;
  if (it.t === 'fig') return (it.parts || []).some((q) => q.t !== 'rmark' && q.t !== 'par' && q.t !== 'arc' && (q.t === 'dot' ? dist(p, q.c) < tol : hitStroke(q, p, tol)));
  if (it.t === 'dot') return dist(p, it.c) < tol;
  if (it.t === 'rmark' || it.t === 'par') return false;
  if (it.t === 'text') return Math.abs(p[0] - it.x) < Math.max(18, (it.s || '').length * 6) && Math.abs(p[1] - it.y) < 16;
  if (it.t === 'ell') { const r = Math.hypot((p[0] - it.c[0]) / it.rx, (p[1] - it.c[1]) / it.ry); return Math.abs(r - 1) * Math.min(it.rx, it.ry) < tol || (!!it.fill && r < 1); }
  const v = it.pts || it.p; if (v.length === 1) return dist(p, v[0]) < tol;
  for (let i = 1; i < v.length; i++) if (segDist(p, v[i - 1], v[i]) < tol) return true;
  if (it.t === 'poly' && segDist(p, v[v.length - 1], v[0]) < tol) return true;
  if (it.fill && (it.t === 'poly' || isClosedFree(it)) && inPoly(p, v)) return true;
  return false;
}
export function bounds(items) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  const each = (it) => { if (it.er) return; if (it.t === 'fig') { (it.parts || []).forEach(each); return; } if (it.t === 'dot') { add(it.c[0], it.c[1]); return; } if (it.t === 'ell') { add(it.c[0] - it.rx, it.c[1] - it.ry); add(it.c[0] + it.rx, it.c[1] + it.ry); } else if (it.t === 'text') { add(it.x - 20, it.y - 14); add(it.x + 20, it.y + 14); } else (it.pts || it.p).forEach((q) => add(q[0], q[1])); };
  items.forEach(each);
  return isFinite(x0) ? { x0, y0, x1, y1 } : null;
}
// TeX'ni oddiy matnga (PNG karta uchun)
const tok = (s, w) => (/^\w+$/.test(s) ? s : w(s));
export function texPlain(s) {
  return String(s || '').replace(/\$\$?([^$]+)\$\$?/g, (_, t) => t
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, a, b) => `${tok(a, (x) => `(${x})`)}/${tok(b, (x) => `(${x})`)}`).replace(/\\sqrt\{([^{}]+)\}/g, (_, a) => `√${tok(a, (x) => `(${x})`)}`)
    .replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³').replace(/\^\{([^{}]+)\}/g, '^$1')
    .replace(/\\pi/g, 'π').replace(/\\cdot|\\times/g, '·').replace(/\\le(q)?/g, '≤').replace(/\\ge(q)?/g, '≥').replace(/\\ne(q)?/g, '≠').replace(/\\circ/g, '°').replace(/\\angle/g, '∠').replace(/\\triangle/g, '△').replace(/\\(text|mathrm)\{([^{}]*)\}/g, '$2').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, ''));
}
