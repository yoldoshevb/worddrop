/* WordDrop — SAT tayyorgarlik (v9: .sat-banner uslubi .satx ichiga cheklandi — bosh sahifadagi SAT kartasiga yopishmasin; v8: qoralamada shakl tanish — sat/core satshape; v7: Math va kalkulyator umumiy sat-core'dan, sat/core/manifest.json): Reading & Writing + Math (noldan, 28 dars, haqiqiy matematik yozuv, qoralama daftar, to'liq grafik kalkulyator).
   O'quv yo'li (asoslar → qoidalar va so'z to'plamlari), XP va darajalar, kunlik maqsad va seriya, ketma-ketlik bonusi,
   yutuqlar, daraja aniqlash testi, xatolar daftari. Holat localStorage'da va (hisobga kirilgan bo'lsa) wd_sat_progress jadvalida.
   Kontent: sat/words.v1.json, sat/rules.v2.json; Math — satm.v3.js, kalkulyator — satcalc.v3.js, KaTeX/MathLive — vendor/ (faqat Math ochilganda yuklanadi). Hech qayerda emoji ishlatilmaydi — barcha belgilar SVG. */
(function () {
  'use strict';
  const LS = 'wd_sat_v1';
  const DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];
  const POS = { n: 'ot', v: "fe'l", adj: 'sifat', adv: 'ravish' };
  const DOUBLE = { omit: 'omitted', deter: 'deterred', infer: 'inferred' };
  const TITLES = ['Boshlovchi', 'Izlanuvchi', 'Bilimdon', 'Sinchkov', 'Tahlilchi', 'Mohir', 'Ustoz', 'Ekspert', 'Akademik', 'SAT ustasi'];
  const GOALS = [[30, 'Yengil', '10 daqiqa'], [60, "O'rta", '15 daqiqa'], [100, 'Jiddiy', '25 daqiqa'], [150, 'Shiddatli', '40 daqiqa']];
  const S = { el: null, words: null, rules: null, tab: 'path', st: null, stack: [], keys: null };

  /* ───────── ikonkalar (SVG) ───────── */
  const sv = (d, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    back: sv('<path d="M15 18l-6-6 6-6"/>', 22, 2.2), close: sv('<path d="M6 6l12 12M18 6L6 18"/>', 22, 2.2),
    spk: sv('<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>', 18),
    flame: sv('<path d="M12 22c4.4 0 7-3 7-7 0-3-1.6-5.4-3.4-7.4-.4 1.9-1.3 3.2-2.6 3.9C13.5 8 12.5 4.6 9.6 2 9.8 5.4 5 8.6 5 15c0 4 2.6 7 7 7z"/>', 18),
    bolt: sv('<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>', 18), check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 18, 2.6), x: sv('<path d="M6 6l12 12M18 6L6 18"/>', 16, 2.6),
    lock: sv('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 22),
    book: sv('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', 26),
    layers: sv('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>', 26), flag: sv('<path d="M5 22V4M5 4h11l-2 4 2 4H5"/>', 26),
    star: (f) => `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9L12 2.8z" fill="${f ? '#F5B301' : 'none'}" stroke="${f ? '#F5B301' : 'currentColor'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>', 20), note: sv('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/>', 20),
    trophy: sv('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a4 4 0 0 1-3 3.9M7 5H4v2a4 4 0 0 0 3 3.9"/>', 20),
    cards: sv('<rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>', 20), quiz: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5h.01"/>', 20),
    ctx: sv('<path d="M4 7h16M4 12h6M14 12h6M4 17h16"/>', 20), chev: sv('<path d="M9 6l6 6-6 6"/>', 20, 2.4), cloud: sv('<path d="M7 18a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18H7z"/>', 16),
    pen: sv('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>', 20),
    eraser: sv('<path d="M8 20h12"/><path d="M5.5 14.5l8-8a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 18H8l-2.5-2.5a1 1 0 0 1 0-1z"/>', 20),
    undo: sv('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>', 20),
    trash: sv('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', 20),
    calc: sv('<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/>', 20),
    func: sv('<path d="M3 20L21 4"/><path d="M3 4v16h18"/>', 26),
    eye: sv('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 18), steps: sv('<path d="M4 20h4v-4h4v-4h4V8h4"/>', 20),
  };
  const BADGES = [
    ['first', 'Birinchi qadam', 'Birinchi darsni yakunlang', 'flag'], ['basics', 'Poydevor', '"Asoslar" darsini tugating', 'layers'],
    ['diag', "O'z darajangni bil", 'Daraja aniqlash testini topshiring', 'target'], ['perfect', 'Benuqson', 'Biror darsni 100% bilan yakunlang', 'star'],
    ['combo10', "Ketma-ket o'n", "10 ta savolga ketma-ket to'g'ri javob bering", 'bolt'], ['streak3', 'Uch kunlik seriya', 'Kunlik maqsadni 3 kun ketma-ket bajaring', 'flame'],
    ['streak7', 'Bir haftalik seriya', 'Kunlik maqsadni 7 kun ketma-ket bajaring', 'flame'], ['words50', "50 ta so'z", "50 ta so'zni o'rganing", 'book'],
    ['words100', "100 ta so'z", "100 ta so'zni o'rganing", 'book'], ['words200', "Barcha so'zlar", "200 ta so'zning hammasini o'rganing", 'trophy'],
    ['rules6', 'Yarim yo\'l', '6 ta qoidani kamida 2 yulduz bilan o\'zlashtiring', 'steps'], ['rules12', 'Qoidalar ustasi', '12 ta qoidaning hammasini kamida 2 yulduz bilan o\'zlashtiring', 'trophy'],
    ['math1', 'Matematik start', 'Birinchi matematika darsini yakunlang', 'func'], ['mathu', "Bo'lim yakunlandi", "Bitta matematika bo'limining barcha darslarini yakunlang", 'layers'],
    ['mathall', 'Matematika ustasi', "28 ta matematika darsining hammasini kamida 2 yulduz bilan yakunlang", 'trophy'], ['calc', 'Kalkulyator bilan', 'Kalkulyatorda grafik chizing', 'calc'],
    ['notebook', 'Xatodan saboq', 'Xatolar daftaridan 10 ta savolni to\'g\'ri yeching', 'note'], ['level5', 'Beshinchi daraja', '5-darajaga chiqing', 'trophy'],
  ];

  /* ───────── yordamchilar ───────── */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (r, q) => r.querySelector(q), $$ = (r, q) => Array.from(r.querySelectorAll(q));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
  const today = (d) => { d = d || new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  /* x^2 → x², 2^(−3) ko'rinishlarini chiroyli ko'rsatish (faqat ko'rinish uchun) */
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '−': '⁻', '-': '⁻' };
  const sup = (t) => String(t).replace(/\^([−-]?\d+)(?![\d/.])/g, (m, d) => d.split('').map((c) => SUP[c] || c).join('')).replace(/\n/g, '<br>');
  const vib = () => { try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} };
  const sfx = (n) => { try { if (typeof SFX !== 'undefined' && SFX.play) SFX.play(n); } catch (e) {} };
  const toast = (m) => { try { if (window.showToast) window.showToast(m); } catch (e) {} };
  function blank() { return { v: 3, xp: 0, days: {}, goal: 60, w: {}, r: {}, set: {}, m: {}, badges: {}, miss: [], fixed: 0, combo: 0, diag: null, mdiag: null, upd: 0 }; }
  function load() {
    let s = {}; try { s = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) {}
    const b = blank(); const st = Object.assign(b, s);
    if (st.v !== 3) {   // v1/v2 dan ko'chirish: r[id] raqam edi, days — urinishlar soni
      const r = {}; Object.entries(st.r || {}).forEach(([k, v]) => { r[k] = typeof v === 'number' ? { best: v, stars: 0 } : v; }); st.r = r;
      const days = {}; Object.keys(st.days || {}).forEach((k) => { days[k] = 0; }); st.days = days; st.v = 3;
    }
    return st;
  }
  let saveT = null;
  function save() { S.st.upd = Date.now(); try { localStorage.setItem(LS, JSON.stringify(S.st)); } catch (e) {} clearTimeout(saveT); saveT = setTimeout(push2cloud, 1500); }

  /* ───────── bulut (hisob bilan sinxron) ───────── */
  async function client() { try { await window.__sbReady; } catch (e) {} const c = window.__sb; if (!c) return null; try { const { data } = await c.auth.getSession(); return data && data.session ? { c, uid: data.session.user.id } : null; } catch (e) { return null; } }
  async function push2cloud() { const k = await client(); if (!k) return; try { await k.c.from('wd_sat_progress').upsert({ user_id: k.uid, state: S.st, updated_at: new Date().toISOString() }); S.synced = true; } catch (e) {} }
  function merge(a, b) {   // ikki qurilma holatini yo'qotishsiz birlashtirish
    const m = blank(); m.xp = Math.max(a.xp || 0, b.xp || 0); m.goal = (a.upd || 0) >= (b.upd || 0) ? a.goal : b.goal;
    m.days = { ...b.days }; Object.entries(a.days || {}).forEach(([k, v]) => { m.days[k] = Math.max(v || 0, m.days[k] || 0); });
    m.w = { ...b.w }; Object.entries(a.w || {}).forEach(([k, v]) => { const o = m.w[k]; m.w[k] = !o || (v.b || 0) > (o.b || 0) ? v : o; });
    m.r = { ...b.r }; Object.entries(a.r || {}).forEach(([k, v]) => { const o = m.r[k] || {}; m.r[k] = { best: Math.max(v.best || 0, o.best || 0), stars: Math.max(v.stars || 0, o.stars || 0) }; });
    m.set = { ...b.set }; Object.entries(a.set || {}).forEach(([k, v]) => { m.set[k] = Math.max(v || 0, m.set[k] || 0); });
    m.m = { ...(b.m || {}) }; Object.entries(a.m || {}).forEach(([k, v]) => { const o = m.m[k] || {}; m.m[k] = { best: Math.max(v.best || 0, o.best || 0), stars: Math.max(v.stars || 0, o.stars || 0) }; }); m.mdiag = a.mdiag || b.mdiag;
    m.badges = { ...b.badges, ...a.badges }; m.miss = [...new Set([...(a.miss || []), ...(b.miss || [])])];
    m.fixed = Math.max(a.fixed || 0, b.fixed || 0); m.combo = Math.max(a.combo || 0, b.combo || 0); m.diag = a.diag || b.diag; m.upd = Math.max(a.upd || 0, b.upd || 0);
    return m;
  }
  async function pullCloud() {
    const k = await client(); if (!k) return false;
    try { const { data } = await k.c.from('wd_sat_progress').select('state').eq('user_id', k.uid).maybeSingle(); if (data && data.state) { S.st = merge(S.st, data.state); localStorage.setItem(LS, JSON.stringify(S.st)); } await push2cloud(); return true; } catch (e) { return false; }
  }

  /* ───────── XP, daraja, maqsad, seriya ───────── */
  const lvlNeed = (n) => 50 * n * (n + 1);   // n-darajadan (n+1)-ga o'tish uchun jami XP: 100, 300, 600, 1000…
  function level(xp) { let n = 1; while (xp >= lvlNeed(n)) n++; const lo = n > 1 ? lvlNeed(n - 1) : 0, hi = lvlNeed(n); return { n, title: TITLES[Math.min(n, TITLES.length) - 1], lo, hi, pct: (xp - lo) / (hi - lo) }; }
  const todayXP = () => S.st.days[today()] || 0;
  function streak() {
    const d = new Date(); let n = 0;
    if ((S.st.days[today(d)] || 0) < S.st.goal) d.setDate(d.getDate() - 1);
    while ((S.st.days[today(d)] || 0) >= S.st.goal) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function gainXP(n) {
    if (!n) return;
    const before = level(S.st.xp).n, goalBefore = todayXP() >= S.st.goal;
    S.st.xp += n; S.st.days[today()] = todayXP() + n;
    if (!goalBefore && todayXP() >= S.st.goal) S.events.push({ t: 'goal' });
    const after = level(S.st.xp).n; if (after > before) S.events.push({ t: 'level', n: after });
  }
  function award(id) { if (S.st.badges[id]) return; S.st.badges[id] = Date.now(); S.events.push({ t: 'badge', id }); }
  function checkBadges() {
    const lw = allWords().filter((x) => learned(x.w)).length, r2 = S.rules.rules.filter((r) => ((S.st.r[r.id] || {}).stars || 0) >= 2).length, sk = streak();
    if (lw >= 50) award('words50'); if (lw >= 100) award('words100'); if (lw >= 200) award('words200');
    if (r2 >= 6) award('rules6'); if (r2 >= 12) award('rules12'); if (sk >= 3) award('streak3'); if (sk >= 7) award('streak7');
    if (window.WDMath) { const Ls = window.WDMath.lessons, st2 = (id) => ((S.st.m[id] || {}).stars || 0); if (Ls.every((l) => st2(l.id) >= 2)) award('mathall'); if (window.WDMath.units.some((u) => Ls.filter((l) => l.u === u.id).every((l) => st2(l.id) >= 1))) award('mathu'); }
    if ((S.st.fixed || 0) >= 10) award('notebook'); if (level(S.st.xp).n >= 5) award('level5');
  }

  /* ───────── so'zlar ───────── */
  let WORDS = null;
  function allWords() { if (!WORDS) WORDS = S.words.sets.flatMap((set, si) => set.w.map((x) => ({ w: x[0], pos: x[1], ipa: x[2], uz: x[3], def: x[4], ex: x[5], d: x[6] || [], set: si }))); return WORDS; }
  const ws = (w) => S.st.w[w] || { b: 0, due: 0 };
  function grade(w, ok) { const s = ws(w); s.b = ok ? Math.min(5, (s.b || 0) + 1) : 1; s.due = ok ? Date.now() + GAPS[s.b] * DAY : Date.now(); S.st.w[w] = s; }
  const learned = (w) => (ws(w).b || 0) >= 3;
  const due = (w) => { const s = S.st.w[w]; return !!s && s.b > 0 && s.due <= Date.now(); };
  let voice = null;
  function say(text) {
    if (window.__wdVoice) { window.__wdVoice.speak(text); return; }
    try { if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); if (!voice) { const vs = speechSynthesis.getVoices(); voice = vs.find((v) => /en-US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null; }
      const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = 0.92; speechSynthesis.speak(u); } catch (e) {}
  }
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function exHtml(x) { return esc(x.ex).replace(new RegExp(`\\b(${reEsc(x.w)}\\w*)`, 'i'), '<b>$1</b>'); }
  /* ma'no/tarjima savollari uchun: tarjimasi umuman o'xshamaydigan, shu turkumdagi tasodifiy so'zlar */
  function distrMean(x) {
    const toks = (u) => new Set(u.toLowerCase().replace(/[(),]/g, ' ').split(/\s+/).filter((t) => t.length >= 4));
    const mine = toks(x.uz);
    const pool = shuffle(allWords().filter((y) => y.w !== x.w && y.pos === x.pos && ![...toks(y.uz)].some((t) => mine.has(t))));
    const out = []; for (const y of pool) { if (out.length === 3) break; if (!out.some((o) => o.uz === y.uz)) out.push(y); }
    return out.length === 3 ? out : distr(x);
  }
  function distr(x) { const all = allWords(); const d = (x.d || []).map((w) => all.find((y) => y.w === w)).filter(Boolean); return d.length === 3 ? d : shuffle(all.filter((y) => y.w !== x.w && y.pos === x.pos)).slice(0, 3); }
  function wordQ(x, mode) {
    const type = mode === 'mix' ? pickOne(['mean', 'rev', 'ctx', 'ctx']) : mode === 'mean' ? pickOne(['mean', 'rev']) : mode;
    const d = type === 'ctx' ? distr(x) : distrMean(x);
    if (type === 'mean') return { kind: 'mean', opts: shuffle([x.uz, ...d.map((y) => y.uz)]), ans: x.uz, x,
      html: `<div class="ask">Bu so'z nimani anglatadi?</div><div class="head">${esc(x.w)} <button class="sat-mini" data-say aria-label="Tinglash">${I.spk}</button></div><div class="ask" style="margin:6px 0 0">${esc(POS[x.pos] || x.pos)} · ${esc(x.ipa)}</div>` };
    if (type === 'rev') return { kind: 'rev', opts: shuffle([x.w, ...d.map((y) => y.w)]), ans: x.w, x,
      html: `<div class="ask">Qaysi inglizcha so'z shu ma'noni beradi?</div><div class="head uzh">${esc(x.uz)}</div><div class="ask" style="margin:6px 0 0">${esc(POS[x.pos] || x.pos)}</div>` };
    const re = new RegExp(`\\b${reEsc(x.w)}\\w*`, 'i'); const m = x.ex.match(re); const used = m ? m[0] : x.w;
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
    return { kind: 'ctx', opts: shuffle([used, ...d.map((y) => cap(form(y.w)))]), ans: used, x, blank: true,
      html: `<div class="ask">Which choice completes the text with the most logical and precise word or phrase?</div><div class="txt">${esc(x.ex.replace(re, '\u0000')).replace('\u0000', '<u>          </u>')}</div>` };
  }
  function ruleQ(rule, qi) {
    const q = rule.qs[qi], o = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 })));
    const parts = esc(q.q).split('______');
    return { kind: 'rule', rule, qi, why: q.why, opts: o.map((x) => x.t), ans: q.o[0], blank: true,
      html: `<div class="ask">${esc(S.rules.ask)}</div><div class="txt">${parts[0]}<u>          </u>${parts[1] || ''}</div>` };
  }
  function basicQ(qi) { const q = S.rules.basics.qs[qi]; return { kind: 'basic', why: q.why, opts: shuffle(q.o), ans: q.o[0], html: `<div class="head sm">${esc(q.ask)}</div>` }; }

  /* ───────── uslub ───────── */
  const CSS = `
.satx{position:fixed;inset:0;z-index:9000;background:var(--bg,#F6F7FB);color:var(--i9,#12172B);font-family:var(--font,Inter,system-ui,sans-serif);display:flex;flex-direction:column;opacity:0;transform:translateY(10px);transition:.26s var(--ez,ease)}
.satx.on{opacity:1;transform:none}
.sat-top{display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 12px 10px;background:var(--sur,#fff);border-bottom:1px solid var(--line,#E5E9F2)}
.sat-top b{font:800 17px/1.2 var(--disp,Inter);letter-spacing:-.3px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sat-ib{width:38px;height:38px;border-radius:12px;border:none;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer;flex:none}
.sat-ib:active{background:var(--b1,#EEF2FF)}
.sat-tabs{display:flex;background:var(--sur,#fff);border-bottom:1px solid var(--line,#E5E9F2);padding:0 6px}
.sat-tab{flex:1;border:none;background:transparent;padding:12px 0 11px;font:700 14px/1 var(--font,Inter);color:var(--i5,#6B7280);border-bottom:2.5px solid transparent;cursor:pointer;display:flex;gap:6px;align-items:center;justify-content:center}
.sat-tab.on{color:var(--i9,#12172B);border-bottom-color:var(--me,#2F6FED)}
.sat-tab .n{font-size:11px;background:#E8374A;color:#fff;border-radius:999px;padding:2px 6px}
.sat-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 16px calc(28px + env(safe-area-inset-bottom))}
.sat-wrap{max-width:680px;margin:0 auto}
.sat-stats{display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:8px;margin-bottom:14px}
.sat-stat{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:11px 12px;text-align:left;color:inherit;font:inherit;cursor:pointer;min-width:0}
.sat-stat .k{font-size:10.5px;font-weight:800;letter-spacing:.9px;text-transform:uppercase;color:var(--i5,#6B7280);display:flex;align-items:center;gap:5px}
.sat-stat .v{font:800 19px/1.15 var(--disp,Inter);margin-top:4px;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sat-stat .v small{font:600 12px/1 var(--font,Inter);color:var(--i5,#6B7280)}
.sat-stat.fl .k svg{color:#F97316}.sat-stat.gl .k svg{color:var(--me,#2F6FED)}.sat-stat.lv .k svg{color:#F5B301}
.sat-xpbar{height:6px;border-radius:6px;background:var(--line,#E5E9F2);overflow:hidden;margin-top:7px}
.sat-xpbar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#F5B301,#F97316)}
.sat-xpbar.g i{background:var(--me,#2F6FED)}
.satx .sat-banner{display:flex;gap:14px;align-items:center;background:linear-gradient(135deg,#0F1B3D,#1E3A8A);color:#fff;border-radius:20px;padding:16px;margin-bottom:16px}
.satx .sat-banner .ic{width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.12);display:grid;place-items:center;flex:none}
.satx .sat-banner h3{margin:0 0 3px;font:800 16.5px/1.25 var(--disp,Inter)}
.satx .sat-banner p{margin:0 0 10px;font-size:13px;opacity:.78;line-height:1.45}
.satx .sat-banner .row{display:flex;gap:8px;flex-wrap:wrap}
.sat-btn{border:none;border-radius:14px;padding:12px 16px;font:700 14.5px/1.1 var(--font,Inter);cursor:pointer;background:var(--me,#2F6FED);color:#fff;display:inline-flex;align-items:center;gap:8px;justify-content:center;box-shadow:0 3px 0 rgba(15,27,61,.18)}
.sat-btn.w{background:#fff;color:#0F1B3D}
.sat-btn.tr{background:rgba(255,255,255,.12);color:#fff;box-shadow:none}
.sat-btn.ghost{background:var(--sur,#fff);color:var(--i9,#12172B);border:1px solid var(--line,#E5E9F2);box-shadow:none}
.sat-btn.ok{background:var(--ok,#1FAE6B)}
.sat-btn:disabled{opacity:.45;cursor:default}
.sat-btn:active:not(:disabled){transform:translateY(2px);box-shadow:none}
.sat-lbl{font-size:11.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--i5,#6B7280);margin:18px 2px 10px;display:flex;justify-content:space-between;align-items:center}
.sat-lbl a{color:var(--me,#2F6FED);text-transform:none;letter-spacing:0;font-size:13px;cursor:pointer}
/* o'quv yo'li */
.sat-path{position:relative;padding:6px 0 10px}
.sat-unit{margin:16px 0 4px;padding:10px 14px;border-radius:14px;background:var(--b0,#EEF2FF);color:var(--i7,#374151);font-size:12.5px;font-weight:700;display:flex;justify-content:space-between}
.sat-node{display:flex;align-items:center;gap:14px;padding:10px 4px;position:relative}
.sat-node .dot{width:64px;height:64px;border-radius:50%;flex:none;display:grid;place-items:center;border:none;cursor:pointer;position:relative;color:#fff;background:var(--me,#2F6FED);box-shadow:0 5px 0 #1D4FC2}
.sat-node.word .dot{background:#7C5CFF;box-shadow:0 5px 0 #5B3FD6}
.sat-node.base .dot{background:#0F1B3D;box-shadow:0 5px 0 #000}
.sat-node.done .dot{background:var(--ok,#1FAE6B);box-shadow:0 5px 0 #138A52}
.sat-node.lock .dot{background:var(--line,#E5E9F2);color:var(--i5,#9CA3AF);box-shadow:0 5px 0 var(--i3,#D1D5DB);cursor:pointer}
.sat-node.cur .dot{animation:satPulse 1.8s ease-in-out infinite}
@keyframes satPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.sat-node .dot:active{transform:translateY(4px);box-shadow:none}
.sat-node .txt{flex:1;min-width:0}
.sat-node .t{font:800 15.5px/1.25 var(--disp,Inter);letter-spacing:-.2px}
.sat-node .s{font-size:12.5px;color:var(--i5,#6B7280);margin-top:2px}
.sat-node .stars{display:flex;gap:2px;margin-top:5px;color:var(--i3,#C7CDD8)}
.sat-node .go{font:800 12px/1 var(--font,Inter);color:#fff;background:var(--me,#2F6FED);border-radius:999px;padding:7px 11px;text-transform:uppercase;letter-spacing:.6px}
.sat-node::before{content:'';position:absolute;left:35px;top:-6px;height:14px;border-left:3px dotted var(--line,#D6DCE8)}
.sat-node:first-child::before{display:none}
/* kartalar va qatorlar */
.sat-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
@media(min-width:620px){.sat-grid{grid-template-columns:repeat(3,1fr)}}
.sat-card{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:18px;padding:14px;text-align:left;cursor:pointer;color:inherit;font:inherit;display:block;width:100%}
.sat-card:active{transform:scale(.985)}
.sat-card .k{font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--i5,#6B7280)}
.sat-card .t{font:800 16px/1.25 var(--disp,Inter);margin:4px 0 10px;letter-spacing:-.2px}
.sat-card .s{font-size:12.5px;color:var(--i5,#6B7280);margin-top:7px}
.sat-bar{height:6px;border-radius:6px;background:var(--line,#E5E9F2);overflow:hidden}
.sat-bar i{display:block;height:100%;background:var(--ok,#1FAE6B);border-radius:6px;transition:width .5s var(--ez,ease)}
.sat-row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:14px;margin-bottom:8px;color:inherit;font:inherit;text-align:left;width:100%}
button.sat-row{cursor:pointer}
.sat-row .m{flex:1;min-width:0}
.sat-row .w{font:700 15.5px/1.25 var(--font,Inter)}
.sat-row .u{font-size:13px;color:var(--i5,#6B7280);margin-top:2px}
.sat-row .p{font-weight:500;color:var(--i5,#6B7280);font-size:12.5px}
.sat-row .ch{color:var(--i5,#9CA3AF)}
.sat-row .stars{display:flex;gap:1px;color:var(--i3,#C7CDD8)}
.sat-dots{display:flex;gap:3px}.sat-dots i{width:6px;height:6px;border-radius:50%;background:var(--line,#E5E9F2)}.sat-dots i.on{background:var(--ok,#1FAE6B)}
.sat-item{margin-bottom:8px}.sat-item .sat-row{margin-bottom:0;cursor:pointer}
.sat-det{display:none;padding:14px;border:1px solid var(--line,#E5E9F2);border-top:none;border-radius:0 0 14px 14px;background:var(--sur,#fff);font-size:14.5px;line-height:1.5}
.sat-item.open .sat-row{border-radius:14px 14px 0 0}.sat-item.open .sat-det{display:block}
.sat-det .def{color:var(--i7,#374151);margin-bottom:8px}
.ex,.sat-det .ex{padding:10px 12px;border-left:3px solid var(--me,#2F6FED);background:var(--b0,#F4F7FF);border-radius:0 10px 10px 0;line-height:1.55}
.ex b{color:var(--me,#2F6FED)}
.sat-acts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 16px}
.sat-acts .sat-btn{padding:12px 6px;font-size:13px;flex-direction:column;gap:6px}
/* dars */
.sat-h1{font:800 25px/1.2 var(--disp,Inter);letter-spacing:-.5px;margin:2px 0 4px}
.sat-sub{color:var(--i5,#6B7280);font-size:13.5px;margin-bottom:14px}
.sat-box{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:18px;padding:16px;margin-bottom:12px}
.sat-box .h{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--me,#2F6FED);margin-bottom:10px}
.sat-box.core{background:linear-gradient(135deg,#0F1B3D,#1E3A8A);color:#fff;border:none}
.sat-box.core .h{color:#9DB8FF}
.sat-box.core p{margin:0;font-size:16px;line-height:1.6}
.sat-box p{margin:0;font-size:15px;line-height:1.6}
.sat-steps{counter-reset:s;list-style:none;margin:0;padding:0}
.sat-steps li{counter-increment:s;position:relative;padding:0 0 12px 40px;font-size:15px;line-height:1.55}
.sat-steps li:last-child{padding-bottom:0}
.sat-steps li::before{content:counter(s);position:absolute;left:0;top:0;width:28px;height:28px;border-radius:9px;background:var(--b0,#EEF2FF);color:var(--me,#2F6FED);font-weight:800;font-size:14px;display:grid;place-items:center}
.sat-pat{display:grid;gap:8px}
.sat-pat div{display:grid;grid-template-columns:minmax(110px,.9fr) 1.6fr;gap:12px;align-items:baseline;padding:9px 0;border-top:1px solid var(--line,#E5E9F2);font-size:14.5px}
.sat-pat div:first-child{border-top:none;padding-top:0}
.sat-pat b{font-weight:800;color:var(--i9,#12172B)}
.sat-pat span{color:var(--i7,#374151);font-style:italic}
.sat-trap{border-top:1px solid var(--line,#E5E9F2);padding-top:12px;margin-top:12px}
.sat-trap:first-of-type{border-top:none;padding-top:0;margin-top:0}
.sat-trap .q{font-weight:700;font-size:14.5px;margin-bottom:8px}
.sat-x,.sat-v{display:flex;gap:9px;align-items:flex-start;font-size:14.5px;line-height:1.45;padding:9px 11px;border-radius:11px}
.sat-x{background:#FDECEE;color:#9F1D29;margin-bottom:6px}.sat-v{background:#E7F7EF;color:#0F6B3F}
.sat-x svg,.sat-v svg{flex:none;margin-top:1px}
body.dark .sat-x{background:rgba(232,55,74,.14);color:#FF9AA4}body.dark .sat-v{background:rgba(31,174,107,.14);color:#6EE7B0}
.sat-work .q{font-size:15.5px;line-height:1.6;margin-bottom:12px}
.sat-work .q u{text-decoration:none;border-bottom:2px solid var(--me,#2F6FED);padding:0 2px}
.sat-work ol{margin:0;padding:0;list-style:none}
.sat-work li{display:none;gap:10px;font-size:14.5px;line-height:1.5;padding:10px 0;border-top:1px solid var(--line,#E5E9F2)}
.sat-work li.on{display:flex;animation:satIn .3s ease}
.sat-work li b{flex:none;width:24px;height:24px;border-radius:8px;background:var(--me,#2F6FED);color:#fff;display:grid;place-items:center;font-size:12.5px}
@keyframes satIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.sat-term{border-top:1px solid var(--line,#E5E9F2);padding:12px 0}
.sat-term:first-of-type{border-top:none;padding-top:0}
.sat-term .t{font-weight:800;font-size:15.5px}.sat-term .t span{font-weight:500;color:var(--i5,#6B7280);font-size:13px;margin-left:6px}
.sat-term p{font-size:14.5px;color:var(--i7,#374151);margin:4px 0 8px!important}
.sat-term .ex{font-size:14px;margin-top:6px}
/* savol ekrani */
.sat-qtop{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.sat-qtop .sat-bar{flex:1;height:10px}
.sat-qtop .sat-bar i{background:var(--ok,#1FAE6B)}
.sat-combo{display:flex;align-items:center;gap:4px;font:800 13px/1 var(--font,Inter);color:#F97316;opacity:.35;transition:.2s}
.sat-combo.on{opacity:1}.sat-combo.pop{animation:satPop .4s ease}
@keyframes satPop{40%{transform:scale(1.35)}}
.sat-q{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:20px;padding:18px;margin-bottom:12px;position:relative}
.sat-q .ask{font-size:12.5px;color:var(--i5,#6B7280);margin-bottom:10px;line-height:1.45}
.sat-q .txt{font-size:17px;line-height:1.65}
.sat-q .txt u{text-decoration:none;border-bottom:2px solid var(--me,#2F6FED);padding:0 2px;font-weight:700;color:var(--me,#2F6FED);white-space:pre-wrap}
.sat-q .head{font:800 26px/1.15 var(--disp,Inter);letter-spacing:-.5px}
.sat-q .head.uzh{font-size:22px}.sat-q .head.sm{font-size:18px;line-height:1.4;letter-spacing:-.2px}
.sat-mini{border:none;background:var(--b0,#F1F4FA);color:inherit;border-radius:10px;width:34px;height:34px;display:inline-grid;place-items:center;vertical-align:middle;cursor:pointer;margin-left:6px}
.sat-float{position:absolute;right:14px;top:-13px;font:800 12.5px/1 var(--font,Inter);color:#fff;background:var(--ok,#1FAE6B);padding:6px 9px;border-radius:999px;box-shadow:0 2px 0 #138A52;animation:satFloat 1s ease forwards;pointer-events:none}
@keyframes satFloat{from{opacity:0;transform:translateY(8px)}30%{opacity:1}to{opacity:0;transform:translateY(-18px)}}
.sat-opts{display:flex;flex-direction:column;gap:8px}
.sat-opt{display:flex;gap:12px;align-items:center;text-align:left;border:1.5px solid var(--line,#E5E9F2);background:var(--sur,#fff);color:inherit;border-radius:14px;padding:13px 14px;font:500 15.5px/1.35 var(--font,Inter);cursor:pointer;box-shadow:0 2px 0 var(--line,#E5E9F2)}
.sat-opt:disabled{cursor:default}
.sat-opt i{flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:13px;background:var(--b0,#F1F4FA);color:var(--i7,#374151)}
.sat-opt.ok{border-color:var(--ok,#1FAE6B);background:#E7F7EF}.sat-opt.ok i{background:var(--ok,#1FAE6B);color:#fff}
.sat-opt.no{border-color:#E8374A;background:#FDECEE;animation:satShake .35s}.sat-opt.no i{background:#E8374A;color:#fff}
@keyframes satShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
body.dark .sat-opt.ok{background:rgba(31,174,107,.14)}body.dark .sat-opt.no{background:rgba(232,55,74,.14)}
.sat-fb{position:sticky;bottom:0;margin:12px -16px -28px;padding:16px 16px calc(18px + env(safe-area-inset-bottom));border-top:2px solid;animation:satUp .25s ease}
.sat-fb.good{background:#E7F7EF;border-color:#A7E8C6;color:#0F5E3A}.sat-fb.bad{background:#FDECEE;border-color:#F7B9C1;color:#8E1C27}
body.dark .sat-fb.good{background:#0F2A1F;border-color:#1F5C40;color:#8BF0C0}body.dark .sat-fb.bad{background:#2A1216;border-color:#6B2630;color:#FFB0B9}
@keyframes satUp{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}
.sat-fb .h{display:flex;align-items:center;gap:8px;font:800 17px/1.2 var(--disp,Inter);margin-bottom:6px}
.sat-fb .b{font-size:14.5px;line-height:1.5;margin-bottom:12px;color:var(--i9,#12172B)}
body.dark .sat-fb .b{color:var(--i9,#E5E7EB)}
.sat-fb .b .df{color:var(--i5,#6B7280);font-size:13.5px;margin-top:4px}
.sat-fb .b .ex{margin-top:8px;font-size:14px;background:rgba(255,255,255,.6)}
.sat-fb .sat-btn{width:100%;padding:15px}.sat-fb.bad .sat-btn{background:#E8374A;box-shadow:0 3px 0 #B4232F}.sat-fb.good .sat-btn{background:var(--ok,#1FAE6B);box-shadow:0 3px 0 #138A52}
.sat-kbd{display:none;text-align:center;font-size:12px;color:var(--i5,#6B7280);margin-top:12px}
@media(hover:hover) and (pointer:fine){.sat-kbd{display:block}}
/* kartochka */
.sat-fc{perspective:1200px;margin:6px auto 16px;max-width:520px}
.sat-fc-in{position:relative;min-height:330px;transition:transform .5s var(--ez,ease);transform-style:preserve-3d;cursor:pointer}
.sat-fc.flip .sat-fc-in{transform:rotateY(180deg)}
.sat-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:24px;padding:26px 22px;display:flex;flex-direction:column;justify-content:center;box-shadow:0 4px 0 var(--line,#E5E9F2)}
.sat-face.back{transform:rotateY(180deg)}
.sat-face .big{font:800 38px/1.05 var(--disp,Inter);letter-spacing:-1px;text-align:center}
.sat-face .meta{text-align:center;color:var(--i5,#6B7280);margin-top:10px;font-size:15px}
.sat-face .hint{text-align:center;color:var(--i5,#6B7280);font-size:12.5px;margin-top:22px}
.sat-face .uz{font:800 24px/1.2 var(--disp,Inter);letter-spacing:-.4px;margin-bottom:10px}
.sat-face .def{font-size:15px;color:var(--i7,#374151);line-height:1.5;margin-bottom:14px}
.sat-say{margin:14px auto 0;border:1px solid var(--line,#E5E9F2);background:transparent;color:inherit;border-radius:999px;padding:8px 14px;font:600 13.5px/1 var(--font,Inter);display:flex;gap:6px;align-items:center;cursor:pointer}
.sat-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:0 auto}
.sat-two .sat-btn{padding:15px}
.sat-bad{background:#FDECEE!important;color:#B4232F!important;box-shadow:0 3px 0 #F7B9C1!important}
.sat-good{background:#E7F7EF!important;color:#0F7A47!important;box-shadow:0 3px 0 #A7E8C6!important}
/* natija */
.sat-res{text-align:center;padding:14px 4px}
.sat-res .medal{width:104px;height:104px;margin:6px auto 10px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#FFE28A,#F5B301 60%,#C98A00);color:#fff;box-shadow:0 8px 0 #A87300;animation:satPop .6s ease}
.sat-res .medal.low{background:radial-gradient(circle at 35% 30%,#D9E2F2,#9AA8C2 60%,#6E7C96);box-shadow:0 8px 0 #55617A}
.sat-res h2{font:800 24px/1.2 var(--disp,Inter);margin:8px 0 4px;letter-spacing:-.4px}
.sat-res .stars3{display:flex;justify-content:center;gap:6px;margin:8px 0}
.sat-res .stars3 svg{width:34px;height:34px}
.sat-res p{color:var(--i5,#6B7280);margin:6px 0 16px;line-height:1.5}
.sat-xpl{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:12px 14px;margin:0 0 12px;text-align:left}
.sat-xpl div{display:flex;justify-content:space-between;padding:6px 0;font-size:14px}
.sat-xpl div.t{border-top:1px solid var(--line,#E5E9F2);margin-top:4px;padding-top:10px;font-weight:800}
.sat-xpl b{color:#F97316}
.sat-xpl .sat-xpbar{display:block;padding:0;margin-top:6px}
.sat-miss{text-align:left;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:12px 14px;margin:0 0 12px}
.sat-miss .h{font-size:11.5px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#E8374A;margin-bottom:6px}
.sat-miss .r{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid var(--line,#E5E9F2);font-size:14px}
.sat-miss .r:first-of-type{border-top:none}.sat-miss .r span{color:var(--i5,#6B7280);text-align:right}
.sat-col{display:flex;flex-direction:column;gap:10px}
.sat-col .sat-btn{width:100%;padding:15px}
/* yutuqlar */
.sat-badges{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(min-width:560px){.sat-badges{grid-template-columns:repeat(4,1fr)}}
.sat-bdg{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:14px 8px;text-align:center}
.sat-bdg .c{width:54px;height:54px;border-radius:50%;margin:0 auto 8px;display:grid;place-items:center;background:var(--line,#E5E9F2);color:var(--i5,#9CA3AF)}
.sat-bdg.on .c{background:linear-gradient(135deg,#F5B301,#F97316);color:#fff;box-shadow:0 4px 0 #C2410C}
.sat-bdg .t{font-weight:800;font-size:13px;line-height:1.25}
.sat-bdg .s{font-size:11.5px;color:var(--i5,#6B7280);margin-top:4px;line-height:1.35}
.sat-mini-b{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}
.sat-mini-b .c{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--line,#E5E9F2);color:var(--i5,#9CA3AF)}
.sat-mini-b .c.on{background:linear-gradient(135deg,#F5B301,#F97316);color:#fff}
/* oyna (daraja, maqsad, yutuq) */
.sat-pop{position:fixed;inset:0;z-index:9100;background:rgba(10,16,34,.55);display:grid;place-items:center;padding:20px;animation:satIn .2s ease}
.sat-pop .in{background:var(--sur,#fff);border-radius:24px;padding:24px 20px;max-width:360px;width:100%;text-align:center}
.sat-pop .ic{width:84px;height:84px;margin:0 auto 12px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#F5B301,#F97316);color:#fff;box-shadow:0 6px 0 #C2410C;animation:satPop .6s ease}
.sat-pop h3{font:800 22px/1.2 var(--disp,Inter);margin:0 0 6px}
.sat-pop p{color:var(--i5,#6B7280);margin:0 0 18px;line-height:1.5;font-size:14.5px}
.sat-pop .sat-btn{width:100%;padding:14px}
.sat-goals{display:grid;gap:8px;margin:4px 0 16px}
.sat-goal{display:flex;justify-content:space-between;align-items:center;border:1.5px solid var(--line,#E5E9F2);border-radius:14px;padding:13px 14px;background:var(--sur,#fff);color:inherit;font:inherit;cursor:pointer}
.sat-goal.on{border-color:var(--me,#2F6FED);background:var(--b0,#EEF2FF)}
.sat-goal b{font-size:15px}.sat-goal span{color:var(--i5,#6B7280);font-size:13px}
.sat-note{font-size:11.5px;color:var(--i5,#6B7280);line-height:1.5;text-align:center;margin:24px 6px 0}
.sat-empty{text-align:center;color:var(--i5,#6B7280);padding:28px 16px;font-size:14.5px;line-height:1.5}
.sat-sync{display:flex;align-items:center;justify-content:center;gap:6px;font-size:12px;color:var(--i5,#6B7280);margin-top:10px}
/* SEG: R&W / Math */
.sat-seg{display:flex;gap:4px;margin:0;padding:8px 12px 0;background:var(--sur,#fff)}
.sat-seg button{flex:1;border:1px solid var(--line,#E5E9F2);background:var(--bg,#F6F7FB);color:var(--i5,#6B7280);border-radius:12px;padding:9px 0;font:800 13.5px/1 var(--font,Inter);cursor:pointer}
.sat-seg button.on{background:#0F1B3D;border-color:#0F1B3D;color:#fff}
/* Math yo'li */
.sat-unit .en{font-weight:600;color:var(--i5,#6B7280)}
.sat-unit-d{font-size:12.5px;color:var(--i5,#6B7280);margin:2px 4px 2px;line-height:1.45}
.sat-node.math .dot{background:#0E9F6E;box-shadow:0 5px 0 #0B7A55}
.sat-node.math.done .dot{background:var(--ok,#1FAE6B);box-shadow:0 5px 0 #138A52}
.sat-node.math.lock .dot{background:var(--line,#E5E9F2);color:var(--i5,#9CA3AF);box-shadow:0 5px 0 var(--i3,#D1D5DB)}
.sat-node .dot .num{font:800 22px/1 var(--disp,Inter)}
.sat-mprog{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:12px 14px;margin-bottom:4px}
.sat-mprog>div:first-child{display:flex;gap:8px;align-items:baseline;font-size:13px;color:var(--i5,#6B7280)}
.sat-mprog b{font:800 17px/1 var(--disp,Inter);color:var(--i9,#12172B)}
.sat-row-sub{font-size:12px;color:var(--i5,#6B7280);margin:6px 4px 0}
.stars.sm{display:flex;gap:1px;color:var(--i3,#C7CDD8)}.stars.sm svg{width:15px;height:15px}
/* dars kartalari va rasmlar */
.mcard .h .mk{width:22px;height:22px;border-radius:7px;background:var(--me,#2F6FED);color:#fff;display:grid;place-items:center;font-size:12px;letter-spacing:0}
.mcard p b{color:var(--me,#2F6FED)}
.mvis:empty{display:none}
.mvis{margin-top:12px}
.mvw{display:flex;justify-content:center}
.mv{width:100%;max-width:560px;height:auto;color:var(--i9,#12172B)}
.mv.sm{max-width:340px}
.mf{font:700 18px/1.5 'JetBrains Mono',ui-monospace,monospace;text-align:center;padding:14px 10px;border-radius:14px;background:var(--b0,#EEF2FF);color:#1E3A8A;font-variant-ligatures:none;overflow-x:auto}
.mt{overflow-x:auto}.mt table{border-collapse:collapse;width:100%;font-size:14px}
.mt th,.mt td{border:1px solid var(--line,#E5E9F2);padding:8px 10px;text-align:center}
.mt th{background:var(--b0,#EEF2FF);font-weight:800}
.wdc-mini{border-radius:14px;overflow:hidden;border:1px solid var(--line,#E5E9F2)}
.mq{font-variant-numeric:tabular-nums}
.sat-q .mvis{margin-top:14px}
/* grid-in javob */
.sat-numin{display:flex;gap:8px;margin-bottom:8px}
.sat-numin input{flex:1;min-width:0;border:2px solid var(--line,#E5E9F2);border-radius:14px;padding:14px;font:700 20px/1 'JetBrains Mono',ui-monospace,monospace;background:var(--sur,#fff);color:inherit;outline:none;font-variant-ligatures:none}
.sat-numin input:focus{border-color:var(--me,#2F6FED)}
.sat-numin input.ok{border-color:var(--ok,#1FAE6B);background:#E9F9F1}
.sat-numin input.no{border-color:#E8374A;background:#FDECEE}
.sat-numhint{font-size:12.5px;color:var(--i5,#6B7280);margin:0 2px 10px;line-height:1.45}
.sat-sol{margin:6px 0 0;padding-left:20px;line-height:1.55}.sat-sol li{margin:4px 0}
.sat-fb .sat-btn.sat-mini2{margin-top:10px;padding:9px 12px;font-size:13px;width:auto;background:var(--sur,#fff);color:var(--i9,#12172B);border:1px solid var(--line,#E5E9F2);box-shadow:none}
.sat-postv{margin-top:10px}
.sat-calcb{color:var(--me,#2F6FED)}
/* kalkulyator */
.satx.calc .sat-sc{padding:0;overflow:hidden;display:flex}
.satx.calc .sat-wrap{max-width:none;flex:1;display:flex;min-height:0}
.sat-calcbox{flex:1;min-height:0;display:flex;flex-direction:column}
.sat-calcbox>.wdc{flex:1}
.sat-csheet{position:fixed;inset:0;z-index:9100;background:rgba(15,27,61,.45);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:.2s}
.sat-csheet.on{opacity:1}
.sat-csheet .sat-cs-in{background:var(--sur,#fff);width:100%;max-width:1100px;height:92vh;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;transform:translateY(30px);transition:.22s}
.sat-csheet.on .sat-cs-in{transform:none}
.sat-csheet .sat-cs-bar{display:flex;align-items:center;padding:8px 8px 8px 16px;border-bottom:1px solid var(--line,#E5E9F2)}
.sat-csheet .sat-cs-bar b{flex:1;font:800 16px/1 var(--disp,Inter)}
.sat-csheet .sat-cs-box{flex:1;min-height:0;display:flex;flex-direction:column}.sat-csheet .sat-cs-box>.wdc{flex:1}
@media(min-width:820px){.sat-csheet{align-items:center}.sat-csheet .sat-cs-in{border-radius:22px;height:84vh;width:94vw}}

/* v5: haqiqiy matematik yozuv */
.satx .katex{font-size:1.12em}
.mqx{font-size:18px;line-height:1.65;font-weight:500}
.mqx .katex{font-size:1.15em}
.sat-q .mqx .katex-display{margin:.4em 0}
.sat-opt span .katex{font-size:1.15em}
.mcard p .katex,.sat-box p .katex{font-size:1.1em}
.mcard .h{text-transform:none;letter-spacing:.2px;font-size:13px}
.mcard .h .katex{font-size:1.05em}
.mf{font:inherit!important;background:var(--b0,#EEF2FF)!important;color:#12172B!important;padding:10px 12px!important}
body.dark .mf{color:#E5E7EB!important}
.mf .katex-display{margin:.3em 0}.mf .katex{font-size:1.22em}
.msol p{margin:6px 0;line-height:1.6}
.mdisp{overflow-x:auto;overflow-y:hidden;padding:2px 0}
.mdisp .katex-display{margin:.4em 0;text-align:left}.mdisp .katex-display>.katex{text-align:left}
.mdisp .katex{font-size:1.18em}
.mans{font-weight:700;margin-top:8px!important}
.mans2 .katex{font-size:1.12em}
.sat-fb.mfb{position:relative;bottom:auto}
.sat-work li span{flex:1;min-width:0}
.sat-work li .msol p:first-child{margin-top:0}
.sat-numin input::placeholder{font:500 16px/1 var(--font,Inter);color:var(--i5,#9CA3AF)}
.sat-numprev{min-height:22px;margin:-2px 4px 6px;font-size:14px;color:var(--i5,#6B7280)}
.sat-numprev .katex{font-size:1.25em;color:var(--i9,#12172B)}
.mt td .katex,.mt th .katex{font-size:1.05em}
/* katak daftar: ustun va burchak usuli */
.mcolw{display:flex;flex-direction:column;align-items:flex-start;margin:8px 0;overflow-x:auto}
.mvw .mcolw{align-items:center}
.mcolrow{display:flex;flex-wrap:wrap;gap:22px;justify-content:center}
.mcolw .cap{font-size:13px;color:var(--i5,#6B7280);margin-top:6px;text-align:center;width:100%}
.cw{--s:30px;display:grid;grid-template-columns:repeat(var(--w),var(--s));grid-auto-rows:var(--s);padding:var(--s);background-color:#FDFEFF;background-image:linear-gradient(rgba(47,111,237,.17) 1px,transparent 1px),linear-gradient(90deg,rgba(47,111,237,.17) 1px,transparent 1px);background-size:var(--s) var(--s);background-position:-1px -1px;border-radius:10px;border:1px solid var(--line,#E5E9F2);font-family:'KaTeX_Main','Times New Roman',serif;color:#1A2238}
body.dark .cw{background-color:#121A2E;color:#E5E7EB;background-image:linear-gradient(rgba(140,170,255,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(140,170,255,.16) 1px,transparent 1px)}
.cw i{font-style:normal;display:flex;align-items:center;justify-content:center;font-size:21px;position:relative;line-height:1}
.cw i.c-u{box-shadow:inset 0 -2px 0 currentColor}
.cw i.c-l{box-shadow:inset 2px 0 0 currentColor}
.cw i.c-l.c-u{box-shadow:inset 2px 0 0 currentColor,inset 0 -2px 0 currentColor}
.cw i.c-sm{font-size:13px;align-items:flex-end;padding-bottom:2px}
.cw i.c-rd{color:#E8374A}
.cw i.c-op{color:#2F6FED;font-weight:700}
.cw i.c-rs{color:#2F6FED;font-weight:700}
.cw i.c-dt::after{content:'.';position:absolute;right:-3px;bottom:3px;font-size:22px;font-weight:700}
/* qoralama (barcha klasslar sat-pd- bilan boshlanadi — ilova CSS'i bilan to'qnashmasin) */
.sat-pd{position:fixed;inset:0;z-index:9150;background:rgba(15,27,61,.45);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .2s}
.sat-pd.on{opacity:1}
.sat-pd-in{background:var(--sur,#fff);width:100%;max-width:1000px;height:94%;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;transform:translateY(30px);transition:transform .22s}
.sat-pd.on .sat-pd-in{transform:none}
@media(min-width:820px){.sat-pd{align-items:center}.sat-pd-in{border-radius:22px;height:88%;width:94%}}
.sat-pd-bar{display:flex;align-items:center;gap:4px;padding:8px 8px 8px 16px;border-bottom:1px solid var(--line,#E5E9F2);flex:none}
.sat-pd-bar b{font:800 16px/1 var(--disp,Inter);margin-right:auto;white-space:nowrap}
.sat-pd-tools{display:flex;align-items:center;gap:2px}
.sat-pd-sw{width:28px;height:28px;border-radius:50%;border:3px solid var(--sur,#fff);background:var(--c);box-shadow:0 0 0 2px var(--line,#E5E9F2);cursor:pointer;margin:0 4px;padding:0;flex:none}
.sat-pd-sw.on{box-shadow:0 0 0 2.5px var(--c)}
.sat-pd-t.on{background:var(--b1,#EEF2FF);color:var(--me,#2F6FED)}
.sat-pd-q{padding:10px 16px;font-size:15px;line-height:1.55;border-bottom:1px solid var(--line,#E5E9F2);max-height:24%;overflow:auto;background:var(--b0,#F7F9FD);flex:none}
.sat-pd-q .katex{font-size:1.1em}
.sat-pd-paper{flex:1;min-height:0;position:relative;overflow:hidden;background-color:#FDFEFF;background-image:linear-gradient(90deg,transparent 47px,rgba(232,55,74,.55) 47px,rgba(232,55,74,.55) 49px,transparent 49px),linear-gradient(rgba(47,111,237,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(47,111,237,.2) 1px,transparent 1px);background-size:100% 100%,24px 24px,24px 24px}
.sat-pd-paper.shp{cursor:crosshair}
.sat-pd-toast{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:#12172B;color:#fff;font:700 13.5px/1 var(--font,Inter);padding:9px 14px;border-radius:999px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .2s}
.sat-pd-toast.on{opacity:1}
@media(max-width:440px){.sat-pd-bar{padding-left:8px}.sat-pd-bar b{display:none}.sat-pd-tools{margin-right:auto}.sat-pd-sw{margin:0 2px}}
.sat-pd-hint{position:absolute;left:58px;right:12px;top:8px;font:500 12.5px/1.35 var(--font,Inter);color:var(--i5,#5B6478);pointer-events:none}
.sat-pd-shp{font:700 13px/1 var(--font,Inter);padding:0 10px;width:auto;gap:5px}
body.dark .sat-pd-paper{background-color:#121A2E}
.sat-pd-cv{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair;-webkit-user-select:none;user-select:none}
@media(max-width:380px){.sat-pd-sw{width:24px;height:24px;margin:0 2px}.sat-pd-bar b{font-size:15px}}
`;

  /* ───────── qobiq va navigatsiya ───────── */
  function shell() {
    if (!document.getElementById('satCss9')) { const st = document.createElement('style'); st.id = 'satCss9'; st.textContent = CSS; document.head.appendChild(st); }
    const el = document.createElement('div'); el.className = 'satx';
    el.innerHTML = `<div class="sat-top"><button class="sat-ib" data-back aria-label="Orqaga">${I.back}</button><b id="satTitle">SAT tayyorgarlik</b><button class="sat-ib" data-close aria-label="Yopish">${I.close}</button></div>
      <div class="sat-seg" id="satSeg"><button data-sec="rw">Reading &amp; Writing</button><button data-sec="math">Math</button></div>
      <div class="sat-tabs" id="satTabs"></div>
      <div class="sat-sc" id="satSc"><div class="sat-wrap" id="satW"><div class="sat-empty">Yuklanmoqda…</div></div></div>`;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    $(el, '[data-close]').onclick = () => close();
    $(el, '[data-back]').onclick = () => back();
    $$(el, '[data-sec]').forEach((b) => (b.onclick = () => { if (S.sec === b.dataset.sec) return; S.sec = b.dataset.sec; S.tab = S.sec === 'math' ? 'mpath' : 'path'; try { localStorage.setItem('wd_sat_sec', S.sec); } catch (e) {} home(); }));
    return el;
  }
  function view(title, html, tabs) {
    S.keys = null; if (S.calc) { try { S.calc.destroy && S.calc.destroy(); } catch (e) {} S.calc = null; }
    $(S.el, '#satTitle').textContent = title;
    const tb = $(S.el, '#satTabs'), sg = $(S.el, '#satSeg'); tb.style.display = tabs ? '' : 'none'; sg.style.display = tabs ? '' : 'none';
    S.el.classList.toggle('calc', S.tab === 'calc' && tabs);
    if (tabs) {
      $$(sg, '[data-sec]').forEach((b) => b.classList.toggle('on', b.dataset.sec === S.sec));
      const n = S.st.miss.length, T = S.sec === 'math' ? [['mpath', "Yo'l"], ['mtopics', 'Mavzular'], ['calc', 'Kalkulyator'], ['book', 'Daftar']] : [['path', "Yo'l"], ['words', "So'zlar"], ['rules', 'Qoidalar'], ['book', 'Daftar']];
      tb.innerHTML = T.map(([k, t]) => `<button class="sat-tab ${k === S.tab ? 'on' : ''}" data-tab="${k}">${t}${k === 'book' && n ? ` <span class="n">${n}</span>` : ''}</button>`).join('');
      $$(tb, '[data-tab]').forEach((b) => (b.onclick = () => { S.tab = b.dataset.tab; home(); }));
    }
    $(S.el, '#satW').innerHTML = html; $(S.el, '#satSc').scrollTop = 0;
    return $(S.el, '#satW');
  }
  function go(fn) { S.stack.push(fn); fn(); }
  function back() { try { speechSynthesis.cancel(); } catch (e) {} if (!S.stack.length) return close(); S.stack.pop(); const f = S.stack[S.stack.length - 1]; f ? f() : home(); }
  function onPop() { if (S.el) close(true); }
  function onKey(e) {
    if (!S.el || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test((e.target && e.target.tagName) || '')) return;
    if (document.querySelector('.sat-pop')) { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); const b = document.querySelector('.sat-pop .sat-btn'); if (b) b.click(); } return; }
    if (e.key === 'Escape') { e.preventDefault(); back(); return; }
    if (S.keys) S.keys(e);
  }
  function close(fromPop) {
    try { speechSynthesis.cancel(); } catch (e) {}
    window.removeEventListener('popstate', onPop); document.removeEventListener('keydown', onKey);
    if (S.el) { const el = S.el; el.classList.remove('on'); setTimeout(() => el.remove(), 260); S.el = null; }
    if (!fromPop) { try { if (location.hash === '#sat') history.back(); } catch (e) {} }
    try { window.renderAll && window.renderAll(); } catch (e) {}
  }
  const NOTE = `<div class="sat-note">SAT® — College Board'ning ro'yxatdan o'tgan savdo belgisi. WordDrop College Board bilan bog'liq emas; barcha mashqlar original.</div>`;

  /* ───────── oynalar: daraja, maqsad, yutuq ───────── */
  function popup(icon, title, text, btn) {
    return new Promise((res) => {
      const p = document.createElement('div'); p.className = 'sat-pop';
      p.innerHTML = `<div class="in"><div class="ic">${icon}</div><h3>${esc(title)}</h3><p>${esc(text)}</p><button class="sat-btn">${esc(btn || 'Davom etish')}</button></div>`;
      document.body.appendChild(p); $(p, '.sat-btn').onclick = () => { p.remove(); res(); };
    });
  }
  async function flushEvents() {
    const ev = S.events.splice(0);
    for (const e of ev) {
      if (e.t === 'level') { sfx('victory'); try { window.fireConfetti && window.fireConfetti(); } catch (x) {} await popup(sv('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9L12 2.8z" fill="currentColor"/>', 40), `${e.n}-daraja`, `Yangi unvon: ${level(S.st.xp).title}. Shu tarzda davom eting.`); }
      if (e.t === 'goal') { sfx('reward'); await popup(sv(I.flame.match(/<path[^>]*>/)[0], 40, 2.2), 'Kunlik maqsad bajarildi', `Bugun ${todayXP()} XP to'pladingiz. Seriya: ${streak()} kun.`); }
      if (e.t === 'badge') { const b = BADGES.find((x) => x[0] === e.id); if (b) { sfx('coin'); await popup(badgeIcon(b[3], 40), `Yangi yutuq: ${b[1]}`, b[2] + '.'); } }
    }
  }
  function badgeIcon(k, s) { const m = { calc: I.calc, func: I.func, flag: I.flag, layers: I.layers, target: I.target, star: I.star(false), bolt: I.bolt, flame: I.flame, book: I.book, trophy: I.trophy, steps: I.steps, note: I.note }[k] || I.trophy; return m.replace(/width="\d+" height="\d+"/, `width="${s}" height="${s}"`); }

  /* ───────── bosh sahifa: statistika ───────── */
  function statsHtml() {
    const L = level(S.st.xp), tx = todayXP(), g = S.st.goal, sk = streak();
    return `<div class="sat-stats">
      <button class="sat-stat lv" data-badges><div class="k">${I.star(true)} ${L.n}-daraja</div><div class="v">${esc(L.title)}</div><div class="sat-xpbar"><i style="width:${Math.round(L.pct * 100)}%"></i></div></button>
      <button class="sat-stat fl" data-goal><div class="k">${I.flame} Seriya</div><div class="v">${sk} <small>kun</small></div></button>
      <button class="sat-stat gl" data-goal><div class="k">${I.target} Bugun</div><div class="v">${Math.min(tx, g)}<small> / ${g} XP</small></div><div class="sat-xpbar g"><i style="width:${Math.min(100, Math.round((tx / g) * 100))}%"></i></div></button></div>`;
  }
  function bindStats(w) { $$(w, '[data-goal]').forEach((b) => (b.onclick = () => go(goalView))); $$(w, '[data-badges]').forEach((b) => (b.onclick = () => go(badgesView))); }
  function goalView() {
    const w = view('Kunlik maqsad', `<div class="sat-h1">Kunlik maqsadingiz</div><div class="sat-sub">Har kuni shuncha XP to'plasangiz, seriyangiz davom etadi. Har bir to'g'ri javob 10 XP, ketma-ket to'g'ri javoblar uchun qo'shimcha bonus beriladi.</div>
      <div class="sat-goals">${GOALS.map(([v, n, t]) => `<button class="sat-goal ${S.st.goal === v ? 'on' : ''}" data-g="${v}"><div><b>${n}</b> <span>· taxminan ${t}</span></div><b>${v} XP</b></button>`).join('')}</div>
      <div class="sat-box"><div class="h">${I.flame} Seriya qanday hisoblanadi</div><p>Kunlik maqsad bajarilgan har bir kun seriyaga qo'shiladi. Bir kun o'tkazib yuborilsa, seriya boshidan boshlanadi.</p></div>`);
    $$(w, '[data-g]').forEach((b) => (b.onclick = () => { S.st.goal = +b.dataset.g; save(); back(); }));
  }
  function badgesView() {
    const n = BADGES.filter((b) => S.st.badges[b[0]]).length;
    view('Yutuqlar', `<div class="sat-h1">Yutuqlar</div><div class="sat-sub">${n} / ${BADGES.length} ta ochildi</div>
      <div class="sat-badges">${BADGES.map(([id, t, s, ic]) => `<div class="sat-bdg ${S.st.badges[id] ? 'on' : ''}"><div class="c">${badgeIcon(ic, 26)}</div><div class="t">${esc(t)}</div><div class="s">${esc(s)}</div></div>`).join('')}</div>`);
  }

  /* ───────── o'quv yo'li ───────── */
  function pathNodes() {
    const R = S.rules.rules, n = [{ k: 'base' }];
    const order = [['set', 0], ['rule', 0], ['rule', 1], ['set', 1], ['rule', 2], ['rule', 3], ['set', 2], ['rule', 4], ['rule', 5], ['set', 3], ['rule', 6], ['rule', 7], ['set', 4], ['rule', 8], ['rule', 9], ['set', 5], ['rule', 10], ['rule', 11], ['set', 6], ['set', 7], ['set', 8], ['set', 9]];
    order.forEach(([k, i]) => n.push(k === 'rule' ? { k, i, r: R[i] } : { k, i }));
    return n;
  }
  const nodeStars = (n) => n.k === 'base' ? ((S.st.r.basics || {}).stars || 0) : n.k === 'rule' ? ((S.st.r[n.r.id] || {}).stars || 0) : (S.st.set[n.i] || 0);
  function pathHome() {
    const nodes = pathNodes(); const open = S.st.diag ? S.st.diag.open || 0 : 0;
    let cur = nodes.findIndex((n) => nodeStars(n) === 0); if (cur < 0) cur = nodes.length;
    const unlocked = (i) => i <= Math.max(cur, open) || nodeStars(nodes[i]) > 0;
    const started = nodes.some((n) => nodeStars(n) > 0);
    const nb = BADGES.filter((b) => S.st.badges[b[0]]);
    const units = { 0: "1-bo'lim · Poydevor", 1: "2-bo'lim · Tinish belgilari", 10: "3-bo'lim · Grammatika", 16: "4-bo'lim · Mantiq va uslub", 19: "5-bo'lim · Yuqori daraja so'zlar" };
    const w = view('SAT tayyorgarlik', `${statsHtml()}
      ${!S.st.diag && !started ? `<div class="sat-banner"><div class="ic">${I.target}</div><div><h3>Qayerdan boshlashni aniqlaymiz</h3><p>20 savollik qisqa test zaif mavzularingizni topadi va o'zlashtirgan bo'limlarni ochib beradi.</p><div class="row"><button class="sat-btn w" id="satDiag">Darajani aniqlash</button><button class="sat-btn tr" id="satFromZero">Boshidan boshlash</button></div></div></div>` : ''}
      <div class="sat-path">${nodes.map((n, i) => {
        const st = nodeStars(n), lk = !unlocked(i), isCur = i === cur && !lk;
        const title = n.k === 'base' ? S.rules.basics.t : n.k === 'rule' ? n.r.t : `${S.words.sets[n.i].n}: so'zlar`;
        const sub = n.k === 'base' ? "Gap tuzilishi: ega, kesim, mustaqil va ergash gap" : n.k === 'rule' ? n.r.en : `${S.words.sets[n.i].lv} · 20 ta akademik so'z`;
        const ic = lk ? I.lock : n.k === 'set' ? I.layers : n.k === 'base' ? I.flag : I.book;
        return `${units[i] ? `<div class="sat-unit"><span>${units[i]}</span></div>` : ''}<div class="sat-node ${n.k === 'set' ? 'word' : n.k === 'base' ? 'base' : ''} ${st ? 'done' : ''} ${lk ? 'lock' : ''} ${isCur ? 'cur' : ''}" data-n="${i}">
          <button class="dot" aria-label="${esc(title)}">${ic}</button><div class="txt"><div class="t">${esc(title)}</div><div class="s">${esc(sub)}</div><div class="stars">${[1, 2, 3].map((k) => I.star(st >= k)).join('')}</div></div>${isCur ? '<span class="go">Boshlash</span>' : ''}</div>`;
      }).join('')}</div>
      <div class="sat-lbl">Yutuqlar · ${nb.length} / ${BADGES.length} <a data-badges>Barchasi</a></div>
      <div class="sat-mini-b" data-badges>${BADGES.map(([id, , , ic]) => `<div class="c ${S.st.badges[id] ? 'on' : ''}">${badgeIcon(ic, 18)}</div>`).join('')}</div>
      ${S.synced ? `<div class="sat-sync">${I.cloud} Natijalar hisobingizga saqlanmoqda</div>` : ''}${NOTE}`, true);
    bindStats(w);
    const dg = $(w, '#satDiag'); if (dg) dg.onclick = () => go(diagIntro);
    const fz = $(w, '#satFromZero'); if (fz) fz.onclick = () => { S.st.diag = { open: 0, skipped: true }; save(); go(() => openNode(nodes[0])); };
    $$(w, '[data-n]').forEach((el) => (el.onclick = () => { const i = +el.dataset.n; if (!unlocked(i)) { toast("Avval oldingi bosqichni yakunlang yoki darajani aniqlash testini topshiring"); return; } go(() => openNode(nodes[i])); }));
    if (cur < nodes.length) setTimeout(() => { const c = $(w, '.sat-node.cur'); if (c && started) c.scrollIntoView({ block: 'center' }); }, 50);
  }
  function openNode(n) { if (n.k === 'base') basicsLesson(); else if (n.k === 'rule') ruleLesson(S.rules.rules.indexOf(n.r)); else setLesson(n.i); }
  function nextNode() { const nodes = pathNodes(); const i = nodes.findIndex((n) => nodeStars(n) === 0); return i >= 0 ? nodes[i] : null; }

  /* ───────── darslar ───────── */
  function basicsLesson() {
    const B = S.rules.basics, st = (S.st.r.basics || {}).stars || 0;
    const w = view(B.t, `<div class="sat-h1">${esc(B.t)}</div><div class="sat-sub">${esc(B.en)}${st ? ` · ${st} yulduz` : ''}</div>
      <div class="sat-box core"><div class="h">${I.flag} Nega bu muhim</div><p>${esc(B.core)}</p></div>
      <div class="sat-box"><div class="h">${I.book} Tushunchalar</div>${B.terms.map((t) => `<div class="sat-term"><div class="t">${esc(t.term)}<span>${esc(t.en)}</span></div><p>${esc(t.uz)}</p>${t.ex.map((e) => `<div class="ex">${esc(e)}</div>`).join('')}</div>`).join('')}</div>
      <button class="sat-btn" id="satGo" style="width:100%;padding:15px">Tekshirish · ${B.qs.length} savol</button>`);
    const start = () => go(() => session({ title: B.t, items: shuffle(B.qs.map((_, i) => () => basicQ(i))), onEnd: (r) => finishLesson(r, { kind: 'base', id: 'basics', again: start }) }));
    $(w, '#satGo').onclick = start; S.keys = (e) => { if (e.key === 'Enter') start(); };
  }
  function ruleLesson(ri) {
    const r = S.rules.rules[ri], st = (S.st.r[r.id] || {}).stars || 0;
    const wk = r.worked, wp = esc(wk.q).split('______');
    const w = view(r.t, `<div class="sat-h1">${esc(r.t)}</div><div class="sat-sub">${esc(r.en)} · Qoida ${ri + 1} / ${S.rules.rules.length}${st ? ` · ${st} yulduz` : ''}</div>
      <div class="sat-box core"><div class="h">${I.book} Asosiy qoida</div><p>${esc(r.core)}</p></div>
      <div class="sat-box"><div class="h">${I.target} SAT'da</div><p>${esc(r.why)}</p></div>
      <div class="sat-box"><div class="h">${I.steps} Testda qanday aniqlaysiz</div><ol class="sat-steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
      <div class="sat-box"><div class="h">${I.layers} Andozalar</div><div class="sat-pat">${r.patterns.map((p) => `<div><b>${esc(p.f)}</b><span>${esc(p.ex)}</span></div>`).join('')}</div></div>
      <div class="sat-box"><div class="h">${I.eye} Ko'p uchraydigan tuzoqlar</div>${r.traps.map((p) => `<div class="sat-trap"><div class="q">${esc(p.uz)}</div><div class="sat-x">${I.x}<span>${esc(p.bad)}</span></div><div class="sat-v">${I.check}<span>${esc(p.ok)}</span></div></div>`).join('')}</div>
      <div class="sat-box sat-work"><div class="h">${I.quiz} Namuna: qadamma-qadam yechim</div><div class="q">${wp[0]}<u>          </u>${wp[1] || ''}</div>
        <ol>${wk.steps.map((s, k) => `<li class="${k === 0 ? 'on' : ''}"><b>${k + 1}</b><span>${esc(s)}</span></li>`).join('')}</ol>
        <button class="sat-btn ghost" id="satStep" style="width:100%;margin-top:10px">Keyingi qadam</button></div>
      <button class="sat-btn" id="satGo" style="width:100%;padding:15px">Mashq · ${r.qs.length} savol</button>
      <div class="sat-kbd">Enter — mashqni boshlash</div>`);
    const lis = $$(w, '.sat-work li'); let k = 1;
    $(w, '#satStep').onclick = () => { if (k < lis.length) { lis[k].classList.add('on'); k++; } if (k >= lis.length) { const b = $(w, '#satStep'); b.disabled = true; b.textContent = 'Yechim tugadi'; const u = $(w, '.sat-work .q u'); if (u) u.textContent = wk.a; } };
    const start = () => go(() => session({ title: r.t, items: shuffle(r.qs.map((_, i) => () => ruleQ(r, i))), onEnd: (res) => finishLesson(res, { kind: 'rule', id: r.id, again: start }) }));
    $(w, '#satGo').onclick = start; S.keys = (e) => { if (e.key === 'Enter') start(); };
  }
  function setLesson(si) {
    const set = S.words.sets[si], list = allWords().filter((x) => x.set === si), l = list.filter((x) => learned(x.w)).length, st = S.st.set[si] || 0;
    const w = view(set.n, `<div class="sat-h1">${esc(set.n)}</div><div class="sat-sub">${esc(set.lv)} · ${l} / ${list.length} o'rganildi${st ? ` · ${st} yulduz` : ''}</div>
      <div class="sat-box"><div class="h">${I.steps} Qanday o'rganamiz</div><ol class="sat-steps"><li>Kartochkalar bilan so'zlarni ko'rib chiqing: avval ma'nosini eslashga urining, keyin kartani aylantiring.</li><li>Sinovda har bir so'z bitta savol bilan tekshiriladi: ma'no, tarjima yoki SAT uslubidagi kontekst savoli.</li><li>Xato qilingan so'zlar takrorlashga tushadi va kerakli kunda qaytib keladi.</li></ol></div>
      <div class="sat-acts"><button class="sat-btn ghost" data-a="cards">${I.cards}Kartochkalar</button><button class="sat-btn" data-a="test">${I.quiz}Sinov · 20</button><button class="sat-btn ghost" data-a="list">${I.book}Ro'yxat</button></div>
      <div id="satList"></div>`);
    $(w, '[data-a=cards]').onclick = () => go(() => cards(list, set.n));
    const start = () => go(() => session({ title: set.n, items: shuffle(list).map((x) => () => wordQ(x, 'mix')), onEnd: (res) => finishLesson(res, { kind: 'set', id: si, again: start }) }));
    $(w, '[data-a=test]').onclick = start;
    $(w, '[data-a=list]').onclick = () => { const box = $(w, '#satList'); box.innerHTML = box.innerHTML ? '' : wordRows(list); bindRows(box); };
  }
  function wordRows(list) {
    return list.map((x, k) => { const b = ws(x.w).b || 0; return `<div class="sat-item" data-item="${k}"><div class="sat-row"><button class="sat-ib" data-say="${esc(x.w)}" aria-label="Tinglash">${I.spk}</button><div class="m"><div class="w">${esc(x.w)} <span class="p">${esc(POS[x.pos] || x.pos)}</span></div><div class="u">${esc(x.uz)}</div></div><div class="sat-dots">${[1, 2, 3, 4, 5].map((j) => `<i class="${b >= j ? 'on' : ''}"></i>`).join('')}</div></div>
      <div class="sat-det"><div class="p" style="color:var(--i5,#6B7280);font-size:13px;margin-bottom:4px">${esc(x.ipa)}</div><div class="def">${esc(x.def)}</div><div class="ex">${exHtml(x)}</div></div></div>`; }).join('');
  }
  function bindRows(w) {
    $$(w, '[data-say]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); say(b.dataset.say); }));
    $$(w, '[data-item]').forEach((it) => ($(it, '.sat-row').onclick = () => it.classList.toggle('open')));
  }

  /* ───────── kartochkalar ───────── */
  function cards(list, title) {
    const order = shuffle(list).sort((a, b) => (ws(a.w).b || 0) - (ws(b.w).b || 0));
    let i = 0, known = 0; const miss = [];
    const draw = () => {
      if (i >= order.length) { save(); return simpleResult(known, order.length, known === order.length ? "Barcha so'zlarni bilasiz. Endi sinovda mustahkamlang." : "Bilmagan so'zlaringiz takrorlash ro'yxatiga qo'shildi.", miss.length ? () => cards(miss, title) : null); }
      const x = order[i];
      const w = view(title, `<div class="sat-qtop"><span style="font-size:13px;color:var(--i5,#6B7280)">${i + 1} / ${order.length}</span><div class="sat-bar"><i style="width:${(i / order.length) * 100}%"></i></div></div>
        <div class="sat-fc" id="fc"><div class="sat-fc-in">
          <div class="sat-face"><div class="big">${esc(x.w)}</div><div class="meta">${esc(POS[x.pos] || x.pos)} · ${esc(x.ipa)}</div><button class="sat-say" data-say>${I.spk} Tinglash</button><div class="hint">Ma'nosini eslang, so'ng kartani bosing</div></div>
          <div class="sat-face back"><div class="uz">${esc(x.uz)}</div><div class="def">${esc(x.def)}</div><div class="ex">${exHtml(x)}</div></div></div></div>
        <div class="sat-two"><button class="sat-btn sat-bad" data-k="0">Bilmayman</button><button class="sat-btn sat-good" data-k="1">Bilaman</button></div>
        <div class="sat-kbd">Probel — aylantirish · 1 yoki chap strelka — bilmayman · 2 yoki o'ng strelka — bilaman</div>`);
      const fc = $(w, '#fc'), flip = () => fc.classList.toggle('flip');
      const mark = (ok) => { grade(x.w, ok); if (ok) known++; else { miss.push(x); vib(); } i++; draw(); };
      fc.onclick = (e) => { if (!e.target.closest('[data-say]')) flip(); };
      $(w, '[data-say]').onclick = () => say(x.w);
      $$(w, '[data-k]').forEach((b) => (b.onclick = () => mark(b.dataset.k === '1')));
      S.keys = (e) => { if (e.key === ' ') { e.preventDefault(); flip(); } else if (e.key === '1' || e.key === 'ArrowLeft') mark(false); else if (e.key === '2' || e.key === 'ArrowRight') mark(true); };
      say(x.w);
    };
    draw();
  }
  function simpleResult(n, of, msg, redo) {
    const w = view('Natija', `<div class="sat-res"><div class="medal ${n / of < 0.6 ? 'low' : ''}">${I.check.replace(/width="18" height="18"/, 'width="46" height="46"')}</div><h2>${n} / ${of}</h2><p>${esc(msg)}</p>
      <div class="sat-col">${redo ? `<button class="sat-btn" id="satRedo">Bilmaganlarni qayta ko'rish</button>` : ''}<button class="sat-btn ghost" id="satBk">Orqaga</button></div></div>`);
    $(w, '#satBk').onclick = () => back(); const rd = $(w, '#satRedo'); if (rd) rd.onclick = redo;
  }

  /* ───────── savollar sessiyasi: ketma-ketlik, XP, izoh ───────── */
  function session(o) {
    const items = o.items; let i = 0, ok = 0, combo = 0, best = 0, xpAns = 0, xpCombo = 0; const miss = [];
    const draw = () => {
      if (i >= items.length) { save(); return o.onEnd({ ok, n: items.length, miss, xpAns, xpCombo, best }); }
      const q = items[i]();
      const isNum = q.type === 'num';
      const right = isNum ? -1 : q.opts.indexOf(q.ans); let done = false; S._right = right; S._q = q;
      const w = view(o.title, `<div class="sat-qtop"><button class="sat-ib" data-quit aria-label="To'xtatish">${I.close}</button><div class="sat-bar"><i style="width:${(i / items.length) * 100}%"></i></div><span class="sat-combo ${combo >= 2 ? 'on' : ''}">${I.flame}${combo}</span>${q.kind === 'math' ? `<button class="sat-ib sat-calcb" data-pad aria-label="Qoralama">${I.pen}</button><button class="sat-ib sat-calcb" data-calc aria-label="Kalkulyator">${I.calc}</button>` : ''}</div>
        <div class="sat-q" id="satQ">${q.html}</div>
        ${isNum ? `<div class="sat-numin"><input id="satNum" inputmode="text" autocomplete="off" spellcheck="false" placeholder="Javob"><button class="sat-btn" id="satChk">Tekshirish</button></div><div class="sat-numprev" id="satPrev"></div><div class="sat-numhint">SAT'dagi kabi: butun son, kasr (3/4) yoki o'nli kasr (0.75). Manfiy son uchun minus qo'ying.</div>`
          : `<div class="sat-opts">${q.opts.map((t, k) => `<button class="sat-opt" data-o="${k}"><i>${'ABCD'[k]}</i><span>${q.kind === 'math' ? window.WDMath.md(t) : esc(t)}</span></button>`).join('')}</div>`}
        <div id="satFb"></div><div class="sat-kbd">${isNum ? 'Enter — tekshirish va davom etish' : '1–4 yoki A–D — javob · Enter — davom etish'} · Esc — chiqish</div>`);
      $(w, '[data-quit]').onclick = () => back();
      const cb0 = $(w, '[data-calc]'); if (cb0) cb0.onclick = () => calcSheet(q.calc, q.cview);
      S.pad = null; const pd0 = $(w, '[data-pad]'); if (pd0) pd0.onclick = () => scratchPad(q);
      if (q.after) q.after($(w, '#satQ'));
      const sb = $(w, '[data-say]'); if (sb) sb.onclick = () => say(q.x.w);
      const next = () => { i++; draw(); };
      const finish = (good, k) => {
        if (!isNum) $$(w, '[data-o]').forEach((b) => { const j = +b.dataset.o; b.disabled = true; if (j === right) b.classList.add('ok'); else if (j === k) b.classList.add('no'); });
        else { const inp = $(w, '#satNum'); inp.disabled = true; inp.classList.add(good ? 'ok' : 'no'); $(w, '#satChk').disabled = true; }
        if (q.blank) { const u = $(w, '.txt u'); if (u) u.textContent = q.ans; }
        let gain = 0;
        if (good) { ok++; combo++; best = Math.max(best, combo); gain = 10; xpAns += 10; if (combo >= 3) { gain += 5; xpCombo += 5; } sfx('correct'); }
        else { combo = 0; miss.push(q); vib(); sfx('wrong'); }
        if (best >= 10) award('combo10'); S.st.combo = Math.max(S.st.combo || 0, best);
        gainXP(gain);
        if (q.x) { grade(q.x.w, good); say(q.x.w); }
        const key = q.kind === 'rule' ? `r:${q.rule.id}:${q.qi}` : q.kind === 'math' ? `m:${q.gen}` : q.x ? `w:${q.x.w}` : null;
        if (key) { if (!good) { if (!S.st.miss.includes(key)) S.st.miss.push(key); } else if (o.notebook && S.st.miss.includes(key)) { S.st.miss = S.st.miss.filter((m) => m !== key); S.st.fixed = (S.st.fixed || 0) + 1; } }
        const cb = $(w, '.sat-combo'); cb.innerHTML = `${I.flame}${combo}`; cb.classList.toggle('on', combo >= 2); if (good && combo >= 2) { cb.classList.remove('pop'); void cb.offsetWidth; cb.classList.add('pop'); }
        if (gain) { const f = document.createElement('div'); f.className = 'sat-float'; f.textContent = `+${gain} XP`; $(w, '#satQ').appendChild(f); }
        const expl = q.kind === 'math' ? `${window.WDMath.steps(q.steps)}${q.postVis ? '<div class="mvis sat-postv"></div>' : ''}${q.calc ? `<button class="sat-btn ghost sat-mini2" data-calc2>${I.calc} Kalkulyatorda ko'rish</button>` : ''}`
          : q.x ? `<b>${esc(q.x.w)}</b> — ${esc(q.x.uz)}<div class="df">${esc(q.x.def)}</div>${q.kind !== 'ctx' ? `<div class="ex">${exHtml(q.x)}</div>` : ''}` : esc(q.why) + (o.showRule && q.rule ? `<div class="df">Qoida: ${esc(q.rule.t)}</div>` : '');
        const praise = combo >= 5 ? `Ketma-ket ${combo} ta!` : pickOne(["To'g'ri!", "Ajoyib!", "Barakalla!", "Aynan shunday!"]);
        $(w, '#satFb').innerHTML = `<div class="sat-fb ${good ? 'good' : 'bad'} ${q.kind === 'math' ? 'mfb' : ''}"><div class="h">${good ? I.check : I.x}${good ? praise : "To'g'ri javob: " + (q.kind === 'math' ? `<span class="mans2">${window.WDMath.md(q.ansShow)}</span>` : esc(q.ans))}</div><div class="b">${expl}</div><button class="sat-btn" id="satNext">${i + 1 < items.length ? 'Davom etish' : 'Natijani ko\'rish'}</button></div>`;
        $(w, '#satNext').onclick = next;
        const pv = $(w, '.sat-postv'); if (pv) q.postVis(pv);
        const c2 = $(w, '[data-calc2]'); if (c2) c2.onclick = () => calcSheet(q.calc, q.cview);
        setTimeout(() => { const nb = $(w, '#satNext'); if (nb) nb.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, 50);
        done = true;
      };
      const answer = (k) => { if (done || k < 0 || k >= q.opts.length) return; finish(k === right, k); };
      const answerNum = () => { if (done) return; const v = $(w, '#satNum').value.trim(); if (!v) { $(w, '#satNum').focus(); return; } finish(q.check(v)); };
      if (isNum) { $(w, '#satChk').onclick = answerNum; const inp = $(w, '#satNum'); inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); done ? next() : answerNum(); } }; inp.oninput = () => { inp.value = inp.value.replace(/[^0-9.,/\-−]/g, ''); const pv = $(w, '#satPrev'); if (pv && window.WDMath) { const t = window.WDMath.inputTex(inp.value); pv.innerHTML = t && /\d/.test(t) ? `Javobingiz: ${window.WDMath.tx(t)}` : ''; } }; setTimeout(() => inp.focus(), 60); }
      else $$(w, '[data-o]').forEach((b) => (b.onclick = () => answer(+b.dataset.o)));
      S.keys = (e) => {
        if (!done && !isNum) { const a = '1234'.indexOf(e.key), b = 'abcd'.indexOf(String(e.key).toLowerCase()); if (a >= 0 || b >= 0) answer(a >= 0 ? a : b); }
        else if (done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); next(); }
      };
    };
    draw();
  }
  async function finishLesson(r, ctx) {
    const pct = r.n ? r.ok / r.n : 0, stars = pct === 1 ? 3 : pct >= 0.8 ? 2 : pct >= 0.6 ? 1 : 0;
    const bonus = r.n >= 5 && stars ? 20 : 0, perfect = pct === 1 ? 20 : 0;
    gainXP(bonus + perfect);
    let prev = 0;
    if (ctx.kind === 'set') { prev = S.st.set[ctx.id] || 0; S.st.set[ctx.id] = Math.max(prev, stars); }
    else if (ctx.kind === 'math') { const o = S.st.m[ctx.id] || {}; prev = o.stars || 0; S.st.m[ctx.id] = { best: Math.max(o.best || 0, r.ok), stars: Math.max(prev, stars) }; if (stars) award('math1'); }
    else if (ctx.kind === 'rule' || ctx.kind === 'base') { const o = S.st.r[ctx.id] || {}; prev = o.stars || 0; S.st.r[ctx.id] = { best: Math.max(o.best || 0, r.ok), stars: Math.max(prev, stars) }; }
    if (stars) award('first'); if (ctx.kind === 'base' && stars) award('basics'); if (pct === 1) award('perfect');
    checkBadges(); save();
    try { if (typeof window.addXP === 'function') window.addXP(r.ok + (stars ? 5 : 0) + (perfect ? 5 : 0)); } catch (e) {}
    try { window.__wdDailyProgress && window.__wdDailyProgress('xp', 0); } catch (e) {}
    const total = r.xpAns + r.xpCombo + bonus + perfect, L = level(S.st.xp);
    const nx = ctx.kind === 'math' ? mathNext() : nextNode();
    const isSet = ctx.kind === 'set';
    const msg = stars === 3 ? (isSet ? "Mukammal natija. Bu to'plam so'zlarini to'liq bilasiz." : "Mukammal natija. Bu mavzuni to'liq o'zlashtirdingiz.")
      : stars === 2 ? "Juda yaxshi. Xatolarni ko'rib chiqsangiz, uch yulduzga yetasiz."
      : stars === 1 ? (isSet ? "Yaxshi boshlanish. Bilmagan so'zlarni kartochkalarda takrorlab, yana urinib ko'ring." : "Yaxshi boshlanish. Izohlarni qayta o'qib, yana bir bor urinib ko'ring.")
      : (isSet ? "Bu so'zlar hali yangi. Avval kartochkalar bilan tanishib chiqing, so'ng sinovni qayta topshiring — keyingi bosqich 60% dan keyin ochiladi." : "Bu mavzu hali qiyin. Qoidani qayta o'qing va xatolar ustida ishlang — keyingi bosqich 60% dan keyin ochiladi.");
    const w = view('Natija', `<div class="sat-res">
      <div class="medal ${stars ? '' : 'low'}">${stars ? sv('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9L12 2.8z" fill="currentColor"/>', 50) : I.steps.replace(/width="20" height="20"/, 'width="46" height="46"')}</div>
      <h2>${r.ok} / ${r.n} to'g'ri</h2><div class="stars3">${[1, 2, 3].map((k) => I.star(stars >= k)).join('')}</div><p>${esc(msg)}</p>
      <div class="sat-xpl"><div><span>To'g'ri javoblar</span><b>+${r.xpAns} XP</b></div>${r.xpCombo ? `<div><span>Ketma-ketlik bonusi (eng uzuni ${r.best})</span><b>+${r.xpCombo} XP</b></div>` : ''}${bonus ? `<div><span>Dars yakuni</span><b>+${bonus} XP</b></div>` : ''}${perfect ? `<div><span>Xatosiz natija</span><b>+${perfect} XP</b></div>` : ''}<div class="t"><span>Jami</span><b>+${total} XP</b></div>
        <div style="display:block;padding-top:8px"><div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--i5,#6B7280)"><span>${L.n}-daraja · ${esc(L.title)}</span><span>${S.st.xp - L.lo} / ${L.hi - L.lo} XP</span></div><div class="sat-xpbar"><i style="width:${Math.round(L.pct * 100)}%"></i></div></div></div>
      ${r.miss.length ? `<div class="sat-miss"><div class="h">Xatolar · ${r.miss.length}</div>${r.miss.slice(0, 12).map((q) => `<div class="r"><b>${q.kind === 'math' ? window.WDMath.md(q.ansShow) : esc(q.x ? q.x.w : q.ans)}</b><span>${esc(q.x ? q.x.uz : q.rule ? q.rule.t : q.lessonT || '')}</span></div>`).join('')}</div>` : ''}
      <div class="sat-col">${r.miss.length ? `<button class="sat-btn" id="satRedo">Xatolar ustida ishlash · ${r.miss.length}</button>` : ''}
        ${stars && nx ? `<button class="sat-btn ${r.miss.length ? 'ghost' : 'ok'}" id="satNextN">Keyingi bosqich</button>` : ''}
        <button class="sat-btn ghost" id="satAg">Qayta urinish</button><button class="sat-btn ghost" id="satHome">Yo'lga qaytish</button></div></div>`);
    const rd = $(w, '#satRedo'); if (rd) rd.onclick = () => { const qs = r.miss.map((q) => q.kind === 'math' ? () => mathQ(q.gen) : q.x ? () => wordQ(q.x, 'mix') : q.rule ? () => ruleQ(q.rule, q.qi) : () => q); go(() => session({ title: 'Xatolar ustida ishlash', items: qs, notebook: true, showRule: true, onEnd: (rr) => { save(); simpleResult(rr.ok, rr.n, rr.ok === rr.n ? "Barcha xatolar tuzatildi." : "Qolgan xatolar daftarda saqlandi.", null); } })); };
    const nn = $(w, '#satNextN'); if (nn) nn.onclick = () => { S.stack = []; if (ctx.kind === 'math') { S.tab = 'mpath'; go(() => mathLesson(nx)); } else { S.tab = 'path'; go(() => openNode(nx)); } };
    $(w, '#satAg').onclick = () => { S.stack.pop(); ctx.again(); };
    $(w, '#satHome').onclick = () => { S.stack = []; S.tab = ctx.kind === 'math' ? 'mpath' : 'path'; home(); };
    S.keys = (e) => { if (e.key === 'Enter') (nn || $(w, '#satAg')).click(); };
    if (stars === 3) { try { window.fireConfetti && window.fireConfetti(); } catch (e) {} sfx('victory'); }
    await flushEvents();
  }

  /* ───────── daraja aniqlash testi ───────── */
  function diagIntro() {
    const w = view('Darajani aniqlash', `<div class="sat-h1">Darajani aniqlash</div><div class="sat-sub">20 savol · taxminan 8 daqiqa</div>
      <div class="sat-box"><div class="h">${I.steps} Qanday o'tadi</div><ol class="sat-steps"><li>Har bir Writing qoidasidan bittadan savol (12 ta) va turli darajadagi 8 ta so'z savoli.</li><li>Bilmasangiz taxmin qilmang — eng to'g'ri tuyulgan variantni tanlang, natija shunda aniqroq chiqadi.</li><li>Oxirida qaysi qoidalar zaif ekanini ko'rasiz, o'zlashtirgan bo'limlaringiz yo'lda ochiladi.</li></ol></div>
      <button class="sat-btn" id="satGo" style="width:100%;padding:15px">Testni boshlash</button>`);
    const R = S.rules.rules, ws8 = [0, 1, 3, 4, 6, 7, 8, 9].map((si) => pickOne(allWords().filter((x) => x.set === si)));
    const items = [...R.map((r) => { const qi = Math.floor(Math.random() * r.qs.length); return () => ruleQ(r, qi); }), ...ws8.map((x) => () => wordQ(x, 'ctx'))];
    const start = () => go(() => session({ title: 'Darajani aniqlash', items: shuffle(items), showRule: true, onEnd: diagEnd }));
    $(w, '#satGo').onclick = start; S.keys = (e) => { if (e.key === 'Enter') start(); };
  }
  async function diagEnd(r) {
    const wrongRules = new Set(r.miss.filter((q) => q.rule).map((q) => q.rule.id));
    const nodes = pathNodes();
    let open = nodes.findIndex((n, i) => i > 0 && n.k === 'rule' && wrongRules.has(n.r.id)); if (open < 0) open = nodes.length - 1;
    open = Math.max(1, open - 1);   // birinchi zaif qoidadan oldingi so'z to'plamigacha ochiladi
    S.st.diag = { open, at: Date.now(), ok: r.ok, n: r.n, weak: [...wrongRules] }; award('diag'); save();
    const ruleOk = S.rules.rules.length - wrongRules.size, wordOk = r.n - S.rules.rules.length - r.miss.filter((q) => q.x).length;
    const w = view('Natija', `<div class="sat-res"><div class="medal">${I.target.replace(/width="20" height="20"/, 'width="46" height="46"')}</div><h2>${r.ok} / ${r.n} to'g'ri</h2>
      <p>Qoidalar: ${ruleOk} / ${S.rules.rules.length} · So'zlar: ${wordOk} / 8</p></div>
      ${wrongRules.size ? `<div class="sat-lbl">Ustida ishlash kerak bo'lgan qoidalar</div>${S.rules.rules.filter((x) => wrongRules.has(x.id)).map((x) => `<button class="sat-row" data-r="${S.rules.rules.indexOf(x)}"><div class="m"><div class="w">${esc(x.t)}</div><div class="u">${esc(x.en)}</div></div><span class="ch">${I.chev}</span></button>`).join('')}` : `<div class="sat-box"><p>Barcha qoidalar bo'yicha to'g'ri javob berdingiz. Yo'lda ularni yulduzlar uchun mustahkamlang.</p></div>`}
      <div class="sat-col" style="margin-top:14px"><button class="sat-btn" id="satPath">O'quv yo'liga o'tish</button></div>`);
    $$(w, '[data-r]').forEach((b) => (b.onclick = () => go(() => ruleLesson(+b.dataset.r))));
    $(w, '#satPath').onclick = () => { S.stack = []; S.tab = 'path'; home(); };
    await flushEvents();
  }

  /* ───────── kutubxona: so'zlar va qoidalar ───────── */
  function wordsHome() {
    const all = allWords(), lw = all.filter((x) => learned(x.w)).length, dueN = all.filter((x) => due(x.w)).length, seen = all.filter((x) => ws(x.w).b > 0).length;
    const w = view('SAT tayyorgarlik', `${statsHtml()}
      <div class="sat-banner"><div class="ic">${I.layers}</div><div><h3>${lw} / ${all.length} so'z o'rganildi</h3><p>${dueN ? `${dueN} ta so'zni takrorlash vaqti keldi. Takrorlash so'zni uzoq muddatli xotiraga o'tkazadi.` : seen ? "Hozircha takrorlash yo'q. Yangi to'plamni davom ettiring." : "Kartochkalardan boshlang, so'ng sinov bilan mustahkamlang."}</p>
        <div class="row"><button class="sat-btn w" id="satDue" ${dueN ? '' : 'disabled'}>Takrorlash${dueN ? ` · ${dueN}` : ''}</button><button class="sat-btn tr" id="satMixW">Aralash test</button></div></div></div>
      <div class="sat-lbl">To'plamlar</div>
      <div class="sat-grid">${S.words.sets.map((s, i) => { const l = s.w.filter((x) => learned(x[0])).length, st = S.st.set[i] || 0; return `<button class="sat-card" data-set="${i}"><div class="k">${esc(s.lv)}</div><div class="t">${esc(s.n)}</div><div class="sat-bar"><i style="width:${(l / s.w.length) * 100}%"></i></div><div class="s" style="display:flex;justify-content:space-between;align-items:center"><span>${l} / ${s.w.length}</span><span style="display:flex;color:var(--i3,#C7CDD8)">${[1, 2, 3].map((k) => I.star(st >= k)).join('')}</span></div></button>`; }).join('')}</div>${NOTE}`, true);
    bindStats(w);
    $(w, '#satDue').onclick = () => { const list = shuffle(all.filter((x) => due(x.w))).slice(0, 20); go(() => session({ title: 'Takrorlash', items: list.map((x) => () => wordQ(x, 'mix')), onEnd: (r) => { flushEvents(); simpleResult(r.ok, r.n, `+${r.xpAns + r.xpCombo} XP. Xato qilingan so'zlar yana takrorlashga qaytadi.`, null); } })); };
    $(w, '#satMixW').onclick = () => { const pool = all.filter((x) => ws(x.w).b > 0); const list = shuffle(pool.length >= 10 ? pool : all.filter((x) => x.set === 0)).slice(0, 20); go(() => session({ title: 'Aralash test', items: list.map((x) => () => wordQ(x, 'mix')), onEnd: (r) => { flushEvents(); simpleResult(r.ok, r.n, `+${r.xpAns + r.xpCombo} XP to'plandi.`, null); } })); };
    $$(w, '[data-set]').forEach((b) => (b.onclick = () => go(() => setLesson(+b.dataset.set))));
  }
  function rulesHome() {
    const R = S.rules.rules, row = (t, en, st, attr) => `<button class="sat-row" ${attr}><div class="m"><div class="w">${esc(t)}</div><div class="u">${esc(en)}</div></div><span class="stars">${[1, 2, 3].map((k) => I.star(st >= k)).join('')}</span><span class="ch">${I.chev}</span></button>`;
    const w = view('SAT tayyorgarlik', `${statsHtml()}
      <div class="sat-banner"><div class="ic">${I.book}</div><div><h3>Writing qoidalari</h3><p>SAT'dagi grammatika va tinish belgilari savollari shu ${R.length} ta qoidaga tayanadi. Har birida qoida, testda aniqlash qadamlari, tuzoqlar, yechilgan namuna va 12 ta mashq.</p>
        <div class="row"><button class="sat-btn w" id="satMix">Aralash test · 15</button></div></div></div>
      <div class="sat-lbl">Boshlang'ich</div>${row(S.rules.basics.t, S.rules.basics.en, (S.st.r.basics || {}).stars || 0, 'data-basic')}
      <div class="sat-lbl">Qoidalar</div>${R.map((r, i) => row(`${i + 1}. ${r.t}`, r.en, (S.st.r[r.id] || {}).stars || 0, `data-rule="${i}"`)).join('')}${NOTE}`, true);
    bindStats(w);
    $(w, '[data-basic]').onclick = () => go(basicsLesson);
    $(w, '#satMix').onclick = () => { const all = R.flatMap((r) => r.qs.map((_, qi) => [r, qi])); const pick = shuffle(all).slice(0, 15); go(() => session({ title: 'Aralash test', items: pick.map(([r, qi]) => () => ruleQ(r, qi)), showRule: true, onEnd: (r) => { flushEvents(); simpleResult(r.ok, r.n, `+${r.xpAns + r.xpCombo} XP. Xato qilingan savollar daftarga yozildi.`, null); } })); };
    $$(w, '[data-rule]').forEach((b) => (b.onclick = () => go(() => ruleLesson(+b.dataset.rule))));
  }
  function bookHome() {
    if (!window.WDMath && S.st.miss.some((k) => k.startsWith('m:'))) mathReady().then((ok) => { if (ok && S.el && S.tab === 'book' && !S.stack.length) bookHome(); });
    const items = S.st.miss.map((k) => { const p = k.split(':'); if (p[0] === 'm') { if (!window.WDMath) return null; const l = window.WDMath.lessons.find((x) => x.gens.includes(p[1])); return l ? { k, m: p[1], l } : null; } if (p[0] === 'r') { const r = S.rules.rules.find((x) => x.id === p[1]); return r && r.qs[+p[2]] ? { k, r, qi: +p[2] } : null; } const x = allWords().find((y) => y.w === p[1]); return x ? { k, x } : null; }).filter(Boolean);
    const byRule = {}; items.filter((i) => i.r).forEach((i) => (byRule[i.r.t] = (byRule[i.r.t] || 0) + 1));
    items.filter((i) => i.m).forEach((i) => (byRule['Math: ' + i.l.t] = (byRule['Math: ' + i.l.t] || 0) + 1));
    const wordsN = items.filter((i) => i.x).length;
    const w = view('SAT tayyorgarlik', `${statsHtml()}
      <div class="sat-banner"><div class="ic">${I.note}</div><div><h3>Xatolar daftari</h3><p>${items.length ? `Bu yerda ${items.length} ta savol turibdi: ular to'g'ri yechilgandan keyin daftardan o'chadi. Har bir tuzatilgan xato — eng tez o'sish yo'li.` : "Daftar bo'sh. Darslarda xato qilgan savollaringiz shu yerga yoziladi va keyin alohida qayta ishlanadi."}</p>
        ${items.length ? `<div class="row"><button class="sat-btn w" id="satFix">Xatolarni ishlash · ${Math.min(items.length, 20)}</button></div>` : ''}</div></div>
      ${items.length ? `<div class="sat-lbl">Mavzular bo'yicha</div>${Object.entries(byRule).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<div class="sat-row"><div class="m"><div class="w">${esc(t)}</div></div><b>${n}</b></div>`).join('')}${wordsN ? `<div class="sat-row"><div class="m"><div class="w">So'zlar</div></div><b>${wordsN}</b></div>` : ''}` : ''}
      <div class="sat-lbl">Tuzatilgan xatolar</div><div class="sat-row"><div class="m"><div class="w">${S.st.fixed || 0} ta</div><div class="u">10 tasi uchun "Xatodan saboq" yutug'i beriladi</div></div></div>${NOTE}`, true);
    bindStats(w);
    const fx = $(w, '#satFix'); if (fx) fx.onclick = () => go(() => session({ title: 'Xatolar daftari', items: shuffle(items).slice(0, 20).map((i) => (i.m ? () => mathQ(i.m) : i.r ? () => ruleQ(i.r, i.qi) : () => wordQ(i.x, 'mix'))), notebook: true, showRule: true, onEnd: async (r) => { checkBadges(); save(); await flushEvents(); simpleResult(r.ok, r.n, r.ok === r.n ? "Barcha xatolar tuzatildi." : `${r.ok} ta xato tuzatildi. Qolganlari daftarda.`, null); } }));
  }
  function home() {
    S.stack = []; S.events = S.events || [];
    if (S.sec === 'math') { mathReady().then((ok) => { if (!S.el) return; if (!ok) { view('SAT Math', `<div class="sat-empty">Matematika bo'limi yuklanmadi. Internetni tekshirib, qayta oching.</div>`, true); return; } ({ mpath: mathPath, mtopics: mathTopics, calc: calcView, book: bookHome }[S.tab] || mathPath)(); flushEvents(); }); return; }
    ({ path: pathHome, words: wordsHome, rules: rulesHome, book: bookHome }[S.tab] || pathHome)(); flushEvents();
  }

  /* ───────── MATH bo'limi ───────── */
  let mathP = null;
  function loadJs(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  let manP = null, shapeP = null;
  const coreManifest = () => manP || (manP = fetch('sat/core/manifest.json', { cache: 'no-cache' }).then((r) => r.json()).catch((e) => { manP = null; throw e; }));
  const loadShapes = () => window.WDShape ? Promise.resolve() : shapeP || (shapeP = coreManifest().then((m) => loadJs('sat/core/' + m.satshape)).catch((e) => { shapeP = null; throw e; }));
  function mathReady() {
    if (window.__wdmV3 && window.__wdcV3 && window.katex) return Promise.resolve(true);
    if (!mathP) mathP = coreManifest().then((m) => { window.SAT_VENDOR_BASE = '/vendor/'; return Promise.all([window.__wdcV3 ? 0 : loadJs('sat/core/' + m.satcalc), window.__wdmV3 ? 0 : loadJs('sat/core/' + m.satm)]); }).then(() => window.WDMath.ready()).then((ok) => !!ok, () => { mathP = null; return false; });
    return mathP;
  }
  const ML = () => window.WDMath.lessons;
  const mStars = (id) => ((S.st.m[id] || {}).stars || 0);
  function mathQ(gen, lessonT) {
    const M = window.WDMath, q = M.make(gen);
    const calc = q.calc || (q.vis && q.vis.t === 'graph' ? q.vis.exprs.filter((e) => typeof e === 'string') : null), cview = q.calcView || (q.vis && q.vis.view) || null;
    const l = lessonT || (M.lessons.find((x) => x.gens.includes(gen)) || {}).t || '';
    const pre = !!q.vis && !['graph', 'numline'].includes(q.vis.t);   // grafik va son o'qi javobni ko'rsatib qo'yadi — ular yechimda chiqadi
    return { kind: 'math', gen, type: q.type, opts: q.type === 'mc' ? shuffle(q.opts) : q.opts, ans: q.ans, ansShow: M.ansTex(q), check: (v) => M.check(q, v), steps: q.steps, calc, cview, lessonT: l, qtext: q.q,
      html: `<div class="ask">${esc(l)}</div><div class="mqx">${M.md(q.q)}</div>${pre ? '<div class="mvis"></div>' : ''}`,
      after: (el) => { const v = $(el, '.mvis'); if (v && pre) M.vis(v, q.vis); },
      postVis: q.vis && !pre ? (el) => M.vis(el, q.vis) : null };
  }
  function mathNext() { const l = ML().find((x) => mStars(x.id) === 0); return l || null; }
  const UNIT_TXT = ["Arifmetika va algebra tili: SAT'ning hamma bo'limlari shu poydevorga quriladi.", "SAT Math savollarining ~35% i: chiziqli tenglama, tengsizlik, funksiya va sistemalar.", "~35%: kvadrat, ko'rsatkichli funksiyalar va murakkab ifodalar.", "~15%: foiz, nisbat, statistika, ehtimollik va grafik o'qish.", "~15%: burchak, uchburchak, yuza, hajm, aylana va trigonometriya."];
  function mathPath() {
    const Ls = ML(), open = S.st.mdiag ? S.st.mdiag.open || 0 : 0;
    let cur = Ls.findIndex((l) => mStars(l.id) === 0); if (cur < 0) cur = Ls.length;
    const unlocked = (i) => i <= Math.max(cur, open) || mStars(Ls[i].id) > 0;
    const started = Ls.some((l) => mStars(l.id) > 0);
    const doneN = Ls.filter((l) => mStars(l.id) > 0).length;
    const w = view('SAT Math', `${statsHtml()}
      ${!S.st.mdiag && !started ? `<div class="sat-banner"><div class="ic">${I.func}</div><div><h3>Matematikani noldan boshlaymiz</h3><p>28 dars yozma hisoblashdan trigonometriyagacha olib boradi. Biroz bilsangiz, 15 savollik test o'zlashtirgan darslaringizni ochib beradi.</p><div class="row"><button class="sat-btn w" id="satFromZero">Noldan boshlash</button><button class="sat-btn tr" id="satDiag">Darajani aniqlash</button></div></div></div>` : ''}
      <div class="sat-mprog"><div><b>${doneN} / ${Ls.length}</b><span>dars yakunlangan</span></div><div class="sat-xpbar"><i style="width:${Math.round(doneN / Ls.length * 100)}%"></i></div></div>
      <div class="sat-path">${Ls.map((l, i) => {
        const st = mStars(l.id), lk = !unlocked(i), isCur = i === cur && !lk, u = window.WDMath.units[l.u];
        const head = i === 0 || Ls[i - 1].u !== l.u ? `<div class="sat-unit"><span>${l.u + 1}-bo'lim · ${esc(u.t)}</span><span class="en">${esc(u.en)}</span></div><div class="sat-unit-d">${esc(UNIT_TXT[l.u])}</div>` : '';
        return `${head}<div class="sat-node math ${st ? 'done' : ''} ${lk ? 'lock' : ''} ${isCur ? 'cur' : ''}" data-n="${i}">
          <button class="dot" aria-label="${esc(l.t)}">${lk ? I.lock : `<span class="num">${i + 1}</span>`}</button><div class="txt"><div class="t">${esc(l.t)}</div><div class="s">${esc(l.en)}</div><div class="stars">${[1, 2, 3].map((k) => I.star(st >= k)).join('')}</div></div>${isCur ? '<span class="go">Boshlash</span>' : ''}</div>`;
      }).join('')}</div>
      ${S.synced ? `<div class="sat-sync">${I.cloud} Natijalar hisobingizga saqlanmoqda</div>` : ''}${NOTE}`, true);
    bindStats(w);
    const dg = $(w, '#satDiag'); if (dg) dg.onclick = () => go(mathDiagIntro);
    const fz = $(w, '#satFromZero'); if (fz) fz.onclick = () => { S.st.mdiag = { open: 0, skipped: true }; save(); go(() => mathLesson(Ls[0])); };
    $$(w, '[data-n]').forEach((el) => (el.onclick = () => { const i = +el.dataset.n; if (!unlocked(i)) { toast("Avval oldingi darsni yakunlang yoki darajani aniqlash testini topshiring"); return; } go(() => mathLesson(Ls[i])); }));
    if (cur < Ls.length && started) setTimeout(() => { const c = $(w, '.sat-node.cur'); if (c) c.scrollIntoView({ block: 'center' }); }, 50);
  }
  function mathLesson(l) {
    const M = window.WDMath, st = mStars(l.id), idx = ML().indexOf(l), wk = l.worked;
    const w = view(l.t, `<div class="sat-h1">${esc(l.t)}</div><div class="sat-sub">${esc(l.en)} · Dars ${idx + 1} / ${ML().length}${st ? ` · ${st} yulduz` : ''}</div>
      ${l.cards.map((c, k) => `<div class="sat-box mcard ${k === 0 ? 'first' : ''}"><div class="h"><span class="mk">${k + 1}</span><span>${M.md(c.h)}</span></div>${c.p ? `<p>${M.md(c.p)}</p>` : ''}<div class="mvis" data-v="${k}"></div></div>`).join('')}
      <div class="sat-box sat-work"><div class="h">${I.quiz} Namuna: qadamma-qadam yechim</div><div class="q mqx">${M.md(wk.q)}</div>
        <ol>${wk.steps.map((s, k) => `<li class="${k === 0 ? 'on' : ''}"><b>${k + 1}</b><span>${M.steps([s])}</span></li>`).join('')}</ol>
        <button class="sat-btn ghost" id="satStep" style="width:100%;margin-top:10px">Keyingi qadam</button></div>
      ${l.calc ? `<button class="sat-btn ghost" id="satCalc" style="width:100%;margin-bottom:12px">${I.calc} Kalkulyatorda ochish</button>` : ''}
      <button class="sat-btn" id="satGo" style="width:100%;padding:15px">Mashq · 10 savol</button>
      <div class="sat-kbd">Har safar yangi sonlar bilan savollar · Enter — mashqni boshlash</div>`);
    l.cards.forEach((c, k) => { if (c.v) M.vis($(w, `[data-v="${k}"]`), c.v); });
    const lis = $$(w, '.sat-work li'); let k = 1;
    $(w, '#satStep').onclick = () => { if (k < lis.length) { lis[k].classList.add('on'); k++; } if (k >= lis.length) { const b = $(w, '#satStep'); b.disabled = true; b.textContent = 'Yechim tugadi'; } };
    const cb = $(w, '#satCalc'); if (cb) cb.onclick = () => calcSheet(l.calc, l.cv);
    const start = () => go(() => session({ title: l.t, items: Array.from({ length: 10 }, (_, i) => () => mathQ(l.gens[i % l.gens.length], l.t)), onEnd: (res) => finishLesson(res, { kind: 'math', id: l.id, again: start }) }));
    $(w, '#satGo').onclick = start; S.keys = (e) => { if (e.key === 'Enter') start(); };
  }
  function mathTopics() {
    const M = window.WDMath;
    const w = view('SAT Math', `<div class="sat-banner"><div class="ic">${I.target}</div><div><h3>Aralash mashq</h3><p>Haqiqiy SAT'dagidek: turli mavzulardan savollar, variantli va javobni o'zingiz yozadigan (grid-in) turlarda.</p><div class="row"><button class="sat-btn w" id="satMix">Barcha o'tilgan mavzulardan · 15</button></div></div></div>
      ${M.units.map((u) => { const ls = M.lessons.filter((l) => l.u === u.id), d = ls.filter((l) => mStars(l.id) > 0).length; return `<div class="sat-lbl">${u.id + 1}. ${esc(u.t)} <a data-unit="${u.id}">Bo'lim mashqi</a></div>
        ${ls.map((l) => `<div class="sat-row" data-l="${l.id}" style="cursor:pointer"><div class="m"><div class="w">${esc(l.t)}</div><div class="u">${esc(l.en)}</div></div><div class="stars sm">${[1, 2, 3].map((k) => I.star(mStars(l.id) >= k)).join('')}</div></div>`).join('')}<div class="sat-row-sub">${d} / ${ls.length} yakunlangan</div>`; }).join('')}${NOTE}`, true);
    $$(w, '[data-l]').forEach((r) => (r.onclick = () => go(() => mathLesson(M.lessons.find((l) => l.id === r.dataset.l)))));
    const mix = (ls, n, title) => { const gens = ls.flatMap((l) => l.gens); go(() => session({ title, items: shuffle(Array.from({ length: n }, (_, i) => gens[i % gens.length])).map((g) => () => mathQ(g)), onEnd: async (r) => { checkBadges(); save(); await flushEvents(); simpleResult(r.ok, r.n, r.ok / r.n >= 0.8 ? "Zo'r natija. Bu mavzular mustahkam." : "Xatolar daftarga yozildi — ularni alohida ishlang.", null); } })); };
    $$(w, '[data-unit]').forEach((a) => (a.onclick = () => { const u = +a.dataset.unit; mix(M.lessons.filter((l) => l.u === u), 12, M.units[u].t); }));
    $(w, '#satMix').onclick = () => { let ls = M.lessons.filter((l) => mStars(l.id) > 0); if (ls.length < 3) ls = M.lessons.slice(0, Math.max(3, ls.length)); mix(ls, 15, 'Aralash mashq'); };
  }
  function calcView() {
    const w = view('Kalkulyator', `<div class="sat-calcbox" id="satCalcBox"></div>`, true);
    S.calc = window.WDCalc.mount($(w, '#satCalcBox'), { exprs: S.calcExprs || ['y=x^2-2x-3', ''] });
    award('calc'); checkBadges(); save(); flushEvents();
  }
  function calcSheet(exprs, view) {
    if (!window.WDCalc) return;
    const d = document.createElement('div'); d.className = 'sat-csheet';
    d.innerHTML = `<div class="sat-cs-in"><div class="sat-cs-bar"><b>Kalkulyator</b><button class="sat-ib" aria-label="Yopish">${I.close}</button></div><div class="sat-cs-box"></div></div>`;
    S.el.appendChild(d); requestAnimationFrame(() => d.classList.add('on'));
    const c = window.WDCalc.mount($(d, '.sat-cs-box'), { exprs: (exprs || []).concat(['']), view: view || undefined });
    const prevKeys = S.keys;
    const shut = () => { try { c.destroy && c.destroy(); } catch (e) {} d.classList.remove('on'); setTimeout(() => d.remove(), 220); S.keys = prevKeys; document.removeEventListener('keydown', esc2, true); };
    const esc2 = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } };
    document.addEventListener('keydown', esc2, true);
    S.keys = null; $(d, '.sat-cs-bar .sat-ib').onclick = shut; d.onclick = (e) => { if (e.target === d) shut(); };
    award('calc');
  }
  /* ───────── qoralama: katak daftar (barmoq, stilus yoki sichqoncha bilan yozish) ───────── */
  function scratchPad(q) {
    const d = document.createElement('div'); d.className = 'sat-pd';
    const COLS = ['#12172B', '#2F6FED', '#E8374A'];
    d.innerHTML = `<div class="sat-pd-in"><div class="sat-pd-bar"><b>Qoralama</b>
        <div class="sat-pd-tools">${COLS.map((c, i) => `<button class="sat-pd-sw ${i === 0 ? 'on' : ''}" data-col="${c}" style="--c:${c}" aria-label="Rang"></button>`).join('')}
        <button class="sat-ib sat-pd-t sat-pd-shp" data-shp aria-pressed="false" aria-label="Shakl rejimi: har chiziq tekislanadi" title="Har chiziq shaklga tekislanadi">Shakl</button><button class="sat-ib sat-pd-t" data-er aria-label="O'chirg'ich">${I.eraser}</button><button class="sat-ib sat-pd-t" data-undo aria-label="Orqaga qaytarish">${I.undo}</button><button class="sat-ib sat-pd-t" data-clr aria-label="Tozalash">${I.trash}</button></div>
        <button class="sat-ib sat-pd-t" data-x aria-label="Yopish">${I.close}</button></div>
      <div class="sat-pd-q">${window.WDMath ? window.WDMath.md(q.qtext || '') : ''}</div>
      <div class="sat-pd-paper"><canvas class="sat-pd-cv"></canvas><div class="sat-pd-hint">Chizib, oxirida barmoqni yarim soniya ushlab turing — shakl o'zi tekislanadi</div><div class="sat-pd-toast" role="status" aria-live="polite"></div></div></div>`;
    S.el.appendChild(d); requestAnimationFrame(() => d.classList.add('on'));
    const cv = $(d, '.sat-pd-cv'), paper = $(d, '.sat-pd-paper'), ctx = cv.getContext('2d');
    q._pad = q._pad || []; const strokes = q._pad;
    let col = COLS[0], er = false, cur = null, penSeen = false, dpr = 1, W = 0, H = 0, shp = false, hold = 0, tt = 0;
    const SH = () => window.WDShape;
    if (!SH()) loadShapes().then(() => redraw(), () => {});
    const toast = (t) => { const el = $(d, '.sat-pd-toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 1300); };
    // chiziqni tanilgan shaklga almashtirish (tanilmasa o'zgarmaydi)
    const snap = (st) => {
      if (!SH() || !st || st.er || st.t) return false;
      const r = SH().recognize(st.pts); if (!r) return false;
      const k = strokes.indexOf(st); if (k < 0) return false;
      strokes[k] = Object.assign({}, r, { col: st.col, w: st.w }); redraw(); toast(r.name); $(d, '.sat-pd-hint') && $(d, '.sat-pd-hint').remove(); return true;
    };
    const size = () => { const r = paper.getBoundingClientRect(); if (!r.width || !r.height) return; dpr = window.devicePixelRatio || 1; W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); redraw(); };
    const drawStroke = (st) => {
      if (st.t) { if (SH()) SH().drawItem(ctx, st); return; }
      const p = st.pts; if (!p.length) return;
      ctx.save(); ctx.globalCompositeOperation = st.er ? 'destination-out' : 'source-over'; ctx.strokeStyle = st.col; ctx.fillStyle = st.col; ctx.lineWidth = st.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (p.length === 1) { ctx.beginPath(); ctx.arc(p[0][0], p[0][1], st.w / 2, 0, 7); ctx.fill(); ctx.restore(); return; }
      ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]);
      for (let i = 1; i < p.length - 1; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; ctx.quadraticCurveTo(p[i][0], p[i][1], mx, my); }
      ctx.lineTo(p[p.length - 1][0], p[p.length - 1][1]); ctx.stroke(); ctx.restore();
    };
    function redraw() { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); strokes.forEach(drawStroke); }
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = (e) => {
      if (e.pointerType === 'pen') penSeen = true; if (penSeen && e.pointerType === 'touch') return;   // kaft tegsa — chizilmaydi
      e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      if (!W) size();
      cur = { col, w: er ? 26 : e.pointerType === 'pen' ? 2.2 + (e.pressure || 0.5) * 1.6 : 2.8, er, pts: [pos(e)], id: e.pointerId }; strokes.push(cur); redraw();
      const h = $(d, '.sat-pd-hint'); if (h && !er) h.style.opacity = '0';
    };
    const arm = () => { clearTimeout(hold); if (!cur || cur.er || cur.pts.length < 5) return; const st = cur; hold = setTimeout(() => { if (cur === st && snap(st)) cur = null; }, 450); };   // ushlab turish = tekislash
    const move = (e) => { if (!cur || e.pointerId !== cur.id) return; e.preventDefault(); const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; const last = cur.pts[cur.pts.length - 1], p0 = pos(e); (ev.length ? ev : [e]).forEach((x) => cur.pts.push(pos(x))); redraw(); if (Math.hypot(p0[0] - last[0], p0[1] - last[1]) > 1.5) arm(); };
    const end = () => { clearTimeout(hold); const st = cur; cur = null; if (st && shp) snap(st); };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('lostpointercapture', end);
    cv.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });   // Telegram ichida sahifa siljimasin
    $$(d, '[data-col]').forEach((b) => (b.onclick = () => { col = b.dataset.col; er = false; $$(d, '[data-col]').forEach((x) => x.classList.toggle('on', x === b)); $(d, '[data-er]').classList.remove('on'); }));
    $(d, '[data-er]').onclick = (e) => { er = !er; e.currentTarget.classList.toggle('on', er); };
    $(d, '[data-shp]').onclick = (e) => { shp = !shp; e.currentTarget.classList.toggle('on', shp); e.currentTarget.setAttribute('aria-pressed', String(shp)); paper.classList.toggle('shp', shp); if (shp) { er = false; $(d, '[data-er]').classList.remove('on'); } toast(shp ? 'Shakl rejimi: har chiziq tekislanadi' : 'Erkin chizish'); };
    $(d, '[data-undo]').onclick = () => { strokes.pop(); redraw(); };
    $(d, '[data-clr]').onclick = () => { strokes.length = 0; redraw(); };
    const prevKeys = S.keys; S.keys = null;
    const shut = () => { ro.disconnect(); d.classList.remove('on'); setTimeout(() => d.remove(), 200); S.keys = prevKeys; document.removeEventListener('keydown', esc2, true); };
    const esc2 = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); strokes.pop(); redraw(); } };
    document.addEventListener('keydown', esc2, true);
    $(d, '[data-x]').onclick = shut;
    const ro = new ResizeObserver(size); ro.observe(paper); setTimeout(size, 260);
  }
  /* daraja aniqlash: har bo'limdan savollar, birinchi xato darsgacha ochiladi */
  const MDIAG_IDS = ['col', 'frac', 'pct', 'pow', 'lin1', 'ineq', 'twopt', 'sys', 'factor', 'quad', 'func', 'pchg', 'stats', 'pyth', 'trig'];
  const MDIAG_ = () => MDIAG_IDS.map((id) => ML().findIndex((l) => l.id === id)).filter((i) => i >= 0);
  function mathDiagIntro() {
    const w = view('Darajani aniqlash', `<div class="sat-h1">Matematika: darajani aniqlash</div><div class="sat-sub">15 savol · taxminan 12 daqiqa</div>
      <div class="sat-box"><div class="h">${I.steps} Qanday o'tadi</div><ol class="sat-steps"><li>Savollar osondan qiyinga: arifmetikadan trigonometriyagacha.</li><li>Bilmasangiz taxmin qilmang — javob maydoniga istalgan narsa yozib, keyingisiga o'ting. Natija shunda aniqroq chiqadi.</li><li>Birinchi qiyinchilik tug'dirgan darsgacha bo'lgan darslar ochiladi.</li></ol></div>
      <button class="sat-btn" id="satGo" style="width:100%;padding:15px">Testni boshlash</button>`);
    const Ls = ML(); const items = MDIAG_().map((i) => { const l = Ls[i]; return () => { const q = mathQ(pickOne(l.gens), l.t); q.li = i; return q; }; });
    const start = () => go(() => session({ title: 'Darajani aniqlash', items, onEnd: mathDiagEnd }));
    $(w, '#satGo').onclick = start; S.keys = (e) => { if (e.key === 'Enter') start(); };
  }
  async function mathDiagEnd(r) {
    const Ls = ML(), wrong = new Set(r.miss.map((q) => q.li));
    let open = Ls.length - 1; for (const i of MDIAG_()) if (wrong.has(i)) { open = i; break; }
    S.st.mdiag = { open, ok: r.ok, n: r.n, at: Date.now() }; checkBadges(); save();
    const weak = MDIAG_().filter((i) => wrong.has(i)).map((i) => Ls[i]);
    const w = view('Natija', `<div class="sat-res"><h2>${r.ok} / ${r.n} to'g'ri</h2><p>${open === 0 ? "Matematikani birinchi darsdan boshlaymiz — tushuntirishlar aynan siz uchun yozilgan." : `${open} ta dars ochildi. Yo'lni ${esc(Ls[open].t)} darsidan davom ettiring.`}</p>
      ${weak.length ? `<div class="sat-miss"><div class="h">Ishlash kerak bo'lgan mavzular</div>${weak.map((l) => `<div class="r"><b>${esc(l.t)}</b><span>${esc(l.en)}</span></div>`).join('')}</div>` : ''}
      <div class="sat-col"><button class="sat-btn" id="satGoOn">Yo'lga o'tish</button></div></div>`);
    $(w, '#satGoOn').onclick = () => { S.stack = []; S.tab = 'mpath'; home(); };
    await flushEvents();
  }

  /* ───────── kirish ───────── */
  async function data() {
    if (S.words && S.rules) return true;
    try { const [a, b] = await Promise.all([fetch('sat/words.v1.json').then((r) => r.json()), fetch('sat/rules.v2.json').then((r) => r.json())]); S.words = a; S.rules = b; WORDS = null; return true; } catch (e) { return false; }
  }
  async function open(o) {
    o = o || {};
    if (S.el) close(true);
    let sec = 'rw'; try { sec = localStorage.getItem('wd_sat_sec') || 'rw'; } catch (e) {}
    S.sec = o.sec === 'math' || o.sec === 'rw' ? o.sec : sec; S.tab = S.sec === 'math' ? 'mpath' : (['path', 'words', 'rules', 'book'].includes(o.tab) ? o.tab : 'path'); S.st = load(); S.events = []; S.stack = [];
    S.el = shell();
    try { if (location.hash !== '#sat') history.pushState({ sat: 1 }, '', '#sat'); } catch (e) {}
    window.addEventListener('popstate', onPop); document.addEventListener('keydown', onKey);
    if (!(await data())) { view('SAT tayyorgarlik', `<div class="sat-empty">Ma'lumot yuklanmadi. Internetni tekshirib, qayta oching.</div>`, false); return; }
    home();
    pullCloud().then((okc) => { if (okc && S.el && !S.stack.length) home(); });
  }
  window.WDSAT = { open, close, _t: { wordQ: (...a) => wordQ(...a), allWords: () => allWords(), state: () => S.st, right: () => S._right, q: () => S._q } };
})();
