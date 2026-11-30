/* WordDrop onboarding v2 — oqim, holat va shaxsiy reja.
   Ma'lumot shakli eski versiya bilan bir xil (localStorage `wd_profile_v3`,
   `wd_onb_done_v3`, Supabase `wd_profiles`), shuning uchun app.html o'zgarmaydi. */
import { render, createContext } from "./preact-10.29.8.js";
import {
  useCallback,
  useContext,
  useEffect,
    useRef,
  useState,
} from "./preact-hooks-10.29.8.js";
import {
  html,
  Icon,
  ChoiceList,
  Chips,
  Segmented,
  Why,
  PlanTicket,
  QuickCheck,
  Timeline,
  WeekStrip,
  Drop,
} from "./ui.v2.js";

/* ---------- Saqlash ---------- */
const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Ma'lumotlar ---------- */
const GOALS = [
  { value: "ielts", title: "Imtihonga tayyorlanish", hint: "IELTS yoki Multilevel", icon: "exam" },
  { value: "work", title: "Ish va kasb", hint: "Suhbat, uchrashuv, yozishma", icon: "work" },
  { value: "travel", title: "Sayohat", hint: "Yo‘l so‘rash, mehmonxona, aeroport", icon: "travel" },
  { value: "movies", title: "Film va musiqa", hint: "Dialog va qo‘shiqlarni tushunish", icon: "movies" },
  { value: "general", title: "Kundalik muloqot", hint: "Fikr aytish, suhbatni ushlab turish", icon: "general" },
];
const EXAMS = [
  { value: "multilevel", title: "Multilevel" },
  { value: "ielts", title: "IELTS" },
  { value: "later", title: "Hali tanlamadim" },
];
const DEADLINES = [
  { value: "1m", title: "1 oy ichida", weeks: 4, min: 150 },
  { value: "3m", title: "1–3 oy", weeks: 12, min: 100 },
  { value: "6m", title: "3–6 oy", weeks: 24, min: 60 },
  { value: "none", title: "Sana yo‘q", weeks: 0, min: 0 },
];
const LEVELS = [
  { value: "A1", title: "Endi boshlayapman", hint: "O‘zimni sodda gaplar bilan tanishtiraman.", badge: "A1" },
  { value: "A2", title: "Kundalik mavzular", hint: "Xarid, oila, ish haqida qisqa gaplashaman.", badge: "A2" },
  { value: "B1", title: "Mustaqil", hint: "Voqeani aytib, fikrimga sabab keltiraman.", badge: "B1" },
  { value: "B2", title: "Erkin muloqot", hint: "Fikrlarni solishtirib, dalil keltiraman.", badge: "B2" },
  { value: "C1", title: "Ilg‘or", hint: "Murakkab mavzuda aniq va mos uslubda gapiraman.", badge: "C1" },
  { value: "C2", title: "Mahorat", hint: "Nozik ma’no va ohang farqlarini ifodalayman.", badge: "C2" },
];
const LEVEL_DESC = {
  A1: "A1 · Boshlanish", A2: "A2 · Kundalik til", B1: "B1 · Mustaqil",
  B2: "B2 · Erkin muloqot", C1: "C1 · Ilg‘or", C2: "C2 · Mahorat",
};
const SKILLS = [
  { value: "speaking", title: "Gapirish", hint: "Tez va ishonch bilan javob berish", icon: "speaking" },
  { value: "listening", title: "Tinglash", hint: "Tez nutqni ilg‘ash", icon: "listening" },
  { value: "reading", title: "O‘qish", hint: "Matnni tez va chuqur tushunish", icon: "reading" },
  { value: "writing", title: "Yozish", hint: "Fikrni tartibli yozish", icon: "writing" },
];
const BLOCKERS = {
  speaking: [
    ["start", "Gapni boshlash", "Avval “In my view…” bilan fikringizni boshlab ko‘ring."],
    ["flow", "Fikrni davom ettirish", "Sabab va misolni “because” va “for example” bilan ulang."],
    ["words", "So‘z topolmayman", "Bilmagan so‘zni oddiyroq so‘z bilan tushuntirib keting."],
  ],
  listening: [
    ["speed", "Tez nutq", "Bir jumlani ikki marta tinglab, eshitganingizni takrorlang."],
    ["details", "Tafsilotlarni ilg‘ash", "Ikkinchi tinglashda vaqt, joy yoki sonni yozib oling."],
    ["accent", "Turli talaffuz", "Bir xil gapni ikki xil ovozda tinglab solishtiring."],
  ],
  reading: [
    ["words", "Notanish so‘zlar", "Bitta so‘zning ma’nosini avval kontekstdan taxmin qiling."],
    ["idea", "Asosiy fikr", "Har xatboshiga bir jumlalik sarlavha qo‘ying."],
    ["time", "Vaqt yetmaydi", "Avval savollarni o‘qing, keyin matndan javobni qidiring."],
  ],
  writing: [
    ["structure", "Fikrlarni tartiblash", "Avval asosiy fikrni, keyin uning sababini yozing."],
    ["accuracy", "Grammatik aniqlik", "Oxirida har bir gapning egasi va fe’lini tekshiring."],
    ["ideas", "G‘oya topish", "Yozishdan oldin 1 daqiqada uchta g‘oyani ro‘yxat qiling."],
  ],
};
const TOPICS = [
  ["tech", "Texnologiya"], ["sport", "Sport"], ["music", "Musiqa"], ["films", "Kino"],
  ["books", "Kitoblar"], ["travel", "Sayohat"], ["food", "Taomlar"], ["games", "O‘yinlar"],
  ["art", "San’at"], ["business", "Biznes"], ["science", "Ilm-fan"], ["nature", "Tabiat"],
].map(([value, title]) => ({ value, title }));
const NOTES = [
  { value: "daily", title: "Kunlik eslatma" },
  { value: "streak", title: "Seriya eslatmasi" },
  { value: "weekly", title: "Haftalik hisobot" },
];
const BANK = [{"l":"A1","q":"My brother ___ a doctor.","o":["is","are","am","be"],"a":0},{"l":"A1","q":"___ you like tea?","o":["Does","Do","Are","Is"],"a":1},{"l":"A1","q":"Choose the opposite of \"cold\".","o":["hot","wet","old","new"],"a":0},{"l":"A1","q":"You sleep in a ___.","o":["kitchen","bed","bus","shop"],"a":1},{"l":"A2","q":"I ___ TV when you called me.","o":["watched","was watching","am watching","watch"],"a":1},{"l":"A2","q":"This bag is ___ than that one.","o":["more cheap","cheapest","cheaper","the cheaper"],"a":2},{"l":"A2","q":"I need to ___ a table at the restaurant for Friday.","o":["book","read","write","close"],"a":0},{"l":"A2","q":"The train was ___, so we waited for an hour.","o":["early","late","fast","empty"],"a":1},{"l":"B1","q":"If I ___ more time, I would learn Spanish.","o":["have","had","will have","would have"],"a":1},{"l":"B1","q":"The letter ___ yesterday.","o":["was sent","sent","has sent","is sending"],"a":0},{"l":"B1","q":"I can't ___ with all this noise — I need to concentrate.","o":["put up","work out","get on","take off"],"a":0},{"l":"B1","q":"The company decided to ___ the meeting until next week.","o":["put off","put on","take up","bring up"],"a":0},{"l":"B2","q":"If she had left earlier, she ___ the train.","o":["would catch","would have caught","will catch","had caught"],"a":1},{"l":"B2","q":"Hardly ___ the house when it started to rain.","o":["I had left","had I left","I left","did I leave"],"a":1},{"l":"B2","q":"The government has introduced new measures to ___ unemployment.","o":["tackle","handle with","deal","cope"],"a":0},{"l":"B2","q":"Her argument was so ___ that nobody could disagree.","o":["compelling","compulsory","complacent","complimentary"],"a":0},{"l":"C1","q":"Not until the results were published ___ how serious the problem was.","o":["we realised","did we realise","we did realise","had we realised it"],"a":1},{"l":"C1","q":"Were it not for your help, I ___ the deadline.","o":["would miss","would have missed","had missed","will miss"],"a":1},{"l":"C1","q":"The minister's speech was full of ___ language that avoided any real commitment.","o":["evasive","persuasive","abrasive","cohesive"],"a":0},{"l":"C1","q":"His ___ remarks offended several people at the meeting.","o":["tactful","tactless","tactical","tangible"],"a":1}];

const title = (list, v) => list.find((x) => x.value === v)?.title || "";
const STEPS = ["goal", "level", "skill", "topics", "rhythm", "plan"];
const LABELS = ["Maqsad", "Daraja", "Fokus", "Mavzular", "Ritm", "Reja"];

/* ---------- Reja quruvchi ---------- */
function weeklyFocus(days, skill) {
  const slots = { 2: [0, 3], 3: [0, 2, 4], 5: [0, 1, 2, 3, 4], 7: [0, 1, 2, 3, 4, 5, 6] }[days] || [0, 2, 4];
  const focus = title(SKILLS, skill) || "Gapirish";
  const cycle = [focus, "So‘zlar", focus, "Takror", focus, "Duel", "Takror"];
  const out = Array(7).fill("");
  slots.forEach((d, i) => (out[d] = cycle[i]));
  return out;
}
function buildLesson(p, s) {
  const total = Number(p.daily?.value) || 10;
  const warm = Math.max(1, Math.round(total * 0.2));
  const review = Math.max(1, Math.round(total * 0.2));
  const focus = s.skill || "speaking";
  const tip = BLOCKERS[focus]?.find((x) => x[0] === s.challenge)?.[2] || "";
  const topic = title(TOPICS, p.interests?.values?.[0]) || "kundalik hayot";
  const context =
    { work: "ish suhbatidan", travel: "sayohatdan", movies: "film yoki qo‘shiqdan", ielts: "imtihon topshirig‘idan", general: "kundalik suhbatdan" }[p.goal?.value] || "kundalik suhbatdan";
  const lv = p.level?.value;
  const adv = ["B2", "C1", "C2"].includes(lv), mid = lv === "B1";
  const task = {
    speaking: adv ? "Ikki fikrni solishtirib, har biriga dalil keltiring." : mid ? "Bir daqiqa gapiring va fikringizga misol keltiring." : "Uchta sodda gapni ovoz chiqarib ayting.",
    listening: "Qisqa audio tinglang. " + (adv ? "Ohang va yashirin fikrni izohlang." : mid ? "Asosiy fikr va ikki tafsilotni ayting." : "Tanish uchta so‘zni yozib oling."),
    reading: "Qisqa parcha o‘qing. " + (adv ? "Muallif nuqtayi nazarini matndan dalil bilan tushuntiring." : mid ? "Asosiy fikrni ikki gapda yozing." : "Tanish iboralarni ajrating."),
    writing: adv ? "Fikringizni yozib, unga qarshi bitta dalilni muhokama qiling." : mid ? "Bog‘lovchi so‘zlar bilan qisqa xatboshi yozing." : "Mavzu haqida uchta sodda gap yozing.",
  }[focus];
  return [
    [warm, "Qizdirish", topic[0].toUpperCase() + topic.slice(1) + " mavzusiga oid iboralarni tanlang."],
    [total - warm - review, "Asosiy mashq", context[0].toUpperCase() + context.slice(1) + " bir vaziyat tanlang. " + task + (tip ? " " + tip : "")],
    [review, "Mustahkamlash", "Ikkita foydali iborani esdan qaytaring va bittasini yangi gapda ishlating."],
  ];
}

const HeadRef = createContext(null);

/* ---------- Asosiy ilova ---------- */
function App() {
  const [profile, setProfile] = useState(() => {
    const p = read("wd_profile_v3", {});
    p.studyPlan ??= {};
    return p;
  });
  const s = profile.studyPlan;
  const [step, setStep] = useState(() =>
    Math.max(0, Math.min(STEPS.length - 1, Number(read("wd_onb_plan_step", 0)) || 0)),
  );
  const [dir, setDir] = useState(1);
  const [checking, setChecking] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const head = useRef(null);
  const advanceTimer = useRef(0);

  const update = useCallback((fn) => {
    setProfile((prev) => {
      const next = { ...prev, studyPlan: { ...prev.studyPlan } };
      fn(next, next.studyPlan);
      write("wd_profile_v3", next);
      return next;
    });
    setNotice("");
  }, []);

  useEffect(() => write("wd_onb_plan_step", step), [step]);
  useEffect(() => {
    if (!head.current) return;
    head.current.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }, [step]);

  const valid = [
    !!profile.goal?.value && (profile.goal.value !== "ielts" || !!s.exam),
    !!profile.level?.value || !!s.unknown,
    !!s.skill,
    true,
    !!profile.daily?.value && !!s.days,
    true,
  ];
  const answered = [
    !!profile.goal?.value,
    !!profile.level?.value || !!s.unknown,
    !!s.skill,
    !!profile.interests?.values?.length,
    !!profile.daily?.value && !!s.days,
  ].filter(Boolean).length;

  const go = (n) => {
    clearTimeout(advanceTimer.current);
    setDir(n > step ? 1 : -1);
    setChecking(false);
    setStep(Math.max(0, Math.min(STEPS.length - 1, n)));
  };
  /* Avtomatik o'tish: faqat birinchi marta javob berilganda (tahrirlashda emas). */
  const autoNext = (wasEmpty) => {
    if (!wasEmpty) return;
    clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => go(step + 1), reduced ? 120 : 420);
  };
  const next = () => {
    if (!valid[step]) {
      setNotice(
        step === 0 && profile.goal?.value === "ielts"
          ? "Qaysi imtihonga tayyorlanayotganingizni tanlang — “Hali tanlamadim” ham bo‘ladi."
          : "Davom etish uchun bitta javobni tanlang.",
      );
      return;
    }
    if (step < STEPS.length - 1) go(step + 1);
    else finish();
  };
  const quick = () => {
    update((p, st) => {
      p.goal ??= { value: "general", label: title(GOALS, "general") };
      st.skill ??= "speaking";
      p.daily ??= { value: 10 };
      st.days ??= 3;
      if (!p.level?.value) {
        st.unknown = true;
        p.level = { value: "", desc: "Hali bilmayman" };
      }
    });
    go(STEPS.length - 1);
  };

  /* Klaviatura: Enter — davom, Alt+← — ortga. Raqamlar ChoiceList ichida. */
  const keyRef = useRef(null);
  keyRef.current = (e) => {
    if (busy || checking) return;
    const tag = e.target.tagName;
    if (e.key === "Enter" && tag !== "BUTTON" && tag !== "SUMMARY") {
      e.preventDefault();
      next();
    } else if (e.altKey && e.key === "ArrowLeft" && step > 0) go(step - 1);
    else if (/^[1-9]$/.test(e.key) && tag !== "INPUT" && !e.metaKey && !e.ctrlKey) {
      const btn = document.querySelectorAll(".stage .choices")[0]?.children[Number(e.key) - 1];
      if (btn) {
        e.preventDefault();
        btn.click();
        btn.focus();
      }
    }
  };
  useEffect(() => {
    const h = (e) => keyRef.current(e);
    addEventListener("keydown", h);
    return () => removeEventListener("keydown", h);
  }, []);

  async function finish() {
    if (busy) return;
    setBusy(true);
    setNotice("Rejangiz saqlanmoqda…");
    const final = { ...profile, studyPlan: { ...s, firstLesson: buildLesson(profile, s).map(([m, , t]) => [m, t]) } };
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
      setNotice("Internet bilan muammo bo‘ldi. Javoblaringiz shu qurilmada saqlandi — qayta urinib ko‘ring.");
      setBusy(false);
    }
  }

  /* ---------- Reja chiptasi uchun qatorlar ---------- */
  const deadline = DEADLINES.find((d) => d.value === s.deadline);
  const weekly = (Number(profile.daily?.value) || 0) * (Number(s.days) || 0);
  const rows = [
    { label: "Maqsad", value: [title(GOALS, profile.goal?.value), profile.goal?.value === "ielts" && s.exam && s.exam !== "later" ? title(EXAMS, s.exam) : ""].filter(Boolean).join(" · ") },
    { label: "Daraja", value: s.unknown ? "Aniqlanadi" : profile.level?.value ? profile.level.value + (s.placed ? " · tekshirildi" : "") : "" },
    { label: "Fokus", value: title(SKILLS, s.skill) },
    { label: "Mavzular", value: (profile.interests?.values || []).map((v) => title(TOPICS, v)).join(", ") },
    { label: "Ritm", value: weekly ? `${profile.daily.value} daq × ${s.days} kun` : "" },
  ];
  const name = profile.name?.firstName?.trim();
  const ticketTitle = name ? name + "ning rejasi" : "Shaxsiy reja";

  /* ---------- Bosqichlar ---------- */
  const screens = {
    goal: () => html`
      <${Head} n=${1} title="Ingliz tili sizga nima uchun kerak?" sub="Javobingizga qarab mashqlar qaysi vaziyatdan olinishini tanlaymiz." />
      <${ChoiceList} label="Asosiy maqsad" items=${GOALS} value=${profile.goal?.value} columns=${1}
        onChange=${(v) => {
          const wasEmpty = !profile.goal?.value;
          update((p) => (p.goal = { value: v, label: title(GOALS, v) }));
          if (v !== "ielts") autoNext(wasEmpty);
        }} />
      ${profile.goal?.value === "ielts" && html`<div class="follow">
        <h3>Qaysi imtihon?</h3>
        <${Chips} label="Imtihon" items=${EXAMS} value=${s.exam ? [s.exam] : []} max=${1}
          onChange=${(v) => update((p, st) => (st.exam = v[v.length - 1] || undefined))} />
        <h3>Imtihon qachon? <span class="opt-tag">ixtiyoriy</span></h3>
        <${Chips} label="Muddat" items=${DEADLINES} value=${s.deadline ? [s.deadline] : []} max=${1}
          onChange=${(v) => update((p, st) => (st.deadline = v[v.length - 1] || undefined))} />
      </div>`}
      <${Why}>Imtihonga tayyorlanayotgan odamga vaqtli topshiriqlar, sayohatchiga esa jonli vaziyatlar kerak. Maqsadni bilsak, birinchi kundanoq keraksiz mashqlarni chiqarib tashlaymiz.<//>
    `,
    level: () => checking
      ? html`<${Head} n=${2} title="Keling, birga aniqlaymiz" sub="6 ta qisqa savol. Har javobga qarab keyingisi osonroq yoki qiyinroq bo‘ladi." />
        <${QuickCheck} bank=${BANK} onCancel=${() => setChecking(false)}
          onDone=${(r) => {
            update((p, st) => {
              st.unknown = false;
              st.placed = r;
              p.level = { value: r.level, desc: LEVEL_DESC[r.level] };
            });
            setChecking(false);
          }} />`
      : html`
      <${Head} n=${2} title="Hozir ingliz tilida nima qila olasiz?" sub="O‘zingizga eng yaqin ta’rifni tanlang. Keyin istalgan payt o‘zgartirasiz." />
      ${s.placed && html`<div class="result" role="status">
        <${Drop} value=${s.placed.score / s.placed.total} size=${44} label="Tekshiruv natijasi" />
        <div class="result-text"><b>Taxminiy darajangiz: ${s.placed.level}</b><span>${s.placed.score} / ${s.placed.total} to‘g‘ri javob. Mos kelmasa, quyidan boshqasini tanlang.</span></div>
        <button type="button" class="link" onClick=${() => setChecking(true)}>Qayta</button>
      </div>`}
      <${ChoiceList} label="Daraja" items=${LEVELS} value=${s.unknown ? "" : profile.level?.value} columns=${2}
        onChange=${(v) => {
          const wasEmpty = !profile.level?.value && !s.unknown;
          update((p, st) => {
            st.unknown = false;
            if (st.placed && st.placed.level !== v) delete st.placed;
            p.level = { value: v, desc: LEVEL_DESC[v] };
          });
          autoNext(wasEmpty);
        }} />
      <div class="alt-row">
        <button type="button" class="ghost" onClick=${() => setChecking(true)}>
          <${Icon} name="bolt" size=${18} /> Bilmayman — 1 daqiqada tekshiraylik
        </button>
        <button type="button" class=${"link" + (s.unknown ? " active" : "")}
          onClick=${() => { update((p, st) => { st.unknown = true; delete st.placed; p.level = { value: "", desc: "Hali bilmayman" }; }); }}>
          ${s.unknown ? "✓ Keyinroq aniqlaymiz" : "Keyinroq aniqlaymiz"}
        </button>
      </div>
      <${Why}>Juda oson mashq zeriktiradi, juda qiyini esa ruhni tushiradi. Daraja — birinchi darsning qiyinligi uchun boshlang‘ich nuqta, xolos.<//>
    `,
    skill: () => html`
      <${Head} n=${3} title="Birinchi navbatda nimani kuchaytiramiz?" sub="Bitta ko‘nikmani tanlang — birinchi dars aynan shunga qurilsin." />
      <${ChoiceList} label="Ko‘nikma" items=${SKILLS} value=${s.skill} columns=${2}
        onChange=${(v) => update((p, st) => { st.skill = v; delete st.challenge; })} />
      ${s.skill && html`<div class="follow">
        <h3>Unda eng qiyini nima? <span class="opt-tag">ixtiyoriy</span></h3>
        <${Chips} label="Qiyinchilik" items=${BLOCKERS[s.skill].map(([value, t]) => ({ value, title: t }))}
          value=${s.challenge ? [s.challenge] : []} max=${1}
          onChange=${(v) => update((p, st) => (st.challenge = v[v.length - 1] || undefined))} />
        ${s.challenge && html`<p class="tip"><${Icon} name="spark" size=${16} /> ${BLOCKERS[s.skill].find((x) => x[0] === s.challenge)?.[2]}</p>`}
      </div>`}
    `,
    topics: () => html`
      <${Head} n=${4} title="Nima haqida gaplashish qiziq?" sub="3 tagacha mavzu tanlang — misollar va so‘zlar shulardan olinadi." />
      <${Chips} label="Qiziqishlar" items=${TOPICS} max=${3} value=${profile.interests?.values || []}
        onChange=${(v) => update((p) => (p.interests = { values: v }))} />
      <p class="counter-line">${(profile.interests?.values || []).length} / 3 tanlandi${!(profile.interests?.values || []).length ? " · o‘tkazib yuborsangiz ham bo‘ladi" : ""}</p>
    `,
    rhythm: () => {
      const need = deadline?.min || 0;
      const short = need && weekly && weekly < need;
      return html`
      <${Head} n=${5} title="Qanday ritmda o‘qiymiz?" sub="Real ritm tanlang — kichik, lekin muntazam qadam kuchliroq." />
      <h3 class="lbl">Bir mashg‘ulot</h3>
      <${Segmented} label="Bir mashg‘ulot, daqiqa" unit="daqiqa" items=${[5, 10, 20, 30]} value=${profile.daily?.value}
        onChange=${(v) => update((p) => (p.daily = { value: v }))} />
      <h3 class="lbl">Haftada</h3>
      <${Segmented} label="Haftada, kun" unit="kun" items=${[2, 3, 5, 7]} value=${s.days}
        onChange=${(v) => update((p, st) => (st.days = v))} />
      ${weekly > 0 && html`<div class=${"meter" + (short ? " warn" : "")}>
        <div class="meter-top"><b>${weekly} daqiqa</b><span>haftasiga</span></div>
        ${need ? html`<div class="meter-bar"><i style=${{ width: Math.min(100, (weekly / need) * 100) + "%" }}></i></div>` : ""}
        <p>${short
          ? html`Imtihon ${deadline.title.toLowerCase()} bo‘lsa, haftasiga kamida ${need} daqiqa tavsiya qilamiz.
              <button type="button" class="link" onClick=${() => update((p, st) => { p.daily = { value: need >= 150 ? 30 : 20 }; st.days = 5; })}>Shunga moslash</button>`
          : need
            ? "Imtihon muddatiga yetarli ritm. Zo‘r!"
            : weekly >= 60 ? "Yaxshi ritm — bir oyda sezilarli o‘zgarish ko‘rasiz." : "Boshlash uchun ajoyib. Keyin istalgan payt oshirasiz."}</p>
      </div>`}
      <h3 class="lbl">Eslatmalar <span class="opt-tag">ixtiyoriy</span></h3>
      <${Chips} label="Eslatmalar" items=${NOTES} value=${profile.notify?.values || []}
        onChange=${(v) => update((p) => (p.notify = { values: v }))} />
    `;
    },
    plan: () => {
      const lesson = buildLesson(profile, s);
      const total = lesson.reduce((a, x) => a + x[0], 0);
      return html`
      <${Head} n=${6} title=${name ? name + ", rejangiz tayyor" : "Rejangiz tayyor"} sub="Birinchi dars javoblaringiz asosida tuzildi. Uni ilovada istalgan payt o‘zgartirasiz." />
      <label class="name-field">
        <span>Sizga qanday murojaat qilaylik? <span class="opt-tag">ixtiyoriy</span></span>
        <input type="text" maxlength="30" autocomplete="given-name" placeholder="Ism yoki taxallus"
          value=${profile.name?.firstName || ""}
          onInput=${(e) => update((p) => (p.name = { ...(p.name || {}), firstName: e.target.value }))} />
      </label>
      <section class="lesson-card">
        <div class="lc-head"><span class="eyebrow">Birinchi dars</span><span class="pill"><${Icon} name="clock" size=${15} /> ${total} daqiqa</span></div>
        <${Timeline} steps=${lesson} />
      </section>
      <section class="week-card">
        <div class="lc-head"><span class="eyebrow">Birinchi hafta</span><span class="pill">${weekly || 0} daq / hafta</span></div>
        <${WeekStrip} focus=${weeklyFocus(s.days, s.skill)} />
      </section>
      <div class="edit-row">
        ${LABELS.slice(0, 5).map((l, i) => html`<button type="button" class="chip small" onClick=${() => go(i)}>${l} ✎</button>`)}
      </div>
    `;
    },
  };

  const key = STEPS[step];
  const last = step === STEPS.length - 1;
  const progress = last ? 1 : answered / 5;

  return html`
    <header class="top">
      <a class="brand" href="index.html" aria-label="WordDrop bosh sahifa"><img src="favicon.png" alt="" /><span>Word<em>Drop</em></span></a>
      <div class="top-mid" aria-hidden="true">
        ${LABELS.map((l, i) => html`<span class=${"dot" + (i === step ? " now" : i < step ? " done" : "")}></span>`)}
      </div>
      ${!last && html`<button type="button" class="quick" onClick=${quick}><${Icon} name="bolt" size=${16} /> Tezkor reja</button>`}
    </header>
    <div class="shell">
      <main class="stage">
        <div class="meta">
          <span class="eyebrow">${step + 1} / ${STEPS.length} · ${LABELS[step]}</span>
          <span class="eta">${last ? "Tayyor" : `≈ ${Math.max(10, (STEPS.length - 1 - step) * 10)} soniya qoldi`}</span>
        </div>
        <div class="mobile-drop"><${Drop} value=${progress} size=${34} /></div>
        <div class=${"screen " + (dir > 0 ? "in-right" : "in-left")} key=${key + (checking ? "-qc" : "")}>
          <${HeadRef.Provider} value=${head}>${screens[key]()}<//>
        </div>
        <div class="notice" role="status" aria-live="polite">${notice}</div>
        ${!checking && html`<nav class="bar">
          ${step > 0 ? html`<button type="button" class="btn ghost" onClick=${() => go(step - 1)} disabled=${busy}><${Icon} name="back" size=${18} /><span class="btn-txt">Ortga</span></button>` : html`<span class="hint-keys">Raqam tugmalari bilan tanlang, Enter — davom</span>`}
          <button type="button" class=${"btn primary" + (valid[step] ? "" : " soft")} onClick=${next} disabled=${busy}>
            ${last ? (busy ? "Saqlanmoqda…" : "Rejani saqlash va boshlash") : step === 3 && !(profile.interests?.values || []).length ? "O‘tkazib yuborish" : "Davom etish"}
            <${Icon} name="arrow" size=${18} />
          </button>
        </nav>`}
      </main>
      <${PlanTicket} rows=${rows} progress=${progress} title=${ticketTitle} />
    </div>
    <footer class="foot">Ro‘yxatdan o‘tish shart emas · Javoblar avtomatik saqlanadi</footer>
  `;
}

/* Sarlavha: fokus shu yerga tushadi (ekran o'quvchilar uchun ham). */
function Head({ title, sub }) {
  const ref = useContext(HeadRef);
  return html`<div class="q-head">
    <h1 tabindex="-1" ref=${ref}>${title}</h1>
    ${sub && html`<p class="sub">${sub}</p>`}
  </div>`;
}

render(html`<${App} />`, document.getElementById("root"));
