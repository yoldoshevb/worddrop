/* WordDrop onboarding v6 — bitta savol, bitta ekran.
   Ma'lumot shakli o'zgarmagan (`wd_profile_v3`, `wd_onb_done_v3`, Supabase
   `wd_profiles`), shuning uchun app.html bilan to'liq mos. */
import { h, render } from "./preact-10.29.8.js";
import { useEffect, useRef, useState } from "./preact-hooks-10.29.8.js";
import htm from "./htm-3.1.1.js";
import { Art, ArtDefs } from "./art.v5.js";

const html = htm.bind(h);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Ma'lumotlar ---------- */
const GOALS = [
  { value: "ielts", title: "Imtihonga tayyorlanish", art: "cap" },
  { value: "work", title: "Ish va kasb", art: "briefcase" },
  { value: "travel", title: "Sayohat", art: "plane" },
  { value: "movies", title: "Film va musiqa", art: "clapper" },
  { value: "general", title: "Kundalik muloqot", art: "chat" },
];
const EXAMS = [
  { value: "multilevel", title: "Multilevel", art: "certificate" },
  { value: "ielts", title: "IELTS", art: "globe" },
  { value: "later", title: "Hali tanlamadim", art: "hourglass" },
];
const LEVELS = [
  { value: "A1", title: "Endi boshlayapman", sub: "A1 · Boshlanish", art: "pencil" },
  { value: "A2", title: "Oddiy gaplarni tushunaman", sub: "A2 · Kundalik til", art: "notebook" },
  { value: "B1", title: "Bemalol gaplasha olaman", sub: "B1 · Mustaqil", art: "book" },
  { value: "B2", title: "Erkin muloqot qilaman", sub: "B2 · Erkin", art: "books" },
  { value: "C1", title: "Murakkab mavzularda ham", sub: "C1 · Ilg‘or", art: "medal" },
  { value: "C2", title: "Deyarli ona tilidek", sub: "C2 · Mahorat", art: "trophy" },
];
const LEVEL_DESC = { A1: "A1 · Boshlanish", A2: "A2 · Kundalik til", B1: "B1 · Mustaqil", B2: "B2 · Erkin muloqot", C1: "C1 · Ilg‘or", C2: "C2 · Mahorat" };
const SKILLS = [
  { value: "speaking", title: "Gapirish", art: "mic" },
  { value: "listening", title: "Tinglash", art: "headphones" },
  { value: "reading", title: "O‘qish", art: "openbook" },
  { value: "writing", title: "Yozish", art: "fountainpen" },
];
const MINUTES = [
  { value: 5, title: "5 daqiqa", sub: "Tezkor", art: "min5" },
  { value: 10, title: "10 daqiqa", sub: "Eng mashhur", art: "min10" },
  { value: 20, title: "20 daqiqa", sub: "Chuqurroq", art: "min20" },
  { value: 30, title: "30 daqiqa", sub: "To‘liq dars", art: "min30" },
];
const DAYS = [
  { value: 2, title: "Haftada 2 kun", sub: "Yengil", art: "day2" },
  { value: 3, title: "Haftada 3 kun", sub: "Muvozanatli", art: "day3" },
  { value: 5, title: "Haftada 5 kun", sub: "Jiddiy", art: "day5" },
  { value: 7, title: "Har kuni", sub: "Odatga aylantiraman", art: "day7" },
];
const TOPICS = [
  ["tech", "Texnologiya"], ["sport", "Sport"], ["music", "Musiqa"], ["films", "Kino"],
  ["books", "Kitoblar"], ["travel", "Sayohat"], ["food", "Taomlar"], ["games", "O‘yinlar"],
  ["art", "San’at"], ["business", "Biznes"], ["science", "Ilm-fan"], ["nature", "Tabiat"],
].map(([value, title]) => ({ value, title }));
const BANK = [{"l":"A1","q":"My brother ___ a doctor.","o":["is","are","am","be"],"a":0},{"l":"A1","q":"___ you like tea?","o":["Does","Do","Are","Is"],"a":1},{"l":"A1","q":"Choose the opposite of \"cold\".","o":["hot","wet","old","new"],"a":0},{"l":"A1","q":"You sleep in a ___.","o":["kitchen","bed","bus","shop"],"a":1},{"l":"A2","q":"I ___ TV when you called me.","o":["watched","was watching","am watching","watch"],"a":1},{"l":"A2","q":"This bag is ___ than that one.","o":["more cheap","cheapest","cheaper","the cheaper"],"a":2},{"l":"A2","q":"I need to ___ a table at the restaurant for Friday.","o":["book","read","write","close"],"a":0},{"l":"A2","q":"The train was ___, so we waited for an hour.","o":["early","late","fast","empty"],"a":1},{"l":"B1","q":"If I ___ more time, I would learn Spanish.","o":["have","had","will have","would have"],"a":1},{"l":"B1","q":"The letter ___ yesterday.","o":["was sent","sent","has sent","is sending"],"a":0},{"l":"B1","q":"I can't ___ with all this noise — I need to concentrate.","o":["put up","work out","get on","take off"],"a":0},{"l":"B1","q":"The company decided to ___ the meeting until next week.","o":["put off","put on","take up","bring up"],"a":0},{"l":"B2","q":"If she had left earlier, she ___ the train.","o":["would catch","would have caught","will catch","had caught"],"a":1},{"l":"B2","q":"Hardly ___ the house when it started to rain.","o":["I had left","had I left","I left","did I leave"],"a":1},{"l":"B2","q":"The government has introduced new measures to ___ unemployment.","o":["tackle","handle with","deal","cope"],"a":0},{"l":"B2","q":"Her argument was so ___ that nobody could disagree.","o":["compelling","compulsory","complacent","complimentary"],"a":0},{"l":"C1","q":"Not until the results were published ___ how serious the problem was.","o":["we realised","did we realise","we did realise","had we realised it"],"a":1},{"l":"C1","q":"Were it not for your help, I ___ the deadline.","o":["would miss","would have missed","had missed","will miss"],"a":1},{"l":"C1","q":"The minister's speech was full of ___ language that avoided any real commitment.","o":["evasive","persuasive","abrasive","cohesive"],"a":0},{"l":"C1","q":"His ___ remarks offended several people at the meeting.","o":["tactful","tactless","tactical","tangible"],"a":1}];
const LV = ["A1", "A2", "B1", "B2", "C1"];
const title = (list, v) => list.find((x) => x.value === v)?.title || "";

/* ---------- Birinchi dars ---------- */
function buildLesson(p, s) {
  const total = Number(p.daily?.value) || 10;
  const warm = Math.max(1, Math.round(total * 0.2)), review = Math.max(1, Math.round(total * 0.2));
  const topic = title(TOPICS, p.interests?.values?.[0]) || "Kundalik hayot";
  const ctx = { work: "Ish suhbatidan", travel: "Sayohatdan", movies: "Film yoki qo‘shiqdan", ielts: "Imtihon topshirig‘idan", general: "Kundalik suhbatdan" }[p.goal?.value] || "Kundalik suhbatdan";
  const lv = p.level?.value, adv = ["B2", "C1", "C2"].includes(lv), mid = lv === "B1";
  const task = {
    speaking: adv ? "ikki fikrni solishtirib, dalil keltiring." : mid ? "bir daqiqa gapirib, misol keltiring." : "uchta sodda gapni ovoz chiqarib ayting.",
    listening: adv ? "audio ohangi va yashirin fikrini izohlang." : mid ? "audiodan asosiy fikr va ikki tafsilotni ayting." : "audiodan tanish uchta so‘zni yozib oling.",
    reading: adv ? "muallif fikrini matndan dalil bilan tushuntiring." : mid ? "parchaning asosiy fikrini ikki gapda yozing." : "parchadan tanish iboralarni ajrating.",
    writing: adv ? "fikringizni yozib, qarshi dalilni muhokama qiling." : mid ? "bog‘lovchilar bilan qisqa xatboshi yozing." : "mavzu haqida uchta sodda gap yozing.",
  }[s.skill || "speaking"];
  return [
    [warm, topic + " mavzusidagi iboralar"],
    [total - warm - review, ctx + " bir vaziyat: " + task],
    [review, "Ikki iborani takrorlab, yangi gapda ishlating"],
  ];
}

/* ---------- Komponentlar ---------- */
function Options({ items, value, multi, onPick }) {
  const sel = multi ? value || [] : [value];
  return html`<div class=${"opts" + (items.length > 5 ? " many" : "")} role=${multi ? "group" : "radiogroup"}>
    ${items.map((it, i) => html`<button type="button" key=${it.value}
      class=${"opt" + (sel.includes(it.value) ? " on" : "")}
      role=${multi ? "checkbox" : "radio"} aria-checked=${sel.includes(it.value) ? "true" : "false"}
      style=${{ animationDelay: reduced ? "0s" : i * 45 + "ms" }}
      onClick=${() => onPick(it.value)}>
      <span class="opt-text"><b>${it.title}</b>${it.sub && html`<small>${it.sub}</small>`}</span>
      ${it.art && html`<${Art} name=${it.art} />`}
    </button>`)}
  </div>`;
}

function QuickCheck({ onDone }) {
  const total = 6;
  const used = useRef(new Set());
  const pick = (p) => {
    const pool = BANK.filter((x) => x.l === LV[p] && !used.current.has(x.q));
    const it = pool[Math.floor(Math.random() * pool.length)] || BANK.find((x) => !used.current.has(x.q));
    used.current.add(it.q);
    return it;
  };
  const [st, setSt] = useState(() => ({ pos: 1, n: 0, score: 0, item: pick(1), chosen: null }));
  const answer = (i) => {
    if (st.chosen !== null) return;
    const ok = i === st.item.a;
    setSt({ ...st, chosen: i });
    setTimeout(() => {
      const pos = Math.max(0, Math.min(LV.length - 1, st.pos + (ok ? 1 : -1)));
      const n = st.n + 1, score = st.score + (ok ? 1 : 0);
      if (n >= total) return onDone({ level: LV[pos], score, total });
      setSt({ pos, n, score, item: pick(pos), chosen: null });
    }, 700);
  };
  const { item, chosen } = st;
  return html`<div class="qc" key=${item.q}>
    <p class="qc-count">${st.n + 1} / ${total}</p>
    <p class="qc-q" lang="en">${item.q}</p>
    <div class="opts">
      ${item.o.map((o, i) => html`<button type="button" key=${i} lang="en" disabled=${chosen !== null}
        class=${"opt qc-opt" + (chosen === null ? "" : i === item.a ? " right" : i === chosen ? " wrong" : " dim")}
        onClick=${() => answer(i)}><span class="opt-text"><b>${o}</b></span></button>`)}
    </div>
    <p class="fine">Bilmasangiz, taxmin qiling — bu imtihon emas.</p>
  </div>`;
}

/* ---------- Ilova ---------- */
function App() {
  const [profile, setProfile] = useState(() => { const p = read("wd_profile_v3", {}); p.studyPlan ??= {}; return p; });
  const s = profile.studyPlan;
  const [hist, setHist] = useState(["goal"]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const timer = useRef(0);
  const screen = hist[hist.length - 1];

  const update = (fn) => setProfile((prev) => {
    const next = { ...prev, studyPlan: { ...prev.studyPlan } };
    fn(next, next.studyPlan);
    write("wd_profile_v3", next);
    return next;
  });

  /* Ekranlar ketma-ketligi — javobga qarab o'zgaradi. */
  const order = () => ["goal", ...(profile.goal?.value === "ielts" ? ["exam"] : []), "level", "skill", "minutes", "days", "topics", "plan"];
  const flow = order();
  const idx = Math.max(0, flow.indexOf(screen === "check" ? "level" : screen));
  const progress = screen === "plan" ? 1 : (idx + (screen === "check" ? 0.5 : 0)) / (flow.length - 1);

  const go = (name) => {
    clearTimeout(timer.current); setNotice("");
    /* Birinchi ekrandan o'tdi (javob yoki "O'tkazish") — funnelning 2-bosqichi. */
    if (screen === "goal") window.wdLogEvent?.("steps_started", { once: true });
    setHist((h) => [...h, name]);
  };
  const back = () => { clearTimeout(timer.current); setHist((h) => (h.length > 1 ? h.slice(0, -1) : h)); };
  const nextOf = (cur, p = profile) => {
    const f = ["goal", ...(p.goal?.value === "ielts" ? ["exam"] : []), "level", "skill", "minutes", "days", "topics", "plan"];
    return f[f.indexOf(cur) + 1];
  };
  /* Tanlov ko'rinib turishi uchun qisqa pauza, keyin o'zi o'tadi. */
  const choose = (cur, fn) => {
    let snapshot;
    setProfile((prev) => {
      const next = { ...prev, studyPlan: { ...prev.studyPlan } };
      fn(next, next.studyPlan);
      write("wd_profile_v3", next);
      snapshot = next;
      return next;
    });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => go(nextOf(cur, snapshot)), reduced ? 150 : 380);
  };
  const skipAll = () => {
    update((p, st) => {
      p.goal ??= { value: "general", label: title(GOALS, "general") };
      if (!p.level?.value) { st.unknown = true; p.level = { value: "", desc: "Hali bilmayman" }; }
      st.skill ??= "speaking"; p.daily ??= { value: 10 }; st.days ??= 3;
    });
    go("plan");
  };

  useEffect(() => { window.scrollTo(0, 0); }, [screen]);

  async function finish() {
    if (busy) return;
    setBusy(true); setNotice("");
    const final = { ...profile, studyPlan: { ...s, firstLesson: buildLesson(profile, s) } };
    write("wd_profile_v3", final);
    try {
      if (!window.wdSubmitProfile) throw Error("not ready");
      await window.wdSubmitProfile(final);
      write("wd_onb_done_v3", 1);
      write("wd_onb_plan_step", 0);
      let target = window.wdNextTarget ? window.wdNextTarget() : "app.html";
      if (target === "app.html") {
        if (final.goal?.value === "ielts" && s.exam === "multilevel") target += "#ml";
        else if (s.unknown && !s.placed) target += "#placement";
        else if (s.skill === "reading") target += "#adabiyot";
      }
      location.assign(target);
    } catch {
      setNotice("Internet bilan muammo bo‘ldi. Javoblaringiz saqlandi — yana bir bor bosing.");
      setBusy(false);
    }
  }

  const topics = profile.interests?.values || [];
  const S = {
    goal: { q: "Ingliz tili sizga nima uchun kerak?", sub: "Bir necha qisqa savol. Javoblaringizga qarab birinchi darsingizni tuzamiz.", body: html`<${Options} items=${GOALS} value=${profile.goal?.value}
      onPick=${(v) => choose("goal", (p) => (p.goal = { value: v, label: title(GOALS, v) }))} />` },
    exam: { q: "Qaysi imtihonga tayyorlanyapsiz?", body: html`<${Options} items=${EXAMS} value=${s.exam}
      onPick=${(v) => choose("exam", (p, st) => (st.exam = v))} />` },
    level: { q: "Ingliz tilingiz hozir qanday?", body: html`
      ${s.placed && html`<p class="badge-line">Tekshiruv natijasi: <b>${s.placed.level}</b> · ${s.placed.score}/${s.placed.total}</p>`}
      <${Options} items=${LEVELS} value=${s.unknown ? "" : profile.level?.value}
        onPick=${(v) => choose("level", (p, st) => { st.unknown = false; if (st.placed?.level !== v) delete st.placed; p.level = { value: v, desc: LEVEL_DESC[v] }; })} />
      <button type="button" class="opt opt-alt" onClick=${() => go("check")}>
        <span class="opt-text"><b>Bilmayman</b><small>1 daqiqada birga aniqlaymiz</small></span><${Art} name="magnifier" />
      </button>` },
    check: { q: "Keling, darajangizni aniqlaymiz", body: html`<${QuickCheck}
      onDone=${(r) => { update((p, st) => { st.unknown = false; st.placed = r; p.level = { value: r.level, desc: LEVEL_DESC[r.level] }; }); setHist((h) => [...h.slice(0, -1), "skill"]); }} />` },
    skill: { q: "Nimani birinchi kuchaytiramiz?", body: html`<${Options} items=${SKILLS} value=${s.skill}
      onPick=${(v) => choose("skill", (p, st) => (st.skill = v))} />` },
    minutes: { q: "Bir mashg‘ulotga qancha vaqt ajratasiz?", body: html`<${Options} items=${MINUTES} value=${profile.daily?.value}
      onPick=${(v) => choose("minutes", (p) => (p.daily = { value: v }))} />` },
    days: { q: "Haftada necha marta?", body: html`<${Options} items=${DAYS} value=${s.days}
      onPick=${(v) => choose("days", (p, st) => (st.days = v))} />` },
    topics: { q: "Nima haqida gaplashish qiziq?", sub: "3 tagacha tanlang", body: html`<div class="chips">
      ${TOPICS.map((t) => html`<button type="button" key=${t.value} class=${"chip" + (topics.includes(t.value) ? " on" : "")}
        aria-pressed=${topics.includes(t.value) ? "true" : "false"}
        onClick=${() => update((p) => { const v = p.interests?.values || []; p.interests = { values: v.includes(t.value) ? v.filter((x) => x !== t.value) : [...v, t.value].slice(-3) }; })}>${t.title}</button>`)}
    </div>` },
    plan: { q: profile.name?.firstName?.trim() ? profile.name.firstName.trim() + ", rejangiz tayyor" : "Rejangiz tayyor", body: (() => {
      const lesson = buildLesson(profile, s);
      return html`<div class="plan">
        <div class="hero-art"><${Art} name="clipboard" size=${96} /></div>
        <ul class="tags">
          ${[title(GOALS, profile.goal?.value), s.unknown ? "Daraja: aniqlanadi" : profile.level?.value, title(SKILLS, s.skill), (profile.daily?.value || 10) + " daq × " + (s.days || 3) + " kun"].filter(Boolean).map((t) => html`<li>${t}</li>`)}
        </ul>
        <div class="card">
          <p class="card-h">Birinchi dars · ${lesson.reduce((a, x) => a + x[0], 0)} daqiqa</p>
          <ol class="steps">${lesson.map(([m, t]) => html`<li><span class="min">${m}<small>daq</small></span><span>${t}</span></li>`)}</ol>
        </div>
        <label class="name">
          <span>Ismingiz <em>(ixtiyoriy)</em></span>
          <input type="text" maxlength="30" autocomplete="given-name" placeholder="Masalan, Dilnoza"
            value=${profile.name?.firstName || ""} onInput=${(e) => update((p) => (p.name = { ...(p.name || {}), firstName: e.target.value }))} />
        </label>
      </div>`;
    })() },
  };
  const cur = S[screen];
  const needsButton = screen === "topics" || screen === "plan";

  return html`<div class="app"><${ArtDefs} />
    <header class="top">
      <button type="button" class=${"icon-btn" + (hist.length > 1 ? "" : " hidden")} onClick=${back} aria-label="Ortga" disabled=${busy}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(progress * 100)}><i style=${{ width: Math.max(6, progress * 100) + "%" }}></i></div>
      ${screen !== "plan" ? html`<button type="button" class="skip" onClick=${skipAll}>O‘tkazish</button>` : html`<span class="skip"></span>`}
    </header>
    <main class="screen" key=${screen}>
      <h1>${cur.q}</h1>
      ${cur.sub && html`<p class="sub">${cur.sub}</p>`}
      ${cur.body}
    </main>
    ${needsButton && html`<footer class="cta">
      ${notice && html`<p class="notice" role="status">${notice}</p>`}
      <button type="button" class="btn" disabled=${busy}
        onClick=${() => (screen === "plan" ? finish() : go("plan"))}>
        ${screen === "plan" ? (busy ? "Saqlanmoqda…" : "Boshladik") : topics.length ? "Davom etish" : "Keyinroq tanlayman"}
      </button>
    </footer>`}
  </div>`;
}

render(html`<${App} />`, document.getElementById("root"));
