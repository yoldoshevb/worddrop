/* WordDrop onboarding — bir xil uslubdagi vektor ikonkalar.
   Har biri: yumaloq rangli plitka (52×52) + 24px to'rdagi ikki tusli chiziqli ikonka.
   Hammasi shu faylda qo'lda chizilgan, tashqi kutubxona yo'q. */
import { h } from "./preact-10.29.8.js";
import htm from "./htm-3.1.1.js";
const html = htm.bind(h);

const TINT = {
  blue: ["#e9f1fe", "#2563c9"],
  green: ["#e5f5ed", "#16804f"],
  amber: ["#fdf2df", "#b86e0e"],
  violet: ["#efebfd", "#5b45c4"],
  rose: ["#fdebee", "#c03a55"],
  teal: ["#e2f4f3", "#0f7472"],
  slate: ["#edf0f4", "#3c4a5c"],
};
/* Yarim shaffof to'ldirish — ikki tusli effekt uchun. */
const F = { fill: "currentColor", "fill-opacity": 0.16 };

const ICON = {
  /* ---- Maqsadlar ---- */
  cap: ["violet", html`<path d="M2.5 9.2 12 4.5l9.5 4.7L12 14z" ...${F}/><path d="M2.5 9.2 12 4.5l9.5 4.7L12 14z"/><path d="M6.5 11.4v4.8c3.2 2.6 7.8 2.6 11 0v-4.8"/><path d="M21.5 9.2v5.3"/>`],
  briefcase: ["blue", html`<rect x="3" y="7" width="18" height="13" rx="2.5" ...${F}/><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"/><path d="M3 12.5h18"/><path d="M10.5 12.5v2h3v-2"/>`],
  plane: ["teal", html`<path d="M21 3.5 3 10.8l7 2.7 2.7 7L21 3.5z" ...${F}/><path d="M21 3.5 3 10.8l7 2.7 2.7 7L21 3.5z"/><path d="M10 13.5 21 3.5"/>`],
  clapper: ["rose", html`<rect x="3" y="9" width="18" height="11.5" rx="2" ...${F}/><rect x="3" y="9" width="18" height="11.5" rx="2"/><path d="M3.4 9 5 4.3l15.6 0L19 9"/><path d="M9.6 4.3 8 9M14.8 4.3 13.2 9"/>`],
  chat: ["amber", html`<path d="M4 4.5h10.5a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z" ...${F}/><path d="M4 4.5h10.5a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z"/><path d="M19.5 9h.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-.5v3l-4-3H12a2 2 0 0 1-1.7-1"/>`],

  /* ---- Imtihon ---- */
  award: ["green", html`<circle cx="12" cy="9" r="5.5" ...${F}/><circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.3 7.3 21l4.7-2.4 4.7 2.4-1.3-7.7"/><path d="m10 9 1.4 1.4L14.2 7.6"/>`],
  globe: ["blue", html`<circle cx="12" cy="12" r="9" ...${F}/><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z"/>`],
  clock: ["amber", html`<circle cx="12" cy="12" r="9" ...${F}/><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>`],

  /* ---- Ko'nikmalar ---- */
  mic: ["rose", html`<rect x="9" y="3" width="6" height="11.5" rx="3" ...${F}/><rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21M9 21h6"/>`],
  headphones: ["violet", html`<path d="M4 15.5V12a8 8 0 0 1 16 0v3.5"/><rect x="3" y="14" width="4.5" height="7" rx="1.6" ...${F}/><rect x="3" y="14" width="4.5" height="7" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.6" ...${F}/><rect x="16.5" y="14" width="4.5" height="7" rx="1.6"/>`],
  book: ["blue", html`<path d="M12 6.2C10 4.7 7 4.2 3 4.6v14c4-.4 7 .1 9 1.6 2-1.5 5-2 9-1.6v-14c-4-.4-7 .1-9 1.6z" ...${F}/><path d="M12 6.2C10 4.7 7 4.2 3 4.6v14c4-.4 7 .1 9 1.6 2-1.5 5-2 9-1.6v-14c-4-.4-7 .1-9 1.6z"/><path d="M12 6.2v14"/>`],
  pen: ["amber", html`<path d="M4 20l1.1-4.4L15.6 5.1a2.1 2.1 0 0 1 3 3L8.4 18.9z" ...${F}/><path d="M4 20l1.1-4.4L15.6 5.1a2.1 2.1 0 0 1 3 3L8.4 18.9z"/><path d="m13.8 6.9 3.3 3.3"/><path d="M13 20h7"/>`],

  /* ---- Boshqa ---- */
  compass: ["teal", html`<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z" fill="currentColor" fill-opacity=".85" stroke-linejoin="round"/>`],
  plan: ["green", html`<rect x="3.5" y="5" width="17" height="15.5" rx="2.5" ...${F}/><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="m8.8 14.6 2.2 2.2 4.4-4.4"/>`],
};

/* Daraja: 6 ta ko'tariluvchi ustun, n tasi to'ldirilgan. */
function bars(n) {
  return html`${[0, 1, 2, 3, 4, 5].map((i) => {
    const hgt = 4 + i * 2.8, x = 3.4 + i * 3.05;
    return html`<rect key=${i} x=${x} y=${20 - hgt} width="2.3" height=${hgt} rx="1.1"
      fill="currentColor" fill-opacity=${i < n ? 1 : 0.18} stroke="none"/>`;
  })}`;
}
/* Vaqt: soat yuzi, daqiqaga mos sektor to'ldirilgan. */
function pie(min) {
  const a = (min / 60) * Math.PI * 2, r = 6.2;
  const x = 12 + r * Math.sin(a), y = 12 - r * Math.cos(a);
  const large = min > 30 ? 1 : 0;
  return html`<circle cx="12" cy="12" r="9"/><path d=${`M12 12V${12 - r}A${r} ${r} 0 ${large} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`}
    fill="currentColor" fill-opacity=".9" stroke="none"/>`;
}
/* Kunlar: kalendar, tanlangan kunlar to'ldirilgan (Du…Ya). */
const DAYSETS = { 2: [0, 3], 3: [0, 2, 4], 5: [0, 1, 2, 3, 4], 7: [0, 1, 2, 3, 4, 5, 6] };
function cal(n) {
  const on = DAYSETS[n] || [];
  const cells = [0, 1, 2, 3, 4, 5, 6].map((d) => {
    const x = 5.2 + (d % 4) * 3.7, y = d < 4 ? 11.6 : 15.9;
    return html`<rect key=${d} x=${x} y=${y} width="2.6" height="2.6" rx=".7" stroke="none"
      fill="currentColor" fill-opacity=${on.includes(d) ? 1 : 0.2}/>`;
  });
  return html`<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.4h17M8 3v4M16 3v4"/>${cells}`;
}

function resolve(name) {
  if (ICON[name]) return ICON[name];
  let m;
  if ((m = /^lv(\d)$/.exec(name))) return ["green", bars(+m[1])];
  if ((m = /^min(\d+)$/.exec(name))) return ["teal", pie(+m[1])];
  if ((m = /^day(\d)$/.exec(name))) return ["blue", cal(+m[1])];
  return ["slate", null];
}

export function Art({ name, size = 52 }) {
  const [tint, body] = resolve(name);
  const [bg, fg] = TINT[tint];
  return html`<svg class="art" width=${size} height=${size} viewBox="0 0 52 52" aria-hidden="true">
    <rect width="52" height="52" rx="15" fill=${bg}/>
    <g transform="translate(12 12) scale(1.1667)" style=${{ color: fg }} fill="none" stroke="currentColor"
      stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</g>
  </svg>`;
}
