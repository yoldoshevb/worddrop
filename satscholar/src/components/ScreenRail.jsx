import { useEffect, useRef, useState } from 'preact/hooks';
import { figItem } from '../lib/fig.js';
import { drawItem } from '../lib/shapes.js';

/* Landing: «Ichkarida shunday ko'rinadi» — 5 ta telefon ekrani, gorizontal aylantiriladi (strelkalar va nuqtalar).
   Chizma ekranidagi konus Studio'dagi aynan shu dastur bilan chiziladi (rasm emas). */
function Cone() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const paint = () => {
      const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; if (!r.width) return;
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, r.width, r.height);
      const { item } = figItem({ fig: 'cone', r: 5, h: 12, labels: { r: '5', h: '12', l: 'x' }, fill: 'purple' }, { x: 6, y: 6, w: r.width - 12, h: r.height - 12 }, { maxK: 30 });
      if (item) item.parts.forEach((p) => drawItem(c, p.t === 'text' ? Object.assign({}, p, { size: Math.round((p.size || 18) * 0.8) }) : Object.assign({}, p, p.w ? { w: p.w * 0.8 } : {})));
    };
    paint(); const ro = new ResizeObserver(paint); ro.observe(cv); return () => ro.disconnect();
  }, []);
  return <canvas ref={ref} class="scr-cv" aria-hidden="true" />;
}

const Status = () => <div class="ph-st"><b>9:41</b><i></i></div>;
const SCREENS = [
  ['Dars', "Mavzu o'zbekcha", "Rasm, jonli misol va qadamma-qadam yechim. 28 ta Math darsi.",
    <div class="scr-in">
      <Status />
      <p class="scr-k">Math, 9-dars</p>
      <p class="scr-t">Ketma-ket foizlar</p>
      <p class="scr-p">Foizlar qo'shilmaydi — har biri yangi narxga ko'paytiriladi.</p>
      <div class="scr-steps"><span>100</span><i>× 1,2</i><span>120</span><i>× 0,8</i><span class="g">96</span></div>
      <div class="scr-rule">Yakuniy o'zgarish: <b>−4%</b></div>
      <div class="scr-btn">Mashq qilish</div>
    </div>],
  ['Mashq', 'Imtihondagidek', "Modul taymeri, belgilash, variantni chizib tashlash va kalkulyator.",
    <div class="scr-in">
      <Status />
      <div class="scr-bar"><span>Math, 1-modul</span><b>31:42</b></div>
      <div class="scr-prog"><i style="width:32%"></i></div>
      <p class="scr-q"><span class="scr-n">7</span>Agar 3x − 7 = 11 bo'lsa, x nechaga teng?</p>
      <div class="scr-o"><span>A</span>4/3</div>
      <div class="scr-o on"><span>B</span>6</div>
      <div class="scr-o x"><span>C</span>18</div>
      <div class="scr-o"><span>D</span>3</div>
      <div class="scr-foot"><span>Belgilash</span><span class="scr-btn sm">Keyingi</span></div>
    </div>],
  ['Tahlil', 'Xatoning sababi', "Qizil ruchka tuzoqni nomlaydi, Mentor o'zbekcha tushuntiradi.",
    <div class="scr-in">
      <Status />
      <p class="scr-k">7-savol, noto'g'ri</p>
      <div class="scr-o bad"><span>A</span>O'zgarmadi</div>
      <div class="scr-trap"><b>Ketma-ket foizlar</b>20% chegirma oshgan narxdan olinadi, shuning uchun ko'proq ayiriladi.</div>
      <div class="scr-chat me">Nega 0% emas?</div>
      <div class="scr-chat">100 deb oling: 100 → 120 → 96. Ikkinchi foiz kattaroq songa qo'llanadi.</div>
    </div>],
  ['Chizma', 'Matndan chizma', "Masalani yozing — chizma aniq quriladi: burchak, balandlik va yozuvlar o'z joyida.",
    <div class="scr-in">
      <Status />
      <p class="scr-k">Mentor chizmasi</p>
      <div class="scr-input">Konus: radiusi 5, balandligi 12. Yasovchisini toping</div>
      <div class="scr-paper"><Cone /></div>
      <p class="scr-ans">Javob: <b>13</b></p>
    </div>],
  ['Natijalar', "Ball va ko'nikmalar", "Taxminiy ball oralig'i va eng ko'p ball beradigan keyingi mavzu.",
    <div class="scr-in">
      <Status />
      <p class="scr-k">Taxminiy ball</p>
      <p class="scr-big">1180–1290</p>
      <div class="ph-ruler"><i></i><s></s></div>
      <div class="scr-sk"><span>Algebra</span><em class="g" style="--w:82%"></em></div>
      <div class="scr-sk"><span>Ilg'or matematika</span><em class="y" style="--w:61%"></em></div>
      <div class="scr-sk"><span>Geometriya</span><em class="y" style="--w:55%"></em></div>
      <div class="scr-sk"><span>Standart ingliz</span><em class="r" style="--w:43%"></em></div>
      <div class="scr-btn">Keyingi mashq</div>
    </div>],
];

export default function ScreenRail() {
  const ref = useRef(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const on = () => { const items = [...el.children]; const mid = el.scrollLeft + el.clientWidth / 2; let best = 0, bd = 1e9; items.forEach((it, i) => { const c = it.offsetLeft + it.offsetWidth / 2, d = Math.abs(c - mid); if (d < bd) { bd = d; best = i; } }); setCur(best); };
    el.addEventListener('scroll', on, { passive: true }); on(); return () => el.removeEventListener('scroll', on);
  }, []);
  const go = (i) => { const el = ref.current; const it = el && el.children[Math.max(0, Math.min(SCREENS.length - 1, i))]; if (it) el.scrollTo({ left: it.offsetLeft - (el.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' }); };
  return (
    <div class="scr">
      <div class="scr-rail" ref={ref} tabindex="0" aria-label="Ilova ekranlari">
        {SCREENS.map(([t, k, d, scr], i) => (
          <figure class="scr-item" aria-label={`${i + 1}-ekran: ${t}`}>
            <div class="scr-phone" aria-hidden="true"><div class="scr-scr">{scr}</div></div>
            <figcaption><span class="scr-pill">{String(i + 1).padStart(2, '0')} {t}</span><b>{k}</b><span>{d}</span></figcaption>
          </figure>
        ))}
      </div>
      <div class="scr-nav">
        <button aria-label="Oldingi ekran" onClick={() => go(cur - 1)} disabled={cur === 0}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
        <div class="scr-dots" role="tablist" aria-label="Ekranlar">{SCREENS.map((s, i) => <button role="tab" aria-selected={i === cur} aria-label={s[0]} class={i === cur ? 'on' : ''} onClick={() => go(i)} />)}</div>
        <button aria-label="Keyingi ekran" onClick={() => go(cur + 1)} disabled={cur === SCREENS.length - 1}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
      </div>
    </div>
  );
}
