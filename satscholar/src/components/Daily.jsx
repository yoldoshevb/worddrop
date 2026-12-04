import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import GridInput from './GridInput.jsx';

/* Kunning savoli: sana bo'yicha har kuni bitta (hamma uchun bir xil) Math savoli. */
const DKEY = 'satscholar-daily';
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
export const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function seeded(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export function dailyState() { const v = ls.get(DKEY, {}); return v.day === dayKey() ? v : null; }

export default function Daily({ M, S }) {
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
    <section class="dq card">
      <div class="dq-h"><span class="dq-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><h2>Kunning savoli</h2><span class="muted">{sk ? sk.t : ''}, har kuni yangi</span></div></div>
      <div class="dq-dq" dangerouslySetInnerHTML={{ __html: M.md(q.q.replace(/\\frac/g, '\\dfrac')) }} />
      <div class="dq-vis" ref={visRef} />
      {q.type === 'mc' ? (
        <div class="dq-opts">{q.opts.map((o, i) => {
          const me = ans === o, right = done && o === q.ans;
          return <button disabled={done} class={'dq-opt' + (me ? ' me' : '') + (right ? ' right' : '') + (me && !right ? ' wrong' : '')} onClick={() => answer(o)}><span class="dq-b">{'ABCD'[i]}</span><span dangerouslySetInnerHTML={{ __html: M.md(o) }} /></button>;
        })}</div>
      ) : done ? <p class={'dq-gi ' + (ok ? 'right' : 'wrong')}>Javobingiz: <b dangerouslySetInnerHTML={{ __html: M.tx(M.inputTex(ans)) }} /></p> : (
        <GridInput value={txt} onChange={setTxt} onSubmit={() => txt.trim() && answer(txt.trim())} preview={/\//.test(txt) ? <span dangerouslySetInnerHTML={{ __html: M.tx(M.inputTex(txt)) }} /> : null} />
      )}
      {done && (
        <div class="dq-res">
          {ok ? <p><b class="dq-v ok">To'g'ri.</b> Ertaga yangi savol.</p> : <p><b class="dq-v bad">{trap ? trap.trap : 'Xato'}.</b> <span dangerouslySetInnerHTML={{ __html: M.md((trap ? trap.why + ' ' : '') + "To'g'ri javob: " + M.ansTex(q)) }} /></p>}
          <button class="dq-link" onClick={() => setSol(!sol)}>{sol ? 'Yechimni yopish' : "Yechimni ko'rish"}</button>
          {sol && <div class="dq-sol" ref={solRef} />}
        </div>
      )}
    </section>
  );
}

