import { useEffect, useRef } from 'preact/hooks';
import { figItem } from '../lib/fig.js';
import { drawItem } from '../lib/shapes.js';

/* Landing: «Masalani yozing — chizma aniq chiziladi». Uchta chizma sahifaning o'zida, Chizma studiyasidagi
   aynan shu dastur bilan quriladi (sat-core/src/satfig.mjs) — rasm emas. */
const ITEMS = [
  { q: "Asoslari 10 va 4, balandligi 6 bo'lgan teng yonli trapetsiyaning yon tomonini toping.", a: '3√5',
    spec: { fig: 'trapezoid', a: 10, b: 4, h: 6, sides: { AB: '10', DC: '4', AD: 'x' }, labels: { h: '6' }, fill: 'yellow' } },
  { q: 'Konusning radiusi 5, balandligi 12. Yasovchisi qancha?', a: '13',
    spec: { fig: 'cone', r: 5, h: 12, labels: { r: '5', h: '12', l: 'x' }, fill: 'purple' } },
  { q: "y = x² − 4x + 3 parabolasining uchi va x o'qi bilan kesishish nuqtalari.", a: '(2, −1); 1 va 3',
    spec: { fig: 'coord', x: [-2, 6], y: [-3, 5], graphs: [{ f: 'quad', a: 1, b: -4, c: 3, marks: ['vertex', 'roots'], label: 'auto' }], coords: true } },
];

function Fig({ spec }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const paint = () => {
      const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; if (!r.width) return;
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, r.width, r.height);
      const { item } = figItem(spec, { x: 14, y: 14, w: r.width - 28, h: r.height - 28 }, { maxK: 30 });
      if (item) item.parts.forEach((p) => drawItem(c, p));
    };
    paint(); const ro = new ResizeObserver(paint); ro.observe(cv);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
    return () => ro.disconnect();
  }, []);
  return <canvas ref={ref} class="fs-cv" role="img" aria-label="Dastur chizgan chizma" />;
}

export default function FigShowcase() {
  return (
    <div class="fs">
      {ITEMS.map((it) => (
        <figure class="fs-it">
          <figcaption class="fs-q">{it.q}</figcaption>
          <div class="fs-paper"><Fig spec={it.spec} /></div>
          <p class="fs-a">Javob: <b>{it.a}</b></p>
        </figure>
      ))}
    </div>
  );
}
