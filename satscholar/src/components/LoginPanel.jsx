import { useEffect, useRef, useState } from 'preact/hooks';
import { sb } from '../lib/supabase.js';
import { adoptLocal } from '../lib/store.js';

// mehmon (anonim) hisob bo'lsa, kirgandan keyin uning profilini haqiqiy hisobga bog'laydi
async function guestId() { try { const { data } = await sb().auth.getSession(); const u = data?.session?.user; return u?.is_anonymous ? u.id : null; } catch (e) { return null; } }
async function linkGuest(g) { if (g) { try { await sb().rpc('wd_link_guest_profile', { guest_uid: g }); } catch (e) { /* ixtiyoriy */ } } }

/* Kirish: Telegram (WordDrop boti, raqamni tanlab tasdiqlash), Google yoki email + parol.
   Hammasi WordDrop bilan bitta hisob. Email: ro'yxatdan o'tish (xat bilan tasdiqlash), parolni tiklash (xatdagi havola → yangi parol). */
const TG = (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff" /><path fill="#229ED9" d="M5.43 11.87l10.4-4.01c.48-.17.9.12.74.85l-1.77 8.34c-.13.59-.48.74-.98.46l-2.7-1.99-1.3 1.25c-.14.14-.27.27-.55.27l.19-2.75 5-4.52c.22-.19-.05-.3-.34-.11l-6.18 3.89-2.66-.83c-.58-.18-.59-.58.15-.86z" /></svg>
);
const G = (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12S6.8 21.5 12 21.5c6.9 0 9.2-4.8 9.2-7.3 0-.5 0-.9-.1-1.3H12z" /></svg>
);
const EYE = (on) => <svg viewBox="0 0 24 24" aria-hidden="true">{on ? <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> : <><path d="M3 3l18 18" /><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1" /></>}</svg>;

// Supabase xatolarini o'zbekchaga (WordDrop bilan bir xil matnlar)
export function authMsg(m) {
  m = String(m || '');
  if (/already registered|already been registered|already exists|user already/i.test(m)) return "Bu email allaqachon ro'yxatdan o'tgan. Kiring yoki parolni tiklang.";
  if (/email not confirmed|not.*confirm/i.test(m)) return 'Email hali tasdiqlanmagan. Pochtangizdagi havolani bosing.';
  if (/Invalid login|invalid credentials|invalid.*password/i.test(m)) return "Email yoki parol noto'g'ri.";
  if (/at least 6|password.*6|weak|password should be/i.test(m)) return "Parol kamida 6 belgidan iborat bo'lsin.";
  if (/same.*password|new password.*same/i.test(m)) return 'Yangi parol eskisidan farq qilishi kerak.';
  if (/valid email|invalid email|email.*invalid/i.test(m)) return "Email manzil noto'g'ri.";
  if (/signup.*disabled|signups?.*not/i.test(m)) return "Ro'yxatdan o'tish hozircha o'chirilgan.";
  if (/rate|too many|for security purposes/i.test(m)) return "Juda ko'p urinish. Bir daqiqadan so'ng qayta urinib ko'ring.";
  if (/network|fetch|timeout/i.test(m)) return "Internet aloqasi yo'q. Aloqani tekshiring.";
  if (/token|expired|invalid.*link|otp/i.test(m)) return "Havola muddati o'tgan yoki ishlatilgan. Yangisini so'rang.";
  return m.slice(0, 140) || "Xatolik yuz berdi. Qayta urinib ko'ring.";
}
async function call(body) {
  const { data, error } = await sb().functions.invoke('tg-bot', { body });
  if (error) { try { return await error.context.json(); } catch (e) { throw error; } }
  return data;
}
const SKEY = 'sx-tgw';   // kutilayotgan Telegram so'rovi (sahifa qayta yuklansa davom etish uchun)
const saveReq = (r) => { try { sessionStorage.setItem(SKEY, JSON.stringify(r)); } catch (e) { /* yopiq */ } };
const loadReq = () => { try { const r = JSON.parse(sessionStorage.getItem(SKEY) || 'null'); return r && r.end > Date.now() ? r : null; } catch (e) { return null; } };
const dropReq = () => { try { sessionStorage.removeItem(SKEY); } catch (e) { /* yopiq */ } };
const origin = () => (typeof location !== 'undefined' ? location.origin : '');

function Pass({ value, onInput, label, auto, id }) {
  const [show, setShow] = useState(false);
  return (
    <label class="lp-f">
      <span>{label}</span>
      <span class="lp-pw">
        <input id={id} type={show ? 'text' : 'password'} value={value} onInput={(e) => onInput(e.currentTarget.value)} autoComplete={auto} minLength={6} required />
        <button type="button" class="lp-eye" aria-label={show ? 'Parolni yashirish' : "Parolni ko'rsatish"} aria-pressed={show} onClick={() => setShow(!show)}>{EYE(show)}</button>
      </span>
    </label>
  );
}

export default function LoginPanel() {
  const params = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  const back = (params.get('next') || '/app').replace(/^(?!\/)/, '/');
  const [stage, setStage] = useState('choose');   // choose | tg | email | signup | forgot | sent | newpass | done | error
  const [req, setReq] = useState(null);
  const [msg, setMsg] = useState(''), [err, setErr] = useState('');
  const [left, setLeft] = useState(600);
  const [email, setEmail] = useState(''), [pass, setPass] = useState(''), [pass2, setPass2] = useState('');
  const [busy, setBusy] = useState(false);
  const poll = useRef(null), tick = useRef(null), token = useRef(null), flying = useRef(false);
  const stop = () => { clearTimeout(poll.current); clearInterval(tick.current); };

  useEffect(() => {
    const c = sb();
    // parolni tiklash havolasi: Supabase sessiya ochib, PASSWORD_RECOVERY hodisasini yuboradi
    const { data: sub } = c.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') { stop(); setStage('newpass'); } });
    const h = typeof location !== 'undefined' ? location.hash : '';
    if (/type=recovery/.test(h) || params.get('reset') === '1') setStage('newpass');
    else if (/error_description=/.test(h)) { const d = decodeURIComponent((h.match(/error_description=([^&]+)/) || [])[1] || '').replace(/\+/g, ' '); setMsg(authMsg(d)); setStage('error'); }
    else if (params.get('verified') === '1') c.auth.getUser().then(({ data }) => { if (data?.user) { setMsg('Email tasdiqlandi. Xush kelibsiz!'); setStage('done'); setTimeout(() => { location.href = back; }, 1200); } });
    else { const r = loadReq(); if (r) resumeTg(r); }
    const onVis = () => { if (!document.hidden && token.current) { clearTimeout(poll.current); doPoll(); } };
    document.addEventListener('visibilitychange', onVis);
    return () => { stop(); sub.subscription.unsubscribe(); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  const fail = (m) => { stop(); token.current = null; dropReq(); setMsg(m); setStage('error'); };

  /* ── Telegram ── */
  function resumeTg(r) {
    token.current = r.token; setReq(r); setStage('tg');
    tick.current = setInterval(() => { const s = Math.max(0, Math.round((r.end - Date.now()) / 1000)); setLeft(s); if (!s) fail("Vaqt tugadi. Qaytadan urinib ko'ring."); }, 1000);
    setLeft(Math.max(0, Math.round((r.end - Date.now()) / 1000)));
    poll.current = setTimeout(doPoll, 600);
  }
  async function startTg() {
    setStage('tg'); setReq(null); setMsg('');
    let r = null; try { r = await call({ action: 'tgw_start', ua: navigator.userAgent }); } catch (e) { /* tarmoq */ }
    if (!r || !r.token) return fail((r && r.error) || "So'rov yaratilmadi. Internetni tekshirib, qayta urinib ko'ring.");
    const rec = { ...r, end: Date.now() + (r.ttl || 600) * 1000 }; saveReq(rec); resumeTg(rec);
  }
  async function doPoll() {
    // bir vaqtda faqat bitta tekshiruv: brauzerga qaytilganda ikkinchisi yuborilmaydi
    if (!token.current || flying.current) return;
    flying.current = true;
    let r = null; try { r = await call({ action: 'tgw_poll', token: token.current }); } catch (e) { /* tarmoq: keyingi urinish */ }
    flying.current = false;
    if (!token.current) return;
    const st = r && r.status;
    if (st === 'ok' && r.token_hash) return finish(r);
    if (st === 'expired') return fail("Vaqt tugadi. Qaytadan urinib ko'ring.");
    if (st === 'denied') return fail("So'rov botda rad etildi yoki raqam mos kelmadi.");
    if (st === 'blocked') return fail(r.error || "Bu hisob bilan kirish imkoni yo'q.");
    if (st === 'used') return fail("Bu so'rov allaqachon ishlatilgan. «Telegram orqali kirish»ni qaytadan bosing.");
    poll.current = setTimeout(doPoll, document.hidden ? 4000 : 1800);
  }
  async function finish(r) {
    stop(); token.current = null; dropReq();
    const c = sb(); const g = await guestId();
    const v = await c.auth.verifyOtp({ token_hash: r.token_hash, type: 'magiclink' });
    if (v.error) return fail("Kirish yakunlanmadi. Qaytadan urinib ko'ring.");
    await linkGuest(g); await adoptLocal(v.data?.user?.id);
    setMsg(r.name ? `Xush kelibsiz, ${r.name}!` : 'Xush kelibsiz!'); setStage('done');
    setTimeout(() => { location.href = back; }, 900);
  }
  async function google() {
    const { error } = await sb().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: origin() + back } });
    if (error) fail("Google orqali kirish boshlanmadi. Qayta urinib ko'ring.");
  }

  /* ── email ── */
  const run = async (fn) => { setErr(''); setBusy(true); try { await fn(); } catch (e) { setErr(authMsg(e.message)); } setBusy(false); };
  const signIn = (e) => { e.preventDefault(); run(async () => {
    const g = await guestId();
    const { data, error } = await sb().auth.signInWithPassword({ email: email.trim(), password: pass });
    if (error) throw error;
    await linkGuest(g); await adoptLocal(data?.user?.id); setMsg('Xush kelibsiz!'); setStage('done'); setTimeout(() => { location.href = back; }, 700);
  }); };
  const signUp = (e) => { e.preventDefault(); run(async () => {
    if (pass.length < 6) throw new Error('at least 6');
    if (pass !== pass2) { setErr('Parollar bir xil emas.'); return; }
    const { data, error } = await sb().auth.signUp({ email: email.trim(), password: pass, options: { emailRedirectTo: `${origin()}/login?verified=1&next=${encodeURIComponent(back)}` } });
    if (error) throw error;
    if (data?.user && Array.isArray(data.user.identities) && !data.user.identities.length) { setErr("Bu email allaqachon ro'yxatdan o'tgan. Kiring yoki parolni tiklang."); return; }
    if (data?.session) { await adoptLocal(data.user.id); setMsg("Hisob yaratildi. Xush kelibsiz!"); setStage('done'); setTimeout(() => { location.href = back; }, 900); return; }
    setMsg(`${email.trim()} manziliga tasdiqlash xati yuborildi. Xatdagi havolani bosing — shundan keyin hisob ochiladi.`); setStage('sent');
  }); };
  const forgot = (e) => { e.preventDefault(); run(async () => {
    const { error } = await sb().auth.resetPasswordForEmail(email.trim(), { redirectTo: `${origin()}/login?reset=1` });
    if (error) throw error;
    setMsg(`Agar ${email.trim()} ro'yxatdan o'tgan bo'lsa, unga parolni tiklash havolasi yuborildi. Xatni oching va havolani bosing.`); setStage('sent');
  }); };
  const newPass = (e) => { e.preventDefault(); run(async () => {
    if (pass.length < 6) throw new Error('at least 6');
    if (pass !== pass2) { setErr('Parollar bir xil emas.'); return; }
    const { data, error } = await sb().auth.updateUser({ password: pass });
    if (error) throw error;
    await adoptLocal(data?.user?.id);
    try { history.replaceState(null, '', '/login'); } catch (e2) { /* eski brauzer */ }
    setMsg("Parol yangilandi. Hisobingizga kirdingiz."); setStage('done'); setTimeout(() => { location.href = '/profile'; }, 1100);
  }); };

  if (stage === 'done') return <div class="lp"><p class="lp-ok" role="status">{msg}</p></div>;
  if (stage === 'sent') return <div class="lp"><p class="lp-ok" role="status">{msg}</p><p class="lp-note">Xat kelmasa, «Spam» papkasini tekshiring.</p><button class="btn btn-ghost lp-wide" onClick={() => setStage('choose')}>Kirish sahifasiga qaytish</button></div>;
  if (stage === 'error') return <div class="lp"><p class="lp-err" role="alert">{msg}</p><button class="btn btn-ghost lp-wide" onClick={() => { setStage('choose'); try { history.replaceState(null, '', '/login'); } catch (e) { /* yo'q */ } }}>Orqaga</button></div>;
  if (stage === 'tg') {
    if (!req) return <div class="lp"><p class="lp-wait"><span class="lp-spin" />Tayyorlanmoqda…</p></div>;
    const android = /Android/i.test(navigator.userAgent), payload = req.url.split('?start=')[1] || '';
    const href = android ? `intent://resolve?domain=${encodeURIComponent(req.bot)}&start=${encodeURIComponent(payload)}#Intent;scheme=tg;package=org.telegram.messenger;S.browser_fallback_url=${encodeURIComponent(req.url)};end` : req.url;
    return (
      <div class="lp">
        <ol class="lp-steps">
          <li>Pastdagi tugma bilan botni oching.</li>
          <li>Botda <b>aynan shu raqamni</b> tanlang:</li>
        </ol>
        <div class="lp-code" aria-label={`Tasdiqlash raqami ${req.code}`}>{String(req.code).split('').map((d) => <span>{d}</span>)}</div>
        <a class="btn btn-tg lp-wide" href={href} target={android ? undefined : '_blank'} rel="noopener">{TG}Telegram'da tasdiqlash</a>
        {android && <a class="lp-alt" href={req.url}>Boshqa Telegram ilovasida ochish</a>}
        <p class="lp-wait" role="status"><span class="lp-spin" />Tasdiqlash kutilmoqda… {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
        <p class="lp-note">Tasdiqlagach shu sahifaga qayting — o'zi kiradi.</p>
        <button class="lp-link" onClick={() => { stop(); token.current = null; dropReq(); setStage('choose'); }}>Bekor qilish</button>
      </div>
    );
  }
  if (stage === 'newpass') return (
    <form class="lp" onSubmit={newPass}>
      <h2 class="lp-h">Yangi parol</h2>
      <Pass label="Yangi parol" value={pass} onInput={setPass} auto="new-password" id="np1" />
      <Pass label="Yana bir marta" value={pass2} onInput={setPass2} auto="new-password" id="np2" />
      {err && <p class="lp-err" role="alert">{err}</p>}
      <button class="btn btn-primary lp-wide" disabled={busy}>{busy ? 'Saqlanmoqda…' : 'Parolni saqlash'}</button>
    </form>
  );
  if (stage === 'email' || stage === 'signup' || stage === 'forgot') {
    const mode = stage;
    return (
      <form class="lp" onSubmit={mode === 'email' ? signIn : mode === 'signup' ? signUp : forgot}>
        <div class="seg2 lp-seg" role="tablist" aria-label="Email bilan">
          <button type="button" role="tab" aria-selected={mode === 'email'} class={mode === 'email' ? 'on' : ''} onClick={() => { setErr(''); setStage('email'); }}>Kirish</button>
          <button type="button" role="tab" aria-selected={mode === 'signup'} class={mode === 'signup' ? 'on' : ''} onClick={() => { setErr(''); setStage('signup'); }}>Ro'yxatdan o'tish</button>
        </div>
        {mode === 'forgot' && <p class="lp-note left">Emailingizni kiriting — parolni tiklash havolasini yuboramiz.</p>}
        <label class="lp-f"><span>Email</span><input type="email" value={email} onInput={(e) => setEmail(e.currentTarget.value)} autoComplete="email" inputMode="email" required /></label>
        {mode !== 'forgot' && <Pass label="Parol" value={pass} onInput={setPass} auto={mode === 'signup' ? 'new-password' : 'current-password'} id="pw1" />}
        {mode === 'signup' && <Pass label="Parolni takrorlang" value={pass2} onInput={setPass2} auto="new-password" id="pw2" />}
        {err && <p class="lp-err" role="alert">{err}</p>}
        <button class="btn btn-primary lp-wide" disabled={busy}>{busy ? 'Kuting…' : mode === 'email' ? 'Kirish' : mode === 'signup' ? 'Hisob yaratish' : 'Havolani yuborish'}</button>
        <div class="lp-row">
          {mode === 'email' ? <button type="button" class="lp-link" onClick={() => { setErr(''); setStage('forgot'); }}>Parolni unutdingizmi?</button> : mode === 'forgot' ? <button type="button" class="lp-link" onClick={() => { setErr(''); setStage('email'); }}>Kirishga qaytish</button> : <span />}
          <button type="button" class="lp-link" onClick={() => { setErr(''); setStage('choose'); }}>Boshqa usul</button>
        </div>
      </form>
    );
  }
  return (
    <div class="lp">
      <button class="btn btn-tg lp-wide" onClick={startTg}>{TG}Telegram orqali kirish</button>
      <button class="btn btn-ghost lp-wide" onClick={google}>{G}Google orqali kirish</button>
      <div class="lp-or"><span>yoki</span></div>
      <button class="btn btn-ghost lp-wide" onClick={() => setStage('email')}>Email va parol bilan</button>
      <p class="lp-note">WordDrop'da qaysi usul bilan kirgan bo'lsangiz, shu yerda ham o'shani tanlang.</p>
    </div>
  );
}
