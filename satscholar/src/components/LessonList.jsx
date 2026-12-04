import { useEffect, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { sb } from '../lib/supabase.js';

// Math o'quv yo'li: sat-core'dagi 5 bo'lim va darslar, kirgan bo'lsa WordDrop bilan umumiy yulduzlar.
const UNIT_TXT = ["Arifmetika va algebra tili — hamma bo'limlarning poydevori.", "Chiziqli tenglama, tengsizlik, funksiya va sistemalar.", "Kvadrat va ko'rsatkichli funksiyalar, murakkab ifodalar.", "Foiz, nisbat, statistika, ehtimollik va grafik o'qish.", "Burchak, uchburchak, yuza, hajm, aylana va trigonometriya."];
const Star = ({ on }) => <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z" fill={on ? '#DD3F33' : 'none'} stroke={on ? '#DD3F33' : '#C7D3EC'} stroke-width="1.6" stroke-linejoin="round" /></svg>;

export default function LessonList() {
  const [M, setM] = useState(null);
  const [stars, setStars] = useState({});
  const [who, setWho] = useState(null);
  useEffect(() => {
    loadCore('satm').then(({ WDMath }) => setM(WDMath));
    (async () => {
      const c = sb(); const { data } = await c.auth.getUser(); const u = data?.user;
      if (!u || u.is_anonymous) return setWho('guest');
      setWho('user');
      const { data: row } = await c.from('wd_sat_progress').select('state').eq('user_id', u.id).maybeSingle();
      const m = row?.state?.m || {}; setStars(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.stars || 0])));
    })();
  }, []);
  if (!M) return <div class="ll-load">Darslar yuklanmoqda…</div>;
  const Ls = M.lessons, done = Ls.filter((l) => stars[l.id] > 0).length;
  return (
    <div class="ll">
      <div class="ll-top">
        <div><span class="ll-n">{done}</span><span class="muted"> / {Ls.length} dars yakunlangan</span></div>
        <div class="ll-bar"><i style={{ width: `${Math.round((done / Ls.length) * 100)}%` }} /></div>
        {who === 'guest' && <p class="ll-hint">Progressingiz WordDrop bilan bir xil bo'lishi uchun <a href="/login?next=/learn">kiring</a>.</p>}
      </div>
      {M.units.map((u) => (
        <section class={'ll-unit ' + ['t-mint', 't-sky', 't-lilac', 't-sun', 't-peach'][u.id]}>
          <header><h2><span class="ll-u">{u.id + 1}</span>{u.t}</h2><p class="muted">{UNIT_TXT[u.id]}</p></header>
          <div class="ll-grid">
            {Ls.filter((l) => l.u === u.id).map((l) => (
              <a class="ll-card" href={`/learn/lesson?id=${l.id}`}>
                <span class="ll-num">{Ls.indexOf(l) + 1}</span>
                <span class="ll-t">{l.t}</span>
                <span class="ll-en muted">{l.en}</span>
                <span class="ll-st">{[1, 2, 3].map((k) => <Star on={(stars[l.id] || 0) >= k} />)}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
