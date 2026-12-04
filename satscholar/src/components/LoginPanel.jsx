import { useEffect, useRef, useState } from 'preact/hooks';
import { sb } from '../lib/supabase.js';

// Kirish: Telegram (WordDrop boti orqali, raqamni tanlab tasdiqlash) yoki Google. Ikkalasi ham WordDrop bilan bitta hisob.
const TG = (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff" /><path fill="#229ED9" d="M5.43 11.87l10.4-4.01c.48-.17.9.12.74.85l-1.77 8.34c-.13.59-.48.74-.98.46l-2.7-1.99-1.3 1.25c-.14.14-.27.27-.55.27l.19-2.75 5-4.52c.22-.19-.05-.3-.34-.11l-6.18 3.89-2.66-.83c-.58-.18-.59-.58.15-.86z" /></svg>
);
const G = (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12S6.8 21.5 12 21.5c6.9 0 9.2-4.8 9.2-7.3 0-.5 0-.9-.1-1.3H12z" /></svg>
);

async function call(body) {
  const { data, error } = await sb().functions.invoke('tg-bot', { body });
  if (error) { try { return await error.context.json(); } catch (e) { throw error; } }
  return data;
}

export default function LoginPanel() {
  const [stage, setStage] = useState('choose');   // choose | tg | done | error
  const [req, setReq] = useState(null);
  const [msg, setMsg] = useState('');
  const [left, setLeft] = useState(600);
  const poll = useRef(null), tick = useRef(null), token = useRef(null);
  const back = new URLSearchParams(typeof location !== 'undefined' ? location.search : '').get('next') || '/learn';
  const stop = () => { clearTimeout(poll.current); clearInterval(tick.current); };
  useEffect(() => () => stop(), []);
  useEffect(() => {
    const onVis = () => { if (!document.hidden && token.current) { clearTimeout(poll.current); doPoll(); } };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);
  const fail = (m) => { stop(); token.current = null; setMsg(m); setStage('error'); };

  async function startTg() {
    setStage('tg'); setReq(null); setMsg('');
    let r = null; try { r = await call({ action: 'tgw_start', ua: navigator.userAgent }); } catch (e) {}
    if (!r || !r.token) return fail((r && r.error) || "So'rov yaratilmadi. Internetni tekshirib, qayta urinib ko'ring.");
    token.current = r.token; setReq(r);
    const end = Date.now() + (r.ttl || 600) * 1000;
    setLeft(r.ttl || 600);
    tick.current = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) fail("Vaqt tugadi. Qaytadan urinib ko'ring."); }, 1000);
    poll.current = setTimeout(doPoll, 2500);
  }
  async function doPoll() {
    if (!token.current) return;
    let r = null; try { r = await call({ action: 'tgw_poll', token: token.current }); } catch (e) {}
    if (!token.current) return;
    const st = r && r.status;
    if (st === 'ok' && r.token_hash) return finish(r);
    if (st === 'expired') return fail("Vaqt tugadi. Qaytadan urinib ko'ring.");
    if (st === 'denied') return fail("So'rov botda rad etildi yoki raqam mos kelmadi.");
    if (st === 'blocked') return fail(r.error || "Bu hisob bilan kirish imkoni yo'q.");
    if (st === 'used') return fail("Bu so'rov allaqachon ishlatilgan.");
    poll.current = setTimeout(doPoll, document.hidden ? 4000 : 2000);
  }
  async function finish(r) {
    stop(); token.current = null;
    const c = sb();
    const { data: cur } = await c.auth.getUser();
    const guest = cur?.user?.is_anonymous ? cur.user.id : null;
    const v = await c.auth.verifyOtp({ token_hash: r.token_hash, type: 'magiclink' });
    if (v.error) return fail("Kirish yakunlanmadi. Qaytadan urinib ko'ring.");
    if (guest) { try { await c.rpc('wd_link_guest_profile', { guest_uid: guest }); } catch (e) {} }
    setMsg(r.name ? `Xush kelibsiz, ${r.name}!` : 'Xush kelibsiz!'); setStage('done');
    setTimeout(() => { location.href = back; }, 900);
  }
  async function google() {
    const { error } = await sb().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + back } });
    if (error) fail("Google orqali kirish boshlanmadi.");
  }

  if (stage === 'done') return <div class="lp"><p class="lp-ok">{msg}</p></div>;
  if (stage === 'error') return <div class="lp"><p class="lp-err">{msg}</p><button class="btn btn-ghost" onClick={() => setStage('choose')}>Orqaga</button></div>;
  if (stage === 'tg') {
    if (!req) return <div class="lp"><p class="muted">Tayyorlanmoqda…</p></div>;
    const android = /Android/i.test(navigator.userAgent), payload = req.url.split('?start=')[1] || '';
    const href = android ? `intent://resolve?domain=${encodeURIComponent(req.bot)}&start=${encodeURIComponent(payload)}#Intent;scheme=tg;package=org.telegram.messenger;S.browser_fallback_url=${encodeURIComponent(req.url)};end` : req.url;
    return (
      <div class="lp">
        <p class="lp-lead">Botda <b>aynan shu raqamni</b> tanlang:</p>
        <div class="lp-code" aria-label={`Tasdiqlash raqami ${req.code}`}>{String(req.code).split('').map((d) => <span>{d}</span>)}</div>
        <a class="btn btn-tg lp-wide" href={href} target={android ? undefined : '_blank'} rel="noopener">{TG}Telegram'da tasdiqlash</a>
        {android && <a class="lp-alt" href={req.url}>Boshqa Telegram ilovasida ochish</a>}
        <p class="lp-wait"><span class="lp-spin" />Tasdiqlash kutilmoqda… {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
        <button class="lp-link" onClick={() => { stop(); token.current = null; setStage('choose'); }}>Bekor qilish</button>
      </div>
    );
  }
  return (
    <div class="lp">
      <button class="btn btn-tg lp-wide" onClick={startTg}>{TG}Telegram orqali kirish</button>
      <button class="btn btn-ghost lp-wide" onClick={google}>{G}Google orqali kirish</button>
      <p class="lp-note">WordDrop hisobingiz bo'lsa, o'sha usul bilan kiring — progress, XP va Pro ikkala saytda bir xil.</p>
    </div>
  );
}
