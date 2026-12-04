import { useEffect, useRef, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';

// Bitta dars: tushuntirish kartalari, rasmlar va jonli grafiklar, qadamma-qadam namuna (sat-core/satm).
export default function LessonView() {
  const [M, setM] = useState(null);
  const [shown, setShown] = useState(1);
  const host = useRef(null);
  const id = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('id') : null;
  useEffect(() => { loadCore('satm', 'satcalc').then(({ WDMath }) => setM(WDMath)); }, []);
  const l = M && M.lessons.find((x) => x.id === id);
  useEffect(() => {
    if (!l || !host.current) return;
    host.current.querySelectorAll('[data-v]').forEach((el) => { el.innerHTML = ''; const c = l.cards[+el.dataset.v]; if (c.v) M.vis(el, c.v); });
    document.title = `${l.t} — SATScholar`;
  }, [l]);
  useEffect(() => { if (l && shown >= l.worked.steps.length) { try { const k = 'satscholar-seen-lessons', v = JSON.parse(localStorage.getItem(k) || '{}'); v[l.id] = Date.now(); localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } }, [l, shown]);
  if (!M) return <p class="muted">Dars yuklanmoqda…</p>;
  if (!l) return <p>Dars topilmadi. <a href="/learn">O'quv yo'liga qaytish</a></p>;
  const i = M.lessons.indexOf(l), next = M.lessons[i + 1], prev = M.lessons[i - 1], u = M.units[l.u];
  const html = (s) => ({ dangerouslySetInnerHTML: { __html: M.md(s) } });
  return (
    <article class="lv" ref={host}>
      <a class="lv-back" href="/learn">Darslar</a>
      <p class="eyebrow">{u.t}, {i + 1}-dars</p>
      <h1>{l.t}</h1>
      <p class="lv-en muted">{l.en}</p>
      {l.cards.map((c, k) => (
        <section class="lv-card card">
          <h2><span class="lv-k">{k + 1}</span><span {...html(c.h)} /></h2>
          {c.p && <p {...html(c.p)} />}
          <div class="lv-vis" data-v={k} />
        </section>
      ))}
      <section class="lv-card lv-work card">
        <p class="eyebrow">Namuna, qadamma-qadam</p>
        <div class="lv-q" {...html(l.worked.q)} />
        <ol>{l.worked.steps.slice(0, shown).map((s) => <li dangerouslySetInnerHTML={{ __html: M.steps([s]) }} />)}</ol>
        {shown < l.worked.steps.length ? <button class="btn btn-ghost" onClick={() => setShown(shown + 1)}>Keyingi qadam</button> : <p class="lv-done">Yechim tugadi.</p>}
      </section>
      <section class="lv-card lv-cta card">
        <div><h2>Shu mavzuda 10 ta savol</h2><p>Har javobdan keyin: xato sababi, kalkulyatorda yechish usuli va Mentor ishoralari.</p></div>
        <a class="btn btn-primary" href={`/practice?skill=${l.gens[0]}&auto=1`}>Mashqni boshlash</a>
      </section>
      <nav class="lv-nav" aria-label="Darslar orasida">
        {prev ? <a class="lv-nb" href={`/learn/lesson?id=${prev.id}`}><span>Oldingi dars</span><b>{prev.t}</b></a> : <span />}
        {next && <a class="lv-nb nx" href={`/learn/lesson?id=${next.id}`}><span>Keyingi dars</span><b>{next.t}</b></a>}
      </nav>

    </article>
  );
}
