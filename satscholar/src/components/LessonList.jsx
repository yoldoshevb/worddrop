import { useEffect, useState } from 'preact/hooks';
import { loadCore } from '../lib/core.js';
import { sb } from '../lib/supabase.js';

/* Darslar ro'yxati: Math va Reading and Writing yo'llari, bo'limlar bo'yicha.
   «O'qildi» belgisi — shu brauzerda; Math yulduzlari — kirgan bo'lsa WordDrop bilan umumiy. */
const Star = ({ on }) => <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z" fill={on ? '#E5484D' : 'none'} stroke={on ? '#E5484D' : '#C9C4DC'} stroke-width="1.6" /></svg>;
const Tick = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>;
const readSeen = () => { try { return JSON.parse(localStorage.getItem('satscholar-seen-lessons') || '{}'); } catch (e) { return {}; } };

export default function LessonList() {
  const [L, setL] = useState(null);
  const [stars, setStars] = useState({});
  const [who, setWho] = useState(null);
  const [tr, setTr] = useState(() => (typeof location !== 'undefined' && new URLSearchParams(location.search).get('t') === 'rw' ? 'rw' : 'm'));
  const seen = readSeen();
  useEffect(() => {
    loadCore('satlearn').then(({ WDLearn }) => setL(WDLearn));
    (async () => {
      const c = sb(); const { data } = await c.auth.getUser(); const u = data?.user;
      if (!u || u.is_anonymous) return setWho('guest');
      setWho('user');
      const { data: row } = await c.from('wd_sat_progress').select('state').eq('user_id', u.id).maybeSingle();
      const m = row?.state?.m || {}; setStars(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.stars || 0])));
    })();
  }, []);
  const pick = (t) => { setTr(t); try { history.replaceState(null, '', t === 'rw' ? '/learn?t=rw' : '/learn'); } catch (e) { /* eski brauzer */ } };
  if (!L) return <div class="ll-load">Darslar yuklanmoqda…</div>;
  const Ls = L.list(tr), done = Ls.filter((l) => seen[l.id] || stars[l.id] > 0).length;
  const mins = Ls.reduce((s, l) => s + (l.mins || 0), 0);
  return (
    <div class="ll">
      <div class="seg2 ll-tabs" role="tablist" aria-label="Bo'lim">
        {L.TRACKS.map((t) => <button type="button" role="tab" aria-selected={tr === t.id} class={tr === t.id ? 'on' : ''} onClick={() => pick(t.id)}>{t.t}</button>)}
      </div>
      <div class="ll-top">
        <div><span class="ll-n">{done}</span><span class="muted"> / {Ls.length} dars o'qilgan</span><span class="ll-h muted">, jami {Math.round(mins / 60 * 10) / 10} soat</span></div>
        <div class="ll-bar"><i style={{ width: `${Math.round((done / Ls.length) * 100)}%` }} /></div>
        {who === 'guest' && tr === 'm' && <p class="ll-hint">Yulduzlar WordDrop bilan bir xil bo'lishi uchun <a href="/login?next=/learn">kiring</a>.</p>}
      </div>
      {L.UNITS.filter((u) => u.tr === tr).map((u, ui) => {
        const us = Ls.filter((l) => l.u === u.id);
        if (!us.length) return null;
        return (
          <section class={'ll-unit ' + ['t-mint', 't-sky', 't-lilac', 't-sun', 't-peach', 't-mint'][ui]}>
            <header><h2><span class="ll-u">{ui + 1}</span>{u.t}</h2><p class="muted">{u.d}</p></header>
            <div class="ll-grid">
              {us.map((l) => {
                const s = stars[l.id] || 0, ok = seen[l.id] || s > 0;
                return (
                  <a class={'ll-card' + (ok ? ' done' : '')} href={`/learn/lesson?id=${l.id}`}>
                    <span class="ll-num">{ok ? <Tick /> : Ls.indexOf(l) + 1}</span>
                    <span class="ll-t">{l.t}</span>
                    <span class="ll-en muted">{l.en}<span class="ll-min">, {l.mins} daq.</span></span>
                    {tr === 'm' && s > 0 && <span class="ll-st" aria-label={`${s} yulduz`}>{[1, 2, 3].map((k) => <Star on={s >= k} />)}</span>}
                  </a>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
