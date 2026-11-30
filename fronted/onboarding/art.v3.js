/* WordDrop onboarding — qo'lda chizilgan tekis illyustratsiyalar (48×48).
   Darajalar brend g'oyasi bilan: "Bir tomchidan okean boshlanadi". */
import { h } from "./preact-10.29.8.js";
import htm from "./htm-3.1.1.js";
const html = htm.bind(h);

const C = {
  bean: "#7a4a2b", bean2: "#5a321b", leaf: "#6aab4c", leaf2: "#4c8a37",
  soil: "#8a5a3c", pot: "#d9683f", pot2: "#b9512d", cup: "#fffaf3", cupLine: "#3b2418",
  coffee: "#6b4630", foam: "#f1dcc0", red: "#e0573b", orange: "#f2a03d",
  yellow: "#f6c64e", blue: "#4f9cf0", blue2: "#2f6fd0", paper: "#ffffff", ink: "#3b2418",
};

const A = {
  /* ---- Darajalar: tomchidan okeangacha ---- */
  drop1: html`<path d="M24 8C24 8 13 22 13 30a11 11 0 0 0 22 0C35 22 24 8 24 8z" fill=${C.blue}/><path d="M19 29c0 3 1.5 5 4 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`,
  drop2: html`<path d="M17 12C17 12 9 22 9 28a8 8 0 0 0 16 0C25 22 17 12 17 12z" fill=${C.blue}/><path d="M32 18C32 18 24 28 24 33a8 8 0 0 0 16 0C40 28 32 18 32 18z" fill=${C.blue2}/>`,
  glassHalf: html`<path d="M12 8h24l-3 32H15z" fill="#eef4fb" stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M13.9 25h20.2L33 40H15z" fill=${C.blue}/>`,
  glassFull: html`<path d="M12 8h24l-3 32H15z" fill="#eef4fb" stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M12.8 13h22.4L33 40H15z" fill=${C.blue}/><path d="M17 18c0 6 .5 12 1 16" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
  wave: html`<path d="M4 30c5-6 10-6 15 0s10 6 15 0 7-5 10-3v15H4z" fill=${C.blue}/><path d="M4 22c5-6 10-6 15 0s10 6 15 0 7-5 10-3" stroke=${C.blue2} stroke-width="3" fill="none" stroke-linecap="round"/>`,
  ocean: html`<circle cx="33" cy="14" r="7" fill=${C.yellow}/><path d="M3 28c5-5 9-5 14 0s9 5 14 0 9-5 14 0v14H3z" fill=${C.blue2}/><path d="M3 34c5-5 9-5 14 0s9 5 14 0 9-5 14 0v8H3z" fill=${C.blue}/>`,
  question: html`<circle cx="24" cy="24" r="16" fill="#e3edf9"/><path d="M19 19a5 5 0 1 1 7 4.6c-1.4.6-2 1.5-2 3v1" stroke=${C.blue2} stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="24" cy="33" r="2" fill=${C.blue2}/>`,

  /* ---- Maqsadlar ---- */
  exam: html`<rect x="11" y="7" width="22" height="30" rx="3" fill=${C.paper} stroke=${C.ink} stroke-width="2"/><path d="M16 15h12M16 21h12M16 27h7" stroke="#c9b8a6" stroke-width="2.2" stroke-linecap="round"/><circle cx="33" cy="34" r="8" fill=${C.leaf}/><path d="M29.5 34l2.5 2.5 4.5-5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  work: html`<rect x="7" y="16" width="34" height="23" rx="4" fill=${C.bean}/><path d="M18 16v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" stroke=${C.bean2} stroke-width="2.6" fill="none"/><path d="M7 26h34" stroke=${C.bean2} stroke-width="2"/><rect x="21" y="23" width="6" height="6" rx="1.5" fill=${C.yellow}/>`,
  travel: html`<path d="M6 25L41 9 31 40l-8-10z" fill=${C.blue}/><path d="M23 30L41 9 18 27z" fill=${C.blue2}/><path d="M23 30l-2 9 6-6" fill="#2f5a95"/>`,
  movies: html`<path d="M12 18h24l-3 22H15z" fill=${C.paper} stroke=${C.ink} stroke-width="2"/><path d="M19 18l1 22M24 18v22M29 18l-1 22" stroke=${C.red} stroke-width="3"/><circle cx="16" cy="15" r="4.5" fill=${C.yellow}/><circle cx="23" cy="12" r="5" fill="#fbe08a"/><circle cx="30" cy="14" r="4.5" fill=${C.yellow}/><circle cx="35" cy="17" r="3" fill="#fbe08a"/>`,
  general: html`<path d="M6 10h22a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H15l-6 5v-5H6a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" fill=${C.orange}/><path d="M42 20H24a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h11l6 4v-4h1a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3z" fill=${C.blue}/><circle cx="29" cy="28" r="1.6" fill="#fff"/><circle cx="34" cy="28" r="1.6" fill="#fff"/><circle cx="39" cy="28" r="1.6" fill="#fff"/>`,

  /* ---- Imtihon ---- */
  target: html`<circle cx="24" cy="24" r="16" fill=${C.red}/><circle cx="24" cy="24" r="11" fill="#fff"/><circle cx="24" cy="24" r="6" fill=${C.red}/><path d="M24 24L38 10M34 9h5v5" stroke=${C.ink} stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  globe: html`<circle cx="24" cy="24" r="16" fill=${C.blue}/><path d="M14 15c5 2 4 7 9 7s3 6 0 8-1 7 3 8M30 10c-1 4 3 5 6 4M36 26c-3 0-5 2-4 5" stroke="#9fd18a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  hourglass: html`<path d="M13 8h22M13 40h22" stroke=${C.bean} stroke-width="3" stroke-linecap="round"/><path d="M16 8c0 9 8 11 8 16s-8 7-8 16h16c0-9-8-11-8-16s8-7 8-16z" fill=${C.paper} stroke=${C.ink} stroke-width="2"/><path d="M19 37c1-4 5-5 5-7 0 2 4 3 5 7z" fill=${C.orange}/>`,

  /* ---- Ko'nikmalar ---- */
  mic: html`<rect x="17" y="6" width="14" height="23" rx="7" fill=${C.red}/><path d="M12 22a12 12 0 0 0 24 0M24 34v7M18 41h12" stroke=${C.ink} stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  headphones: html`<path d="M10 28v-4a14 14 0 0 1 28 0v4" stroke=${C.ink} stroke-width="3" fill="none"/><rect x="7" y="26" width="9" height="14" rx="4" fill=${C.orange}/><rect x="32" y="26" width="9" height="14" rx="4" fill=${C.orange}/>`,
  book: html`<path d="M24 13c-5-4-12-4-17-3v26c5-1 12-1 17 3 5-4 12-4 17-3V10c-5-1-12-1-17 3z" fill=${C.paper} stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M24 13v26" stroke=${C.ink} stroke-width="2"/><path d="M11 17c3-.5 6 0 9 1.5M11 22c3-.5 6 0 9 1.5M28 18.5c3-1.5 6-2 9-1.5" stroke=${C.blue} stroke-width="2" stroke-linecap="round"/>`,
  pencil: html`<g transform="rotate(45 24 24)"><rect x="19" y="4" width="10" height="30" fill=${C.yellow}/><rect x="19" y="4" width="10" height="5" fill="#f19a9a"/><path d="M19 34h10l-5 10z" fill="#f3d9b8"/><path d="M22.5 41h3L24 44z" fill=${C.ink}/></g>`,

  /* ---- Vaqt: stakan to'lishi ---- */
  t5: html`<path d="M14 8h20l-2.5 32h-15z" fill="#eef4fb" stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M15.9 32h16.2L31.5 40h-15z" fill=${C.blue}/>`,
  t10: html`<path d="M14 8h20l-2.5 32h-15z" fill="#eef4fb" stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M15.4 26h17.1L31.5 40h-15z" fill=${C.blue}/>`,
  t20: html`<path d="M14 8h20l-2.5 32h-15z" fill="#eef4fb" stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M14.9 19h18.3L31.5 40h-15z" fill=${C.blue}/>`,
  t30: html`<path d="M14 8h20l-2.5 32h-15z" fill="#eef4fb" stroke=${C.ink} stroke-width="2" stroke-linejoin="round"/><path d="M14.3 12h19.5L31.5 40h-15z" fill=${C.blue}/>`,

  /* ---- Kunlar: tomchilar soni ---- */
  d2: null, d3: null, d5: null, d7: null,
};
const beanAt = (x, y, k) => html`<path key=${k} transform=${`translate(${x} ${y})`} d="M0 -7C0 -7 -5 -1 -5 2.5a5 5 0 0 0 10 0C5 -1 0 -7 0 -7z" fill=${k % 2 ? C.blue2 : C.blue}/>`;
const SPOTS = {
  2: [[18, 24], [30, 24]],
  3: [[14, 26], [24, 20], [34, 26]],
  5: [[14, 18], [24, 14], [34, 18], [19, 31], [29, 31]],
  7: [[12, 17], [24, 13], [36, 17], [12, 31], [24, 27], [36, 31], [24, 40]],
};
for (const n of [2, 3, 5, 7]) A["d" + n] = SPOTS[n].map(([x, y], i) => beanAt(x, y, i));

export function Art({ name, size = 52 }) {
  return html`<svg class="art" width=${size} height=${size} viewBox="0 0 48 48" aria-hidden="true">${A[name]}</svg>`;
}
