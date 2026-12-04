import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { answerLog, attempts, syncAttempts } from '../lib/store.js';
import { sb, displayName } from '../lib/supabase.js';

/* «Bugun» — ilovaning asosiy ekrani: maqsad va prognoz, bugungi reja (zaif ko'nikmalardan), kunlik savol, seriya. */
const TKEY = 'satscholar-target', DKEY = 'satscholar-daily', SEEN = 'satscholar-seen-lessons';
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const pos = (v) => `${((v - 400) / 1200) * 100}%`;
function seeded(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

function streak(ats) {
  const days = new Set(ats.map((a) => dayKey(a.ts)));
  let n = 0, t = Date.now();
  if (!days.has(dayKey(t))) t -= 864e5;
  while (days.has(dayKey(t))) { n++; t -= 864e5; }
  return n;
}

function Daily({ M, S }) {
  const today = dayKey();
  const q = useMemo(() => {
    const gens = Object.keys(M._G).filter((g) => g !== 'col');
    const rnd = seeded(hash(today)), orig = Math.random;
    Math.random = rnd;
    try { return M.make(gens[Math.floor(rnd() * gens.length)]); } finally { Math.random = orig; }
  }, [today]);
  const saved = ls.get(DKEY, {});
  const [ans, setAns] = useState(saved.day === today ? saved.ans : null);
  const [txt, setTxt] = useState('');
  const [sol, setSol] = useState(false);
  const visRef = useRef(null), solRef = useRef(null);
  useEffect(() => { if (visRef.current && q.vis) { visRef.current.innerHTML = ''; M.vis(visRef.current, q.vis); } }, [q]);
  useEffect(() => { if (sol && solRef.current) solRef.current.innerHTML = M.steps(q.steps); }, [sol]);
  const done = ans != null, ok = done && M.check(q, ans), trap = done && !ok ? M.diagnose(q, ans) : null;
  const answer = (v) => { setAns(v); ls.set(DKEY, { day: today, ans: v }); };
  const sk = S.skill(q.gen);
  return (
    <section class="td-daily grid-paper margin-line"><span class="tape" style="top:-10px;right:22px"></span>
      <div class="td-dh"><h2>Kunning savoli</h2><span class="muted">{sk ? sk.t : ''}</span></div>
      <div class="td-dq" dangerouslySetInnerHTML={{ __html: M.md(q.q) }} />
      <div class="td-vis" ref={visRef} />
      {q.type === 'mc' ? (
        <div class="td-opts">{q.opts.map((o, i) => {
          const me = ans === o, right = done && o === q.ans;
          return <button disabled={done} class={'td-opt' + (me ? ' me' : '') + (right ? ' right' : '') + (me && !right ? ' wrong' : '')} onClick={() => answer(o)}><span class="td-b">{'ABCD'[i]}</span><span dangerouslySetInnerHTML={{ __html: M.md(o) }} /></button>;
        })}</div>
      ) : done ? <p class={'td-gi ' + (ok ? 'right' : 'wrong')}>Javobingiz: <b dangerouslySetInnerHTML={{ __html: M.tx(M.inputTex(ans)) }} /></p> : (
        <form class="td-in" onSubmit={(e) => { e.preventDefault(); if (txt.trim()) answer(txt.trim()); }}>
          <input inputMode="decimal" value={txt} onInput={(e) => setTxt(e.currentTarget.value.replace(/[^0-9./\-−]/g, ''))} placeholder="Javob" aria-label="Javob" maxLength={8} />
          <button class="btn btn-primary" disabled={!txt.trim()}>Tekshirish</button>
        </form>
      )}
      {done && (
        <div class="td-res">
          {ok ? <p><span class="hand">To'g'ri.</span> Ertaga yangi savol.</p> : <p><span class="hand">{trap ? trap.trap : 'Xato'}.</span> <span dangerouslySetInnerHTML={{ __html: M.md((trap ? trap.why + ' ' : '') + "To'g'ri javob: " + M.ansTex(q)) }} /></p>}
          <button class="td-link" onClick={() => setSol(!sol)}>{sol ? 'Yechimni yopish' : "Yechimni ko'rish"}</button>
          {sol && <div class="td-sol" ref={solRef} />}
        </div>
      )}
    </section>
  );
}

export default function Today() {
  const [core, setCore] = useState(null);
  const [name, setName] = useState('');
  const [target, setTarget] = useState(() => ls.get(TKEY, 1400));
  const [, setTick] = useState(0);
  useEffect(() => {
    loadCore('satm', 'satskill').then(setCore);
    syncAttempts().then(() => setTick((t) => t + 1)).catch(() => {});
    sb().auth.getUser().then(({ data }) => { const u = data?.user; if (u && !u.is_anonymous) setName(displayName(u).split(' ')[0]); });
  }, []);
  if (!core) return <p class="muted td-load">Yuklanmoqda…</p>;
  const { WDMath: M, SATSkill: S } = core;
  const log = answerLog(), ats = attempts(), P = S.predict(log), rec = S.recommend(log, 40);
  const todayAts = ats.filter((a) => dayKey(a.ts) === dayKey());
  const doneSkill = (k, sec) => todayAts.some((a) => a.sec === sec && (a.items || []).some((it) => it.k === k));
  const seen = ls.get(SEEN, {});
  const mRec = rec.find((r) => r.sec === 'm') || { id: 'lin1', t: S.skill('lin1').t };
  const rwRec = rec.find((r) => r.sec === 'rw') || { id: 'boundaries', t: S.skill('boundaries').t };
  const lesson = M.lessons.find((l) => l.id === mRec.id);
  const plan = [
    lesson && { k: 'l', t: `Dars: ${lesson.t}`, d: "Tushuntirish va qadamma-qadam namuna, 5–7 daqiqa.", href: `/learn/lesson?id=${lesson.id}`, done: !!seen[lesson.id] },
    { k: 'm', t: `Math mashqi: ${mRec.t}`, d: `10 ta savol${mRec.pts ? `, taxminan +${mRec.pts} ballgacha imkoniyat` : ''}.`, href: `/practice?sec=m&skill=${mRec.id}&n=10&auto=1`, done: doneSkill(mRec.id, 'm') },
    { k: 'rw', t: `Reading and Writing: ${rwRec.t}`, d: `5 ta savol${rwRec.pts ? `, taxminan +${rwRec.pts} ballgacha imkoniyat` : ''}.`, href: `/practice?sec=rw&skill=${rwRec.id}&n=5&auto=1`, done: doneSkill(rwRec.id, 'rw') },
  ].filter(Boolean);
  const left = plan.filter((p) => !p.done).length, st = streak(ats);
  const NEED = 0.3, cm = P.sections.m.conf, cr = P.sections.rw.conf, has = cm >= NEED && cr >= NEED;
  const actDays = new Set(ats.map((a) => dayKey(a.ts)));
  const week = Array.from({ length: 7 }, (_, i) => { const t = Date.now() - (6 - i) * 864e5, d = new Date(t); return { on: actDays.has(dayKey(t)), today: i === 6, l: ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'][d.getDay()], full: dayKey(t) }; });
  const TAG = { l: ['Dars', 't-mint'], m: ['Math', 't-sky'], rw: ['R&W', 't-lilac'] };
  const hour = new Date().getHours(), hi = hour < 11 ? 'Xayrli tong' : hour < 18 ? 'Xayrli kun' : 'Xayrli kech';
  return (
    <div class="td">
      <header class="td-head">
        <h1>{hi}{name ? `, ${name}` : ''}</h1>
        <p class="muted">{left === 0 ? "Bugungi reja bajarildi. Xohlasangiz, qo'shimcha mashq qiling." : `Bugun ${left} ta ish qoldi.`}</p>
        <div class="td-week" aria-label={`Ketma-ket ${st} kun`}>
          {week.map((d) => <span class={(d.on ? 'on' : '') + (d.today ? ' now' : '')} title={d.full}><i />{d.l}</span>)}
          <b>{st > 0 ? `${st} kun ketma-ket` : 'Seriyani bugun boshlang'}</b>
        </div>
      </header>

      <section class="td-score">
        <div class="td-sh">
          <div><span class="muted">Taxminiy ball</span>{has ? <b>{P.total.lo}–{P.total.hi}</b> : <b class="td-wait">Hali erta</b>}</div>
          <label class="td-goal">Maqsad
            <select value={target} onChange={(e) => { const v = +e.currentTarget.value; setTarget(v); ls.set(TKEY, v); }}>{[1000, 1100, 1200, 1250, 1300, 1350, 1400, 1450, 1500, 1550, 1600].map((v) => <option value={v}>{v}</option>)}</select>
          </label>
        </div>
        <div class="ruler" aria-hidden="true">
          {has && <div class="ruler-band" style={`left:${pos(P.total.lo)};width:calc(${pos(P.total.hi)} - ${pos(P.total.lo)})`} />}
          <div class="ruler-goal" style={`left:${pos(target)}`}><span>maqsad {target}</span></div>
          <div class="ruler-ticks">{[400, 600, 800, 1000, 1200, 1400, 1600].map((v) => <span>{v}</span>)}</div>
        </div>
        {has ? <p class="td-sn muted">{P.total.conf < 0.5 ? "Oraliq hali keng: har bo'limda yana 30–40 ta savol ishlasangiz, torayadi." : `Math taxminan ${P.sections.m.score}, Reading and Writing taxminan ${P.sections.rw.score}.`} <a href="/progress">Batafsil</a></p> : (
          <div class="td-need">
            <p class="muted">Ball har bo'limning turli ko'nikmalaridan yetarli javob yig'ilgach chiqadi. Hozircha baho tasodifiy bo'lardi. Bugungi reja shu ma'lumotni eng tez to'playdi.</p>
            {[['Math', cm, 'm'], ['Reading and Writing', cr, 'rw']].map(([t, c, sec]) => (
              <a class="td-nb" href={`/practice?sec=${sec}&n=10&auto=1`}><span>{t}</span><i><b style={`width:${Math.min(100, c / NEED * 100)}%`} /></i><em>{Math.min(100, Math.round(c / NEED * 100))}%</em></a>))}
          </div>)}
      </section>

      <section class="td-plan">
        <h2>Bugungi reja</h2>
        <ol>{plan.map((p) => (
          <li class={p.done ? 'done' : ''}>
            <a href={p.href}><em class={'td-tag ' + TAG[p.k][1]}>{TAG[p.k][0]}</em><b>{p.t.replace(/^(Dars|Math mashqi|Reading and Writing): /, '')}</b><span>{p.d}</span></a>
            {p.done ? <svg class="pen-tick" viewBox="0 0 40 30" aria-label="Bajarildi"><path d="M3 16c4 3 8 8 10 11C19 16 27 7 37 3" /></svg> : <a class="btn btn-primary td-go" href={p.href}>{p.k === 'l' ? 'Ochish' : 'Boshlash'}</a>}
          </li>))}</ol>
      </section>

      <Daily M={M} S={S} />

      <section class="td-more">
        <a class="t-sky" href="/practice?mode=exam&n=22&sec=m&auto=1"><b>Math moduli</b><span>22 ta savol, 35 daqiqa, imtihon rejimi</span></a>
        <a class="t-lilac" href="/practice?mode=exam&n=27&sec=rw&auto=1"><b>Reading and Writing moduli</b><span>27 ta savol, 32 daqiqa</span></a>
        <a class="t-mint" href="/calculator"><b>Kalkulyator</b><span>Imtihondagi grafik kalkulyator</span></a>
      </section>
    </div>
  );
}
