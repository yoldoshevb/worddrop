import { useEffect, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { answerLog, syncAttempts } from '../lib/store.js';
import { stats, GOAL } from '../lib/xp.js';
import { sb } from '../lib/supabase.js';
import Daily, { dailyState } from './Daily.jsx';

/* Asosiy ekran — WordDrop'dagi SAT bo'limi tuzilishida: R&W / Math almashtirgich, daraja–seriya–bugun kartalari,
   to'q ko'k «keyingi qadam» kartasi va katta tugunli o'quv yo'li. Kompyuterda o'ng ustunda kunning savoli va ball. */
const SKEY = 'satscholar-sec', SEEN = 'satscholar-seen-lessons';
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const RW_UNITS = [
  { t: "Gap tuzilishi va tinish belgilari", en: 'Boundaries', d: "Vergul, nuqtali vergul, ikki nuqta: qayerda gap tugaydi va qanday ulanadi.", ids: ['boundaries', 'semicolon', 'colon', 'nonessential', 'nocomma'] },
  { t: 'Grammatika', en: 'Form, structure, and sense', d: "Ega–kesim mosligi, olmoshlar, zamon, egalik va parallel tuzilma.", ids: ['agreement', 'pronoun', 'possessive', 'tense', 'modifier', 'parallel'] },
  { t: "So'z va mantiq", en: 'Words and transitions', d: "Kontekstdagi so'z ma'nosi, bog'lovchi so'zlar va qaydlardan gap tuzish.", ids: ['words', 'transitions', 'synth'] },
  { t: 'Matn bilan ishlash', en: 'Information and ideas', d: "Asosiy g'oya, xulosa chiqarish, dalil tanlash va matn tuzilishi.", ids: ['central', 'infer', 'evidence', 'purpose'] },
];
const IC = {
  star: <svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z" /></svg>,
  fire: <svg viewBox="0 0 24 24"><path d="M12 21c-4 0-6.5-2.7-6.5-6.2 0-3.6 3-5.6 3.6-9.3 2.4 1.4 3.6 3.6 3.6 5.6 1-.7 1.6-1.9 1.7-3.2 2 1.7 4.1 4.2 4.1 6.9C18.5 18.3 16 21 12 21z" /></svg>,
  target: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.6" fill="currentColor" /></svg>,
  arrow: <svg viewBox="0 0 24 24"><path d="M17 7L7 17M7 9v8h8" /></svg>,
  aim: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /></svg>,
  play: <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>,
  check: <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
  book: <svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z" /><path d="M12 6v13.5" /></svg>,
  pen: <svg viewBox="0 0 24 24"><path d="M5 19l1-4L16 5l3 3L9 18z" /><path d="M14 7l3 3" /></svg>,
};
const starsOf = (m) => (!m || m.n < 3 ? 0 : m.m >= 0.85 && m.n >= 6 ? 3 : m.m >= 0.7 ? 2 : m.m >= 0.5 ? 1 : 0);

function Stars({ n }) { return <span class="nd-st" aria-label={`${n} / 3 yulduz`}>{[1, 2, 3].map((k) => <i class={n >= k ? 'on' : ''}>{IC.star}</i>)}</span>; }

export default function Home() {
  const [core, setCore] = useState(null);
  const [sec, setSec] = useState(() => (typeof location !== 'undefined' && new URLSearchParams(location.search).get('sec')) || ls.get(SKEY, 'm'));
  const [name, setName] = useState('');
  const [, setTick] = useState(0);
  useEffect(() => {
    loadCore('satm', 'satskill').then(setCore);
    syncAttempts().then(() => setTick((t) => t + 1)).catch(() => {});
    sb().auth.getUser().then(async ({ data }) => {
      const u = data?.user; if (!u || u.is_anonymous) return;
      let n = ''; try { const { data: p } = await sb().from('profiles').select('name').eq('id', u.id).maybeSingle(); n = (p && p.name) || ''; } catch (e) {}
      const m = u.user_metadata || {}; n = (n || m.full_name || m.name || '').trim().split(/\s+/)[0] || '';
      if (n) setName(n.charAt(0).toUpperCase() + n.slice(1));
    });
  }, []);
  const pick = (s) => { setSec(s); ls.set(SKEY, s); };
  if (!core) return <p class="muted hm-load">Yuklanmoqda…</p>;
  const { WDMath: M, SATSkill: S } = core;
  const log = answerLog(), P = S.predict(log), mast = P.mastery, seen = ls.get(SEEN, {});
  const dq = dailyState(), st = stats(dq && dq.ans != null ? 5 : 0);

  // yo'l tugunlari
  const units = sec === 'm'
    ? M.units.map((u) => ({ t: u.t, en: u.en, d: '', nodes: M.lessons.filter((l) => l.u === u.id).map((l) => ({ id: l.id, skill: l.gens[0], t: l.t, en: l.en, href: `/learn/lesson?id=${l.id}`, prac: `/practice?sec=m&skill=${l.gens[0]}&n=10&auto=1`, seen: !!seen[l.id] })) }))
    : RW_UNITS.map((u) => ({ t: u.t, en: u.en, d: u.d, nodes: u.ids.map((id) => ({ id, skill: id, t: S.skill(id).t, en: S.skill(id).en, href: `/practice?sec=rw&skill=${id}&n=8&auto=1`, prac: `/practice?sec=rw&skill=${id}&n=8&auto=1` })) }));
  let num = 0; units.forEach((u) => u.nodes.forEach((n) => { n.num = ++num; n.stars = starsOf(mast[n.skill]); n.done = n.stars > 0; }));
  const all = units.flatMap((u) => u.nodes), cur = all.find((n) => !n.done) || all[all.length - 1];
  const doneN = all.filter((n) => n.done).length;
  const fresh = log.filter((e) => (sec === 'm' ? !S.skill(e.k) || S.skill(e.k).sec === 'm' : S.skill(e.k) && S.skill(e.k).sec === 'rw')).length === 0;
  const ready = P.sections.m.conf >= 0.3 && P.sections.rw.conf >= 0.3;
  const readyPct = Math.round(Math.min(1, Math.min(P.sections.m.conf, P.sections.rw.conf) / 0.3) * 100);

  const hero = fresh
    ? (sec === 'm'
      ? { ic: IC.arrow, t: 'Matematikani noldan boshlaymiz', d: "28 dars yozma hisoblashdan trigonometriyagacha olib boradi. Biroz bilsangiz, 15 savollik test qayerdan boshlashni ko'rsatadi.", a: ['Noldan boshlash', all[0].href], b: ['Darajani aniqlash', '/practice?sec=m&n=15&mode=practice&auto=1'] }
      : { ic: IC.aim, t: 'Qayerdan boshlashni aniqlaymiz', d: "15 savollik qisqa test zaif mavzularingizni topadi va keyingi qadamni o'zi tanlaydi.", a: ['Darajani aniqlash', '/practice?sec=rw&n=15&mode=practice&auto=1'], b: ['Boshidan boshlash', all[0].href] })
    : { ic: IC.play, t: `Davom etamiz: ${cur.t}`, d: sec === 'm' ? (cur.seen ? "Darsni o'qigansiz — endi mashq bilan mustahkamlang." : 'Avval qisqa dars, keyin 10 ta savol.') : "8 ta savol: har xatoning sababi va to'g'ri yo'l ko'rsatiladi.", a: [sec === 'm' && !cur.seen ? 'Darsni ochish' : 'Mashqni boshlash', sec === 'm' && !cur.seen ? cur.href : cur.prac], b: ['Aralash mashq', `/practice?sec=${sec}&n=10&auto=1`] };

  return (
    <div class="hm">
      <div class="hm-main">
        <div class="hm-top">
          <h1>{name ? `Salom, ${name}` : 'SAT tayyorgarlik'}</h1>
          <div class="seg2" role="tablist" aria-label="Bo'lim">
            <button role="tab" aria-selected={sec === 'rw'} class={sec === 'rw' ? 'on' : ''} onClick={() => pick('rw')}>Reading &amp; Writing</button>
            <button role="tab" aria-selected={sec === 'm'} class={sec === 'm' ? 'on' : ''} onClick={() => pick('m')}>Math</button>
          </div>
        </div>

        <div class="tiles">
          <div class="tile"><span class="tl-h"><i class="tl-ic star">{IC.star}</i>{st.level}-daraja</span><b>{st.name}</b><span class="tl-bar"><i style={`width:${Math.round(st.prog * 100)}%`} /></span></div>
          <div class="tile"><span class="tl-h"><i class="tl-ic fire">{IC.fire}</i>Seriya</span><b>{st.streak}<small> kun</small></b></div>
          <div class="tile"><span class="tl-h"><i class="tl-ic tgt">{IC.target}</i>Bugun</span><b>{st.today}<small> / {GOAL} XP</small></b><span class="tl-bar"><i style={`width:${Math.min(100, Math.round(st.today / GOAL * 100))}%`} /></span></div>
        </div>

        <section class="hero-card">
          <span class="hc-ic" aria-hidden="true">{hero.ic}</span>
          <div>
            <h2>{hero.t}</h2>
            <p>{hero.d}</p>
            <div class="hc-acts"><a class="btn btn-white" href={hero.a[1]}>{hero.a[0]}</a><a class="btn btn-glass" href={hero.b[1]}>{hero.b[0]}</a></div>
          </div>
        </section>

        <div class="hm-prog card"><b>{doneN} / {all.length}</b><span>{sec === 'm' ? 'dars yakunlangan' : "ko'nikma o'zlashtirilgan"}</span><i class="bar"><i style={`width:${Math.round(doneN / all.length * 100)}%`} /></i></div>

        <div class="path">
          {units.map((u, ui) => (
            <section class="pu">
              <header class="pu-h"><b>{ui + 1}-bo'lim · {u.t}</b><span>{u.en}</span></header>
              {u.d && <p class="pu-d">{u.d}</p>}
              <ol class="pu-list">
                {u.nodes.map((n) => {
                  const state = n.done ? 'done' : n === cur ? 'cur' : 'todo';
                  return (
                    <li class={'nd ' + state}>
                      <a class="nd-c" href={state === 'done' || sec === 'rw' ? n.prac : n.href} aria-label={`${n.num}. ${n.t}`}>{state === 'done' ? IC.check : n.num}</a>
                      <a class="nd-b" href={n.href}><b>{n.t}</b><span>{n.en}</span><Stars n={n.stars} /></a>
                      {state === 'cur' && <a class="nd-go" href={sec === 'm' && !n.seen ? n.href : n.prac}>Boshlash</a>}
                      {state === 'done' && sec === 'm' && <a class="nd-sm" href={n.prac} aria-label="Mashq">{IC.pen}</a>}
                    </li>);
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>

      <aside class="hm-side">
        <Daily M={M} S={S} />
        <section class="score card">
          <div class="sc-h"><h2>Taxminiy SAT ball</h2><a href="/progress">Batafsil</a></div>
          {ready ? <>
            <b class="sc-big">{P.total.lo}–{P.total.hi}</b>
            <div class="sc-rows">
              <div><span>Math</span><b>{P.sections.m.lo}–{P.sections.m.hi}</b></div>
              <div><span>Reading &amp; Writing</span><b>{P.sections.rw.lo}–{P.sections.rw.hi}</b></div>
            </div>
          </> : <>
            <p class="sc-p">Ball turli mavzulardagi javoblaringizdan hisoblanadi. Ma'lumot yetarli bo'lgach shu yerda chiqadi.</p>
            <div class="sc-ready"><i class="bar"><i style={`width:${readyPct}%`} /></i><b>{readyPct}%</b></div>
          </>}
        </section>
        <a class="hm-draw" href="/draw"><span class="hm-dr-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20L12 5l8 15z" /><circle cx="17.5" cy="7" r="3" /></svg></span><span><b>Chizma</b><span>Shakl chizing, masala qo'shing va do'stingizga yuboring</span></span></a>
        <section class="hm-mods">
          <a href="/practice?mode=exam&n=22&sec=m&auto=1"><b>Math moduli</b><span>22 savol, 35 daqiqa</span></a>
          <a href="/practice?mode=exam&n=27&sec=rw&auto=1"><b>R&amp;W moduli</b><span>27 savol, 32 daqiqa</span></a>
        </section>
      </aside>
    </div>
  );
}
