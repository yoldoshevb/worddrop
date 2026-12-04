import { useEffect, useRef, useState } from 'preact/hooks';
import { drawFit, getShare, answerShare, shareUrl, tgShare } from '../lib/chizma.js';
import { loadCore } from '../lib/core.js';
import { richText } from '../lib/mdtext.js';

/* Do'st ochadigan sahifa: chizma, masala; test bo'lsa — javob berish va boshqalar qanday javob berganini ko'rish. */
const L = 'ABCD';
const Sol = ({ M, s }) => <div class="sv-sol card"><h3>Yechim</h3><div class="rt" dangerouslySetInnerHTML={{ __html: M ? richText(M, s) : String(s).replace(/[<>&]/g, '') }} /></div>;
export default function SharedView() {
  const id = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('c') : null;
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [M, setM] = useState(null);
  const [res, setRes] = useState(null);
  const [pick, setPick] = useState(null);
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const cvRef = useRef(null), boxRef = useRef(null);
  const done = (() => { try { return JSON.parse(localStorage.getItem('satscholar-ans-' + id) || 'null'); } catch (e) { return null; } })();

  useEffect(() => {
    if (!id) { setErr("Havola to'liq emas."); return; }
    loadCore('satm').then((c) => setM(c.WDMath)).catch(() => {});
    getShare(id).then((x) => { if (!x) setErr("Bu chizma topilmadi yoki o'chirilgan."); else { setD(x); if (done) { setPick(done.pick); setRes(done.res); } } }).catch(() => setErr("Yuklab bo'lmadi. Internetni tekshiring."));
  }, []);
  function paint() {
    const cv = cvRef.current, box = boxRef.current; if (!cv || !box || !d) return;
    const w = box.clientWidth, h = Math.round(Math.min(460, Math.max(260, w * 0.72))), dpr = window.devicePixelRatio || 1;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.height = h + 'px'; const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    drawFit(c, d.data.items || [], { x: 8, y: 8, w: w - 16, h: h - 16 }, { measure: d.data.measure, maxScale: 2 });
  }
  useEffect(() => { paint(); const ro = new ResizeObserver(paint); if (boxRef.current) ro.observe(boxRef.current); return () => ro.disconnect(); }, [d]);
  async function answer(i) {
    if (res || busy) return; setPick(i); setBusy(true);
    try { const r = await answerShare(id, i); setRes(r); try { localStorage.setItem('satscholar-ans-' + id, JSON.stringify({ pick: i, res: r })); } catch (e) {} } catch (e) { setErr("Javobni yuborib bo'lmadi. Qayta urinib ko'ring."); setPick(null); }
    setBusy(false);
  }
  const md = (s) => (M ? M.md(s) : String(s || '').replace(/[<>&]/g, ''));
  if (err) return <div class="sv card"><h1>Chizma</h1><p class="muted">{err}</p><a class="btn btn-primary" href="/draw">O'zingiz chizma yarating</a></div>;
  if (!d) return <div class="sv"><p class="muted">Yuklanmoqda…</p></div>;
  const test = d.kind === 'test', opts = (d.data.opts || []), tot = res ? res.n : d.n;
  return (
    <div class="sv">
      <p class="sv-by">{d.author ? `${d.author} sizga ${test ? 'masala' : 'chizma'} yubordi` : test ? 'Sizga masala yuborishdi' : 'Sizga chizma yuborishdi'}</p>
      <div class="sv-board card"><div class="sv-paper" ref={boxRef}><canvas ref={cvRef} /></div></div>
      {d.data.q && <div class="sv-q" dangerouslySetInnerHTML={{ __html: md(d.data.q) }} />}
      {test && (
        <div class="sv-opts">
          {opts.map((o, i) => {
            const isRight = res && res.correct === i, mine = pick === i, pct = res && res.n ? Math.round((res.counts[i] / res.n) * 100) : 0;
            return (
              <button class={'sv-opt' + (mine ? ' me' : '') + (isRight ? ' right' : '') + (res && mine && !isRight ? ' wrong' : '')} disabled={!!res || busy} onClick={() => answer(i)}>
                {res && <i class="sv-bar" style={`width:${pct}%`} />}
                <span class="sv-l">{L[i]}</span><span class="sv-t" dangerouslySetInnerHTML={{ __html: md(o) }} />
                {res && <b class="sv-pct">{pct}%</b>}
              </button>);
          })}
        </div>)}
      {test && res && <p class={'sv-res ' + (res.ok ? 'ok' : 'bad')}>{res.ok ? "To'g'ri!" : `Xato. To'g'ri javob: ${L[res.correct]}.`} <span>{res.n} kishidan {res.okn} tasi to'g'ri topdi.</span></p>}
      {test && !res && <p class="muted sv-hint">{tot ? `${tot} kishi javob bergan. ` : ''}Javobni tanlang — keyin boshqalar qanday javob berganini ko'rasiz.</p>}
      {!test && (d.data.note || d.sol) && (show
        ? <>{d.data.note && <div class="sv-note" dangerouslySetInnerHTML={{ __html: 'Javob: ' + md(d.data.note) }} />}{d.sol && <Sol M={M} s={d.sol} />}</>
        : <button class="btn btn-ghost" onClick={() => setShow(true)}>{d.sol ? "Javob va yechimni ko'rish" : "Javobni ko'rish"}</button>)}
      {test && res && res.sol && <Sol M={M} s={res.sol} />}
      <div class="sv-cta card">
        <div><h2>O'zingiz ham yarating</h2><p>Chizing — shakllar o'zi tekislanadi. Masala qo'shib, do'stlaringizga yuboring.</p></div>
        <div class="sv-acts"><a class="btn btn-primary" href="/draw">Chizma yaratish</a><a class="btn btn-tg" href={tgShare(shareUrl(id), test ? 'Shu masalani yecha olasizmi?' : 'Qarang')} target="_blank" rel="noopener">Telegram'da ulashish</a></div>
      </div>
      <a class="sv-more" href="/app">SAT'ga tayyorgarlik: darslar va mashqlar</a>
    </div>
  );
}
