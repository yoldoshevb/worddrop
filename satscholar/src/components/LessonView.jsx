import { useEffect, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { loadSeen, markSeen } from '../lib/seen.js';

/* Dars sahifasi (WDLearn): maqsadlar, bo'limlar (tushuntirish, rasm/grafik, inglizcha parcha, tekshiruv savoli),
   namunalar (avval o'zingiz, keyin yechim), tuzoqlar, strategiya, qisqacha xulosa, mashq va keyingi dars.
   WDLearn'da yo'q eski dars bo'lsa — WDMath'dagi qisqa ko'rinish. */
const LET = ['A', 'B', 'C', 'D', 'E'];

// Matn: $TeX$ va **qalin** (WDMath.md) + *kursiv*, ==belgilangan==, ____ bo'sh joy
function richHtml(M, s) {
  const pre = String(s == null ? '' : s).replace(/\*\*([\s\S]+?)\*\*/g, '$1').split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/g).map((p) => (p.startsWith('$') ? p
    : p.replace(/==(.+?)==/g, '$1').replace(/_{4,}/g, '').replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1$2'))).join('');
  return M.md(pre).replace(//g, '<mark>').replace(//g, '</mark>').replace(//g, '<span class="ls-blank" aria-label="bo\'sh joy"></span>').replace(//g, '<i>').replace(//g, '</i>').replace(//g, '<b>').replace(//g, '</b>');
}
const Rich = ({ M, s, as = 'p', cls }) => { const T = as; return <T class={cls} dangerouslySetInnerHTML={{ __html: richHtml(M, s) }} />; };
function Vis({ M, v }) {
  const el = useRef(null);
  useEffect(() => { if (el.current && v) { el.current.innerHTML = ''; try { M.vis(el.current, v); } catch (e) { /* rasm chizilmadi */ } } }, [v]);
  return <div class="lv-vis" ref={el} />;
}
// Yechim qadamlari: matnli qadamlar ham *kursiv* va ==belgi== ni qo'llaydi
const solHtml = (M, st) => `<div class="msol">${(st || []).map((x) => (typeof x === 'string' ? `<p>${richHtml(M, x)}</p>` : x.ans ? `<p class="mans">Javob: ${richHtml(M, x.ans)}</p>` : M.steps([x]).replace(/^<div class="msol">|<\/div>$/g, ''))).join('')}</div>`;
const Passage = ({ M, ps }) => <blockquote class="ls-ps" lang="en"><Rich M={M} s={ps} /></blockquote>;

// Variantlar har ochilishda aralashtiriladi (asl tartibda to'g'ri javob ko'pincha birinchi turardi)
const shuffled = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function Check({ M, c, onDone }) {
  const [order, setOrder] = useState(() => shuffled(c.o.length));
  const [pick, setPick] = useState(null);            // asl indeks
  const ok = pick === c.a;
  const pos = (orig) => order.indexOf(orig);          // ko'rsatilgan o'rin (harf)
  const choose = (i) => { if (pick !== null) return; setPick(i); onDone && onDone(i === c.a); };
  return (
    <div class="ls-chk">
      <p class="ls-chk-h">Tekshirib ko'ring</p>
      {c.ps && <Passage M={M} ps={c.ps} />}
      <Rich M={M} s={c.q} cls="ls-chk-q" />
      <div class="ls-opts" role="group" aria-label="Javob variantlari">
        {order.map((i, k) => {
          const o = c.o[i];
          const st = pick === null ? '' : i === c.a ? ' right' : i === pick ? ' wrong' : ' dim';
          return (
            <button type="button" class={'ls-opt' + st} aria-pressed={pick === i} disabled={pick !== null && i !== pick && i !== c.a} onClick={() => choose(i)}>
              <span class="ls-let">{LET[k]}</span><span class="ls-ot" dangerouslySetInnerHTML={{ __html: richHtml(M, o) }} />
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <div class={'ls-fb ' + (ok ? 'ok' : 'no')} role="status">
          <p class="ls-fb-v">{ok ? "To'g'ri." : `Noto'g'ri. To'g'ri javob: ${LET[pos(c.a)]}.`}</p>
          {!ok && c.w && c.w[pick] && <Rich M={M} s={`${LET[pos(pick)]} variant: ${c.w[pick]}`} />}
          <Rich M={M} s={c.why} />
          <button type="button" class="lp-link" onClick={() => { setPick(null); setOrder(shuffled(c.o.length)); }}>Qayta urinish</button>
        </div>
      )}
    </div>
  );
}

function Example({ M, e, n }) {
  const [open, setOpen] = useState(false);
  return (
    <div class="ls-ex">
      <div class="ls-ex-top"><span class="ls-ex-n">{n}-namuna</span><span class={'ls-lvl ' + ({ Oson: 'l1', "O'rta": 'l2', SAT: 'l3', Qiyin: 'l3' }[e.lvl] || 'l2')}>{e.lvl}</span></div>
      {e.v && <Vis M={M} v={e.v} />}
      {e.ps && <Passage M={M} ps={e.ps} />}
      <Rich M={M} s={e.q} cls="ls-ex-q" />
      {open ? <div class="ls-sol" dangerouslySetInnerHTML={{ __html: solHtml(M, e.st) }} />
        : <div class="ls-try"><span>Avval o'zingiz yechib ko'ring.</span><button type="button" class="btn btn-ghost ls-show" onClick={() => setOpen(true)}>Yechimni ko'rsatish</button></div>}
    </div>
  );
}


function RichLesson({ M, L, l }) {
  const tr = L.track(l), all = L.list(tr), i = all.indexOf(l), prev = all[i - 1], next = all[i + 1], u = L.unit(l.u);
  const [score, setScore] = useState({ n: 0, ok: 0 });
  const [done, setDone] = useState(false);
  useEffect(() => { loadSeen().then((v) => setDone(!!v[l.id])).catch(() => {}); }, [l.id]);
  const nChk = l.s.filter((x) => x.chk).length;
  useEffect(() => { document.title = `${l.t} — SATScholar`; window.scrollTo(0, 0); }, [l.id]);
  const finish = () => { markSeen(l.id); setDone(true); };
  const prac = l.skill ? `/practice?skill=${l.skill}&auto=1` : `/practice?sec=${tr}&auto=1`;
  return (
    <article class={'ls ' + (tr === 'rw' ? 'rw' : 'm')}>
      <a class="lv-back" href={`/learn?t=${tr}`}>Darslar</a>
      <header class="ls-head">
        <p class="ls-eb">{tr === 'rw' ? 'Reading and Writing' : 'Math'}, {u.t}</p>
        <h1>{l.t}</h1>
        <p class="ls-en">{l.en}</p>
        <p class="ls-meta"><span>{l.mins} daqiqa</span><span>{l.s.length} bo'lim</span>{l.ex.length > 0 && <span>{l.ex.length} namuna</span>}{nChk > 0 && <span>{nChk} tekshiruv</span>}</p>
      </header>
      <div class="ls-grid">
        <nav class="ls-toc" aria-label="Dars mundarijasi">
          <p>Mundarija</p>
          <ol>{l.s.map((x, k) => <li><a href={`#s${k + 1}`} dangerouslySetInnerHTML={{ __html: richHtml(M, x.h) }} /></li>)}</ol>
          <ul>
            {l.ex.length > 0 && <li><a href="#ex">Namunalar</a></li>}
            {l.trap && l.trap.length > 0 && <li><a href="#trap">Tuzoqlar</a></li>}
            <li><a href="#sum">Qisqacha</a></li>
          </ul>
        </nav>
        <div class="ls-main">
          {l.goal && (
            <section class="ls-goal" aria-label="Bu darsda">
              <h2>Bu darsda</h2>
              <ul>{l.goal.map((g) => <li dangerouslySetInnerHTML={{ __html: richHtml(M, g) }} />)}</ul>
            </section>
          )}
          {l.s.map((x, k) => (
            <section class="lv-card ls-sec" id={`s${k + 1}`}>
              <h2><span class="lv-k">{k + 1}</span><span dangerouslySetInnerHTML={{ __html: richHtml(M, x.h) }} /></h2>
              {x.p && <Rich M={M} s={x.p} />}
              {x.ps && <Passage M={M} ps={x.ps} />}
              {x.v && <Vis M={M} v={x.v} />}
              {x.chk && <Check M={M} c={x.chk} onDone={(ok) => setScore((s) => ({ n: s.n + 1, ok: s.ok + (ok ? 1 : 0) }))} />}
            </section>
          ))}
          {l.ex.length > 0 && (
            <section class="ls-block" id="ex">
              <h2 class="ls-bh">Namunalar</h2>
              {l.ex.map((e, k) => <Example M={M} e={e} n={k + 1} />)}
            </section>
          )}
          {l.trap && l.trap.length > 0 && (
            <section class="lv-card ls-trap" id="trap">
              <h2>Tuzoqlar</h2>
              <ul>{l.trap.map(([t, f]) => <li><b dangerouslySetInnerHTML={{ __html: richHtml(M, t) }} /><Rich M={M} s={f} /></li>)}</ul>
            </section>
          )}
          {l.tip && l.tip.length > 0 && (
            <section class="lv-card ls-tip">
              <h2>{tr === 'rw' ? 'Strategiya' : 'Kalkulyator va strategiya'}</h2>
              {l.tip.map((t) => <Rich M={M} s={t} />)}
            </section>
          )}
          <section class="ls-sum" id="sum">
            <h2>Qisqacha</h2>
            <ul>{l.sum.map((t) => <li dangerouslySetInnerHTML={{ __html: richHtml(M, t) }} />)}</ul>
            {score.n > 0 && <p class="ls-score">Dars ichidagi tekshiruv: {score.ok} / {score.n} to'g'ri.</p>}
            {done ? <p class="ls-done">Dars o'qildi.</p> : <button type="button" class="btn btn-white" onClick={finish}>Darsni tugatdim</button>}
          </section>
          <section class="lv-card lv-cta">
            <div><h2>{l.skill ? 'Shu mavzuda mashq' : 'Aralash mashq'}</h2><p>{!l.skill ? "10 ta savol barcha savol turlaridan, haqiqiy testdagi ulushlarda: qaysi tur sizga qiyinligini shu yerda ko'rasiz." : tr === 'rw' ? "Haqiqiy SAT formatidagi savollar: har javobdan keyin nega to'g'ri yoki noto'g'ri ekani." : "10 ta savol: har javobdan keyin xato sababi, kalkulyatorda yechish usuli va Mentor ishoralari."}</p></div>
            <a class="btn btn-primary" href={prac} onClick={() => markSeen(l.id)}>Mashqni boshlash</a>
          </section>
          <nav class="lv-nav" aria-label="Darslar orasida">
            {prev ? <a class="lv-nb" href={`/learn/${prev.id}/`}><span>Oldingi dars</span><b>{prev.t}</b></a> : <span />}
            {next && <a class="lv-nb nx" href={`/learn/${next.id}/`}><span>Keyingi dars</span><b>{next.t}</b></a>}
          </nav>
        </div>
      </div>
    </article>
  );
}

export default function LessonView({ id: idProp }) {
  const [core, setCore] = useState(null);
  const id = idProp || (typeof location !== 'undefined' ? new URLSearchParams(location.search).get('id') : null);
  useEffect(() => { loadCore('satm', 'satcalc', 'satlearn').then(setCore); }, []);
  // statik (qidiruv uchun) matn — interaktiv dars tayyor bo'lgach yashiriladi
  useEffect(() => { if (core) { const st = document.getElementById('ls-static'); if (st) st.remove(); } }, [core]);
  if (!core) return idProp ? null : <p class="muted">Dars yuklanmoqda…</p>;
  const M = core.WDMath, L = core.WDLearn, l = L && L.get(id);
  if (l) return <RichLesson M={M} L={L} l={l} />;
  return <p>Dars topilmadi. <a href="/learn">Darslar ro'yxatiga qaytish</a></p>;
}
