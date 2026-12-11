import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { loadCore, loadContent } from '../lib/core.js';
import { answered, answerLog, saveAttempt } from '../lib/store.js';
import { askMentor, MENTOR } from '../lib/mentor.js';
import GridInput, { useTouch } from './GridInput.jsx';
import { richText } from '../lib/mdtext.js';
import Scratch from './Scratch.jsx';
import MentorMark from './MentorMark.jsx';
export { MentorMark };

/* Mashq — raqamli SAT (Bluebook) uslubida: taymer, savolni belgilash, variantni chizib tashlash, matnni ajratish,
   yonida kalkulyator va formulalar. «Mashq» rejimida har savoldan keyin tekshirish, xato tahlili, kalkulyator usuli va Mentor;
   «Imtihon» rejimida hammasi oxirida. */

const PER_Q = { m: 95, rw: 71 };          // rasmiy vaqt: Math 35 daq / 22 savol, R&W 32 daq / 27 savol
const L = 'ABCD';
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (s) => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`; };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qs = () => (typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams());

const IC = {
  flag: <svg viewBox="0 0 24 24"><path d="M6 21V4h10l-1.5 4L16 12H6" /></svg>,
  calc: <svg viewBox="0 0 24 24"><rect x="5" y="2.5" width="14" height="19" rx="2.5" /><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h7" /></svg>,
  ref: <svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z" /><path d="M8 10h8M8 14h8M8 18h5" /></svg>,
  pad: <svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.2L15.5 5.5l3 3L8.2 18.8z" /><path d="M13.5 7.5l3 3M4 20h16" /></svg>,
  hl: <svg viewBox="0 0 24 24"><path d="M14 4l6 6-9 9H5v-6z" /><path d="M4 21h16" /></svg>,
  x: <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  up: <svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" /></svg>,
  eye: <svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>,
  spark: <svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></svg>,
  send: <svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.5-6.5z" /></svg>,
};

// R&W jadvalli savol (Command of Evidence: Quantitative): { title?, head: [], rows: [[]] }
function tableHtml(t) {
  if (!t || !t.head) return '';
  const e = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  return `<figure class="bb-tbl">${t.title ? `<figcaption>${e(t.title)}</figcaption>` : ''}<table><thead><tr>${t.head.map((h) => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${e(c)}</td>` : `<th scope="row">${e(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></figure>`;
}

/* ───────── savollar to'plami ───────── */
function buildPlan(S, sec, topic, n, log) {
  const s = S.SECTIONS.find((x) => x.id === sec);
  const pool = [];
  s.domains.forEach((d) => { const sw = d.skills.reduce((a, k) => a + k[3], 0); d.skills.forEach((k) => pool.push({ id: k[0], dom: d.id, w: d.w * k[3] / (sw || 1) })); });
  let cand = pool;
  if (topic.startsWith('dom:')) cand = pool.filter((p) => p.dom === topic.slice(4));
  else if (topic === 'weak') { const rec = S.recommend(log, 30).filter((r) => r.sec === sec).slice(0, 4).map((r) => r.id); cand = pool.filter((p) => rec.includes(p.id)).map((p) => Object.assign({}, p, { w: 1 })); }
  else if (topic !== 'mix') cand = pool.filter((p) => p.id === topic);
  if (!cand.length) cand = pool;
  const tot = cand.reduce((a, p) => a + p.w, 0), out = [];
  for (let i = 0; i < n; i++) { let r = Math.random() * tot; const p = cand.find((c) => (r -= c.w) <= 0) || cand[cand.length - 1]; out.push(p.id); }
  return out;
}
function makeItems(M, S, content, sec, plan) {
  const seen = new Set(), out = [];
  plan.forEach((k) => {
    for (let t = 0; t < 12; t++) {
      let it;
      if (sec === 'm') { const q = M.make(k); it = { sec: 'm', skill: k, type: q.type, stem: q.q, opts: q.opts, q, id: k + '|' + q.q }; }
      else {   // R&W: shu ko'nikmaning hali chiqmagan savollaridan tasodifiy; tugasa — takrorlamaymiz
        const left = S.rwPool(content, k).map((f) => f()).filter((x) => x && !seen.has(x.id));
        it = left.length ? left[Math.floor(Math.random() * left.length)] : null;
        if (!it) break;
      }
      if (it && (!seen.has(it.id) || (sec === 'm' && t === 11))) { seen.add(it.id); out.push(it); break; }
    }
  });
  return out;
}
const isRight = (M, it, v) => (v == null || v === '' ? false : it.sec === 'm' ? M.check(it.q, v) : v === it.ans);
const diagnose = (M, S, it, v) => (v == null || v === '' ? { trap: 'Javobsiz', why: "Bu savolga javob berilmagan. SAT'da noto'g'ri javob uchun ball ayrilmaydi — doim biror javob belgilang." } : it.sec === 'm' ? M.diagnose(it.q, v) : S.rwDiagnose(it, v));
const ansText = (M, it) => (it.sec === 'm' ? M.ansTex(it.q) : it.ans);
function explText(it) {
  if (it.sec === 'rw') return it.expl || '';
  return (it.q.steps || []).map((s) => (typeof s === 'string' ? s : s.m ? `$$${s.m}$$` : s.ans ? 'Javob: ' + s.ans : '')).filter(Boolean).join('\n');
}

/* ───────── kalkulyator paneli ───────── */
function CalcPanel({ C, preset, onClose }) {
  const el = useRef(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!C || !el.current) return;
    const inst = C.mount(el.current, { exprs: preset && preset.e && preset.e.length ? preset.e : [''], view: (preset && preset.view) || { x: 0, y: 0, s: 30 } });
    return () => { try { inst && inst.destroy && inst.destroy(); } catch (e) {} };
  }, [C, preset]);
  useEffect(() => { window.dispatchEvent(new Event('resize')); }, [full]);
  return (
    <aside class={'bb-calc' + (full ? ' full' : '')} aria-label="Grafik kalkulyator">
      <div class="bb-calc-h"><b>Kalkulyator</b>
        <button class="bb-ib bb-exp" onClick={() => setFull(!full)} aria-label={full ? 'Kichraytirish' : "To'liq ekran"}>{full ? <svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></svg> : <svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>}</button>
        <button class="bb-ib" onClick={onClose} aria-label="Kalkulyatorni yopish">{IC.x}</button>
      </div>
      <div class="bb-calc-b" ref={el} />
    </aside>
  );
}

const REF = [
  ['Doira', 'A = \\pi r^2,\\quad C = 2\\pi r'], ["To'g'ri to'rtburchak", 'A = \\ell w'], ['Uchburchak', 'A = \\tfrac{1}{2}bh'],
  ['Pifagor teoremasi', 'c^2 = a^2 + b^2'], ['Maxsus uchburchaklar', '30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ:\\ x,\\ x\\sqrt{3},\\ 2x \\qquad 45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ:\\ s,\\ s,\\ s\\sqrt{2}'],
  ['Parallelepiped', 'V = \\ell w h'], ['Silindr', 'V = \\pi r^2 h'], ['Shar', 'V = \\tfrac{4}{3}\\pi r^3'], ['Konus', 'V = \\tfrac{1}{3}\\pi r^2 h'], ['Piramida', 'V = \\tfrac{1}{3}\\ell w h'],
  ["Qo'shimcha", '\\text{Aylana: } 360^\\circ = 2\\pi \\text{ radian};\\quad \\text{uchburchak burchaklari yig\'indisi } 180^\\circ'],
];
function RefSheet({ M, onClose }) {
  return (
    <div class="bb-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div class="bb-sheet" role="dialog" aria-label="Formulalar">
        <div class="bb-sheet-h"><h3>Formulalar</h3><button class="bb-ib" onClick={onClose} aria-label="Yopish">{IC.x}</button></div>
        <p class="muted" style="margin:0 0 12px">Imtihonda ham shu ma'lumotnoma beriladi.</p>
        <div class="bb-ref">{REF.map(([t, f]) => <div><span>{t}</span><div dangerouslySetInnerHTML={{ __html: M.tx(f, false) }} /></div>)}</div>
      </div>
    </div>
  );
}

/* ───────── Mentor ───────── */
function MentorBox({ M, it, a, checked, trap }) {
  const [msgs, setMsgs] = useState(a.mentor || []);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [txt, setTxt] = useState('');
  const [left, setLeft] = useState(null);
  const endRef = useRef(null);
  const level = msgs.filter((m) => m.kind === 'hint').length;
  useEffect(() => { a.mentor = msgs; if (msgs.length && endRef.current) endRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [msgs, busy]);
  const base = () => ({ sec: it.sec, q: it.stem || '', passage: (it.passage || '') + (it.table ? '\n\n' + (it.table.title ? it.table.title + '\n' : '') + [it.table.head, ...it.table.rows].map((r) => r.join(' | ')).join('\n') : ''), opts: it.opts || null, ans: ansText(M, it), expl: explText(it), user: a.sel == null ? '' : String(a.sel) });
  async function go(mode, extra, label) {
    if (busy) return; setBusy(true); setErr('');
    const mine = label ? [...msgs, { role: 'user', content: label, kind: 'q' }] : msgs;
    setMsgs(mine);
    try {
      const history = mine.filter((m) => m.kind !== 'hint').map((m) => ({ role: m.role, content: m.content }));
      const d = await askMentor(Object.assign(base(), { mode, history }, extra));
      if (d.left != null) setLeft(d.left);
      setMsgs([...mine, { role: 'assistant', content: d.text, kind: mode === 'hint' ? 'hint' : 'a', cut: !!d.cut }]);
    } catch (e) { setErr(e.message); }
    setBusy(false);
  }
  const ask = (t) => go('chat', { msg: t }, t);
  const chips = checked
    ? [trap && !msgs.some((m) => m.content === 'Nega mening javobim xato?') && ['Nega mening javobim xato?', () => go('why', { trap: trap.why }, 'Nega mening javobim xato?')], ['Boshqacha tushuntiring', () => ask('Yechimni boshqacha, soddaroq tushuntiring.')], ['O\'xshash misol bering', () => ask("Shu mavzuda o'xshash bitta misol bering va qisqa yeching.")], it.sec === 'm' && ['Qaysi formula kerak?', () => ask('Bu savolda qaysi formula yoki qoida ishlatiladi va nega?')]].filter(Boolean)
    : (level < 3 ? [[level ? `${level + 1}-ishora` : 'Ishora olish', () => go('hint', { level: level + 1 })]] : []);
  return (
    <div class="mn">
      <div class="mn-h">
        <MentorMark />
        <div><b>{MENTOR}</b><span>{checked ? "Savol bo'yicha shaxsiy tushuntirish" : "Javobni aytmasdan yo'l ko'rsatadi"}</span></div>
        {left != null && <em class="mn-left">{left} ta qoldi</em>}
      </div>
      {msgs.length > 0 && (
        <div class="mn-log">
          {msgs.map((m) => m.role === 'user'
            ? <div class="mn-row me"><div class="mn-bub">{m.content}</div></div>
            : <div class="mn-row"><MentorMark /><div class="mn-bub">{m.kind === 'hint' && <span class="mn-tag">{msgs.filter((x) => x.kind === 'hint').indexOf(m) + 1}-ishora</span>}<div class="rt" dangerouslySetInnerHTML={{ __html: richText(M, m.content) }} />{m.cut && <p class="mn-cut">Javob uzun bo'lgani uchun shu yerda to'xtadi. «Davom eting» deb yozing.</p>}</div></div>)}
          {busy && <div class="mn-row"><MentorMark /><div class="mn-bub mn-busy"><i /><i /><i /></div></div>}
          <div ref={endRef} />
        </div>
      )}
      {err && <p class="mn-err">{err}</p>}
      {chips.length > 0 && <div class="mn-chips">{chips.map(([t, f]) => <button class="mn-chip" disabled={busy} onClick={f}>{t}</button>)}</div>}
      {checked && (
        <form class="mn-f" onSubmit={(e) => { e.preventDefault(); const t = txt.trim(); if (!t) return; setTxt(''); ask(t); }}>
          <input value={txt} onInput={(e) => setTxt(e.currentTarget.value)} placeholder="Savolingizni yozing" maxLength={600} aria-label={`${MENTOR}ga savol`} />
          <button class="mn-send" disabled={busy || !txt.trim()} aria-label="Yuborish">{IC.send}</button>
        </form>
      )}
    </div>
  );
}

// Kalkulyator qatorlaridan yechuvchiga beriladigan birinchi mos ifoda (tenglama, funksiya yoki sonli ifoda)
const solverSrc = (rows) => { const r = (rows || []).find((x) => typeof x === 'string' && x.length < 80 && /^[0-9xy+\-*/^().=<>|\s]+$/.test(x) && (x.match(/=/g) || []).length <= 1); return r || null; };
/* ───────── javobdan keyingi blok: tuzoq, yechim, kalkulyator usuli, Mentor ───────── */
function Feedback({ M, S, C, it, a, onCalc }) {
  const ok = isRight(M, it, a.sel), trap = ok ? null : diagnose(M, S, it, a.sel);
  const way = it.sec === 'm' ? M.calcWay(it.q) : null;
  const [tab, setTab] = useState('sol');
  const solRef = useRef(null);
  useEffect(() => { if (tab === 'sol' && solRef.current && it.sec === 'm') { solRef.current.innerHTML = M.steps(it.q.steps); } }, [tab, it]);
  const row = (r) => (typeof r === 'object' ? `<table class="fb-tb"><tr>${r.table.cols.map((c) => `<th>${M.tx(c.name.replace(/_(\w+)/, '_{$1}'))}</th>`).join('')}</tr>${r.table.cols[0].vals.map((_, j) => `<tr>${r.table.cols.map((c) => `<td>${esc(c.vals[j])}</td>`).join('')}</tr>`).join('')}</table>` : C && C.texRow ? M.tx(C.texRow(r)) : `<code>${esc(r)}</code>`);
  return (
    <div class={'fb ' + (ok ? 'ok' : 'bad')}>
      <div class="fb-st">{ok ? <b>To'g'ri</b> : <><b>Xato.</b> <span>To'g'ri javob: {it.type === 'mc' ? <b class="fb-l">{L[it.opts.indexOf(it.sec === 'm' ? it.q.ans : it.ans)]}</b> : <span dangerouslySetInnerHTML={{ __html: M.md(ansText(M, it)) }} />}</span></>}</div>
      {trap && <div class="fb-trap"><span class="fb-tag">{trap.trap}</span><span dangerouslySetInnerHTML={{ __html: M.md(trap.why) }} /></div>}
      <div class="fb-tabs" role="tablist">
        <button class={tab === 'sol' ? 'on' : ''} onClick={() => setTab('sol')}>Yechim</button>
        {way && <button class={tab === 'calc' ? 'on' : ''} onClick={() => setTab('calc')}>Kalkulyator usuli</button>}
        <button class={tab === 'mentor' ? 'on' : ''} onClick={() => setTab('mentor')}>{MENTOR}</button>
      </div>
      {tab === 'sol' && (it.sec === 'm' ? <div class="fb-sol" ref={solRef} /> : (
        <div class="fb-sol">
          <p dangerouslySetInnerHTML={{ __html: M.md(it.expl) }} />
          {it.rule && it.rule.traps && it.rule.traps.length > 0 && <div class="fb-rule"><p class="eyebrow">{it.rule.t} · tipik tuzoqlar</p>{it.rule.traps.map((t) => <div class="fb-tr"><p>{t.uz}</p><p><s>{t.bad}</s></p><p class="okx">{t.ok}</p></div>)}</div>}
        </div>))}
      {tab === 'calc' && way && (
        <div class="fb-cw">
          <span class={'fb-kind ' + (way.kind === 'Kalkulyatorsiz tezroq' ? 'none' : '')}>{way.title}</span>
          <ol>{way.how.map((h) => <li dangerouslySetInnerHTML={{ __html: M.md(h) }} />)}</ol>
          {way.e.length > 0 && <div class="fb-rows">{way.e.map((r, i) => <div class="fb-row"><span>{i + 1}</span><div dangerouslySetInnerHTML={{ __html: row(r) }} /></div>)}</div>}
          <div class="fb-cwa">
            {way.e.length > 0 && <button class="btn btn-dark" onClick={() => onCalc({ e: way.e, view: way.view })}>{IC.calc} Kalkulyatorda ochish</button>}
            {solverSrc(way.e) && <a class="btn btn-ghost" href={`/calculator?q=${encodeURIComponent(solverSrc(way.e))}`} target="_blank" rel="noopener">Yechuvchida qadamma-qadam</a>}
          </div>
        </div>)}
      {tab === 'mentor' && <MentorBox M={M} it={it} a={a} checked={true} trap={ok ? null : (trap || { trap: '', why: '' })} />}
    </div>
  );
}

/* ───────── bitta savol ───────── */
function QView({ M, S, C, it, a, idx, mode, review, hlOn, onSel, onToggle, onCheck, onNext, onCalc, upd }) {
  const touch = useTouch();
  const visRef = useRef(null), passRef = useRef(null);
  const [abc, setAbc] = useState(false);
  useEffect(() => { if (visRef.current) { visRef.current.innerHTML = ''; if (it.sec === 'm' && it.q.vis) M.vis(visRef.current, it.q.vis); } }, [it]);
  const checked = review || (mode === 'practice' && a.checked);
  const passHtml = useMemo(() => esc(it.passage || '').replace(/_{4,}/, '<span class="bb-blank" aria-label="bo\'sh joy"></span>').replace(/==(.+?)==/g, '<u class="bb-u">$1</u>').replace(/^(Text [12])$/gm, '<b class="bb-tx">$1</b>').replace(/\n/g, '<br>') + tableHtml(it.table), [it]);
  function onPassUp() {
    if (!hlOn || !passRef.current) return;
    const sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const r = sel.getRangeAt(0); if (!passRef.current.contains(r.commonAncestorContainer)) return;
    const mk = document.createElement('mark'); mk.className = 'bb-hl';
    try { r.surroundContents(mk); } catch (e) { const f = r.extractContents(); mk.appendChild(f); r.insertNode(mk); }
    sel.removeAllRanges(); a.hl = passRef.current.innerHTML; upd();
  }
  function onPassClick(e) { if (!hlOn) return; const m = e.target.closest && e.target.closest('mark.bb-hl'); if (!m) return; m.replaceWith(...m.childNodes); a.hl = passRef.current.innerHTML; upd(); }
  const optHtml = (o) => (it.sec === 'm' ? M.md(o) : esc(o));
  return (
    <div class={'bb-body ' + (it.sec === 'rw' ? 'split' : '')}>
      {it.sec === 'rw' && <section class={'bb-pass ' + (hlOn ? 'hl-on' : '')} ref={passRef} onMouseUp={onPassUp} onTouchEnd={onPassUp} onClick={onPassClick} dangerouslySetInnerHTML={{ __html: a.hl || passHtml }} />}
      <section class="bb-q">
        <div class="bb-qh">
          <span class="bb-n">{idx + 1}</span>
          {!review && <button class={'bb-mark ' + (a.mark ? 'on' : '')} onClick={() => { a.mark = !a.mark; upd(); }} aria-pressed={a.mark}>{IC.flag}<span>{a.mark ? 'Belgilangan' : 'Ko\'rib chiqish uchun belgilash'}</span></button>}
          <span class="bb-sk">{(S.skill(it.skill) || {}).t}</span>
          {it.type === 'mc' && !checked && <button class={'bb-abc ' + (abc ? 'on' : '')} onClick={() => setAbc(!abc)} aria-pressed={abc} title="Variantlarni chizib tashlash">ABC</button>}
        </div>
        <div class="bb-stem" dangerouslySetInnerHTML={{ __html: it.sec === 'm' ? M.md(it.stem.replace(/\\frac/g, '\\dfrac')) : esc(it.stem) }} />
        <div class="bb-vis" ref={visRef} />
        {it.type === 'mc' ? (
          <div class="bb-opts">{it.opts.map((o, k) => {
            const out = !checked && a.out && a.out[k], sel = a.sel === o, right = checked && o === (it.sec === 'm' ? it.q.ans : it.ans), wrong = checked && sel && !right;
            return (
              <div class={'bb-opt' + (sel ? ' sel' : '') + (out ? ' out' : '') + (right ? ' ok' : '') + (wrong ? ' bad' : '')}>
                <button class="bb-o" disabled={checked} onClick={() => { if (out) { a.out[k] = false; } onSel(o); }}><span class="bb-l">{L[k]}</span><span class="bb-ot" dangerouslySetInnerHTML={{ __html: optHtml(o) }} /></button>
                {abc && !checked && <button class="bb-x" onClick={() => { a.out = a.out || {}; a.out[k] = !out; if (a.out[k] && sel) onSel(null); upd(); }} aria-label={`${L[k]} variantini chizib tashlash`}>{out ? 'Qaytarish' : <s>{L[k]}</s>}</button>}
              </div>);
          })}</div>
        ) : (
          <GridInput value={a.sel || ''} disabled={checked} state={checked ? (isRight(M, it, a.sel) ? 'ok' : 'bad') : ''}
            preview={a.sel && /\//.test(a.sel) ? <span dangerouslySetInnerHTML={{ __html: M.tx(M.inputTex(a.sel)) }} /> : null}
            onChange={(v) => onSel(v)} onSubmit={mode === 'practice' ? onCheck : onNext} submitLabel={mode === 'practice' ? 'Tekshirish' : 'Keyingi'} />
        )}
        {mode === 'practice' && !review && !a.checked && (it.type === 'mc' || !touch) && (
          <div class="bb-pa">
            <button class="btn btn-primary" disabled={a.sel == null || a.sel === ''} onClick={onCheck}>Tekshirish</button>
          </div>
        )}
        {mode === 'practice' && !review && !a.checked && <MentorBox M={M} it={it} a={a} checked={false} />}
        {checked && <Feedback M={M} S={S} C={C} it={it} a={a} onCalc={onCalc} />}
      </section>
    </div>
  );
}

/* ───────── asosiy komponent ───────── */
export default function Practice() {
  const [core, setCore] = useState(null);
  const [stage, setStage] = useState('setup');
  const [cfg, setCfg] = useState(() => { const p = qs(); const skill = p.get('skill') || ''; return { sec: p.get('sec') || (skill && !/^(words|purpose|cross|central|infer|evidence|quant|transitions|synth|boundaries|semicolon|colon|nonessential|nocomma|agreement|pronoun|possessive|tense|modifier|parallel)$/.test(skill) ? 'm' : skill ? 'rw' : 'm'), topic: skill || 'mix', n: +(p.get('n') || 10), mode: p.get('mode') === 'exam' ? 'exam' : 'practice' }; });
  const [items, setItems] = useState([]);
  const [ans, setAns] = useState([]);
  const [i, setI] = useState(0);
  const [, force] = useState(0);
  const upd = () => force((x) => x + 1);
  const [t0, setT0] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [hideTimer, setHideTimer] = useState(false);
  const [calc, setCalcRaw] = useState(null);       // null | { e, view }
  const [pad, setPadRaw] = useState(false);
  const setCalc = (v) => { setCalcRaw(v); if (v) setPadRaw(false); };
  const setPad = (v) => { setPadRaw(v); if (v) setCalcRaw(null); };
  const [ref, setRef] = useState(false);
  const [hl, setHl] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [revI, setRevI] = useState(-1);
  const qStart = useRef(Date.now());

  useEffect(() => { Promise.all([loadCore('satm', 'satcalc', 'satskill'), loadContent()]).then(([c, content]) => { setCore(Object.assign({}, c, { content })); if (qs().get('auto') === '1') setTimeout(() => document.getElementById('bb-start')?.click(), 0); }); }, []);
  useEffect(() => { const on = stage === 'run' || stage === 'check'; document.body.classList.toggle('bb-on', on); return () => document.body.classList.remove('bb-on'); }, [stage]);
  useEffect(() => { if (stage !== 'run' && stage !== 'check') return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [stage]);

  const total = items.length * PER_Q[cfg.sec];
  const elapsed = (now - t0) / 1000;
  useEffect(() => { if ((stage === 'run' || stage === 'check') && cfg.mode === 'exam' && elapsed >= total) finish(); }, [now]);

  if (!core) return <div class="pad pr-load muted">Mashq yuklanmoqda…</div>;
  const { WDMath: M, WDCalc: C, SATSkill: S, content } = core;

  function start(over) {
    const c = Object.assign({}, cfg, over || {});
    const plan = Array.isArray(c.plan) ? c.plan : buildPlan(S, c.sec, c.topic, c.n, answerLog());
    const its = makeItems(M, S, content, c.sec, plan);
    setCfg(c); setItems(its); setAns(its.map(() => ({ sel: null, mark: false, out: {}, checked: false, ms: 0 }))); setI(0);
    setT0(Date.now()); setNow(Date.now()); qStart.current = Date.now(); setResult(null); setRevI(-1); setCalc(null); setPad(false); setHl(false); setStage('run');
    window.scrollTo(0, 0);
  }
  function stamp() { const a = ans[i]; if (a) a.ms += Date.now() - qStart.current; qStart.current = Date.now(); }
  function go(k) { if (k < 0 || k >= items.length) return; stamp(); setI(k); setNavOpen(false); setStage('run'); }
  function next() { if (i === items.length - 1) { stamp(); setStage('check'); setNavOpen(false); } else go(i + 1); }
  function sel(v) { const a = ans[i]; if (cfg.mode === 'practice' && a.checked) return; a.sel = v; upd(); }
  function check() { const a = ans[i]; a.checked = true; a.ok = isRight(M, items[i], a.sel); upd(); }
  async function finish() {
    if (stage !== 'run' && stage !== 'check') return;
    stamp();
    const rows = items.map((it, k) => { const s0 = ans[k].sel; const r = { k: it.skill, c: isRight(M, it, s0), ms: ans[k].ms }; if (s0 == null || s0 === '') r.u = 1; return r; });
    const before = S.predict(answerLog());
    const rec = await saveAttempt({ sec: cfg.sec, mode: cfg.mode, n: items.length, c: rows.filter((r) => r.c).length, dur: (Date.now() - t0) / 1000, items: rows });
    const after = S.predict(answerLog());
    setResult({ rec, rows, before, after }); setStage('review'); setRevI(-1); setCalc(null);
    window.scrollTo(0, 0);
  }

  /* ── sozlash ── */
  if (stage === 'setup') {
    const sec = S.SECTIONS.find((x) => x.id === cfg.sec);
    const topics = [['mix', 'Aralash, imtihondagi ulushlarda'], ['weak', 'Zaif joylarim (natijalar asosida)'], ...sec.domains.filter((d) => d.skills.length).flatMap((d) => [['dom:' + d.id, d.t + ': butun domen'], ...d.skills.map((k) => [k[0], '\u00a0\u00a0\u00a0' + k[1]])])];
    return (
      <div class="pad pr-setup">
        <div class="pg-head"><h1>Mashq</h1><p class="muted">Imtihondagi interfeys: taymer, belgilash, variantni chizib tashlash, matnni ajratish, yonida kalkulyator. Har javobdan keyin xato sababi, kalkulyatordagi yo'l va {MENTOR}.</p></div>
        <div class="card pr-card">
          <div class="pr-f"><label>Bo'lim</label><div class="seg">{S.SECTIONS.map((s) => <button class={cfg.sec === s.id ? 'on' : ''} onClick={() => setCfg(Object.assign({}, cfg, { sec: s.id, topic: 'mix' }))}>{s.t}</button>)}</div></div>
          <div class="pr-f"><label for="pr-topic">Mavzu</label><select id="pr-topic" value={cfg.topic} onChange={(e) => setCfg(Object.assign({}, cfg, { topic: e.currentTarget.value }))}>{topics.map(([v, t]) => <option value={v}>{t}</option>)}</select></div>
          <div class="pr-f"><label>Savollar soni</label><div class="seg">{[5, 10, 20, cfg.sec === 'm' ? 22 : 27].map((n) => <button class={cfg.n === n ? 'on' : ''} onClick={() => setCfg(Object.assign({}, cfg, { n }))}>{n}{(n === 22 || n === 27) ? ' (modul)' : ''}</button>)}</div></div>
          <div class="pr-f"><label>Rejim</label>
            <div class="pr-modes">
              <button class={'pr-mode ' + (cfg.mode === 'practice' ? 'on' : '')} onClick={() => setCfg(Object.assign({}, cfg, { mode: 'practice' }))}><b>Mashq</b><span>Har savoldan keyin tekshirish, yechim, kalkulyator usuli va {MENTOR} ishoralari. Vaqt cheklanmaydi.</span></button>
              <button class={'pr-mode ' + (cfg.mode === 'exam' ? 'on' : '')} onClick={() => setCfg(Object.assign({}, cfg, { mode: 'exam' }))}><b>Imtihon</b><span>Rasmiy vaqt: {fmt(cfg.n * PER_Q[cfg.sec])} daqiqa. Natija va tahlil oxirida.</span></button>
            </div>
          </div>
          <button id="bb-start" class="btn btn-primary pr-go" onClick={() => start()}>Boshlash</button>
        </div>
      </div>
    );
  }

  /* ── natija ── */
  if (stage === 'review' && result) {
    const { rows, before, after } = result, c = rows.filter((r) => r.c).length;
    const done = rows.filter(answered), skipped = rows.length - done.length;
    const bySkill = {}; done.forEach((r) => { const b = (bySkill[r.k] ||= { n: 0, c: 0 }); b.n++; b.c += r.c ? 1 : 0; });
    const wrongSkills = [...new Set(done.filter((r) => !r.c).map((r) => r.k))];
    if (revI >= 0) {
      const it = items[revI], a = ans[revI];
      return (
        <div class={'bb-rev ' + (calc ? 'with-calc' : '')}>
          <div class="bb-rev-in">
            <div class="bb-rev-nav"><button class="btn btn-ghost" onClick={() => setRevI(-1)}>Natijalarga qaytish</button><div><button class="btn btn-ghost" disabled={revI === 0} onClick={() => setRevI(revI - 1)}>Oldingi</button> <button class="btn btn-ghost" disabled={revI === items.length - 1} onClick={() => setRevI(revI + 1)}>Keyingi</button></div></div>
            <QView M={M} S={S} C={C} it={it} a={a} idx={revI} mode={cfg.mode} review={true} hlOn={false} onSel={() => {}} onCheck={() => {}} onCalc={setCalc} upd={upd} />
          </div>
          {calc && <CalcPanel C={C} preset={calc} onClose={() => setCalc(null)} />}
        </div>
      );
    }
    const d = after.total.score - before.total.score;
    return (
      <div class="pad pr-res">
        <div class="pg-head"><span class="eyebrow">{cfg.mode === 'exam' ? 'Imtihon' : 'Mashq'} yakunlandi</span><h1>{c} / {rows.length} to'g'ri</h1><p class="muted">Vaqt {fmt(result.rec.dur)}, har savolga o'rtacha {fmt(result.rec.dur / Math.max(1, done.length))}. Imtihonda taxminan {fmt(PER_Q[cfg.sec])}.</p>{skipped > 0 && <p class="muted">{skipped} ta savolga javob berilmadi. {cfg.mode === 'exam' ? 'Imtihon balida ular xato hisoblanadi, ' : ''}ko'nikmalar xaritasi va ball prognoziga esa kirmaydi.</p>}</div>
        <div class="pr-res-grid">
          <div class="card pr-pred">
            <p class="eyebrow">Taxminiy SAT ball</p>
            {after.sections.m.conf >= 0.3 && after.sections.rw.conf >= 0.3 ? <>
              <div class="pr-big">{after.total.lo}–{after.total.hi}</div>
              <p class="muted">{d === 0 ? "Prognoz o'zgarmadi." : d > 0 ? `Bu mashqdan keyin markaziy baho +${d} ball.` : `Bu mashqdan keyin markaziy baho ${d} ball.`} Savol ko'paygan sari oraliq torayadi.</p>
            </> : <>
              <div class="pr-big td-wait">Hali erta</div>
              <p class="muted">Ball har bo'limning turli ko'nikmalaridan yetarli javob yig'ilgach chiqadi. To'plangan ma'lumot: Math {Math.min(100, Math.round(after.sections.m.conf / 0.3 * 100))}%, Reading and Writing {Math.min(100, Math.round(after.sections.rw.conf / 0.3 * 100))}%.</p>
            </>}
            <a class="btn btn-ghost" href="/progress">Ko'nikmalar xaritasi</a>
          </div>
          <div class="card pr-sk">
            <p class="eyebrow">Ko'nikmalar bo'yicha</p>
            {Object.entries(bySkill).map(([k, b]) => <div class="pr-skr"><span>{(S.skill(k) || {}).t || k}</span><div class="score-bar"><i style={`width:${Math.round(100 * b.c / b.n)}%;background:${b.c === b.n ? 'var(--ok)' : b.c / b.n >= 0.5 ? 'var(--blue)' : 'var(--bad)'}`} /></div><b>{b.c}/{b.n}</b></div>)}
          </div>
        </div>
        <h2 class="pr-h2">Savollar</h2>
        <p class="muted" style="margin:0 0 14px">Savolni bosing: yechim, xato sababi, kalkulyator usuli va {MENTOR}.</p>
        <div class="pr-chips">{rows.map((r, k) => <button class={'pr-chip ' + (r.c ? 'ok' : answered(r) ? 'bad' : 'skip')} onClick={() => setRevI(k)}><b>{k + 1}</b><span>{(S.skill(r.k) || {}).t}</span>{ans[k].mark && <i>{IC.flag}</i>}</button>)}</div>
        <div class="pr-again">
          {wrongSkills.length > 0 && <button class="btn btn-primary" onClick={() => start({ plan: shuffle([...wrongSkills, ...wrongSkills, ...wrongSkills]).slice(0, Math.max(5, Math.min(10, wrongSkills.length * 3))), mode: 'practice' })}>Xatolar ustida ishlash</button>}
          <button class="btn btn-ghost" onClick={() => start()}>Yana shunday mashq</button>
          <button class="btn btn-ghost" onClick={() => setStage('setup')}>Sozlamalar</button>
        </div>
      </div>
    );
  }

  /* ── savollar (Bluebook ko'rinishi) ── */
  const it = items[i], a = ans[i];
  const left = cfg.mode === 'exam' ? total - elapsed : elapsed;
  const done = ans.filter((x) => x.sel != null && x.sel !== '').length;
  return (
    <div class={'bb ' + (calc ? 'with-calc' : '')}>
      <header class="bb-top">
        <div class="bb-sec"><b>{cfg.sec === 'm' ? 'Math' : <><span class="bb-long">Reading and Writing</span><span class="bb-short">R&amp;W</span></>}</b><span>{cfg.mode === 'exam' ? 'Imtihon rejimi' : 'Mashq rejimi'}</span></div>
        <div class={'bb-timer ' + (cfg.mode === 'exam' && left < 300 ? 'warn' : '')}>{hideTimer ? <span class="muted">—:—</span> : <b>{fmt(left)}</b>}<button onClick={() => setHideTimer(!hideTimer)}>{hideTimer ? "Ko'rsatish" : 'Yashirish'}</button></div>
        <div class="bb-tools">
          {cfg.sec === 'm' && <button class={'bb-tool ' + (calc ? 'on' : '')} onClick={() => setCalc(calc ? null : { e: [''] })}>{IC.calc}<span>Kalkulyator</span></button>}
          {cfg.sec === 'm' && <button class={'bb-tool ' + (pad ? 'on' : '')} onClick={() => setPad(!pad)}>{IC.pad}<span>Qoralama</span></button>}
          {cfg.sec === 'm' && <button class="bb-tool" onClick={() => setRef(true)}>{IC.ref}<span>Formulalar</span></button>}
          {cfg.sec === 'rw' && <button class={'bb-tool ' + (hl ? 'on' : '')} onClick={() => setHl(!hl)} title="Matnni belgilab, sariq bilan ajrating. Ajratilgan joyni bosib olib tashlang.">{IC.hl}<span>Ajratish</span></button>}
          <button class="bb-tool" onClick={() => { if (confirmEnd()) finish(); }}>{IC.x}<span>Tugatish</span></button>
        </div>
      </header>
      <div class="bb-main">
        {calc && <CalcPanel C={C} preset={calc} onClose={() => setCalc(null)} />}
        {pad && stage === 'run' && <Scratch key={i} M={M} it={it} onClose={() => setPad(false)} />}
        <div class="bb-scroll">
          {stage === 'check' ? (
            <div class="bb-check">
              <h2>Javoblarni tekshiring</h2>
              <p class="muted">Javobsiz va belgilangan savollarga qaytishingiz mumkin. Tayyor bo'lsangiz — topshiring.</p>
              <div class="bb-legend"><span><i class="lg-c" /> Javob berilgan</span><span><i class="lg-e" /> Javobsiz</span><span><i class="lg-m">{IC.flag}</i> Belgilangan</span></div>
              <div class="bb-grid-n">{items.map((_, k) => <button class={(ans[k].sel != null && ans[k].sel !== '' ? 'done' : '') + (ans[k].mark ? ' mk' : '')} onClick={() => go(k)}>{k + 1}{ans[k].mark && <i>{IC.flag}</i>}</button>)}</div>
              <button class="btn btn-primary" onClick={finish}>Topshirish</button>
            </div>
          ) : (
            <QView key={i} M={M} S={S} C={C} it={it} a={a} idx={i} mode={cfg.mode} review={false} hlOn={hl} onSel={sel} onCheck={check} onNext={next} onCalc={setCalc} upd={upd} />
          )}
        </div>
      </div>
      <footer class="bb-foot">
        <span class="bb-prog">{done} / {items.length} javob</span>
        <button class="bb-navb" onClick={() => setNavOpen(!navOpen)} aria-expanded={navOpen}>{stage === 'check' ? 'Tekshirish sahifasi' : `Savol ${i + 1} / ${items.length}`}<span class={navOpen ? 'r' : ''}>{IC.up}</span></button>
        <div class="bb-fb">
          {stage === 'run' && i > 0 && <button class="btn btn-ghost" onClick={() => go(i - 1)}>Orqaga</button>}
          {stage === 'check' ? <button class="btn btn-ghost" onClick={() => go(items.length - 1)}>Orqaga</button> : <button class="btn btn-primary" onClick={next}>{i === items.length - 1 ? 'Yakunlash' : 'Keyingi'}</button>}
        </div>
        {navOpen && (
          <div class="bb-pop">
            <div class="bb-legend"><span><i class="lg-c" /> Javob berilgan</span><span><i class="lg-e" /> Javobsiz</span><span><i class="lg-m">{IC.flag}</i> Belgilangan</span></div>
            <div class="bb-grid-n">{items.map((_, k) => <button class={(ans[k].sel != null && ans[k].sel !== '' ? 'done' : '') + (ans[k].mark ? ' mk' : '') + (k === i && stage === 'run' ? ' cur' : '')} onClick={() => go(k)}>{k + 1}{ans[k].mark && <i>{IC.flag}</i>}</button>)}</div>
            <button class="btn btn-ghost" onClick={() => { stamp(); setStage('check'); setNavOpen(false); }}>Tekshirish sahifasiga o'tish</button>
          </div>
        )}
      </footer>
      {ref && <RefSheet M={M} onClose={() => setRef(false)} />}
    </div>
  );
  function confirmEnd() { const left2 = items.length - done; return left2 === 0 || window.confirm(`${left2} ta savol javobsiz. Baribir yakunlaysizmi?`); }
}
