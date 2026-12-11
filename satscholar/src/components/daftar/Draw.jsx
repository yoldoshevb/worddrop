import { useRef, useState } from 'preact/hooks';

/* ───────── qo'lda chizma ───────── */
const INKS = ['#15131F', '#5B3DF5', '#E5484D', '#0F8A55', '#E07A12'];
const VBW = 800;   // chizma koordinatalari doim 800 kenglikda saqlanadi — har qanday ekranda bir xil chiqadi
export function DrawView({ b }) {
  const H = b.h || 300;
  return (
    <svg class="nb-draw" viewBox={`0 0 ${VBW} ${H}`} role="img" aria-label="Qo'lda chizma">
      {b.grid && <Grid h={H} />}
      {(b.paths || []).map((p) => <path d={p.d} fill="none" stroke={p.c} stroke-width={p.w} stroke-linecap="round" stroke-linejoin="round" />)}
    </svg>
  );
}
function Grid({ h }) {
  const L = []; for (let x = 0; x <= VBW; x += 25) L.push(<line x1={x} y1="0" x2={x} y2={h} stroke={x % 100 ? '#EEEAF8' : '#DED8F2'} stroke-width="1" />);
  for (let y = 0; y <= h; y += 25) L.push(<line x1="0" y1={y} x2={VBW} y2={y} stroke={y % 100 ? '#EEEAF8' : '#DED8F2'} stroke-width="1" />);
  return <g>{L}</g>;
}
export function DrawEdit({ b, set }) {
  const svg = useRef(null), cur = useRef(null), [ink, setInk] = useState(INKS[0]), [wd, setWd] = useState(3), [live, setLive] = useState('');
  const H = b.h || 300;
  const pt = (e) => { const r = svg.current.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * VBW, ((e.clientY - r.top) / r.height) * H]; };
  const down = (e) => { e.preventDefault(); svg.current.setPointerCapture(e.pointerId); cur.current = [pt(e)]; setLive(''); };
  const move = (e) => { if (!cur.current) return; const p = pt(e), l = cur.current[cur.current.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.5) return; cur.current.push(p); setLive(toD(cur.current)); };
  const up = () => { const c = cur.current; cur.current = null; setLive(''); if (!c) return; if (c.length === 1) c.push([c[0][0] + 0.1, c[0][1]]); set({ paths: [...(b.paths || []), { d: toD(c), c: ink, w: wd }] }); };
  return (
    <div class="nb-de">
      <div class="nb-dtools">
        {INKS.map((c) => <button type="button" class={'nb-ink' + (c === ink ? ' on' : '')} style={{ background: c }} onClick={() => setInk(c)} aria-label="Rang" aria-pressed={c === ink} />)}
        <span class="nb-sep" />
        {[2, 3, 6].map((w) => <button type="button" class={'nb-wd' + (w === wd ? ' on' : '')} onClick={() => setWd(w)} aria-label={`Qalinlik ${w}`} aria-pressed={w === wd}><i style={{ height: w + 'px' }} /></button>)}
        <span class="nb-sep" />
        <button type="button" class="nb-chip" onClick={() => set({ paths: (b.paths || []).slice(0, -1) })} disabled={!(b.paths || []).length}>Orqaga</button>
        <button type="button" class="nb-chip" onClick={() => set({ grid: !b.grid })}>{b.grid ? 'Katak: bor' : 'Katak: yo\'q'}</button>
        <button type="button" class="nb-chip" onClick={() => set({ h: H >= 600 ? 300 : H + 150 })}>Balandlik</button>
        <button type="button" class="nb-chip" onClick={() => set({ paths: [] })} disabled={!(b.paths || []).length}>Tozalash</button>
      </div>
      <svg ref={svg} class="nb-draw edit" viewBox={`0 0 ${VBW} ${H}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label="Chizish maydoni">
        {b.grid && <Grid h={H} />}
        {(b.paths || []).map((p) => <path d={p.d} fill="none" stroke={p.c} stroke-width={p.w} stroke-linecap="round" stroke-linejoin="round" />)}
        {live && <path d={live} fill="none" stroke={ink} stroke-width={wd} stroke-linecap="round" stroke-linejoin="round" />}
      </svg>
    </div>
  );
}
function toD(P) {
  if (P.length < 3) return 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  // silliqlash: nuqtalar orasidan kvadratik egri
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 1; i < P.length - 1; i++) { const mx = (P[i][0] + P[i + 1][0]) / 2, my = (P[i][1] + P[i + 1][1]) / 2; d += ` Q${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }
  const l = P[P.length - 1]; return d + ` L${l[0].toFixed(1)} ${l[1].toFixed(1)}`;
}
