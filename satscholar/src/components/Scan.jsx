import { useEffect, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { askMentor, MENTOR } from '../lib/mentor.js';
import { richText } from '../lib/mdtext.js';
import MentorMark from './MentorMark.jsx';
import { useTouch } from './GridInput.jsx';
import MathPad from './MathPad.jsx';
import * as Notes from '../lib/notes.js';

/* Rasmdan yordam: o'quvchi masala suratini yuboradi → Mentor uni o'qiydi → o'quvchi o'qilganini tasdiqlaydi →
   berilganlar va nima topilishi ko'rsatiladi → Mentor javobni aytmasdan yo'l ko'rsatadi. To'g'ri javob serverda
   shifrlangan holda turadi (seal), brauzerga faqat o'quvchi yechgandan yoki yetarli urinishdan keyin ochiladi. */

const L = 'ABCDE';
const KEY = 'sat-scan-recent';
const MAX_SIDE = 1600;
const RECENT = 8;

const IC = {
  cam: <svg viewBox="0 0 24 24"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h2l1.6-2h5.8l1.6 2h2A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" /><circle cx="12" cy="12.5" r="3.8" /></svg>,
  img: <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="9" cy="9.5" r="1.8" /><path d="M21 16l-5-5-8 9" /></svg>,
  send: <svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.5-6.5z" /></svg>,
  edit: <svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.2L15.5 5.5l3 3L8.2 18.8z" /><path d="M13.5 7.5l3 3" /></svg>,
  lock: <svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>,
  x: <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>,
};

/* ───────── matn: pul belgisi (\$) va \[ \] / \( \) formulalari ───────── */
const CUR = '';
const prep = (s) => String(s || '').replace(/\\\\(?=[a-zA-Z])/g, '\\').replace(/\\\$/g, CUR).replace(/\\\[([\s\S]+?)\\\]/g, (m, f) => `\n$$${f.trim()}$$\n`).replace(/\\\(([\s\S]+?)\\\)/g, (m, f) => `$${f.trim()}$`);
const post = (h) => h.replace(//g, '$');
const md = (M, s) => post(M.md(prep(s)));
// variant va qiymatlardagi kasrlar qator ichida juda mayda chiqmasin
const mdBig = (M, s) => md(M, String(s || '').replace(/\\frac(?=\{)/g, '\\dfrac'));
const rich = (M, s) => post(richText(M, prep(s)));
const plain = (s) => String(s || '').replace(/\\\$/g, '$').replace(/\$([^$]+)\$/g, '$1').replace(/\\(frac|dfrac)\{([^}]*)\}\{([^}]*)\}/g, '$2/$3').replace(/\\[a-z]+/gi, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();

/* ───────── rasm: EXIF burilishi to'g'rilanadi, uzun tomoni 1600 px, JPEG ───────── */
async function shrink(file) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch (e) {
    bmp = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Bu faylni rasm sifatida ochib bo\'lmadi.')); i.src = URL.createObjectURL(file); });
  }
  const w = bmp.width, h = bmp.height, k = Math.min(1, MAX_SIDE / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
  let q = 0.86, url = c.toDataURL('image/jpeg', q);
  while (url.length > 2_000_000 && q > 0.5) { q -= 0.12; url = c.toDataURL('image/jpeg', q); }
  return url;
}

const loadRecent = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
const saveRecent = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, RECENT))); } catch (e) {} };

const api = (payload) => askMentor(Object.assign({ action: 'scan' }, payload));

export default function Scan({ lessons = {} }) {
  const [M, setM] = useState(null);
  const [stage, setStage] = useState('pick');   // pick | reading | confirm | work
  const [img, setImg] = useState('');
  const [err, setErr] = useState('');
  const [p, setP] = useState(null);              // o'qilgan masala
  const [edit, setEdit] = useState(false);
  const [recent, setRecent] = useState([]);
  const [drag, setDrag] = useState(false);
  const camRef = useRef(null), galRef = useRef(null);

  useEffect(() => { loadCore('satm').then((c) => setM(c.WDMath)); setRecent(loadRecent()); }, []);
  useEffect(() => {
    const onPaste = (e) => { if (stage !== 'pick') return; const f = [...(e.clipboardData?.files || [])].find((x) => x.type.startsWith('image/')); if (f) { e.preventDefault(); take(f); } };
    window.addEventListener('paste', onPaste); return () => window.removeEventListener('paste', onPaste);
  }, [stage]);

  async function take(file, pick) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setErr('Rasm faylini tanlang (JPG, PNG yoki skrinshot).'); return; }
    setErr(''); setStage('reading'); setEdit(false);
    try {
      const url = await shrink(file); setImg(url);
      await read(url, pick);
    } catch (e) { setErr(e.message); setStage('pick'); }
  }
  async function read(url, pick) {
    setStage('reading'); setErr('');
    try {
      const d = await api({ mode: 'read', img: url, pick: pick || '' });
      if (!d.ok) { setErr(d.reason || 'Rasmda masala topilmadi.'); setStage('pick'); return; }
      setP(Object.assign({}, d, { id: Date.now().toString(36) })); setStage('confirm');
    } catch (e) { setErr(e.message); setStage('pick'); }
  }
  function reset() { setStage('pick'); setP(null); setImg(''); setErr(''); setEdit(false); }
  function remember(st) {
    const list = [st, ...loadRecent().filter((x) => x.id !== st.id)];
    saveRecent(list); setRecent(list.slice(0, RECENT));
  }

  useEffect(() => { if (stage !== 'pick') window.scrollTo({ top: 0 }); }, [stage]);
  if (!M) return <p class="muted pg-load">Yuklanmoqda…</p>;

  return (
    <div class="scn">
      <header class="pg-head">
        <h1>Rasmdan yordam</h1>
        <p class="muted">Masala suratini yuboring. {MENTOR} uni o'qib beradi va javobni aytmasdan, o'zingiz yechishingizga yo'l ko'rsatadi.</p>
      </header>

      {stage === 'pick' && (
        <>
          <div class={'scn-drop' + (drag ? ' on' : '')}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); take(e.dataTransfer?.files?.[0]); }}>
            <div class="scn-drop-art" aria-hidden="true">
              <span class="scn-corner tl" /><span class="scn-corner tr" /><span class="scn-corner bl" /><span class="scn-corner br" />
              <span class="scn-art-q" dangerouslySetInnerHTML={{ __html: M.tx('x^2-7x+10=0', false) }} />
            </div>
            <div class="scn-drop-b">
              <button class="btn btn-primary" onClick={() => camRef.current?.click()}>{IC.cam}Suratga olish</button>
              <button class="btn btn-ghost" onClick={() => galRef.current?.click()}>{IC.img}Rasm tanlash</button>
            </div>
            <p class="scn-drop-n">Kompyuterda rasmni shu yerga tashlang yoki skrinshotni Ctrl+V bilan qo'ying.</p>
            <input ref={camRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => { take(e.currentTarget.files[0]); e.currentTarget.value = ''; }} />
            <input ref={galRef} type="file" accept="image/*" hidden onChange={(e) => { take(e.currentTarget.files[0]); e.currentTarget.value = ''; }} />
          </div>
          {err && <p class="scn-err" role="alert">{err}</p>}
          <ul class="scn-tips">
            <li><b>Bitta masala</b> kadrga to'liq sig'sin: savol, variantlar va chizma.</li>
            <li><b>Yorug' joyda</b>, telefonni qog'ozga parallel tuting.</li>
            <li>Ekran, kitob, qog'oz va aniq qo'lyozma bo'lsa ham bo'ladi.</li>
          </ul>
          {recent.length > 0 && (
            <section class="scn-rec">
              <h2>Oxirgi masalalar</h2>
              <div class="scn-rec-l">
                {recent.map((r) => (
                  <button class="scn-rec-i" onClick={() => { setP(r); setImg(''); setStage('work'); }}>
                    <span class="scn-rec-q">{plain(r.q).slice(0, 110)}</span>
                    <span class={'scn-rec-s' + (r.solved ? ' ok' : '')}>{r.solved ? 'Yechilgan' : 'Davom etish'}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {stage === 'reading' && (
        <div class="scn-reading" aria-live="polite">
          {img ? <div class="scn-shot scan"><img src={img} alt="Yuborilgan rasm" /><i class="scn-beam" /></div> : <div class="scn-shot" />}
          <div><b>Masala o'qilmoqda</b><p class="muted">Matn, formulalar va chizma ajratib olinmoqda. Bu 5–15 soniya oladi.</p></div>
        </div>
      )}

      {stage === 'confirm' && p && (
        edit
          ? <Editor M={M} p={p} onCancel={() => setEdit(false)} onSave={(np) => { setP(np); setEdit(false); }} />
          : <Confirm M={M} p={p} img={img} onEdit={() => setEdit(true)} onRetake={reset}
              onOther={(pick) => read(img, pick)}
              onOk={() => setStage('work')} />
      )}

      {stage === 'work' && p && <Work M={M} p={p} img={img} lessons={lessons} onNew={reset} onSave={remember} />}
    </div>
  );
}

/* ───────── 1. o'qilganini tasdiqlash ───────── */
function Problem({ M, p }) {
  return (
    <div class="scn-prob">
      <div class="scn-q" dangerouslySetInnerHTML={{ __html: mdBig(M, p.q) }} />
      {p.figure && <details class="scn-fig"><summary>Chizma yoki jadval tavsifi</summary><p dangerouslySetInnerHTML={{ __html: md(M, p.figure) }} /></details>}
      {p.type === 'mc' && p.opts.length > 0 && (
        <ol class="scn-opts">{p.opts.map((o, i) => <li><b>{L[i]}</b><span dangerouslySetInnerHTML={{ __html: mdBig(M, o) }} /></li>)}</ol>
      )}
    </div>
  );
}

function Confirm({ M, p, img, onEdit, onRetake, onOther, onOk }) {
  const [other, setOther] = useState(false);
  const [pick, setPick] = useState('');
  return (
    <section class="scn-confirm">
      <div class="scn-cf-grid">
        {img && <figure class="scn-thumb"><img src={img} alt="Yuborilgan rasm" /></figure>}
        <div class="card scn-card">
          <h2 class="scn-h2">Shunday o'qidimmi?</h2>
          <p class="muted scn-sub">Raqam, belgi yoki daraja xato bo'lsa, tahrirlang — {MENTOR} aynan shu matn bo'yicha yordam beradi.</p>
          {p.unclear && <p class="scn-warn">{p.unclear}</p>}
          <Problem M={M} p={p} />
          <div class="scn-cf-b">
            <button class="btn btn-primary" onClick={onOk}>Ha, to'g'ri</button>
            <button class="btn btn-ghost" onClick={onEdit}>{IC.edit}Tahrirlash</button>
          </div>
          <div class="scn-cf-more">
            {img && !other && <button class="scn-link" onClick={() => setOther(true)}>Rasmda boshqa masala bor edi</button>}
            <button class="scn-link" onClick={onRetake}>Boshqa rasm yuborish</button>
          </div>
          {other && (
            <form class="scn-other" onSubmit={(e) => { e.preventDefault(); if (pick.trim()) onOther(pick.trim()); }}>
              <label for="scn-pick">Qaysi masala? Raqamini yoki birinchi so'zlarini yozing</label>
              <div><input id="scn-pick" value={pick} onInput={(e) => setPick(e.currentTarget.value)} maxLength={80} placeholder="Masalan: 15" /><button class="btn btn-dark" disabled={!pick.trim()}>O'qish</button></div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* Tahrirlashda formula tugmalari: belgi kursor turgan joyga qo'yiladi, kursor birinchi {} ichiga tushadi */
const SNIP = [['Formula', '$$', 1], ['a/b', '\\frac{}{}', 6], ['√', '\\sqrt{}', 6], ['xⁿ', '^{}', 2], ['π', '\\pi ', 4], ['≤', '\\le ', 4], ['≥', '\\ge ', 4], ['°', '^\\circ', 6], ['∠', '\\angle ', 7], ['×', '\\times ', 7]];
function Snips({ target, set }) {
  return (
    <div class="scn-snip" role="group" aria-label="Formula belgilari">
      {SNIP.map(([l, ins, c]) => (
        <button type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => {
          const el = target.current; if (!el) return;
          const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a, v = el.value;
          set(v.slice(0, a) + ins + v.slice(b));
          requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + c, a + c); });
        }}>{l}</button>))}
    </div>
  );
}

function Editor({ M, p, onSave, onCancel }) {
  const qRef = useRef(null), oRef = useRef(null);
  const [q, setQ] = useState(p.q);
  const [opts, setOpts] = useState(p.opts.join('\n'));
  const [fig, setFig] = useState(p.figure || '');
  const o = opts.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 5);
  const np = Object.assign({}, p, { q: q.trim(), opts: o.length >= 2 ? o : [], type: o.length >= 2 ? 'mc' : 'spr', figure: fig.trim() });
  return (
    <section class="card scn-card scn-edit">
      <h2 class="scn-h2">Matnni tahrirlash</h2>
      <p class="muted scn-sub">Formulalarni $ belgilari orasida yozing: <code>$x^2+3x$</code>, <code>{'$\\frac{3}{4}$'}</code>, <code>{'$\\sqrt{5}$'}</code>. Pul uchun <code>\$27</code>.</p>
      <label for="scn-eq">Masala</label>
      <Snips target={qRef} set={setQ} />
      <textarea ref={qRef} id="scn-eq" rows={5} value={q} onInput={(e) => setQ(e.currentTarget.value)} maxLength={3000} />
      <label for="scn-eo">Javob variantlari — har biri alohida qatorda (variantsiz masala bo'lsa, bo'sh qoldiring)</label>
      <Snips target={oRef} set={setOpts} />
      <textarea ref={oRef} id="scn-eo" rows={4} value={opts} onInput={(e) => setOpts(e.currentTarget.value)} />
      <label for="scn-ef">Chizma yoki jadval tavsifi</label>
      <textarea id="scn-ef" rows={2} value={fig} onInput={(e) => setFig(e.currentTarget.value)} maxLength={1500} />
      <p class="scn-pv-l">Ko'rinishi</p>
      <div class="scn-pv"><Problem M={M} p={np} /></div>
      <div class="scn-cf-b">
        <button class="btn btn-primary" disabled={!np.q} onClick={() => onSave(np)}>Saqlash</button>
        <button class="btn btn-ghost" onClick={onCancel}>Bekor qilish</button>
      </div>
    </section>
  );
}

/* ───────── 2. ishlash: tushunish + murabbiy ───────── */
function Work({ M, p, img, lessons, onNew, onSave }) {
  const [seal, setSeal] = useState(p.seal || '');
  const [unsure, setUnsure] = useState(!!p.unsure);
  const [prepErr, setPrepErr] = useState('');
  const [msgs, setMsgs] = useState(p.msgs || []);
  const [tries, setTries] = useState(p.tries || 0);
  const [solved, setSolved] = useState(!!p.solved);
  const [revealed, setRevealed] = useState(!!p.revealed);
  const [ans, setAns] = useState('');
  const [sel, setSel] = useState(null);
  const [txt, setTxt] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [left, setLeft] = useState(null);
  const [showImg, setShowImg] = useState(false);
  const [txtMode, setTxtMode] = useState(false);   // javob son emas (ifoda) — oddiy klaviatura
  const [lastWrong, setLastWrong] = useState('');
  const [note, setNote] = useState('');
  const [unlocked, setUnlocked] = useState(!!p.unlocked);
  const touch = useTouch();
  const endRef = useRef(null);
  const hints = msgs.filter((m) => m.kind === 'hint').length;
  const turns = msgs.filter((m) => m.role === 'user').length;
  // Aylanib qolmaslik uchun: 2 ta xato, 3 ta ishora yoki 4 ta urinish/savoldan keyin to'liq yechim ochiladi
  const canReveal = solved || unlocked || tries >= 2 || hints >= 3 || turns >= 4;
  const les = p.topic && lessons[p.topic];

  useEffect(() => {
    if (seal) return;
    if (!p.ticket) { setPrepErr("Bu masala ma'lumoti eskirgan. Rasmni qaytadan yuboring."); return; }
    api({ mode: 'prep', ticket: p.ticket, q: p.q, opts: p.opts, figure: p.figure })
      .then((d) => { setSeal(d.seal); setUnsure(!!d.unsure); })
      .catch((e) => setPrepErr(e.message));
  }, []);
  useEffect(() => {
    if (!seal) return;
    const keep = { id: p.id, q: p.q, opts: p.opts, figure: p.figure, type: p.type, sec: p.sec, given: p.given, find: p.find, topic: p.topic, seal, unsure, msgs: msgs.slice(-24), tries, solved, revealed, unlocked, ts: Date.now() };
    onSave(keep);
  }, [seal, msgs, tries, solved, revealed, unlocked]);
  useEffect(() => { if (msgs.length && endRef.current) endRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [msgs, busy]);

  const history = (list) => list.filter((m) => m.kind !== 'ok').map((m) => ({ role: m.role, content: m.content }));
  async function coach(kind, extra, mine) {
    if (busy || !seal) return null;
    setBusy(true); setErr('');
    const base = mine ? [...msgs, mine] : msgs;
    setMsgs(base);
    let d = null;
    try {
      d = await api(Object.assign({ mode: 'coach', kind, seal, q: p.q, opts: p.opts, figure: p.figure, history: history(base) }, extra));
      if (d.left != null) setLeft(d.left);
      if (d.unlock) setUnlocked(true);
    } catch (e) { setErr(e.message); setBusy(false); return null; }
    setBusy(false);
    return { d, base };
  }
  async function hint() {
    const r = await coach('hint', { level: hints + 1 });
    if (r) setMsgs([...r.base, { role: 'assistant', kind: 'hint', content: r.d.text }]);
  }
  async function ask(t) {
    const r = await coach('ask', { msg: t }, { role: 'user', kind: 'q', content: t });
    if (r) setMsgs([...r.base, { role: 'assistant', kind: 'a', content: r.d.text }]);
  }
  async function check() {
    const v = p.type === 'mc' ? (sel == null ? '' : L[sel]) : ans.trim();
    if (!v) return;
    // Bir xil javobni qayta yuborish so'rov sarflamaydi
    if (v.replace(/\s/g, '') === lastWrong) { setNote("Bu javob hozirgina tekshirildi. Mentorning savolini o'qing yoki ishora oling."); return; }
    setNote('');
    const r = await coach('check', { answer: v, turn: turns + 1 }, { role: 'user', kind: 'q', content: `Javobim: ${v.replace(/-/g, '−')}` });
    if (!r) return;
    if (r.d.correct) { setSolved(true); setMsgs([...r.base, { role: 'assistant', kind: 'ok', content: "To'g'ri! Masalani o'zingiz yechdingiz." }]); }
    else {
      setLastWrong(v.replace(/\s/g, ''));
      if (!r.d.partial) setTries((n) => n + 1);
      setMsgs([...r.base, { role: 'assistant', kind: r.d.partial ? 'part' : 'a', content: r.d.text }]);
    }
  }
  // Masalani Daftarga: savol, variantlar, o'quvchi topgan javob va (ochilgan bo'lsa) to'liq yechim; takrorlash yoqilgan holda
  async function toNotes() {
    const okAt = msgs.findIndex((m) => m.kind === 'ok');
    const mine = okAt > 0 ? String(msgs[okAt - 1].content || '').replace(/^Javobim:\s*/, '') : '';
    const sol = msgs.filter((m) => m.kind === 'sol').map((m) => m.content).pop() || '';
    const hints = msgs.filter((m) => m.kind === 'hint').map((m, i) => `${i + 1}. ${m.content}`).join('\n');
    const blocks = [{ id: Notes.bid(), t: 'prob', q: p.q + (p.figure ? `\n> Chizma: ${p.figure}` : ''), opts: p.opts || [], ans: mine, sol }];
    if (hints && !sol) blocks.push({ id: Notes.bid(), t: 'text', md: `# Mentor ishoralari\n${hints}` });
    blocks.push({ id: Notes.bid(), t: 'text', md: '# Mening xulosam\nBu masalada asosiy g\'oya: ' });
    const pq = plain(p.q), title = pq.length > 70 ? pq.slice(0, 68).replace(/\s+\S*$/, '') + '…' : pq;
    const n = await Notes.save(Notes.srsOn(Notes.blank({ title, topic: p.topic || '', tags: ['Rasmdan yordam'].concat(les ? [les.t] : []), from: { scan: p.id }, blocks })));
    location.href = `/daftar/?n=${n.id}`;
  }
  async function reveal() {
    const r = await coach('reveal', {}, null);
    if (r) { setRevealed(true); setMsgs([...r.base, { role: 'assistant', kind: 'sol', content: r.d.text }]); }
  }
  const lockNote = turns >= 1 ? `Yana ${Math.max(1, 4 - turns)} ta javob yoki savoldan keyin ochiladi.` : "Avval o'zingiz urinib ko'ring: bir necha javob yoki 3 ta ishoradan keyin ochiladi.";

  return (
    <div class="scn-work">
      <div class="scn-col">
        <section class="card scn-card">
          <div class="scn-card-h">
            <h2 class="scn-h2">Masala</h2>
            {img && <button class="scn-link" onClick={() => setShowImg((v) => !v)}>{showImg ? 'Rasmni yopish' : 'Rasmni ko\'rish'}</button>}
          </div>
          {showImg && img && <figure class="scn-thumb sm"><img src={img} alt="Yuborilgan rasm" /></figure>}
          <Problem M={M} p={p} />
        </section>
        {(p.given?.length > 0 || p.find) && (
          <section class="card scn-card scn-und">
            <h2 class="scn-h2">Masalani tushunaylik</h2>
            {p.given?.length > 0 && (
              <>
                <p class="scn-lab">Berilgan</p>
                <dl class="scn-given">
                  {p.given.map((g) => (
                    <div><dt dangerouslySetInnerHTML={{ __html: md(M, g.name) + (g.value ? ' <span>=</span> ' + mdBig(M, g.value) : '') }} /><dd dangerouslySetInnerHTML={{ __html: md(M, g.meaning) }} /></div>
                  ))}
                </dl>
              </>
            )}
            {p.find && <><p class="scn-lab">Topish kerak</p><p class="scn-find" dangerouslySetInnerHTML={{ __html: md(M, p.find) }} /></>}
            {les && <a class="scn-topic" href={`/learn/${p.topic}`}><span>Mavzu</span><b>{les.t}</b></a>}
          </section>
        )}
      </div>

      <div class="scn-col">
        <section class="mn scn-mn">
          <div class="mn-h">
            <MentorMark />
            <div><b>{MENTOR}</b><span>{solved || revealed ? "Masala bo'yicha savol bering" : "Javobni aytmaydi — yo'l ko'rsatadi"}</span></div>
            {left != null && <em class="mn-left">{left} ta qoldi</em>}
          </div>

          {!seal && !prepErr && <p class="scn-prep" aria-live="polite"><i class="scn-dot" />{MENTOR} masalani o'rganmoqda…</p>}
          {prepErr && <p class="mn-err">{prepErr} <button class="scn-link" onClick={onNew}>Yangi rasm</button></p>}
          {unsure && seal && <p class="scn-warn">Bu masala noaniq o'qilgan yoki murakkab: {MENTOR}ning tekshiruvi ham adashishi mumkin. Matnni rasm bilan solishtirib ko'ring.</p>}

          {msgs.length > 0 && (
            <div class="mn-log">
              {msgs.map((m) => m.role === 'user'
                ? <div class="mn-row me"><div class="mn-bub">{m.content}</div></div>
                : m.kind === 'ok'
                  ? <div class="scn-ok" role="status"><b>{m.content}</b><span>Endi yechimni {MENTOR}niki bilan solishtirishingiz mumkin.</span></div>
                  : <div class="mn-row"><MentorMark /><div class={'mn-bub' + (m.kind === 'sol' ? ' scn-sol' : '')}>{m.kind === 'hint' && <span class="mn-tag">{msgs.filter((x) => x.kind === 'hint').indexOf(m) + 1}-ishora</span>}{m.kind === 'sol' && <span class="mn-tag">To'liq yechim</span>}{m.kind === 'part' && <span class="mn-tag scn-tag-part">Oraliq natija to'g'ri</span>}<div class="rt" dangerouslySetInnerHTML={{ __html: rich(M, m.content) }} /></div></div>)}
              {busy && <div class="mn-row"><MentorMark /><div class="mn-bub mn-busy"><i /><i /><i /></div></div>}
              <div ref={endRef} />
            </div>
          )}
          {err && <p class="mn-err" role="alert">{err}</p>}

          {!solved && seal && (
            <div class="scn-ans">
              <p class="scn-lab">Javobingiz</p>
              <p class="scn-ans-n">{MENTOR}ning savoliga javob yoki masalaning yakuniy javobi — qaysi ekanini o'zi ajratadi.</p>
              {p.type === 'mc'
                ? <div class="scn-abcd" role="radiogroup" aria-label="Javob varianti">{p.opts.map((o, i) => <button role="radio" aria-checked={sel === i} class={sel === i ? 'on' : ''} onClick={() => { setSel(i); setNote(''); }}>{L[i]}</button>)}</div>
                : txtMode
                  ? <input class="scn-in" value={ans} onInput={(e) => { setAns(e.currentTarget.value); setNote(''); }} placeholder="Masalan: 2x+3" maxLength={60} autoFocus aria-label="Javob" autoComplete="off" autoCapitalize="off" onKeyDown={(e) => { if (e.key === 'Enter') check(); }} />
                  : <MathPad M={M} value={ans} busy={busy} onChange={(v) => { setAns(v); setNote(''); }} onSubmit={check} onText={() => setTxtMode(true)} />}
              {note && <p class="scn-note" role="status">{note}</p>}
              {(p.type === 'mc' || txtMode || !touch) && <button class="btn btn-primary scn-chk" disabled={busy || (p.type === 'mc' ? sel == null : !ans.trim())} onClick={check}>Tekshirish</button>}
              {p.type !== 'mc' && txtMode && <button class="scn-link" onClick={() => setTxtMode(false)}>Belgilar klaviaturasiga qaytish</button>}
            </div>
          )}

          {seal && (
            <div class="mn-chips">
              {!solved && hints < 3 && <button class="mn-chip" disabled={busy} onClick={hint}>{hints ? `${hints + 1}-ishora` : 'Ishora olish'}</button>}
              {!solved && <button class="mn-chip" disabled={busy} onClick={() => ask("Qayerdan boshlashni bilmayapman. Birinchi qadamni topishga yordam bering.")}>Qayerdan boshlay?</button>}
              {p.sec === 'm' && <button class="mn-chip" disabled={busy} onClick={() => ask('Bu masalada qaysi formula yoki qoida kerak va nega?')}>Qaysi formula kerak?</button>}
            </div>
          )}

          {seal && (
            <form class="mn-f" onSubmit={(e) => { e.preventDefault(); const t = txt.trim(); if (!t) return; setTxt(''); ask(t); }}>
              <input value={txt} onInput={(e) => setTxt(e.currentTarget.value)} placeholder="Savolingizni yozing" maxLength={600} aria-label={`${MENTOR}ga savol`} />
              <button class="mn-send" disabled={busy || !txt.trim()} aria-label="Yuborish">{IC.send}</button>
            </form>
          )}

          {seal && !revealed && (
            <div class={'scn-rev' + (canReveal ? ' open' : '')}>
              {canReveal
                ? <button class="btn btn-ghost" disabled={busy} onClick={reveal}>To'liq yechimni ko'rish</button>
                : <><span class="scn-rev-ic" aria-hidden="true">{IC.lock}</span><div><b>To'liq yechim</b><p>{lockNote}</p></div></>}
            </div>
          )}
        </section>

        {(solved || revealed) && (
          <section class="scn-next">
            <h2 class="scn-h2">Keyingi qadam</h2>
            <div class="scn-next-l">
              {les && <a class="scn-next-i pr" href={`/practice?skill=${les.skill}&auto=1`}><b>O'xshash masalalar</b><span>{les.t} mavzusida 10 ta savol</span></a>}
              {les && <a class="scn-next-i" href={`/learn/${p.topic}`}><b>Darsni takrorlash</b><span>Qoida, namuna va tipik tuzoqlar</span></a>}
              <button class="scn-next-i" onClick={toNotes}><b>Daftarga saqlash</b><span>Masala va yechim — keyin takrorlash uchun</span></button>
              <button class="scn-next-i" onClick={onNew}><b>Yangi masala</b><span>Boshqa rasm yuborish</span></button>
            </div>
          </section>
        )}
        {!solved && !revealed && <button class="scn-link scn-new" onClick={onNew}>Boshqa masala yuborish</button>}
      </div>
    </div>
  );
}
