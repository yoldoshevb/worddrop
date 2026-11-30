/* WordDrop onboarding — qayta ishlatiladigan UI komponentlar.
   Preact (React bilan bir xil API: komponentlar, hook'lar) + htm (JSX o'rniga
   tagged template). Build qadami kerak emas: fayllar to'g'ridan-to'g'ri yuklanadi. */
import { h } from "./preact-10.29.8.js";
import { useEffect, useRef, useState } from "./preact-hooks-10.29.8.js";
import htm from "./htm-3.1.1.js";

export const html = htm.bind(h);

/* ---------- Ikonkalar (chiziqli, 24px) ---------- */
const ICONS = {
  exam: "M4 5h16v14H4zM8 9h8M8 13h5M15.5 16.5l1.5 1.5 3-3",
  work: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  travel: "M3 13l18-7-7 18-2.5-8.5z",
  movies: "M4 6h16v12H4zM4 10h16M8 6l-1 4M13 6l-1 4M18 6l-1 4",
  general: "M5 6h14v9H9l-4 4z",
  speaking: "M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 12a6 6 0 0 0 12 0M12 18v3",
  listening: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z",
  reading: "M4 5c3 0 6 1 8 3 2-2 5-3 8-3v13c-3 0-6 1-8 3-2-2-5-3-8-3zM12 8v13",
  writing: "M5 19l1-5L16 4l4 4-10 10zM14 6l4 4",
  spark: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3",
  check: "M5 12.5l4.5 4.5L19 7",
  back: "M15 5l-7 7 7 7",
  arrow: "M5 12h14M13 6l6 6-6 6",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6z",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z",
};
export function Icon({ name, size = 22 }) {
  return html`<svg
    class="ic"
    width=${size}
    height=${size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d=${ICONS[name] || ICONS.spark} />
  </svg>`;
}

/* ---------- Tomchi: brend uslubidagi progress ----------
   value: 0..1. Suyuqlik darajasi ko'tariladi, to'lqin sekin suzadi. */
export function Drop({ value = 0, size = 64, label }) {
  const v = Math.max(0, Math.min(1, value));
  const y = 118 - v * 112;
  const id = useRef("d" + Math.random().toString(36).slice(2, 8)).current;
  return html`<div
    class="drop"
    style=${{ width: size + "px" }}
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Math.round(v * 100)}
    aria-label=${label || "Reja tayyorligi"}
  >
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <defs>
        <clipPath id=${id}>
          <path d="M50 3C50 3 11 51 11 79a39 39 0 0 0 78 0C89 51 50 3 50 3Z" />
        </clipPath>
      </defs>
      <path
        class="drop-shell"
        d="M50 3C50 3 11 51 11 79a39 39 0 0 0 78 0C89 51 50 3 50 3Z"
      />
      <g clip-path=${"url(#" + id + ")"}>
        <g class="drop-level" style=${{ transform: `translateY(${y}px)` }}>
          <path
            class="drop-wave"
            d="M0 6 Q25 0 50 6 T100 6 T150 6 T200 6 V140 H0Z"
          />
        </g>
      </g>
      <path
        class="drop-shine"
        d="M33 62c-4 8-6 15-5 23"
        fill="none"
        stroke-linecap="round"
      />
    </svg>
  </div>`;
}

/* ---------- Tanlov kartalari (radio / checkbox) ----------
   items: [{ value, title, hint?, icon?, badge? }]
   Klaviatura: 1–9 raqamlari (ilova darajasida), strelkalar, Space/Enter. */
export function ChoiceList({
  items,
  value,
  onChange,
  multi = false,
  max = Infinity,
  columns = 1,
  label,
  compact = false,
}) {
  const sel = multi ? (Array.isArray(value) ? value : []) : [value];
  const refs = useRef([]);
  const pick = (v) => {
    if (!multi) return onChange(v);
    if (sel.includes(v)) return onChange(sel.filter((x) => x !== v));
    if (sel.length >= max) return onChange([...sel.slice(1), v]);
    onChange([...sel, v]);
  };
  const onKey = (e, i) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + items.length) % items.length;
    refs.current[n]?.focus();
    if (!multi) pick(items[n].value);
  };
  const focusIndex = Math.max(
    0,
    items.findIndex((x) => sel.includes(x.value)),
  );
  return html`<div
    class=${"choices cols-" + columns + (compact ? " compact" : "")}
    role=${multi ? "group" : "radiogroup"}
    aria-label=${label}
  >
    ${items.map((it, i) => {
      const on = sel.includes(it.value);
      return html`<button
        type="button"
        key=${it.value}
        ref=${(el) => (refs.current[i] = el)}
        class=${"choice" + (on ? " on" : "")}
        role=${multi ? "checkbox" : "radio"}
        aria-checked=${on ? "true" : "false"}
        tabindex=${multi || i === focusIndex ? 0 : -1}
        onClick=${() => pick(it.value)}
        onKeyDown=${(e) => onKey(e, i)}
      >
        ${it.icon && html`<span class="choice-ic"><${Icon} name=${it.icon} /></span>`}
        <span class="choice-body">
          <span class="choice-title"
            >${it.title}${it.badge &&
            html`<em class="badge">${it.badge}</em>`}</span
          >
          ${it.hint && html`<span class="choice-hint">${it.hint}</span>`}
        </span>
        <span class="choice-mark" aria-hidden="true">
          ${on ? html`<${Icon} name="check" size=${16} />` : i < 9 ? i + 1 : ""}
        </span>
      </button>`;
    })}
  </div>`;
}

/* ---------- Kichik "chip"lar (ko'p tanlov, ixcham) ---------- */
export function Chips({ items, value = [], onChange, max = Infinity, label }) {
  const toggle = (v) =>
    value.includes(v)
      ? onChange(value.filter((x) => x !== v))
      : onChange(value.length >= max ? [...value.slice(1), v] : [...value, v]);
  return html`<div class="chips" role="group" aria-label=${label}>
    ${items.map(
      (it) =>
        html`<button
          type="button"
          key=${it.value}
          class=${"chip" + (value.includes(it.value) ? " on" : "")}
          aria-pressed=${value.includes(it.value) ? "true" : "false"}
          onClick=${() => toggle(it.value)}
        >
          ${it.title}
        </button>`,
    )}
  </div>`;
}

/* ---------- Segmentli tanlov (daqiqa, kun) ---------- */
export function Segmented({ items, value, onChange, label, unit }) {
  return html`<div class="seg" role="radiogroup" aria-label=${label}>
    ${items.map(
      (n) =>
        html`<button
          type="button"
          key=${n}
          role="radio"
          aria-checked=${n === value ? "true" : "false"}
          class=${"seg-btn" + (n === value ? " on" : "")}
          onClick=${() => onChange(n)}
        >
          <b>${n}</b><small>${unit}</small>
        </button>`,
    )}
  </div>`;
}

/* ---------- "Nega so'raymiz?" — shaffoflik izohi ---------- */
export function Why({ children }) {
  return html`<details class="why">
    <summary>Nega so‘raymiz?</summary>
    <p>${children}</p>
  </details>`;
}

/* ---------- Reja chiptasi: javoblar kelgan sari to'ladi ---------- */
export function PlanTicket({ rows, progress, title }) {
  return html`<aside class="ticket" aria-label="Rejangiz">
    <div class="ticket-head">
      <${Drop} value=${progress} size=${58} />
      <div>
        <span class="eyebrow"
          >${progress >= 1 ? "Reja tayyor" : `Reja ${Math.round(progress * 100)}% tayyor`}</span
        >
        <strong class="ticket-title">${title}</strong>
      </div>
    </div>
    <div class="perf" aria-hidden="true"></div>
    <dl class="ticket-rows">
      ${rows.map(
        (r) =>
          html`<div class=${"trow" + (r.value ? " filled" : "")} key=${r.label}>
            <dt>${r.label}</dt>
            <dd key=${r.value || "-"}>${r.value || html`<span class="ph">—</span>`}</dd>
          </div>`,
      )}
    </dl>
  </aside>`;
}

/* ---------- 1 daqiqalik daraja tekshiruvi (moslashuvchan) ----------
   Zinapoya usuli: to'g'ri javob — bir daraja yuqori, xato — bir daraja past.
   6 savol. Natija: oxirgi javobdan keyin zinapoya to'xtagan daraja. */
const LV = ["A1", "A2", "B1", "B2", "C1"];
export function QuickCheck({ bank, onDone, onCancel }) {
  const total = 6;
  const [pos, setPos] = useState(1);
  const [log, setLog] = useState([]);
  const [picked, setPicked] = useState(null);
  const used = useRef(new Set());
  const [item, setItem] = useState(() => next(1));
  const head = useRef(null);

  function next(p) {
    const pool = bank.filter((x) => x.l === LV[p] && !used.current.has(x.q));
    const it =
      pool[Math.floor(Math.random() * pool.length)] ||
      bank.find((x) => !used.current.has(x.q));
    used.current.add(it.q);
    return it;
  }
  useEffect(() => head.current?.focus({ preventScroll: true }), [item]);

  function answer(i) {
    if (picked !== null) return;
    setPicked(i);
    const ok = i === item.a;
    const entry = { l: item.l, ok };
    const nlog = [...log, entry];
    setTimeout(() => {
      const np = Math.max(0, Math.min(LV.length - 1, pos + (ok ? 1 : -1)));
      if (nlog.length >= total) {
        /* Zinapoya qayerda to'xtagan bo'lsa — o'sha daraja. */
        onDone({ level: LV[np], score: nlog.filter((x) => x.ok).length, total });
        return;
      }
      setPos(np);
      setLog(nlog);
      setPicked(null);
      setItem(next(np));
    }, 650);
  }

  return html`<section class="qc" aria-live="polite">
    <div class="qc-top">
      <span class="eyebrow">Tezkor tekshiruv · ${log.length + 1} / ${total}</span>
      <button type="button" class="link" onClick=${onCancel}>Bekor qilish</button>
    </div>
    <div class="qc-bar"><i style=${{ width: (log.length / total) * 100 + "%" }}></i></div>
    <p class="qc-q" tabindex="-1" ref=${head} lang="en">${item.q}</p>
    <div class="qc-opts">
      ${item.o.map(
        (o, i) =>
          html`<button
            type="button"
            key=${item.q + i}
            lang="en"
            class=${"qc-opt" +
            (picked === null
              ? ""
              : i === item.a
                ? " right"
                : i === picked
                  ? " wrong"
                  : " dim")}
            onClick=${() => answer(i)}
            disabled=${picked !== null}
          >
            <span class="k">${"ABCD"[i]}</span>${o}
          </button>`,
      )}
    </div>
    <p class="qc-note">Bilmasangiz, taxmin qiling — bu imtihon emas.</p>
  </section>`;
}

/* ---------- Birinchi dars vaqt chizig'i ---------- */
export function Timeline({ steps }) {
  return html`<ol class="timeline">
    ${steps.map(
      ([min, title, text], i) =>
        html`<li key=${i}>
          <span class="tl-min">${min}<small>daq</small></span>
          <div><b>${title}</b><p>${text}</p></div>
        </li>`,
    )}
  </ol>`;
}

/* ---------- Haftalik ritm (kunlar) ---------- */
export function WeekStrip({ focus }) {
  const names = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
  return html`<div class="week" aria-label="Haftalik jadval">
    ${names.map((n, i) => {
      const f = focus[i];
      return html`<div class=${"wd" + (f ? " on" : "")} key=${n}>
        <span>${n}</span>
        ${f ? html`<i title=${f}>${f}</i>` : html`<i class="rest">dam</i>`}
      </div>`;
    })}
  </div>`;
}
