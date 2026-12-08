/* sat-core — SAT ko'nikmalar xaritasi, ball prognozi, R&W savollari va xato tahlili (SATScholar va WordDrop uchun umumiy).
   window.SATSkill = { SECTIONS, SKILLS, skill(id), mastery(log), predict(log), recommend(log, n), rwItem(content, skillId), rwPool(content, skillId), rwDiagnose(item, choice) }
   log — [{ k: ko'nikma id, c: 1|0, t: vaqt (ms) }] — vaqt bo'yicha tartiblangan javoblar. */
(function () {
  'use strict';
  /* ───────── taksonomiya (rasmiy Digital SAT domenlari va ulushlari) ───────── */
  const SECTIONS = [
    { id: 'm', t: 'Math', domains: [
      { id: 'alg', t: 'Algebra', w: 0.35, skills: [
        ['lin1', "Bir noma'lumli chiziqli tenglamalar", 'Linear equations in one variable', 3],
        ['word', "Chiziqli masalalar (so'zli)", 'Linear equations in context', 2],
        ['twopt', 'Ikki o\'zgaruvchili chiziqli tenglamalar', 'Linear equations in two variables', 2],
        ['slope', 'Chiziqli funksiyalar', 'Linear functions', 2],
        ['sys', 'Chiziqli tenglamalar sistemasi', 'Systems of linear equations', 2],
        ['ineq', 'Chiziqli tengsizliklar', 'Linear inequalities', 2],
        ['expr', "O'zgaruvchilar va ifodalar", 'Expressions (foundation)', 1],
        ['ops', 'Amallar tartibi', 'Order of operations (foundation)', 0.5],
        ['neg', 'Manfiy sonlar', 'Negative numbers (foundation)', 0.5],
        ['col', 'Yozma hisoblash', 'Written arithmetic (foundation)', 0.5]] },
      { id: 'adv', t: 'Advanced Math', w: 0.35, skills: [
        ['factor', "Teng kuchli ifodalar", 'Equivalent expressions', 3],
        ['quad', 'Nochiziqli tenglamalar', 'Nonlinear equations', 3],
        ['func', 'Nochiziqli funksiyalar', 'Nonlinear functions', 3],
        ['expo', "Ko'rsatkichli o'sish va kamayish", 'Exponential functions', 2],
        ['rules', 'Daraja qoidalari', 'Exponent rules', 2],
        ['pow', 'Darajalar va ildizlar', 'Powers and roots (foundation)', 1],
        ['frac', 'Kasrlar', 'Fractions (foundation)', 1]] },
      { id: 'psda', t: "Muammo yechish va ma'lumotlar tahlili", en: 'Problem-Solving & Data Analysis', w: 0.15, skills: [
        ['ratio', 'Nisbat, proporsiya, birliklar', 'Ratios, rates, proportions, units', 3],
        ['pchg', 'Foizlar', 'Percentages', 3],
        ['stats', "Statistika: o'rtacha, mediana, oraliq", 'One-variable data', 2],
        ['data', "Grafik va diagramma o'qish", 'Two-variable data', 2],
        ['prob', 'Ehtimollik', 'Probability', 2],
        ['pct', "O'nli kasr va foiz", 'Decimals and percents (foundation)', 1]] },
      { id: 'geo', t: 'Geometriya va trigonometriya', w: 0.15, skills: [
        ['area', 'Yuza va hajm', 'Area and volume', 3],
        ['pyth', 'Pifagor teoremasi', 'Right triangles', 3],
        ['ang', 'Burchaklar va chiziqlar', 'Lines, angles, triangles', 2],
        ['circle', 'Aylana', 'Circles', 2],
        ['trig', 'Trigonometriya', 'Right triangle trigonometry', 2]] }] },
    { id: 'rw', t: 'Reading and Writing', domains: [
      { id: 'craft', t: "Matn tuzilishi va so'z boyligi", en: 'Craft and Structure', w: 0.28, skills: [
        ['words', "So'zning kontekstdagi ma'nosi", 'Words in context', 3], ['purpose', 'Matn tuzilishi va maqsadi', 'Text structure and purpose', 2], ['cross', 'Ikki matnni solishtirish', 'Cross-text connections', 1]] },
      { id: 'info', t: "Ma'lumot va g'oyalar", en: 'Information and Ideas', w: 0.26, skills: [
        ['central', "Asosiy g'oya va tafsilotlar", 'Central ideas and details', 3], ['infer', 'Mantiqiy xulosa', 'Inferences', 3], ['evidence', 'Dalil tanlash: matn', 'Command of evidence: textual', 3], ['quant', 'Dalil tanlash: jadval va grafik', 'Command of evidence: quantitative', 2]] },
      { id: 'expr', t: "G'oyalarni ifodalash", en: 'Expression of Ideas', w: 0.20, skills: [
        ['transitions', "Bog'lovchi so'zlar", 'Transitions', 3], ['synth', "Qaydlardan gap tuzish", 'Rhetorical synthesis', 3]] },
      { id: 'conv', t: 'Standart ingliz tili qoidalari', en: 'Standard English Conventions', w: 0.26, skills: [
        ['boundaries', 'Gap chegaralari', 'Boundaries', 3], ['semicolon', 'Nuqtali vergul', 'Boundaries', 2], ['colon', 'Ikki nuqta', 'Boundaries', 2],
        ['nonessential', "Qo'shimcha ma'lumot belgilari", 'Boundaries', 2], ['nocomma', 'Keraksiz vergul', 'Boundaries', 2],
        ['agreement', 'Ega va kesim mosligi', 'Form, Structure, and Sense', 3], ['pronoun', 'Olmoshlar', 'Form, Structure, and Sense', 2],
        ['possessive', 'Egalik va apostrof', 'Form, Structure, and Sense', 2], ['tense', "Zamon va fe'l shakli", 'Form, Structure, and Sense', 2],
        ['modifier', 'Aniqlovchi qism', 'Form, Structure, and Sense', 2], ['parallel', 'Parallel tuzilma', 'Form, Structure, and Sense', 2]] }] },
  ];
  const SKILLS = {};
  SECTIONS.forEach((s) => s.domains.forEach((d) => d.skills.forEach(([id, t, en, w]) => (SKILLS[id] = { id, t, en, w, dom: d.id, domT: d.t, sec: s.id }))));
  const skill = (id) => SKILLS[id] || null;

  /* ───────── o'zlashtirish: unutish bilan Beta baho ─────────
     Har yangi javobda eski dalillar 0.92 ga ko'paytiriladi — oxirgi javoblar ko'proq og'irlik oladi. */
  const PRIOR_C = 0.35, PRIOR_N = 1.2, DECAY = 0.92;
  function mastery(log) {
    const st = {};
    (log || []).forEach((e) => {
      const s = (st[e.k] ||= { n: 0, c: 0, raw: 0, ok: 0, last: 0 });
      s.n = s.n * DECAY + 1; s.c = s.c * DECAY + (e.c ? 1 : 0); s.raw++; s.ok += e.c ? 1 : 0; s.last = Math.max(s.last, e.t || 0);
    });
    const out = {};
    Object.keys(SKILLS).forEach((id) => { const s = st[id] || { n: 0, c: 0, raw: 0, ok: 0, last: 0 }; out[id] = { m: (s.c + PRIOR_C) / (s.n + PRIOR_N), conf: Math.min(1, s.n / 8), n: s.raw, ok: s.ok, last: s.last }; });
    return out;
  }
  // Bo'lim to'g'ri javob ulushi → 200–800 shkala (rasmiy shkala jadvallariga yaqin, taxminiy egri).
  const CURVE = [[0, 200], [0.15, 300], [0.3, 390], [0.45, 470], [0.55, 520], [0.65, 570], [0.75, 630], [0.85, 690], [0.92, 740], [0.97, 780], [1, 800]];
  function scale(a) {
    a = Math.max(0, Math.min(1, a));
    for (let i = 1; i < CURVE.length; i++) if (a <= CURVE[i][0]) { const [x0, y0] = CURVE[i - 1], [x1, y1] = CURVE[i]; return y0 + (y1 - y0) * (a - x0) / (x1 - x0); }
    return 800;
  }
  const r10 = (v) => Math.round(v / 10) * 10;
  // Bizning mashqlar rasmiy savollardan biroz osonroq: aniqlikni 0.96 ga tuzatamiz.
  const CAL = 0.96;
  function predict(log) {
    const M = mastery(log), res = { sections: {}, total: null };
    SECTIONS.forEach((sec) => {
      let A = 0, W = 0, ev = 0; const doms = [];
      sec.domains.forEach((d) => {
        const sk = d.skills.map(([id]) => M[id]);
        const sw = d.skills.reduce((a, s) => a + s[3], 0);
        const seen = sk.reduce((a, s) => a + s.n, 0);
        const m = sw ? d.skills.reduce((a, s, i) => a + s[3] * sk[i].m, 0) / sw : null;
        const conf = sw ? d.skills.reduce((a, s, i) => a + s[3] * sk[i].conf, 0) / sw : 0;
        doms.push({ id: d.id, t: d.t, en: d.en || d.t, w: d.w, m, conf, n: seen, empty: !sw });
        ev += seen;
      });
      const known = doms.filter((d) => !d.empty);
      const avgKnown = known.reduce((a, d) => a + d.w * d.m, 0) / Math.max(1e-9, known.reduce((a, d) => a + d.w, 0));
      doms.forEach((d) => { A += d.w * (d.empty ? avgKnown : d.m); W += d.w; });
      const acc = (A / W) * CAL, score = scale(acc);
      const conf = known.reduce((a, d) => a + d.w * d.conf, 0) / W;
      const half = 30 + 170 * (1 - conf);
      res.sections[sec.id] = { id: sec.id, t: sec.t, acc, score: r10(score), lo: r10(Math.max(200, score - half)), hi: r10(Math.min(800, score + half)), conf, n: ev, domains: doms };
    });
    const m = res.sections.m, rw = res.sections.rw, half = Math.sqrt(((m.hi - m.lo) / 2) ** 2 + ((rw.hi - rw.lo) / 2) ** 2);
    res.total = { score: m.score + rw.score, lo: r10(Math.max(400, m.score + rw.score - half)), hi: r10(Math.min(1600, m.score + rw.score + half)), conf: (m.conf + rw.conf) / 2, n: m.n + rw.n };
    res.mastery = M;
    return res;
  }
  // Qaysi ko'nikma eng ko'p ball beradi: domen ulushi × ko'nikma ulushi × (maqsad − hozirgi o'zlashtirish) × shkala qiyaligi.
  function recommend(log, n) {
    const M = mastery(log), out = [];
    SECTIONS.forEach((sec) => sec.domains.forEach((d) => {
      const sw = d.skills.reduce((a, s) => a + s[3], 0);
      d.skills.forEach(([id, t, en, w]) => {
        const m = M[id].m, gap = Math.max(0, 0.92 - m);
        const pts = Math.round(600 * d.w * (w / sw) * gap * CAL);
        if (pts >= 3) out.push({ id, t, en, sec: sec.id, dom: d.t, m, n: M[id].n, pts, why: M[id].n === 0 ? "Hali ishlanmagan — bu ko'nikmadan imtihonda savollar albatta chiqadi." : m < 0.5 ? "Ko'p xato: asosiy qoidadan qayta boshlash kerak." : "Yaxshi, lekin barqaror emas: yana bir necha mashq ballni mustahkamlaydi." });
      });
    }));
    return out.sort((a, b) => b.pts - a.pts).slice(0, n || 3);
  }

  /* ───────── Reading & Writing savollari ───────── */
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const DOUBLE = { omit: 'omitted', deter: 'deterred', infer: 'inferred' };
  const allWords = (W) => W.sets.flatMap((s) => s.w.map(([w, pos, ipa, uz, def, ex, d]) => ({ w, pos, ipa, uz, def, ex, d })));
  function wordItem(W, x) {
    const all = allWords(W);
    const d = (x.d || []).map((w) => all.find((y) => y.w === w)).filter(Boolean);
    const ds = d.length === 3 ? d : shuffle(all.filter((y) => y.w !== x.w && y.pos === x.pos)).slice(0, 3);
    const re = new RegExp(`\\b${reEsc(x.w)}\\w*`, 'i'), m = x.ex.match(re), used = m ? m[0] : x.w;
    const form = (base) => {
      let suf = used.slice(x.w.length).toLowerCase(); if (!suf) return base;
      if (suf === x.w.slice(-1) + 'ed') suf = 'ed';
      if ((suf === 'ed' || suf === 'd') && DOUBLE[base]) return DOUBLE[base];
      if (suf === 's' || suf === 'es') return /(s|x|z|ch|sh)$/.test(base) ? base + 'es' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ies' : base + 's';
      if (suf === 'd' || suf === 'ed' || suf === 'ied') return /e$/.test(base) ? base + 'd' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ied' : base + 'ed';
      if (suf === 'ing') return /e$/.test(base) && !/ee$/.test(base) ? base.slice(0, -1) + 'ing' : base + 'ing';
      return base + suf;
    };
    const cap = (t) => (/^[A-Z]/.test(used) ? t.charAt(0).toUpperCase() + t.slice(1) : t);
    const opts = [{ t: used, x }, ...ds.map((y) => ({ t: cap(form(y.w)), x: y }))];
    const meaning = {}; opts.forEach((o) => (meaning[o.t] = { w: o.x.w, uz: o.x.uz, def: o.x.def }));
    return { sec: 'rw', skill: 'words', type: 'mc', passage: x.ex.replace(re, '______'), stem: 'Which choice completes the text with the most logical and precise word or phrase?', opts: shuffle(opts.map((o) => o.t)), ans: used, meaning,
      expl: `**${x.w}** — ${x.uz} (${x.def}). Gap mazmuni aynan shu ma'noni talab qiladi.`, id: 'w:' + x.w };
  }
  function ruleItem(R, rule, qi) {
    const q = rule.qs[qi];
    return { sec: 'rw', skill: rule.id, type: 'mc', passage: q.q, stem: rule.id === 'transitions' ? 'Which choice completes the text with the most logical transition?' : R.ask, opts: shuffle(q.o.slice()), ans: q.o[0], expl: q.why, rule: { t: rule.t, core: rule.core, traps: rule.traps || [] }, id: `r:${rule.id}:${qi}` };
  }
  function readItem(x, i) {
    const why = {}; x.o.slice(1).forEach((o, k) => (why[o] = x.w[k]));
    return { sec: 'rw', skill: x.skill, type: 'mc', passage: x.passage, table: x.table || null, stem: x.stem, opts: shuffle(x.o.slice()), ans: x.o[0], expl: x.why, whyOpt: why, id: `q:${x.skill}:${i}` };
  }
  // Ko'nikma bo'yicha barcha R&W savollari (aralash: skillId bo'sh).
  function rwPool(content, skillId) {
    const out = [];
    if (!skillId || skillId === 'words') content.words.sets.forEach((s) => s.w.forEach((row) => out.push(() => wordItem(content.words, { w: row[0], pos: row[1], ipa: row[2], uz: row[3], def: row[4], ex: row[5], d: row[6] }))));
    content.rules.rules.forEach((r) => { if (!skillId || skillId === r.id) r.qs.forEach((_, i) => out.push(() => ruleItem(content.rules, r, i))); });
    if (content.reading) content.reading.items.forEach((x, i) => { if (!skillId || skillId === x.skill) out.push(() => readItem(x, i)); });
    return out;
  }
  function rwItem(content, skillId) { const p = rwPool(content, skillId); return p.length ? p[Math.floor(Math.random() * p.length)]() : null; }

  // R&W xato tahlili: tinish belgilari farqi va qoida turiga qarab aniq sabab.
  const marks = (s) => ({ comma: (s.match(/,/g) || []).length, semi: /;/.test(s), colon: /:/.test(s), dot: /\.\s|\.$/.test(s), dash: /—/.test(s), apos: /['’]/.test(s) });
  const words = (s) => s.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean).join(' ');
  function rwDiagnose(it, choice) {
    if (choice === it.ans) return null;
    if (it.whyOpt && it.whyOpt[choice]) {
      const k = { central: "Asosiy g'oya emas", infer: "Matndan kelib chiqmaydi", evidence: "Da'voni tasdiqlamaydi", purpose: "Vazifa noto'g'ri aniqlandi" }[it.skill] || 'Tuzoq';
      return { trap: k, why: it.whyOpt[choice] };
    }
    if (it.skill === 'words') {
      const m = it.meaning && it.meaning[choice];
      return { trap: "So'z ma'nosi", why: m ? `**${m.w}** — ${m.uz} (${m.def}). Bu ma'no gapdagi fikrga mos kelmaydi: gapdagi kalit so'zlarga (sabab, natija, zidlik) qarab ma'noni oldindan taxmin qiling, keyin variantlarga o'ting.` : "Bu so'zning ma'nosi gapdagi fikrga mos kelmaydi." };
    }
    const a = marks(it.ans), c = marks(choice), sameWords = words(it.ans) === words(choice);
    if (it.skill === 'transitions') return { trap: "Mantiqiy bog'lanish", why: "Bog'lovchi ikki gap orasidagi munosabatni ko'rsatadi: zidlik (however), natija (therefore), qo'shimcha (moreover), misol (for example). Avval ikki gapni bog'lovchisiz o'qib, ular qanday bog'langanini aniqlang." };
    if (sameWords) {
      if ((a.semi || a.dot) && !c.semi && !c.dot && c.comma > 0 && !/\b(and|but|or|so|yet|for|nor)\b/i.test(choice)) return { trap: 'Comma splice', why: "Ikki mustaqil gap faqat vergul bilan ulanmaydi. Nuqta, nuqtali vergul yoki vergul + and/but/so kerak." };
      if ((a.semi || a.dot || a.comma) && !c.comma && !c.semi && !c.dot && !c.colon && !c.dash) return { trap: 'Run-on / belgi tushib qoldi', why: a.semi || a.dot ? "Ikki mustaqil gap hech qanday belgisiz qo'shilib ketdi (run-on)." : "Bu yerda vergul kerak: kirish qismi yoki ergash gap asosiy gapdan ajratiladi." };
      if (c.semi && !a.semi) return { trap: "Nuqtali vergul o'rinsiz", why: "Nuqtali vergul faqat ikki to'liq (mustaqil) gap orasida keladi. Bir tomoni to'liq gap emas." };
      if (c.colon && !a.colon) return { trap: "Ikki nuqta o'rinsiz", why: "Ikki nuqtadan oldin to'liq gap turishi kerak, undan keyin esa tushuntirish yoki ro'yxat keladi." };
      if (c.comma > a.comma) return { trap: 'Keraksiz vergul', why: "Ega va kesim, fe'l va to'ldiruvchi, yoki ro'yxat oldidan vergul qo'yilmaydi. Har vergul uchun aniq sabab bo'lishi kerak." };
      if (c.comma < a.comma && it.skill === 'nonessential') return { trap: 'Juft belgi', why: "Qo'shimcha ma'lumot ikki tomondan bir xil belgi bilan ajratiladi: ikkita vergul, ikkita tire yoki ikki qavs." };
      if (c.dash !== a.dash) return { trap: 'Juft belgi', why: "Qo'shimcha ma'lumot ochilgan belgi bilan yopilishi kerak: tire bilan boshlansa, tire bilan tugaydi." };
    }
    const BY = {
      agreement: ['Ega va kesim', "Kesim ega bilan sonda mos emas. Haqiqiy egani toping: oraliqdagi «of the ...», «along with ...» kabi qismlar egani o'zgartirmaydi."],
      pronoun: ['Olmosh', "Olmosh o'zi almashtirgan ot bilan sonda mos emas (it — birlik, they — ko'plik). Olmosh kimni bildirayotganini toping."],
      possessive: ['Apostrof', "Egalik va ko'plik chalkashdi: student's — bitta o'quvchiniki, students' — bir nechtasiniki, students — shunchaki ko'plik. it's = it is, its — egalik."],
      tense: ['Zamon', "Fe'l zamoni matndagi boshqa fe'llar va vaqt ko'rsatkichlari (in 1902, currently, by next year) bilan mos emas."],
      modifier: ['Aniqlovchi', "Vergul oldidagi aniqlovchi qism undan keyin keladigan birinchi otga tegishli bo'ladi. Shu ot harakatni bajaruvchisi bo'lishi kerak."],
      parallel: ['Parallel tuzilma', "Ro'yxat yoki taqqoslashdagi qismlar bir xil grammatik shaklda bo'lishi kerak (to read, to write — yoki reading, writing)."],
      nocomma: ['Keraksiz vergul', "Bu yerda vergul gapni sun'iy bo'lib qo'ymoqda. Ega–kesim va kesim–to'ldiruvchi orasiga vergul qo'yilmaydi."],
    };
    if (BY[it.skill]) return { trap: BY[it.skill][0], why: BY[it.skill][1] };
    return { trap: 'Gap tuzilishi', why: "Variantni gapga qo'yib, to'liq o'qing: har qism to'liq gapmi yoki yo'qligini aniqlang — tinish belgisi shunga qarab tanlanadi." };
  }

  window.SATSkill = { SECTIONS, SKILLS, skill, mastery, predict, recommend, scale, rwItem, rwPool, rwDiagnose };
})();
