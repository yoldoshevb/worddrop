/* WordDrop · Tez yozish — faqat kompyuter uchun.
   Rejimlar: vaqt, so'zlar, jumlalar (tarjima bilan), adabiyot (kitoblardan parchalar).
   Natijada: WPM, aniqlik, barqarorlik, soniyama-soniya grafik, xato so'zlar tarjimasi. */
import { h, render, Component } from "../onboarding/preact-10.29.8.js";
import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "../onboarding/preact-hooks-10.29.8.js";
import htm from "../onboarding/htm-3.1.1.js";
import { LEVELS, WORDS, DICT, SENTENCES } from "./words.v1.js";

const html = htm.bind(h);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const MODES = [
  { id: "time", label: "Vaqt", opts: [15, 30, 60, 120], unit: "s" },
  { id: "words", label: "So‘zlar", opts: [10, 25, 50, 100], unit: "" },
  { id: "sentence", label: "Jumlalar", opts: null },
  { id: "book", label: "Adabiyot", opts: null },
];
const DEFAULT_CFG = { mode: "time", time: 30, words: 25, level: "A2", punct: false, sound: false, theme: "light" };

/* ---------- Matn yaratish ---------- */
const pick = (a) => a[Math.floor(Math.random() * a.length)];
function pool(level) {
  const i = LEVELS.indexOf(level);
  /* Tanlangan daraja asosiy, pastki darajalardan ozgina aralashadi — matn tabiiy bo'lsin. */
  return [...WORDS[level], ...WORDS[level], ...(i > 0 ? WORDS[LEVELS[i - 1]] : [])];
}
function genWords(n, level, punct, prev = "") {
  const p = pool(level), out = [];
  let last = prev, cap = punct;
  for (let k = 0; k < n; k++) {
    let w = pick(p);
    while (w === last) w = pick(p);
    last = w;
    if (punct) {
      if (cap) { w = w[0].toUpperCase() + w.slice(1); cap = false; }
      const r = Math.random();
      if (r < 0.08) { w += "."; cap = true; } else if (r < 0.15) w += ",";
      else if (r < 0.17) { w += "?"; cap = true; }
    }
    out.push(w);
  }
  return out;
}
let PASSAGES = null;
async function loadPassages() {
  if (PASSAGES) return PASSAGES;
  const r = await fetch("typing/passages.v1.json");
  PASSAGES = await r.json();
  return PASSAGES;
}
function sentenceFor(level) {
  const lv = level === "A1" ? "A2" : level;
  const list = SENTENCES.filter((s) => s[0] === lv);
  const s = pick(list.length ? list : SENTENCES);
  return { text: s[1], uz: s[2] };
}

/* ---------- Ovoz (ixtiyoriy) ---------- */
let audio;
function click(err) {
  try {
    audio ??= new AudioContext();
    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(err ? 180 : 520 + Math.random() * 80, t);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 0.06);
  } catch {}
}

/* ---------- So'z (faqat o'zgarganda qayta chiziladi) ---------- */
class Word extends Component {
  shouldComponentUpdate(n) {
    const p = this.props;
    return n.word !== p.word || n.typed !== p.typed || n.active !== p.active || n.past !== p.past;
  }
  render({ word, typed = "", active, past, wref }) {
    const letters = [];
    const len = Math.max(word.length, typed.length);
    for (let i = 0; i < len; i++) {
      const t = typed[i], w = word[i];
      let c = "l";
      if (i >= word.length) c += " extra";
      else if (t === undefined) c += past ? " missed" : "";
      else c += t === w ? " ok" : " bad";
      letters.push(html`<span class=${c} key=${i}>${i < word.length ? w : t}</span>`);
    }
    const wrong = past && typed !== word;
    return html`<div class=${"w" + (active ? " active" : "") + (wrong ? " wrong" : "")} ref=${active ? wref : null}>${letters}</div>`;
  }
}

/* ---------- Natija grafigi ---------- */
function Chart({ samples, dark }) {
  const W = 760, H = 200, P = { l: 34, r: 12, t: 12, b: 26 };
  if (samples.length < 2) return null;
  const max = Math.max(20, ...samples.map((s) => Math.max(s.wpm, s.raw))) * 1.12;
  const x = (i) => P.l + (i / (samples.length - 1)) * (W - P.l - P.r);
  const y = (v) => P.t + (1 - v / max) * (H - P.t - P.b);
  const line = (k) => samples.map((s, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(s[k]).toFixed(1)).join("");
  const area = line("wpm") + `L${x(samples.length - 1)} ${H - P.b}L${x(0)} ${H - P.b}Z`;
  const ticks = [0, 0.5, 1].map((f) => Math.round(max * f / 10) * 10);
  return html`<svg class="chart" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label="Soniyalar bo‘yicha tezlik grafigi">
    <defs><linearGradient id="ca" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
    ${ticks.map((t) => html`<g key=${t}><line x1=${P.l} x2=${W - P.r} y1=${y(t)} y2=${y(t)} class="grid"/><text x=${P.l - 8} y=${y(t) + 4} class="ax" text-anchor="end">${t}</text></g>`)}
    <path d=${area} fill="url(#ca)"/>
    <path d=${line("raw")} class="raw"/>
    <path d=${line("wpm")} class="wpm"/>
    ${samples.map((s, i) => s.err ? html`<g key=${"e" + i} class="err" transform=${`translate(${x(i)} ${y(s.wpm)})`}><path d="M-3.5 -3.5l7 7M3.5 -3.5l-7 7"/></g>` : null)}
    ${samples.map((s, i) => (i % Math.ceil(samples.length / 8) === 0 || i === samples.length - 1) ? html`<text key=${"t" + i} x=${x(i)} y=${H - 6} class="ax" text-anchor="middle">${i + 1}s</text>` : null)}
  </svg>`;
}

const rank = (w) => w >= 80 ? ["Professional", "🏆"] : w >= 60 ? ["Juda tez", "⚡"] : w >= 45 ? ["Tez", "🚀"] : w >= 30 ? ["Yaxshi", "👍"] : w >= 18 ? ["O‘rtacha", "🙂"] : ["Boshlovchi", "🌱"];

/* ---------- Asosiy ilova ---------- */
function App() {
  const [cfg, setCfg] = useState(() => ({ ...DEFAULT_CFG, ...read("wd_typing_cfg", {}) }));
  const [, force] = useState(0);
  const rerender = useCallback(() => force((n) => n + 1), []);
  const T = useRef(null); // test holati — har tugmada React holatidan tezroq
  const [phase, setPhase] = useState("ready"); // ready | run | done
  const [result, setResult] = useState(null);
  const [caret, setCaret] = useState({ x: 0, y: 0, h: 36 });
  const [shift, setShift] = useState(0);
  const [warn, setWarn] = useState("");
  const [idle, setIdle] = useState(true);
  const [focused, setFocused] = useState(true);
  const boxRef = useRef(null), activeRef = useRef(null), timer = useRef(0), idleT = useRef(0);
  const pbs = useRef(read("wd_typing_pb", {}));

  useEffect(() => { write("wd_typing_cfg", cfg); document.documentElement.dataset.theme = cfg.theme; }, [cfg]);
  const key = cfg.mode === "time" ? `time-${cfg.time}-${cfg.level}${cfg.punct ? "-p" : ""}` : cfg.mode === "words" ? `words-${cfg.words}-${cfg.level}${cfg.punct ? "-p" : ""}` : cfg.mode === "sentence" ? `sentence-${cfg.level}` : "book";

  /* Yangi test */
  const reset = useCallback(async (c = cfg) => {
    clearInterval(timer.current);
    let words, meta = null;
    if (c.mode === "time") words = genWords(120, c.level, c.punct);
    else if (c.mode === "words") words = genWords(c.words, c.level, c.punct);
    else if (c.mode === "sentence") { const s = sentenceFor(c.level); words = s.text.split(" "); meta = { uz: s.uz }; }
    else { const ps = await loadPassages(); const p = pick(ps); words = p.en.split(" "); meta = { uz: p.uz, book: p.book_uz, author: p.author, en_book: p.book }; }
    T.current = { words, typed: [""], wi: 0, start: 0, end: 0, keys: 0, good: 0, errs: 0, secErr: 0, secKeys: 0, samples: [], mist: new Set(), meta, cfg: c };
    setShift(0); setResult(null); setPhase("ready"); setWarn(""); setIdle(true);
    rerender();
  }, [cfg]);
  useEffect(() => { reset(cfg); }, [cfg.mode, cfg.time, cfg.words, cfg.level, cfg.punct]);

  /* Hisob-kitob */
  function stats(t, now) {
    const sec = Math.max(0.5, (now - t.start) / 1000);
    let correct = 0;
    for (let i = 0; i < t.wi; i++) if (t.typed[i] === t.words[i]) correct += t.words[i].length + 1;
    const cur = t.typed[t.wi] || "", w = t.words[t.wi] || "";
    if (w.startsWith(cur)) correct += cur.length;
    return { sec, wpm: (correct / 5) * (60 / sec), raw: (t.keys / 5) * (60 / sec), acc: t.keys ? (t.good / t.keys) * 100 : 100 };
  }
  function tick() {
    const t = T.current; if (!t || !t.start || t.end) return;
    const now = performance.now(), s = stats(t, now);
    t.samples.push({ wpm: s.wpm, raw: t.secKeys * 12, err: t.secErr });
    t.secKeys = 0; t.secErr = 0;
    if (t.cfg.mode === "time" && s.sec >= t.cfg.time - 0.05) finish();
    else rerender();
  }
  function finish() {
    const t = T.current; if (!t || t.end) return;
    clearInterval(timer.current);
    t.end = performance.now();
    if (t.secKeys || !t.samples.length) t.samples.push({ wpm: stats(t, t.end).wpm, raw: t.secKeys * 12, err: t.secErr });
    const s = stats(t, t.end);
    const raws = t.samples.map((x) => x.raw).filter((x) => x > 0);
    const mean = raws.reduce((a, b) => a + b, 0) / (raws.length || 1);
    const sd = Math.sqrt(raws.reduce((a, b) => a + (b - mean) ** 2, 0) / (raws.length || 1));
    let ok = 0, bad = 0, extra = 0, missed = 0;
    t.typed.forEach((ty, i) => {
      const w = t.words[i] || "";
      for (let j = 0; j < Math.max(ty.length, i < t.wi ? w.length : ty.length); j++) {
        if (j >= w.length) extra++; else if (ty[j] === undefined) missed++; else if (ty[j] === w[j]) ok++; else bad++;
      }
    });
    const res = { wpm: Math.round(s.wpm), raw: Math.round(s.raw), acc: Math.round(s.acc), cons: Math.max(0, Math.round(100 * (1 - sd / (mean || 1)))),
      sec: Math.round(s.sec), chars: [ok, bad, extra, missed], samples: t.samples, mist: [...t.mist], meta: t.meta, key };
    const prev = pbs.current[key];
    res.pb = s.acc >= 75 && (!prev || res.wpm > prev.wpm);
    res.prev = prev?.wpm || 0;
    if (res.pb) { pbs.current[key] = { wpm: res.wpm, acc: res.acc, at: Date.now() }; write("wd_typing_pb", pbs.current); }
    const hist = read("wd_typing_hist", []); hist.unshift({ wpm: res.wpm, acc: res.acc, key, at: Date.now() }); write("wd_typing_hist", hist.slice(0, 50));
    setResult(res); setPhase("done");
  }

  /* Klaviatura */
  useEffect(() => {
    const onKey = (e) => {
      const t = T.current;
      if (e.key === "Tab" || e.key === "Escape") { e.preventDefault(); reset(); return; }
      if (!t || phase === "done" || e.metaKey || (e.ctrlKey && e.key !== "Backspace") || e.isComposing) return;
      if (document.activeElement && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      const k = e.key;
      if (k.length === 1 && /[Ѐ-ӿ]/.test(k)) { setWarn("Klaviatura kirill tilida — ingliz (EN) tiliga o‘tkazing"); return; }
      if (k !== "Backspace" && k.length !== 1) return;
      e.preventDefault();
      setWarn("");
      if (!t.start) { t.start = performance.now(); setPhase("run"); timer.current = setInterval(tick, 1000); }
      setIdle(false); clearTimeout(idleT.current); idleT.current = setTimeout(() => setIdle(true), 900);
      const w = t.words[t.wi], cur = t.typed[t.wi];
      if (k === "Backspace") {
        if (e.ctrlKey || e.altKey) t.typed[t.wi] = "";
        else if (cur.length) t.typed[t.wi] = cur.slice(0, -1);
        else if (t.wi > 0 && t.typed[t.wi - 1] !== t.words[t.wi - 1]) { t.typed.pop(); t.wi--; }
      } else if (k === " ") {
        if (!cur.length) return;
        t.keys++; t.secKeys++;
        if (cur === w) t.good++; else { t.errs++; t.secErr++; t.mist.add(w.replace(/[.,?]/g, "").toLowerCase()); }
        if (t.wi === t.words.length - 1) { finish(); return; }
        t.wi++; t.typed.push("");
        if (t.cfg.mode === "time" && t.words.length - t.wi < 60) t.words.push(...genWords(60, t.cfg.level, t.cfg.punct, t.words[t.words.length - 1]));
      } else {
        if (cur.length >= w.length + 8) return;
        const ok = w[cur.length] === k;
        t.keys++; t.secKeys++;
        if (ok) t.good++; else { t.errs++; t.secErr++; t.mist.add(w.replace(/[.,?]/g, "").toLowerCase()); }
        if (cfg.sound) click(!ok);
        t.typed[t.wi] = cur + k;
        if (t.wi === t.words.length - 1 && t.typed[t.wi] === w) { finish(); return; }
      }
      rerender();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [phase, cfg, reset]);
  useEffect(() => {
    const f = () => setFocused(document.hasFocus());
    addEventListener("focus", f); addEventListener("blur", f);
    return () => { removeEventListener("focus", f); removeEventListener("blur", f); };
  }, []);

  /* Kursor va qatorlarni siljitish */
  useLayoutEffect(() => {
    const box = boxRef.current, wEl = activeRef.current, t = T.current;
    if (!box || !wEl || !t) return;
    const typed = t.typed[t.wi] || "";
    const spans = wEl.children;
    let x, y = wEl.offsetTop, hgt = wEl.offsetHeight;
    if (typed.length < spans.length) x = wEl.offsetLeft + spans[typed.length].offsetLeft;
    else { const last = spans[spans.length - 1]; x = wEl.offsetLeft + last.offsetLeft + last.offsetWidth; }
    const lh = hgt + parseFloat(getComputedStyle(wEl).marginBottom || 0);
    const ns = y >= lh * 2 ? y - lh : shift > y ? Math.max(0, y - lh) : shift;
    if (ns !== shift) setShift(ns);
    if (caret.x !== x || caret.y !== y - ns || caret.h !== hgt) setCaret({ x, y: y - ns, h: hgt });
  });

  const t = T.current;
  const now = performance.now();
  const live = t && t.start && !t.end ? stats(t, now) : null;
  const left = t && cfg.mode === "time" ? Math.max(0, cfg.time - Math.floor(live ? live.sec : 0)) : null;
  const progress = t && cfg.mode !== "time" ? `${t.wi} / ${t.words.length}` : null;
  const typing = phase === "run";
  const pb = pbs.current[key];
  const setC = (p) => setCfg((c) => ({ ...c, ...p }));

  return html`<div class=${"page" + (typing ? " typing" : "")}>
    <header class="top fade">
      <a class="brand" href="app.html"><img src="favicon.png?v=2" alt=""/><span>Word<em>Drop</em></span><small>Tez yozish</small></a>
      <div class="tools">
        <button type="button" class=${"tbtn" + (cfg.sound ? " on" : "")} onClick=${() => setC({ sound: !cfg.sound })} title="Tugma ovozi" aria-pressed=${cfg.sound}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>${cfg.sound ? html`<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>` : html`<path d="m16 9 5 6M21 9l-5 6"/>`}</svg>
        </button>
        <button type="button" class="tbtn" onClick=${() => setC({ theme: cfg.theme === "dark" ? "light" : "dark" })} title="Mavzu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cfg.theme === "dark" ? html`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>` : html`<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>`}</svg>
        </button>
      </div>
    </header>

    ${phase !== "done" ? html`<main class="stage">
      <nav class="config fade" aria-label="Sozlamalar">
        <div class="seg">${MODES.map((m) => html`<button type="button" class=${cfg.mode === m.id ? "on" : ""} onClick=${() => setC({ mode: m.id })}>${m.label}</button>`)}</div>
        ${cfg.mode === "time" || cfg.mode === "words" ? html`<span class="sep"></span>
          <div class="seg">${MODES.find((m) => m.id === cfg.mode).opts.map((o) => html`<button type="button" class=${cfg[cfg.mode] === o ? "on" : ""} onClick=${() => setC({ [cfg.mode]: o })}>${o}${cfg.mode === "time" ? "s" : ""}</button>`)}</div>` : ""}
        ${cfg.mode !== "book" ? html`<span class="sep"></span>
          <div class="seg">${LEVELS.map((l) => html`<button type="button" class=${cfg.level === l ? "on" : ""} onClick=${() => setC({ level: l })}>${l}</button>`)}</div>` : ""}
        ${cfg.mode === "time" || cfg.mode === "words" ? html`<span class="sep"></span>
          <div class="seg"><button type="button" class=${cfg.punct ? "on" : ""} onClick=${() => setC({ punct: !cfg.punct })} title="Bosh harf va tinish belgilari">Aa .,</button></div>` : ""}
      </nav>

      <div class="hud">
        <span class="big">${left !== null ? left : progress}</span>
        <span class=${"livestat" + (live ? " show" : "")}>${live ? Math.round(live.wpm) : 0}<small>so‘z/daq</small></span>
        <span class=${"livestat" + (live ? " show" : "")}>${live ? Math.round(live.acc) : 100}<small>% aniq</small></span>
        ${t?.meta?.book && html`<span class="src fade">«${t.meta.book}» · ${t.meta.author}</span>`}
      </div>

      <div class="words-box" ref=${boxRef} onClick=${() => window.focus()}>
        <div class="words" style=${{ transform: `translateY(${-shift}px)` }}>
          ${t && t.words.map((w, i) => html`<${Word} key=${i} word=${w} typed=${t.typed[i]} active=${i === t.wi} past=${i < t.wi} wref=${activeRef}/>`)}
        </div>
        <div class=${"caret" + (idle ? " blink" : "")} style=${{ transform: `translate(${caret.x}px, ${caret.y}px)`, height: caret.h * 0.78 + "px", marginTop: caret.h * 0.11 + "px" }}></div>
        ${!focused && html`<div class="blur-note">Davom etish uchun shu yerni bosing</div>`}
      </div>

      <p class=${"warn" + (warn ? " show" : "")} role="status">${warn}</p>

      <div class="foot fade">
        <button type="button" class="restart" onClick=${() => reset()} title="Qayta boshlash">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        </button>
        <p class="keys"><kbd>Tab</kbd> yoki <kbd>Esc</kbd> — qayta boshlash ${pb ? html` · Rekord: <b>${pb.wpm}</b> so‘z/daq` : ""}</p>
      </div>
    </main>` : html`<${Result} r=${result} onAgain=${() => reset()}/>`}
  </div>`;
}

function Result({ r, onAgain }) {
  const [label, emoji] = rank(r.wpm);
  const againRef = useRef(null);
  useEffect(() => { againRef.current?.focus(); }, []);
  return html`<main class="result">
    ${r.pb && html`<div class="confetti" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => html`<i key=${i} style=${{ "--x": Math.random() * 100 + "%", "--d": Math.random() * 0.6 + "s", "--r": Math.random() * 360 + "deg", "--c": ["#2f6fd0", "#f3b324", "#e0573b", "#1f9a5e", "#7c5cff"][i % 5] }}></i>`)}</div>`}
    <section class="score">
      <div class="hero">
        <span class="lbl">so‘z / daqiqa</span>
        <span class="num">${r.wpm}</span>
        <span class="rank">${emoji} ${label}${r.pb ? html` · <b class="pb">Yangi rekord!</b>` : r.prev ? html` · rekord ${r.prev}` : ""}</span>
      </div>
      <div class="metrics">
        <div><span class="lbl">Aniqlik</span><b>${r.acc}%</b></div>
        <div><span class="lbl">Barqarorlik</span><b>${r.cons}%</b></div>
        <div><span class="lbl">Xom tezlik</span><b>${r.raw}</b></div>
        <div><span class="lbl">Vaqt</span><b>${r.sec}s</b></div>
        <div class="chars" title="to‘g‘ri / xato / ortiqcha / tushib qolgan"><span class="lbl">Belgilar</span><b><i class="c-ok">${r.chars[0]}</i>/<i class="c-bad">${r.chars[1]}</i>/<i>${r.chars[2]}</i>/<i>${r.chars[3]}</i></b></div>
      </div>
    </section>
    <section class="panel"><${Chart} samples=${r.samples}/>
      <div class="legend"><span><i class="lg-wpm"></i>Tezlik</span><span><i class="lg-raw"></i>Xom tezlik</span><span><i class="lg-err">×</i>Xatolar</span></div>
    </section>
    ${r.meta?.uz && html`<section class="panel trans"><span class="lbl">${r.meta.book ? `«${r.meta.book}» · ${r.meta.author}` : "Tarjimasi"}</span><p>${r.meta.uz}</p></section>`}
    ${r.mist.length ? html`<section class="panel"><span class="lbl">Xato qilingan so‘zlar</span>
      <div class="mist">${r.mist.slice(0, 16).map((w) => html`<span key=${w}><b>${w}</b>${DICT[w] ? html`<small>${DICT[w]}</small>` : ""}</span>`)}</div></section>` : ""}
    <div class="actions">
      <button type="button" class="btn" ref=${againRef} onClick=${onAgain}>Yana bir marta</button>
      <a class="btn ghost" href="app.html">Ilovaga qaytish</a>
      <p class="keys"><kbd>Tab</kbd> — yangi test</p>
    </div>
  </main>`;
}

/* Telefon va planshetda — kompyuterga taklif. */
function Gate() {
  return html`<div class="gate"><div>
    <svg width="96" height="96" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="12" width="52" height="34" rx="4" fill="#2a63c8"/><rect x="10" y="16" width="44" height="26" rx="2" fill="#eaf3ff"/><path d="M2 50h60l-4 6H6z" fill="#8a96a8"/><rect x="16" y="22" width="22" height="3" rx="1.5" fill="#2a63c8"/><rect x="16" y="29" width="30" height="3" rx="1.5" fill="#9fc3f5"/><rect x="40" y="22" width="2" height="10" fill="#e0573b"/></svg>
    <h1>Tez yozish kompyuter uchun</h1><p>Bu mashq haqiqiy klaviatura bilan ishlaydi. Saytni kompyuter yoki noutbukda oching.</p>
    <a class="btn" href="app.html">Ilovaga qaytish</a></div></div>`;
}

const desktop = matchMedia("(pointer: fine)").matches && innerWidth >= 900;
render(desktop ? html`<${App}/>` : html`<${Gate}/>`, document.getElementById("root"));
