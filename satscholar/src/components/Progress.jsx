import { useEffect, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { answerLog, attempts, attemptStat, syncAttempts } from '../lib/store.js';

/* Natijalar: taxminiy SAT ball (oraliq bilan), rasmiy domenlar bo'yicha ko'nikmalar xaritasi,
   eng ko'p ball beradigan keyingi qadamlar va mashqlar tarixi. */
const lvl = (s) => (s.n === 0 ? ['none', 'Boshlanmagan'] : s.m < 0.5 ? ['l1', "Qiyin"] : s.m < 0.7 ? ['l2', "O'rganilmoqda"] : s.m < 0.85 ? ['l3', 'Yaxshi'] : ['l4', "O'zlashtirildi"]);
const pct = (v) => Math.round(v * 100) + '%';

function Spark({ pts }) {
  if (pts.length < 2) return null;
  const W = 320, H = 70, n = pts.length, x = (i) => 6 + (W - 12) * i / (n - 1), y = (v) => H - 8 - (H - 16) * v;
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  return <svg class="pg-spark" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Oxirgi mashqlardagi aniqlik"><path d={`M6,${y(0.5)}H${W - 6}`} class="g" /><path d={d} class="l" />{pts.map((v, i) => <circle cx={x(i)} cy={y(v)} r="3" />)}</svg>;
}

// R&W ko'nikmasi → tegishli dars
const RW_LESSON = { words: 'rw-words', purpose: 'rw-purpose', cross: 'rw-cross', quant: 'rw-quant', central: 'rw-central', infer: 'rw-infer', evidence: 'rw-evid', transitions: 'rw-trans', synth: 'rw-synth', boundaries: 'rw-sent', semicolon: 'rw-semi', colon: 'rw-colon', nonessential: 'rw-nonen', nocomma: 'rw-nocomma', agreement: 'rw-agree', pronoun: 'rw-pron', possessive: 'rw-poss', tense: 'rw-tense', modifier: 'rw-mod', parallel: 'rw-par' };
export default function Progress() {
  const [core, setCore] = useState(null);
  const [tick, setTick] = useState(0);
  const [synced, setSynced] = useState(false);
  useEffect(() => { loadCore('satskill').then(setCore); syncAttempts().then((ok) => { setSynced(ok); setTick((t) => t + 1); }).catch(() => {}); }, []);
  if (!core) return <p class="muted pg-load">Natijalar yuklanmoqda…</p>;
  const S = core.SATSkill, log = answerLog(), P = S.predict(log), rec = S.recommend(log, 3), at = attempts();
  const NEED = 0.3, ready = (s) => s.conf >= NEED, pc = (s) => Math.min(100, Math.round(s.conf / NEED * 100)), empty = !ready(P.sections.m) || !ready(P.sections.rw);
  const wide = typeof window !== 'undefined' && window.innerWidth >= 760;
  const learn = (id) => (S.skill(id).sec === 'm' ? `/learn/${id}/` : RW_LESSON[id] ? `/learn/${RW_LESSON[id]}/` : null);
  return (
    <div class="pg" data-t={tick}>
      <div class="pg-top">
        <div class="card pg-score">
          <p class="eyebrow">Taxminiy SAT ball</p>
          {empty ? <><div class="pg-big td-wait">Hali erta</div><p>Ball har bo'limning turli ko'nikmalaridan yetarli javob yig'ilgach chiqadi. To'plangan ma'lumot: Math {pc(P.sections.m)}%, Reading and Writing {pc(P.sections.rw)}%.</p><a class="btn btn-primary" href={`/practice?sec=${ready(P.sections.m) ? 'rw' : 'm'}&n=10&auto=1`}>10 ta savol ishlash</a></> : <>
            <div class="pg-big">{P.total.lo}<span>–</span>{P.total.hi}</div>
            <p class="muted">Markaziy baho {P.total.score}. {P.total.n} ta javob asosida{P.total.conf < 0.5 ? " — oraliq hali keng: har bo'limda yana 30–40 ta savol ishlang." : '.'}</p>
          </>}
          <p class="pg-note">Prognoz rasmiy domen ulushlari (Algebra 35%, Advanced Math 35%, …) va har ko'nikmadagi oxirgi javoblaringizga asoslanadi; yangi javoblar eskilaridan og'irroq hisoblanadi. Bu rasmiy natija emas.</p>
        </div>
        {['m', 'rw'].map((id) => { const s = P.sections[id]; return (
          <div class="card pg-sec">
            <p class="eyebrow">{s.t}</p>
            <div class="pg-sn">{ready(s) ? <>{s.lo}–{s.hi}<small>/ 800</small></> : <span class="td-wait">ma'lumot {pc(s)}%</span>}</div>
            {ready(s) && <div class="pg-bar"><i style={`left:${(s.lo - 200) / 6}%;width:${Math.max(1, (s.hi - s.lo) / 6)}%`} /><b style={`left:${(s.score - 200) / 6}%`} /></div>}
            <p class="muted">{s.n} ta javob, ishonch {pct(s.conf)}</p>
          </div>); })}
      </div>

      <section class="pg-block">
        <div class="pg-hd"><h2>Eng ko'p ball beradigan qadamlar</h2><p class="muted">Ko'nikmaning imtihondagi ulushi × hozirgi bo'shliq. Shu tartibda ishlasangiz, ball eng tez o'sadi.</p></div>
        <div class="pg-rec">{rec.map((r, k) => (
          <div class="card pg-rc">
            <div class="pg-rk">{k + 1}</div>
            <div class="pg-rb"><b>{r.t}</b><span class="muted">{r.sec === 'm' ? 'Math' : 'Reading and Writing'}, {r.dom}</span><p>{r.why}</p></div>
            <div class="pg-rp"><b>+{r.pts}</b><span>ballgacha</span></div>
            <div class="pg-ra"><a class="btn btn-primary" href={`/practice?skill=${r.id}&auto=1`}>Mashq</a>{learn(r.id) && <a class="btn btn-ghost" href={learn(r.id)}>Dars</a>}</div>
          </div>))}</div>
      </section>

      {['m', 'rw'].map((id) => { const s = P.sections[id], sec = S.SECTIONS.find((x) => x.id === id); return (
        <section class="pg-block">
          <div class="pg-hd"><h2>{s.t}: ko'nikmalar xaritasi</h2><div class="pg-lg">{[['none', 'Boshlanmagan'], ['l1', 'Qiyin'], ['l2', "O'rganilmoqda"], ['l3', 'Yaxshi'], ['l4', "O'zlashtirildi"]].map(([c, t]) => <span><i class={c} />{t}</span>)}</div></div>
          <div class="pg-map">{sec.domains.map((d, di) => { const D = s.domains[di]; return (
            <details class="pg-dom" open={wide || D.n > 0}>
              <summary class="pg-dh"><b>{d.t}</b><span class="muted">imtihonda {Math.round(d.w * 100)}%, {d.skills.length} ko'nikma</span>{!D.empty && D.n > 0 && <span class="pg-dm">{pct(D.m)}</span>}</summary>
              {d.skills.length === 0 ? <p class="pg-soon muted">Bu domen savollari (matn tahlili, dalillar, xulosa) tayyorlanmoqda. Hozircha ball prognozida qolgan domenlar bo'yicha baholanadi.</p> :
                <div class="pg-tiles">{d.skills.map(([sid, t, en]) => { const m = P.mastery[sid], [c, lt] = lvl(m); return (
                  <a class={'pg-tile ' + c} href={`/practice?skill=${sid}&auto=1`} title={`${t} — mashq boshlash`}>
                    <span class="pg-tt">{t}</span><span class="pg-te">{en}</span>
                    <span class="pg-tb"><i style={`width:${m.n ? Math.round(m.m * 100) : 0}%`} /></span>
                    <span class="pg-tm">{m.n ? `${lt}, ${m.ok}/${m.n}` : lt}</span>
                  </a>); })}</div>}
            </details>); })}</div>
        </section>); })}

      <section class="pg-block">
        <div class="pg-hd"><h2>Mashqlar tarixi</h2><p class="muted">{synced ? 'Hisobingiz bilan sinxronlangan — boshqa qurilmalardagi mashqlar ham shu yerda.' : 'Bu qurilmada saqlangan. Kirsangiz, natijalar hisobingizda saqlanadi.'}</p></div>
        {at.length === 0 ? <p class="muted">Hali mashq yo'q.</p> : <>
          <Spark pts={at.slice(-20).map((a) => a.c / Math.max(1, attemptStat(a).done))} />
          <div class="pg-hist">{at.slice(-12).reverse().map((a) => (
            <div class="pg-h"><span>{(() => { const d = new Date(a.ts); return `${d.getDate()}-${['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'][d.getMonth()]}`; })()}</span><span>{a.sec === 'm' ? 'Math' : 'Reading and Writing'}, {a.mode === 'exam' ? 'imtihon' : 'mashq'}</span><b>{a.c}/{a.n}{(() => { const st = attemptStat(a); return st.done < st.n ? <span class="muted" style="font-weight:400"> ({st.n - st.done} javobsiz)</span> : null; })()}</b></div>))}</div>
        </>}
      </section>
    </div>
  );
}
