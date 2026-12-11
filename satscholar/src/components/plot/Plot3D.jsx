import { useEffect, useRef, useState } from 'preact/hooks';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { compile } from '../../lib/mathx.js';

/* 3D grafik (WebGL): z = f(x,y), oshkormas sirt F(x,y,z)=0 (surface nets), parametrik egri va sirt,
   sferik ρ=f(θ,φ), silindrik r=f(θ,z), nuqtalar. O'q yozuvlari va sonlar — KaTeX (LaTeX).
   Ma'lumot fazosi «quti»ga (dunyoda [-1,1]³) moslanadi; z diapazoni sirtlar bo'yicha avtomatik.
   Faqat o'zgarganda chiziladi (doimiy sikl yo'q) — telefonda batareya yemaydi. */

export const COLORS = ['#5B3DF5', '#E5484D', '#0F8A55', '#E07A12', '#0891B2', '#C026D3', '#15131F'];
const HEAT = [[0.17, 0.10, 0.55], [0.36, 0.24, 0.96], [0.77, 0.33, 0.84], [1.0, 0.48, 0.55], [1.0, 0.79, 0.24]];
function heat(t, out) {
  t = Math.max(0, Math.min(1, t)) * (HEAT.length - 1);
  const i = Math.min(HEAT.length - 2, Math.floor(t)), f = t - i, a = HEAT[i], b = HEAT[i + 1];
  out[0] = a[0] + (b[0] - a[0]) * f; out[1] = a[1] + (b[1] - a[1]) * f; out[2] = a[2] + (b[2] - a[2]) * f; return out;
}
const usesTrig = (ast) => JSON.stringify(ast).match(/"fn":"(sin|cos|tan|sec|csc|cot)"/);
const TAU = Math.PI * 2;
// rang balandlik bo'yicha: pastda to'q, tepada och (shakl hajmini o'qish oson)
function tint(col, t, out, k) {
  const m = 0.12 + 0.5 * Math.max(0, Math.min(1, t)), d = 0.82 + 0.18 * t;
  out[k] = (col.r + (1 - col.r) * m) * d; out[k + 1] = (col.g + (1 - col.g) * m) * d; out[k + 2] = (col.b + (1 - col.b) * m) * d;
}

function niceStep(span, n) { const raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
const fmt = (v) => (Math.abs(v) < 1e-9 ? '0' : Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(+v.toFixed(2)));

/* Surface nets: F=0 sirtini to'r ustida uchburchaklarga ajratish */
function surfaceNets(F, R, G) {
  const [x0, x1] = R.x, [y0, y1] = R.y, [z0, z1] = R.z, N = G + 1;
  const dx = (x1 - x0) / G, dy = (y1 - y0) / G, dz = (z1 - z0) / G;
  const val = new Float32Array(N * N * N);
  const arg = [0, 0, 0];
  for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    arg[0] = x0 + i * dx; arg[1] = y0 + j * dy; arg[2] = z0 + k * dz;
    let v = F(arg); if (!Number.isFinite(v)) v = NaN; val[i + N * (j + N * k)] = v;
  }
  const vid = new Int32Array(G * G * G).fill(-1), pos = [];
  const C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const cv = new Float32Array(8);
  for (let k = 0; k < G; k++) for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    let neg = 0, pos2 = 0, bad = false;
    for (let c = 0; c < 8; c++) { const v = val[(i + C[c][0]) + N * ((j + C[c][1]) + N * (k + C[c][2]))]; cv[c] = v; if (Number.isNaN(v)) bad = true; else if (v < 0) neg++; else pos2++; }
    if (bad || !neg || !pos2) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) {
      const va = cv[a], vb = cv[b]; if ((va < 0) === (vb < 0)) continue;
      const t = va / (va - vb);
      sx += C[a][0] + (C[b][0] - C[a][0]) * t; sy += C[a][1] + (C[b][1] - C[a][1]) * t; sz += C[a][2] + (C[b][2] - C[a][2]) * t; n++;
    }
    vid[i + G * (j + G * k)] = pos.length / 3;
    pos.push(x0 + (i + sx / n) * dx, y0 + (j + sy / n) * dy, z0 + (k + sz / n) * dz);
  }
  const idx = [], V = (i, j, k) => (i < 0 || j < 0 || k < 0 || i >= G || j >= G || k >= G ? -1 : vid[i + G * (j + G * k)]);
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const v0 = val[i + N * (j + N * k)]; if (Number.isNaN(v0)) continue;
    const s0 = v0 < 0;
    if (i + 1 < N && j > 0 && k > 0) { const v1 = val[(i + 1) + N * (j + N * k)]; if (!Number.isNaN(v1) && (v1 < 0) !== s0) quad(V(i, j - 1, k - 1), V(i, j, k - 1), V(i, j, k), V(i, j - 1, k), s0); }
    if (j + 1 < N && i > 0 && k > 0) { const v1 = val[i + N * ((j + 1) + N * k)]; if (!Number.isNaN(v1) && (v1 < 0) !== s0) quad(V(i - 1, j, k - 1), V(i - 1, j, k), V(i, j, k), V(i, j, k - 1), s0); }
    if (k + 1 < N && i > 0 && j > 0) { const v1 = val[i + N * (j + N * (k + 1))]; if (!Number.isNaN(v1) && (v1 < 0) !== s0) quad(V(i - 1, j - 1, k), V(i, j - 1, k), V(i, j, k), V(i - 1, j, k), s0); }
  }
  return { pos, idx };
}

export default function Plot3D({ M, items, params, funcs, height = 520, L = 3, onL, canvasRef, showMesh = true }) {
  const host = useRef(null), st = useRef(null);
  const [ready, setReady] = useState(false);

  // sahna bir marta yaratiladi
  useEffect(() => {
    const el = host.current; if (!el) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: false });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setClearColor(0xfbfaff, 1);
    el.appendChild(renderer.domElement); renderer.domElement.className = 'p3-gl';
    const labels = new CSS2DRenderer(); labels.domElement.className = 'p3-lab'; el.appendChild(labels.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100); camera.up.set(0, 0, 1); camera.position.set(4.1, -5.2, 3.3);
    const controls = new OrbitControls(camera, labels.domElement); controls.enableDamping = false; controls.minDistance = 2.2; controls.maxDistance = 16; controls.target.set(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2dc, 1.5));
    const d1 = new THREE.DirectionalLight(0xffffff, 1.35); d1.position.set(3, -4, 6); scene.add(d1);
    const d2 = new THREE.DirectionalLight(0xffffff, 0.45); d2.position.set(-4, 3, -2); scene.add(d2);
    const world = new THREE.Group(); scene.add(world);
    const S0 = { narrow: false };
    const render = () => { renderer.render(scene, camera); labels.render(scene, camera); };
    const size = () => { const w = el.clientWidth || 600, h = el.clientHeight || height; renderer.setSize(w, h, false); labels.setSize(w, h); camera.aspect = w / h; camera.zoom = Math.min(1, 0.22 + 0.78 * (w / h)); S0.narrow = w < 520; camera.updateProjectionMatrix(); /* tor ekranda yozuvlar kesilmasin */ render(); };
    controls.addEventListener('change', render);
    const ro = new ResizeObserver(size); ro.observe(el);
    st.current = { renderer, labels, scene, camera, controls, world, render, size, S0 };
    if (canvasRef) canvasRef.current = { el, renderer, render };
    size(); setReady(true);
    return () => { ro.disconnect(); controls.dispose(); clear(world); renderer.dispose(); el.innerHTML = ''; };
  }, []);

  // grafiklar har o'zgarishda qayta quriladi
  useEffect(() => { if (ready) build(); }, [ready, items, params, funcs, L, showMesh]);

  function clear(g) {
    for (const o of [...g.children]) { g.remove(o); o.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) (Array.isArray(x.material) ? x.material : [x.material]).forEach((m) => m.dispose()); if (x.element && x.element.remove) x.element.remove(); }); }
  }

  function build() {
    const S = st.current; if (!S) return;
    clear(S.world);
    const ctx = { params, funcs };
    const R = { x: [-L, L], y: [-L, L], z: [-L, L] };
    // z diapazoni: z=f(x,y) sirtlari bo'yicha (keskin chetlar kesiladi)
    const surf = items.filter((it) => it.kind === 'surface');
    if (surf.length) {
      const zs = [];
      for (const it of surf) { const f = compile(it.f, ['x', 'y'], ctx); const a = [0, 0]; for (let j = 0; j <= 40; j++) for (let i = 0; i <= 40; i++) { a[0] = -L + (2 * L * i) / 40; a[1] = -L + (2 * L * j) / 40; const z = f(a); if (Number.isFinite(z)) zs.push(z); } }
      if (zs.length) {
        zs.sort((p, q) => p - q);
        let lo = zs[0], hi = zs[zs.length - 1]; const p2 = zs[Math.floor(zs.length * 0.03)], p98 = zs[Math.ceil(zs.length * 0.97) - 1], sp = Math.max(1e-6, p98 - p2);
        if (hi - p98 > 2 * sp) hi = p98 + sp * 0.15; if (p2 - lo > 2 * sp) lo = p2 - sp * 0.15;
        if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
        const pad = (hi - lo) * 0.06; R.z = [lo - pad, hi + pad];
        if (items.some((it) => it.kind !== 'surface')) R.z = [Math.min(R.z[0], -L), Math.max(R.z[1], L)];
      }
    }
    const W = (x, y, z) => [(2 * (x - R.x[0])) / (R.x[1] - R.x[0]) - 1, (2 * (y - R.y[0])) / (R.y[1] - R.y[0]) - 1, (2 * (z - R.z[0])) / (R.z[1] - R.z[0]) - 1];
    const inBox = (w) => Math.abs(w[0]) <= 1.0001 && Math.abs(w[1]) <= 1.0001 && Math.abs(w[2]) <= 1.0001;
    axes(S, R);

    items.forEach((it, n) => {
      const col = new THREE.Color(it.color || COLORS[n % COLORS.length]);
      try {
        if (it.kind === 'surface') {
          const f = compile(it.f, ['x', 'y'], ctx);
          grid(S, (u, v, out) => { const x = R.x[0] + (R.x[1] - R.x[0]) * u, y = R.y[0] + (R.y[1] - R.y[0]) * v; const z = f([x, y]); out[0] = x; out[1] = y; out[2] = z; }, 120, 120, W, (w) => heat((w[2] + 1) / 2, [0, 0, 0]), it.opacity, n === 0 ? null : col);
        } else if (it.kind === 'psurf' || it.kind === 'sph' || it.kind === 'cyl') {
          let fx;
          if (it.kind === 'psurf') { const g = compile({ tup: it.comps }, ['u', 'v'], ctx); const ur = it.ur || (usesTrig(it.comps) ? [0, TAU] : [-L, L]), vr = it.vr || (usesTrig(it.comps) ? [0, TAU] : [-L, L]); fx = (a, b, out) => { const p = g([ur[0] + (ur[1] - ur[0]) * a, vr[0] + (vr[1] - vr[0]) * b]); out[0] = p[0]; out[1] = p[1]; out[2] = p[2]; }; }
          else if (it.kind === 'sph') { const g = compile(it.f, ['θ', 'φ'], ctx); fx = (a, b, out) => { const th = TAU * a, ph = Math.PI * b, r = g([th, ph]); out[0] = r * Math.sin(ph) * Math.cos(th); out[1] = r * Math.sin(ph) * Math.sin(th); out[2] = r * Math.cos(ph); }; }
          else { const g = compile(it.f, ['θ', 'z'], ctx); fx = (a, b, out) => { const th = TAU * a, z = R.z[0] + (R.z[1] - R.z[0]) * b, r = g([th, z]); out[0] = r * Math.cos(th); out[1] = r * Math.sin(th); out[2] = z; }; }
          grid(S, fx, 110, 110, W, null, it.opacity, col);
        } else if (it.kind === 'implicit3') {
          const F = compile(it.F, ['x', 'y', 'z'], ctx);
          const { pos, idx } = surfaceNets(F, R, 56);
          if (idx.length) {
            const P = new Float32Array(pos.length), Cl = new Float32Array(pos.length), tmp = [0, 0, 0];
            for (let k = 0; k < pos.length; k += 3) { const w = W(pos[k], pos[k + 1], pos[k + 2]); P[k] = w[0]; P[k + 1] = w[1]; P[k + 2] = w[2]; const t = (w[2] + 1) / 2; tint(col, t, Cl, k); }
            mesh(S, P, Cl, idx, it.ineq ? 0.45 : it.opacity);
            void tmp;
          }
        } else if (it.kind === 'curve3') {
          const g = compile({ tup: it.comps }, ['t'], ctx), tr = it.tr || (usesTrig(it.comps) ? [0, 4 * Math.PI] : [-L, L]);
          const segs = []; let cur = [];
          for (let k = 0; k <= 900; k++) {
            const p = g([tr[0] + ((tr[1] - tr[0]) * k) / 900]), w = W(p[0], p[1], p[2]);
            if (p.every(Number.isFinite) && inBox(w)) cur.push(new THREE.Vector3(...w)); else { if (cur.length > 1) segs.push(cur); cur = []; }
          }
          if (cur.length > 1) segs.push(cur);
          const mat = new THREE.MeshPhongMaterial({ color: col, shininess: 60 });
          segs.forEach((pts) => { const c = new THREE.CatmullRomCurve3(pts); S.world.add(new THREE.Mesh(new THREE.TubeGeometry(c, Math.min(1200, pts.length * 2), 0.014, 8, false), mat)); });
        } else if (it.kind === 'point3') {
          const g = compile({ tup: it.comps }, [], ctx), p = g([]), w = W(p[0], p[1], p[2]);
          if (p.every(Number.isFinite) && inBox(w)) {
            const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 14), new THREE.MeshPhongMaterial({ color: col })); s.position.set(...w); S.world.add(s);
            const lab = tag(M, `(${p.map(fmt).join(',\\,')})`, 'p3-pt'); lab.position.set(w[0], w[1], w[2] + 0.09); S.world.add(lab);
          }
        }
      } catch (e) { /* bu qator chizilmadi — boshqalari davom etadi */ }
    });
    S.render();
  }

  function grid(S, fx, nu, nv, W, colorFn, opacity, col) {
    const P = new Float32Array((nu + 1) * (nv + 1) * 3), Cl = new Float32Array(P.length), ok = new Uint8Array((nu + 1) * (nv + 1)), out = [0, 0, 0];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const k = i + (nu + 1) * j; fx(i / nu, j / nv, out);
      if (!Number.isFinite(out[0]) || !Number.isFinite(out[1]) || !Number.isFinite(out[2])) continue;
      const w = W(out[0], out[1], out[2]);
      if (Math.abs(w[0]) > 1.02 || Math.abs(w[1]) > 1.02 || Math.abs(w[2]) > 1.02) continue;
      ok[k] = 1; P[k * 3] = w[0]; P[k * 3 + 1] = w[1]; P[k * 3 + 2] = w[2];
      if (colorFn) { const c = colorFn(w); Cl[k * 3] = c[0]; Cl[k * 3 + 1] = c[1]; Cl[k * 3 + 2] = c[2]; }
      else tint(col, (w[2] + 1) / 2, Cl, k * 3);
    }
    if (col && colorFn) { for (let k = 0; k < Cl.length; k += 3) tint(col, (P[k + 2] + 1) / 2, Cl, k); }
    const idx = [];
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = i + (nu + 1) * j, b = a + 1, c = a + nu + 1, d = c + 1;
      if (ok[a] && ok[b] && ok[d]) idx.push(a, b, d);
      if (ok[a] && ok[d] && ok[c]) idx.push(a, d, c);
    }
    mesh(S, P, Cl, idx, opacity);
    // to'r chiziqlari (har 10-qator) — shaklni o'qishni osonlashtiradi
    if (showMesh) {
      const L2 = [], step = Math.max(1, Math.round(nu / 12));
      for (let j = 0; j <= nv; j += step) for (let i = 0; i < nu; i++) { const a = i + (nu + 1) * j, b = a + 1; if (ok[a] && ok[b]) L2.push(P[a * 3], P[a * 3 + 1], P[a * 3 + 2], P[b * 3], P[b * 3 + 1], P[b * 3 + 2]); }
      for (let i = 0; i <= nu; i += step) for (let j = 0; j < nv; j++) { const a = i + (nu + 1) * j, b = a + nu + 1; if (ok[a] && ok[b]) L2.push(P[a * 3], P[a * 3 + 1], P[a * 3 + 2], P[b * 3], P[b * 3 + 1], P[b * 3 + 2]); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(L2, 3));
      S.world.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x15131f, transparent: true, opacity: 0.16 })));
    }
  }
  function mesh(S, P, Cl, idx, opacity) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(Cl, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const op = opacity == null ? 0.96 : opacity;
    const m = new THREE.MeshPhongMaterial({ vertexColors: true, side: THREE.DoubleSide, shininess: 38, specular: 0x333333, transparent: op < 1, opacity: op, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, depthWrite: op >= 0.9 });
    S.world.add(new THREE.Mesh(g, m));
  }
  function tag(M2, tex, cls) {
    const d = document.createElement('div'); d.className = cls || 'p3-t';
    try { d.innerHTML = M2.tx(tex, false); } catch (e) { d.textContent = tex; }
    return new CSS2DObject(d);
  }
  function axes(S, R) {
    const g = S.world, lineM = new THREE.LineBasicMaterial({ color: 0xc9c2e6 }), axisM = new THREE.LineBasicMaterial({ color: 0x34304a });
    const seg = (pts, m) => { const geo = new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(...p))); g.add(new THREE.LineSegments(geo, m)); };
    // quti qirralari
    const B = [];
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { B.push([a, b, -1], [a, b, 1]); });
    for (const z of [-1, 1]) { B.push([-1, -1, z], [1, -1, z], [1, -1, z], [1, 1, z], [1, 1, z], [-1, 1, z], [-1, 1, z], [-1, -1, z]); }
    seg(B, lineM);
    // pol to'ri va yorliqlar
    const toW = (v, r) => (2 * (v - r[0])) / (r[1] - r[0]) - 1;
    const gridM = new THREE.LineBasicMaterial({ color: 0xe7e2f6 }), G2 = [];
    const nt = S.S0 && S.S0.narrow ? 4 : 6;   // tor ekranda kamroq son — bir-biriga yopishmasin
    const sx = niceStep(R.x[1] - R.x[0], nt), sy = niceStep(R.y[1] - R.y[0], nt), sz = niceStep(R.z[1] - R.z[0], nt - 1);
    for (let v = Math.ceil(R.x[0] / sx) * sx; v <= R.x[1] + 1e-9; v += sx) { const w = toW(v, R.x); G2.push([w, -1, -1], [w, 1, -1]); const t = tag(M, fmt(v)); t.position.set(w, -1.13, -1); g.add(t); }
    for (let v = Math.ceil(R.y[0] / sy) * sy; v <= R.y[1] + 1e-9; v += sy) { const w = toW(v, R.y); G2.push([-1, w, -1], [1, w, -1]); const t = tag(M, fmt(v)); t.position.set(1.13, w, -1); g.add(t); }
    for (let v = Math.ceil(R.z[0] / sz) * sz; v <= R.z[1] + 1e-9; v += sz) { const w = toW(v, R.z); G2.push([-1, 1, w], [-1, -1, w], [-1, -1, w], [1, -1, w]); const t = tag(M, fmt(v)); t.position.set(-1.1, -1.06, w); g.add(t); }
    seg(G2, gridM);
    // koordinata o'qlari (0 qutida bo'lsa)
    const ox = toW(0, R.x), oy = toW(0, R.y), oz = toW(0, R.z), inside = (v) => v >= -1 && v <= 1;
    const A = [];
    if (inside(oy) && inside(oz)) A.push([-1, oy, oz], [1.12, oy, oz]);
    if (inside(ox) && inside(oz)) A.push([ox, -1, oz], [ox, 1.12, oz]);
    if (inside(ox) && inside(oy)) A.push([ox, oy, -1], [ox, oy, 1.12]);
    seg(A, axisM);
    const nm = (s2, p) => { const t = tag(M, s2, 'p3-ax'); t.position.set(...p); g.add(t); };
    nm('x', [1.24, inside(oy) ? oy : -1, inside(oz) ? oz : -1]); nm('y', [inside(ox) ? ox : 1, 1.24, inside(oz) ? oz : -1]); nm('z', [inside(ox) ? ox : -1, inside(oy) ? oy : -1, 1.22]);
  }

  return (
    <div class="p3" style={{ height: height + 'px' }}>
      <div ref={host} class="p3-host" aria-label="3D grafik. Aylantirish uchun suring, kattalashtirish uchun g'ildirak yoki ikki barmoq." role="img" />
      <div class="p3-zoom">
        <button type="button" onClick={() => onL && onL(Math.max(0.5, +(L / 1.5).toFixed(3)))} aria-label="Sohani kichraytirish">+</button>
        <button type="button" onClick={() => onL && onL(Math.min(200, +(L * 1.5).toFixed(3)))} aria-label="Sohani kengaytirish">−</button>
        <button type="button" onClick={() => { const S = st.current; S.camera.position.set(4.1, -5.2, 3.3); S.controls.target.set(0, 0, 0); S.controls.update(); S.render(); }} aria-label="Boshlang'ich ko'rinish">
          <svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5" /></svg>
        </button>
      </div>
    </div>
  );
}
