/* WordDrop onboarding — rangli vektor illyustratsiyalar (64×64).
   Gradient, soya va yorug'lik bilan qo'lda chizilgan. Gradientlar bir marta
   <ArtDefs/> ichida e'lon qilinadi va barcha rasmlar ularni qayta ishlatadi. */
import { h } from "./preact-10.29.8.js";
import htm from "./htm-3.1.1.js";
const html = htm.bind(h);

const GRAD = {
  gPurple: ["#a395ff", "#5a43d6"], gPurpleD: ["#7563e6", "#3b28a3"],
  gBlue: ["#7db8ff", "#2a63c8"], gBlueD: ["#3f7fe0", "#1b4596"],
  gTeal: ["#5fe0cf", "#0f8a86"], gRed: ["#ff8a8a", "#d63649"],
  gOrange: ["#ffc878", "#ef7f1f"], gYellow: ["#ffe58a", "#f3b324"],
  gGreen: ["#7fe0a3", "#1f9a5e"], gBrown: ["#d39a6a", "#8a5530"],
  gGold: ["#ffe596", "#dc9a12"], gSilver: ["#ffffff", "#c4ccd8"],
  gSlate: ["#56637c", "#1f2738"], gPaper: ["#ffffff", "#eef2f7"],
};
export function ArtDefs() {
  return html`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    ${Object.entries(GRAD).map(([id, [a, b]]) => html`<linearGradient key=${id} id=${id} x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stop-color=${a}/><stop offset="1" stop-color=${b}/></linearGradient>`)}
  </defs></svg>`;
}
const u = (id) => `url(#${id})`;
const shadow = (rx = 18) => html`<ellipse cx="32" cy="59" rx=${rx} ry="2.8" fill="#17202b" opacity=".09"/>`;
const shine = (d) => html`<path d=${d} fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>`;

const ART = {
  /* ---------- Maqsadlar ---------- */
  cap: html`${shadow(20)}
    <path d="M18 31v10c0 5.3 6.3 9.5 14 9.5S46 46.3 46 41V31" fill=${u("gPurpleD")}/>
    <path d="M32 13 4 26.5 32 40l28-13.5z" fill=${u("gPurple")}/>
    <path d="M32 13 4 26.5l5.6 2.7L32 18.6l22.4 10.6 5.6-2.7z" fill="#fff" opacity=".2"/>
    <path d="M32 26.5 50 33v12" fill="none" stroke=${u("gGold")} stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="32" cy="26.5" r="2.6" fill=${u("gGold")}/>
    <rect x="47.2" y="43" width="5.6" height="9" rx="2.4" fill=${u("gGold")}/>`,
  briefcase: html`${shadow(22)}
    <path d="M24 18v-3.5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4V18" fill="none" stroke="#2b3a55" stroke-width="3.6"/>
    <rect x="7" y="18" width="50" height="35" rx="6.5" fill=${u("gBlue")}/>
    <path d="M7 24.5A6.5 6.5 0 0 1 13.5 18h37a6.5 6.5 0 0 1 6.5 6.5V33H7z" fill="#fff" opacity=".14"/>
    <rect x="7" y="32" width="50" height="2.6" fill=${u("gBlueD")} opacity=".7"/>
    <rect x="26.5" y="28" width="11" height="9" rx="2.4" fill=${u("gGold")}/>
    <rect x="29.5" y="31" width="5" height="3" rx="1" fill="#b77d0c" opacity=".5"/>`,
  plane: html`${shadow(18)}
    <path d="M5 52c6-1.5 10.5-5 13-10" fill="none" stroke="#c9d6e8" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 4"/>
    <path d="M59 7 6 29l18.5 6.5z" fill="#a9d2ff"/>
    <path d="M59 7 24.5 35.5l4 17z" fill=${u("gBlue")}/>
    <path d="M24.5 35.5l4 17 7.5-11.5z" fill=${u("gBlueD")}/>
    <path d="M59 7 36 41l14 8z" fill="#5d9ff5"/>`,
  clapper: html`${shadow(22)}
    <rect x="8" y="27" width="48" height="27" rx="5" fill=${u("gSlate")}/>
    <rect x="8" y="27" width="48" height="8" fill="#2b3446"/>
    <path d="M16 27h6l-4 8h-6zM28 27h6l-4 8h-6zM40 27h6l-4 8h-6zM52 27h4v1.5L52.5 35H48z" fill="#fff"/>
    <g transform="rotate(-15 9 26)">
      <rect x="8" y="16" width="48" height="9" rx="2.5" fill="#2b3446"/>
      <path d="M16 16h6l-4.5 9h-6zM28 16h6l-4.5 9h-6zM40 16h6l-4.5 9h-6zM52 16h4v2.5L52.5 25H48z" fill="#fff"/>
    </g>
    <circle cx="9.5" cy="26.5" r="2.6" fill=${u("gSilver")} stroke="#8a96a8" stroke-width="1"/>
    <rect x="14" y="40" width="22" height="3" rx="1.5" fill="#fff" opacity=".35"/>
    <rect x="14" y="46" width="14" height="3" rx="1.5" fill="#fff" opacity=".25"/>
    <circle cx="47" cy="45" r="4.5" fill=${u("gRed")}/>`,
  chat: html`${shadow(20)}
    <path d="M25 9h27a6.5 6.5 0 0 1 6.5 6.5V31a6.5 6.5 0 0 1-6.5 6.5h-3v7.5l-8.5-7.5H25a6.5 6.5 0 0 1-6.5-6.5V15.5A6.5 6.5 0 0 1 25 9z" fill=${u("gBlue")}/>
    <path d="M11 23.5h25a6.5 6.5 0 0 1 6.5 6.5v13.5a6.5 6.5 0 0 1-6.5 6.5H22.5l-9.5 7.5V50h-2a6.5 6.5 0 0 1-6.5-6.5V30a6.5 6.5 0 0 1 6.5-6.5z" fill=${u("gOrange")}/>
    ${shine("M10 30.5c0-1.6 1-2.6 2.6-2.6")}
    <circle cx="15.5" cy="37" r="2.5" fill="#fff"/><circle cx="23.5" cy="37" r="2.5" fill="#fff"/><circle cx="31.5" cy="37" r="2.5" fill="#fff"/>`,

  /* ---------- Imtihon ---------- */
  certificate: html`${shadow(20)}
    <rect x="7" y="9" width="46" height="36" rx="3.5" fill=${u("gPaper")} stroke="#d5dce6" stroke-width="1.4"/>
    <rect x="11" y="13" width="38" height="28" rx="2" fill="none" stroke="#e3c47a" stroke-width="1.2"/>
    <rect x="16" y="18" width="28" height="3" rx="1.5" fill="#aab6c6"/>
    <rect x="16" y="25" width="22" height="2.6" rx="1.3" fill="#cdd5e0"/>
    <rect x="16" y="31" width="14" height="2.6" rx="1.3" fill="#cdd5e0"/>
    <path d="M40 41l-4 16 6.5-4 6.5 4-4-16z" fill=${u("gRed")}/>
    <circle cx="45" cy="40" r="9" fill=${u("gGold")}/>
    <circle cx="45" cy="40" r="5.6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/>`,
  globe: html`${shadow(14)}
    <path d="M32 52v5M23 57.5h18" stroke="#8a96a8" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M10 30a22 22 0 0 0 39 14" fill="none" stroke="#a7b2c1" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="32" cy="29" r="19" fill=${u("gBlue")}/>
    <path d="M18 19c4-3 10-2 11.5 2.5s-3 5.5-2 9.5-4.5 7-8.5 3.5-5-11.5-1-15.5z" fill=${u("gGreen")}/>
    <path d="M37.5 28c3.5-2 8.5 0 9.5 4.5s-2.5 9.5-6.5 9.5-5.5-4-5.5-7.5 .5-4.5 2.5-6.5z" fill=${u("gGreen")}/>
    <path d="M35 13c3.5-.5 7 .8 9.5 3-2.5 1.4-6 1-9.5-3z" fill=${u("gGreen")}/>
    ${shine("M17 24a16 16 0 0 1 8.5-10")}`,
  hourglass: html`${shadow(16)}
    <path d="M20 11h24c0 10.5-8.5 14.5-8.5 20S44 41.5 44 52H20c0-10.5 8.5-14.5 8.5-21S20 21.5 20 11z" fill="#eef5fd" stroke="#c7d3e2" stroke-width="1.5"/>
    <path d="M23 15h18c-1 5.5-5.5 8.5-9 11-3.5-2.5-8-5.5-9-11z" fill=${u("gGold")}/>
    <path d="M22.5 49.5c1-6.5 5.5-9.5 9.5-11.5 4 2 8.5 5 9.5 11.5z" fill=${u("gGold")}/>
    <path d="M32 26v12" stroke="#e0a21b" stroke-width="1.6" stroke-dasharray="1.5 2"/>
    <rect x="14" y="5" width="36" height="7" rx="3.5" fill=${u("gBrown")}/>
    <rect x="14" y="51" width="36" height="7" rx="3.5" fill=${u("gBrown")}/>`,

  /* ---------- Darajalar: o'quv yo'li ---------- */
  pencil: html`${shadow(16)}
    <g transform="rotate(45 32 31)">
      <rect x="26" y="7" width="12" height="36" fill=${u("gYellow")}/>
      <rect x="26" y="7" width="4" height="36" fill="#fff" opacity=".3"/>
      <rect x="34" y="7" width="4" height="36" fill="#d99a10" opacity=".25"/>
      <rect x="26" y="1" width="12" height="6.5" rx="2.4" fill="#f58ea0"/>
      <rect x="26" y="6.5" width="12" height="3.5" fill=${u("gSilver")}/>
      <path d="M26 43h12l-6 12z" fill="#f4d4a8"/>
      <path d="M30.2 51.5h3.6L32 55z" fill="#33404f"/>
    </g>`,
  notebook: html`${shadow(18)}
    <rect x="15" y="7" width="38" height="48" rx="4.5" fill=${u("gGreen")}/>
    <rect x="15" y="7" width="7" height="48" fill="#000" opacity=".1"/>
    <rect x="27" y="16" width="19" height="11" rx="2" fill="#fff" opacity=".95"/>
    <rect x="30" y="19.5" width="13" height="1.8" rx=".9" fill="#b8c3d1"/>
    <rect x="30" y="23" width="8" height="1.8" rx=".9" fill="#d3dae4"/>
    ${[12, 19, 26, 33, 40, 47].map((y) => html`<rect key=${y} x="11" y=${y} width="8" height="3.4" rx="1.7" fill=${u("gSilver")} stroke="#8a96a8" stroke-width=".8"/>`)}`,
  book: html`${shadow(18)}
    <rect x="15" y="10" width="36" height="45" rx="3.5" fill="#f3eee4"/>
    <rect x="12" y="7" width="36" height="45" rx="3.5" fill=${u("gBlue")}/>
    <rect x="12" y="7" width="7" height="45" rx="2" fill=${u("gBlueD")} opacity=".8"/>
    <rect x="24" y="17" width="18" height="4" rx="2" fill="#fff" opacity=".9"/>
    <rect x="24" y="24" width="11" height="3" rx="1.5" fill="#fff" opacity=".55"/>
    <path d="M39 52v9l3.5-2.6L46 61v-9z" fill=${u("gRed")}/>`,
  books: html`${shadow(24)}
    <rect x="7" y="43" width="50" height="11" rx="2.6" fill=${u("gRed")}/>
    <rect x="50" y="45" width="5" height="7" rx="1" fill="#f6f1e7"/>
    <rect x="13" y="43" width="2.6" height="11" fill="#fff" opacity=".35"/>
    <rect x="11" y="32" width="44" height="11" rx="2.6" fill=${u("gBlue")}/>
    <rect x="48" y="34" width="5" height="7" rx="1" fill="#f6f1e7"/>
    <rect x="17" y="32" width="2.6" height="11" fill="#fff" opacity=".35"/>
    <rect x="9" y="21" width="42" height="11" rx="2.6" fill=${u("gGreen")}/>
    <rect x="44" y="23" width="5" height="7" rx="1" fill="#f6f1e7"/>
    <rect x="15" y="21" width="2.6" height="11" fill="#fff" opacity=".35"/>
    <path d="M38 6h10l-3 15h-4z" fill=${u("gGold")} transform="rotate(12 43 13)"/>`,
  medal: html`${shadow(14)}
    <path d="M20 4h9l7 19h-9z" fill=${u("gBlue")}/>
    <path d="M44 4h-9l-7 19h9z" fill=${u("gRed")}/>
    <circle cx="32" cy="38" r="17" fill=${u("gSilver")} stroke="#aeb8c6" stroke-width="1.4"/>
    <circle cx="32" cy="38" r="12" fill="none" stroke="#fff" stroke-width="2"/>
    <path d="m32 30 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" fill="#9aa7b8"/>
    ${shine("M20 33a13 13 0 0 1 6-7")}`,
  trophy: html`${shadow(16)}
    <path d="M18 13h-6.5v4c0 7 4.5 10.5 9.5 10.5M46 13h6.5v4c0 7-4.5 10.5-9.5 10.5" fill="none" stroke="#d1900e" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M17 7h30v13c0 9.5-6.7 17-15 17s-15-7.5-15-17z" fill=${u("gGold")}/>
    ${shine("M23 12v8c0 4.5 1.8 8 4.5 10")}
    <path d="m32 14 1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="#fff" opacity=".85"/>
    <rect x="28.5" y="36" width="7" height="8" fill="#d1900e"/>
    <rect x="19" y="44" width="26" height="11" rx="3" fill=${u("gBrown")}/>
    <rect x="25.5" y="47.5" width="13" height="4" rx="1.2" fill=${u("gGold")}/>`,
  magnifier: html`${shadow(18)}
    <path d="M40.5 40.5 54 54" stroke=${u("gSlate")} stroke-width="7.5" stroke-linecap="round"/>
    <circle cx="28" cy="28" r="17" fill="#eaf3ff" stroke=${u("gBlue")} stroke-width="5"/>
    <path d="M23 23.5a5.2 5.2 0 1 1 7.2 4.8c-1.3.6-2.2 1.5-2.2 3v1" fill="none" stroke="#2a63c8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="28" cy="37" r="1.9" fill="#2a63c8"/>
    ${shine("M15.5 22a13 13 0 0 1 6-7")}`,

  /* ---------- Ko'nikmalar ---------- */
  mic: html`${shadow(14)}
    <path d="M17 30a15 15 0 0 0 30 0" fill="none" stroke="#8a96a8" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M32 45v8M23 55h18" stroke="#8a96a8" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="22" y="5" width="20" height="34" rx="10" fill=${u("gSilver")} stroke="#aeb8c6" stroke-width="1.4"/>
    <path d="M23 15h18M23 21h18M23 27h18" stroke="#aeb8c6" stroke-width="1.4"/>
    <rect x="22" y="29" width="20" height="5" fill=${u("gRed")}/>
    ${shine("M27 9.5v12")}`,
  headphones: html`${shadow(22)}
    <path d="M11 38v-7a21 21 0 0 1 42 0v7" fill="none" stroke=${u("gPurpleD")} stroke-width="5" stroke-linecap="round"/>
    <rect x="5" y="32" width="15" height="22" rx="7" fill=${u("gPurple")}/>
    <rect x="44" y="32" width="15" height="22" rx="7" fill=${u("gPurple")}/>
    <rect x="16" y="35.5" width="5.5" height="15" rx="2.5" fill="#33227f"/>
    <rect x="42.5" y="35.5" width="5.5" height="15" rx="2.5" fill="#33227f"/>
    ${shine("M9 38v-1.5")}`,
  openbook: html`${shadow(24)}
    <path d="M3 16c9.5-2.2 19.5-1 29 4.2 9.5-5.2 19.5-6.4 29-4.2v37c-9.5-2.2-19.5-1-29 4.2C22.5 52 12.5 50.8 3 53z" fill=${u("gBlue")}/>
    <path d="M7.5 13.5c8.2-1.4 16.5.2 24.5 5.2v34c-8-5-16.3-6.6-24.5-5.2z" fill="#fff"/>
    <path d="M56.5 13.5c-8.2-1.4-16.5.2-24.5 5.2v34c8-5 16.3-6.6 24.5-5.2z" fill="#f2f6fb"/>
    <path d="M12.5 22c5-.5 9.2.3 14 2.6M12.5 29c5-.5 9.2.3 14 2.6M12.5 36c5-.5 9.2.3 14 2.6M51.5 22c-5-.5-9.2.3-14 2.6M51.5 29c-5-.5-9.2.3-14 2.6" fill="none" stroke="#c9d4e2" stroke-width="2" stroke-linecap="round"/>`,
  fountainpen: html`${shadow(16)}
    <g transform="rotate(45 32 31)">
      <rect x="26.5" y="3" width="11" height="34" rx="5.5" fill=${u("gSlate")}/>
      <rect x="35.6" y="7" width="2" height="15" rx="1" fill=${u("gGold")}/>
      <rect x="26.5" y="31" width="11" height="3.2" fill=${u("gGold")}/>
      <path d="M26.8 37h10.4L32 57z" fill=${u("gGold")}/>
      <path d="M32 44.5v9" stroke="#8a5a10" stroke-width="1.2"/>
      <circle cx="32" cy="44" r="1.4" fill="#8a5a10"/>
      ${shine("M29.3 8v18")}
    </g>`,

  /* ---------- Reja ---------- */
  clipboard: html`${shadow(20)}
    <rect x="11" y="8" width="42" height="51" rx="5.5" fill=${u("gBrown")}/>
    <rect x="15.5" y="14" width="33" height="40.5" rx="2.5" fill="#fff"/>
    <rect x="23" y="4" width="18" height="10" rx="3.2" fill=${u("gSilver")} stroke="#aeb8c6" stroke-width="1.2"/>
    ${[24, 34, 44].map((y, i) => html`<g key=${y}>
      <circle cx="23" cy=${y} r="4" fill=${i < 2 ? u("gGreen") : "#e6ebf1"}/>
      ${i < 2 && html`<path d=${`M21 ${y}l1.5 1.5 3-3`} fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`}
      <rect x="30" y=${y - 1.6} width=${i === 2 ? 11 : 14} height="3.2" rx="1.6" fill="#d5dce6"/>
    </g>`)}`,
};

/* Vaqt: sekundomer, tanlangan daqiqalar rangli sektor bilan. */
function stopwatch(min) {
  const a = (min / 60) * Math.PI * 2, r = 15, cx = 32, cy = 36;
  const x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
  return html`${shadow(17)}
    <rect x="28" y="3" width="8" height="7" rx="2.2" fill=${u("gSlate")}/>
    <rect x="30" y="9" width="4" height="5" fill="#8a96a8"/>
    <rect x="47" y="12" width="6" height="5" rx="1.6" fill=${u("gSlate")} transform="rotate(40 50 14.5)"/>
    <circle cx=${cx} cy=${cy} r="21.5" fill=${u("gSilver")} stroke="#aeb8c6" stroke-width="1.4"/>
    <circle cx=${cx} cy=${cy} r="17.5" fill="#fff"/>
    <path d=${`M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${min > 30 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}Z`} fill=${u("gTeal")}/>
    ${[0, 90, 180, 270].map((d) => html`<rect key=${d} x="31" y="19.5" width="2" height="3.4" rx="1" fill="#8a96a8" transform=${`rotate(${d} ${cx} ${cy})`}/>`)}
    <path d=${`M${cx} ${cy}L${x.toFixed(2)} ${y.toFixed(2)}`} stroke="#1f2738" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx=${cx} cy=${cy} r="2.6" fill="#1f2738"/>`;
}
/* Kunlar: kalendar varag'i, tanlangan kunlar yashil belgi bilan (Du…Ya). */
const DAYSETS = { 2: [0, 3], 3: [0, 2, 4], 5: [0, 1, 2, 3, 4], 7: [0, 1, 2, 3, 4, 5, 6] };
function calendar(n) {
  const on = DAYSETS[n] || [];
  return html`${shadow(22)}
    <rect x="7" y="10" width="50" height="46" rx="6.5" fill="#fff" stroke="#dfe4ea" stroke-width="1.4"/>
    <path d="M7 16.5A6.5 6.5 0 0 1 13.5 10h37a6.5 6.5 0 0 1 6.5 6.5V23H7z" fill=${u("gRed")}/>
    <rect x="17" y="4.5" width="4.5" height="11" rx="2.2" fill=${u("gSlate")}/>
    <rect x="42.5" y="4.5" width="4.5" height="11" rx="2.2" fill=${u("gSlate")}/>
    ${[0, 1, 2, 3, 4, 5, 6].map((d) => {
      const x = 12 + (d % 4) * 10.6, y = d < 4 ? 28 : 41, active = on.includes(d);
      return html`<g key=${d}>
        <rect x=${x} y=${y} width="8.6" height="8.6" rx="2.4" fill=${active ? u("gGreen") : "#eef1f5"}/>
        ${active && html`<path d=${`M${x + 2.3} ${y + 4.4}l1.6 1.6 2.8-3`} fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`}
      </g>`;
    })}`;
}

function resolve(name) {
  if (ART[name]) return ART[name];
  let m;
  if ((m = /^min(\d+)$/.exec(name))) return stopwatch(+m[1]);
  if ((m = /^day(\d)$/.exec(name))) return calendar(+m[1]);
  return null;
}

export function Art({ name, size = 56 }) {
  return html`<svg class="art" width=${size} height=${size} viewBox="0 0 64 64" aria-hidden="true">${resolve(name)}</svg>`;
}
