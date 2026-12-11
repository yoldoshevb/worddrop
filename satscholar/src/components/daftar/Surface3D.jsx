import { useEffect, useRef, useState } from 'preact/hooks';

/* 3D sirt z = f(x, y): kutubxonasiz, canvas'da (internetsiz ishlaydi).
   To'r kataklari chuqurlik bo'yicha saralanib (rassom usuli) uzoqdan yaqinga chiziladi, yorug'lik normal bo'yicha.
   Barmoq/sichqoncha bilan aylantiriladi, ikki barmoq yoki g'ildirak bilan kattalashtiriladi. */

const PAL = [[43, 26, 140], [91, 61, 245], [196, 84, 214], [255, 122, 140], [255, 201, 60]];
function color(t, shade) {
  t = Math.max(0, Math.min(1, t)) * (PAL.length - 1);
  const i = Math.min(PAL.length - 2, Math.floor(t)), f = t - i, a = PAL[i], b = PAL[i + 1];
  const k = 0.45 + 0.55 * shade;
  return `rgb(${Math.round((a[0] + (b[0] - a[0]) * f) * k)},${Math.round((a[1] + (b[1] - a[1]) * f) * k)},${Math.round((a[2] + (b[2] - a[2]) * f) * k)})`;
}
const nice = (v) => (Math.abs(v) >= 100 || v === Math.round(v) ? String(Math.round(v)) : String(+v.toFixed(2)));

export function sample(f, xr, yr, n) {
  const P = [], zs = [];
  for (let j = 0; j <= n; j++) {
    const row = [];
    for (let i = 0; i <= n; i++) {
      const x = xr[0] + ((xr[1] - xr[0]) * i) / n, y = yr[0] + ((yr[1] - yr[0]) * j) / n;
      let z = NaN; try { z = f(x, y); } catch (e) {}
      row.push(z); if (Number.isFinite(z)) zs.push(z);
    }
    P.push(row);
  }
  if (!zs.length) return null;
  zs.sort((a, b) => a - b);
  // Juda katta qiymatlar (masalan 1/(x^2+y^2) markazda) butun rasmni yassilab yubormasin: 2–98% oralig'i
  // (faqat chetdagi qiymatlar haqiqatan keskin bo'lsa kesiladi — silliq sirt cho'qqisi kesilmasin)
  let lo = zs[0], hi = zs[zs.length - 1];
  const p2 = zs[Math.floor(zs.length * 0.02)], p98 = zs[Math.ceil(zs.length * 0.98) - 1], span = Math.max(1e-9, p98 - p2);
  if (hi - p98 > 3 * span) hi = p98;
  if (p2 - lo > 3 * span) lo = p2;
  return { P, zmin: lo, zmax: hi - lo < 1e-9 ? lo + 1 : hi };
}

export default function Surface3D({ f, xr = [-3, 3], yr = [-3, 3], n = 44, height = 340, label = 'z = f(x, y)', canvasRef }) {
  const box = useRef(null), cv = useRef(null);
  const view = useRef({ yaw: -0.7, pitch: 0.95, zoom: 1 });
  const [w, setW] = useState(600);
  const data = useRef(null);

  useEffect(() => { const el = box.current; if (!el) return; const ro = new ResizeObserver(() => setW(Math.max(260, el.clientWidth))); ro.observe(el); setW(Math.max(260, el.clientWidth)); return () => ro.disconnect(); }, []);
  useEffect(() => { data.current = f ? sample(f, xr, yr, n) : null; draw(); }, [f, xr[0], xr[1], yr[0], yr[1], n]);
  useEffect(() => { draw(); }, [w]);
  useEffect(() => { if (canvasRef) canvasRef.current = cv.current; });

  function draw() {
    const c = cv.current; if (!c) return;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1), H = height;
    c.width = Math.round(w * dpr); c.height = Math.round(H * dpr); c.style.width = w + 'px'; c.style.height = H + 'px';
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#FBFAFF'; g.fillRect(0, 0, w, H);
    const D = data.current;
    if (!D) { g.fillStyle = '#6B6585'; g.font = '600 14px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText("Bu sohada ifoda qiymatga ega emas", w / 2, H / 2); return; }
    const { yaw, pitch, zoom } = view.current, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // burilgan kvadrat diagonali (2√2) va perspektiva zaxirasi tor ekranga ham sig'sin
    const N = D.P.length - 1;
    // modelni [-1,1]^3 kubga keltiramiz
    const X = (i) => -1 + (2 * i) / N, Z = (z) => -0.75 + (1.5 * (Math.max(D.zmin, Math.min(D.zmax, z)) - D.zmin)) / (D.zmax - D.zmin);
    const raw = (x, y, z) => {
      const x1 = x * cy - y * sy, y1 = x * sy + y * cy;          // z o'qi atrofida
      const y2 = y1 * cp - z * sp, z2 = y1 * sp + z * cp;       // gorizontal o'q atrofida
      const k = 1 / (1 + y2 * 0.18);                              // yengil perspektiva
      return [x1 * k, -z2 * k, y2];
    };
    // kubning 8 burchagi ekranga to'liq sig'adigan masshtab va markaz (har qanday burilishda)
    let x0 = Infinity, x9 = -Infinity, y0 = Infinity, y9 = -Infinity;
    for (const a of [-1, 1]) for (const bb of [-1, 1]) for (const c2 of [-0.75, 0.75]) { const r = raw(a, bb, c2); x0 = Math.min(x0, r[0]); x9 = Math.max(x9, r[0]); y0 = Math.min(y0, r[1]); y9 = Math.max(y9, r[1]); }
    const S = Math.min((w - 48) / (x9 - x0), (H - 58) / (y9 - y0)) * zoom, ox = w / 2 - ((x0 + x9) / 2) * S, oy = (H + 18) / 2 - ((y0 + y9) / 2) * S;
    const proj = (x, y, z) => { const r = raw(x, y, z); return [ox + r[0] * S, oy + r[1] * S, r[2]]; };
    // quti va o'qlar
    const corner = (a, b, c2) => proj(a, b, c2);
    g.lineWidth = 1; g.strokeStyle = '#D8D2EE';
    const E = [[[-1, -1, -0.75], [1, -1, -0.75]], [[1, -1, -0.75], [1, 1, -0.75]], [[1, 1, -0.75], [-1, 1, -0.75]], [[-1, 1, -0.75], [-1, -1, -0.75]], [[-1, -1, -0.75], [-1, -1, 0.75]], [[1, -1, -0.75], [1, -1, 0.75]], [[-1, 1, -0.75], [-1, 1, 0.75]], [[1, 1, -0.75], [1, 1, 0.75]]];
    g.beginPath(); E.forEach(([a, b]) => { const p = corner(...a), q = corner(...b); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }); g.stroke();
    // kataklar
    const V = D.P.map((row, j) => row.map((z, i) => (Number.isFinite(z) ? proj(X(i), X(j), Z(z)) : null)));
    const quads = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = V[j][i], b = V[j][i + 1], c2 = V[j + 1][i + 1], d = V[j + 1][i];
      if (!a || !b || !c2 || !d) continue;
      const z0 = D.P[j][i], z1 = D.P[j][i + 1], z2 = D.P[j + 1][i + 1], z3 = D.P[j + 1][i];
      // normal (model fazosida) → yorug'lik
      const dzx = (Z(z1) - Z(z0) + Z(z2) - Z(z3)) / 2, dzy = (Z(z3) - Z(z0) + Z(z2) - Z(z1)) / 2, h = 2 / N;
      const nx = -dzx * h, ny = -dzy * h, nz = h * h, L = Math.hypot(nx, ny, nz) || 1;
      const shade = Math.abs((nx * -0.4 + ny * -0.5 + nz * 0.77) / L);
      quads.push({ p: [a, b, c2, d], depth: (a[2] + b[2] + c2[2] + d[2]) / 4, t: ((z0 + z1 + z2 + z3) / 4 - D.zmin) / (D.zmax - D.zmin), shade });
    }
    quads.sort((q1, q2) => q2.depth - q1.depth);
    g.lineWidth = 0.6; g.strokeStyle = 'rgba(21,19,31,.18)';
    for (const q of quads) {
      g.beginPath(); g.moveTo(q.p[0][0], q.p[0][1]); for (let k = 1; k < 4; k++) g.lineTo(q.p[k][0], q.p[k][1]); g.closePath();
      g.fillStyle = color(q.t, q.shade); g.fill(); if (N <= 60) g.stroke();
    }
    // o'q yozuvlari
    g.fillStyle = '#4A4560'; g.font = '600 12px system-ui, sans-serif'; g.textAlign = 'center';
    const lab = (pt, s) => { const p = corner(...pt); g.fillText(s, p[0], p[1]); };
    lab([1.2, -1, -0.75], 'x'); lab([-1, 1.2, -0.75], 'y'); lab([-1, -1, 1.02], 'z');
    g.font = '500 11px system-ui, sans-serif'; g.fillStyle = '#5E5A75'; g.textAlign = 'right';
    const zl = (zz, v) => { const p = corner(-1, -1, zz); g.fillText(v, p[0] - 8, p[1] + 4); };
    zl(0.75, nice(D.zmax)); zl(-0.75, nice(D.zmin));
    g.textAlign = 'left'; g.font = '600 12px system-ui, sans-serif'; g.fillStyle = '#34304A'; g.fillText(label, 10, 18);
    g.font = '500 11.5px system-ui, sans-serif'; g.fillStyle = '#5E5A75';
    g.fillText(`x: ${nice(xr[0])}…${nice(xr[1])}   y: ${nice(yr[0])}…${nice(yr[1])}   z: ${nice(D.zmin)}…${nice(D.zmax)}`, 10, H - 10);
  }

  // aylantirish / kattalashtirish
  useEffect(() => {
    const c = cv.current; if (!c) return;
    const pts = new Map(); let raf = 0, pinch0 = 0, zoom0 = 1;
    const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    const down = (e) => { c.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); zoom0 = view.current.zoom; } };
    const move = (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); view.current.zoom = Math.max(0.5, Math.min(3, zoom0 * d / (pinch0 || d))); }
      else { view.current.yaw -= (e.clientX - prev[0]) * 0.01; view.current.pitch = Math.max(0.05, Math.min(1.55, view.current.pitch + (e.clientY - prev[1]) * 0.008)); }
      redraw();
    };
    const up = (e) => pts.delete(e.pointerId);
    const wheel = (e) => { e.preventDefault(); view.current.zoom = Math.max(0.5, Math.min(3, view.current.zoom * (e.deltaY < 0 ? 1.1 : 0.9))); redraw(); };
    c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('wheel', wheel, { passive: false });
    return () => { c.removeEventListener('pointerdown', down); c.removeEventListener('pointermove', move); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); c.removeEventListener('wheel', wheel); };
  }, [w]);

  return (
    <div ref={box} class="s3d">
      <canvas ref={cv} class="s3d-c" role="img" aria-label={`3D grafik: ${label}. Aylantirish uchun suring.`} />
    </div>
  );
}
