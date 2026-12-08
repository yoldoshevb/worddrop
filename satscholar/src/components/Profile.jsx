import { useEffect, useState } from 'preact/hooks';
import { sb, displayName } from '../lib/supabase.js';
import { attempts, syncAttempts, signOutClean } from '../lib/store.js';
import { stats, LEVELS } from '../lib/xp.js';
import { authMsg } from './LoginPanel.jsx';

/* Profil: ism, daraja va XP, statistika, kirish usullari (Telegram, Google, email), parol, natijalarni tiklash, chiqish. */
const TGMAIL = /@tg\.worddrop-app\.uz$/i;
const OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const fmtDate = (d) => { const t = new Date(d); return isNaN(t) ? '' : `${t.getFullYear()}-yil ${t.getDate()}-${OY[t.getMonth()]}`; };
const hm = (t) => { const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const I = {
  tg: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 4.5L2.8 11.7c-.9.4-.9 1.4 0 1.7l4.6 1.5 1.8 5.4c.2.6 1 .8 1.5.3l2.6-2.3 4.7 3.4c.6.4 1.4.1 1.6-.6l3.2-15.3c.2-.9-.6-1.6-1.3-1.3z" /><path d="M7.4 14.9l10.4-7.1-8 8.6" /></svg>,
  g: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5c-.3 1.3-1.1 2.4-2.2 3.1v2.6h3.6c2-1.9 2.6-4.6 2.6-7.5z" /><path d="M12 21.5c2.7 0 5-.9 6.4-2.4l-3.6-2.6c-.9.6-2 1-2.8 1-2.2 0-4.1-1.5-4.8-3.5H3.5v2.7A9.5 9.5 0 0 0 12 21.5z" /><path d="M7.2 13.9a5.7 5.7 0 0 1 0-3.8V7.4H3.5a9.5 9.5 0 0 0 0 9.2z" /><path d="M12 6.4c1.3 0 2.5.4 3.4 1.3l2.6-2.5A9.3 9.3 0 0 0 12 2.5a9.5 9.5 0 0 0-8.5 4.9l3.7 2.7C7.9 8 9.8 6.4 12 6.4z" /></svg>,
  mail: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></svg>,
  edit: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>,
  cloud: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10.5a4 4 0 0 0 .6-8A6 6 0 0 0 6.6 9.3 4.4 4.4 0 0 0 7 18z" /><path d="M12 11v5M9.8 13.8L12 16l2.2-2.2" /></svg>,
  out: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" /><path d="M10 16l-4-4 4-4M6 12h10" /></svg>,
  ok: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" /></svg>,
  cam: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>,
};

// Rasmni 160px kvadrat JPEG ga kichraytirish (WordDrop ham profiles.avatar da data URL saqlaydi)
function shrink(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onerror = rej;
    r.onload = () => { const im = new Image(); im.onerror = rej; im.onload = () => {
      const S = 160, c = document.createElement('canvas'); c.width = S; c.height = S;
      const k = Math.min(im.width, im.height), x = (im.width - k) / 2, y = (im.height - k) / 2;
      c.getContext('2d').drawImage(im, x, y, k, k, 0, 0, S, S); res(c.toDataURL('image/jpeg', 0.85)); }; im.src = r.result; };
    r.readAsDataURL(file);
  });
}
function Avatar({ user, name, src, onPick, busy }) {
  const m = user.user_metadata || {}; const url = src || m.avatar_url || m.picture;
  const [bad, setBad] = useState(false);
  useEffect(() => setBad(false), [url]);
  return (
    <label class={'pf-avw' + (busy ? ' busy' : '')} title="Rasmni almashtirish">
      {url && !bad ? <img class="pf-av" src={url} alt="" referrerPolicy="no-referrer" onError={() => setBad(true)} /> : <span class="pf-av" aria-hidden="true">{(name || 'S').trim().slice(0, 1).toUpperCase()}</span>}
      <span class="pf-avb" aria-hidden="true">{I.cam}</span>
      <input class="sr" type="file" accept="image/*" aria-label="Profil rasmini yuklash" onChange={(e) => { const f = e.currentTarget.files && e.currentTarget.files[0]; e.currentTarget.value = ''; if (f) onPick(f); }} />
    </label>
  );
}

async function tgCall(body) {
  const { data, error } = await sb().functions.invoke('tg-bot', { body });
  if (error) { try { return await error.context.json(); } catch (e) { return null; } }
  return data;
}
const botLinked = () => tgCall({ action: 'link_get' }).then((r) => !!(r && r.linked)).catch(() => null);

export default function Profile() {
  const [user, setUser] = useState(undefined);
  const [pro, setPro] = useState(null);
  const [name, setName] = useState(''), [edit, setEdit] = useState(false), [nameMsg, setNameMsg] = useState('');
  const [tick, setTick] = useState(0);
  const [sync, setSync] = useState({ st: 'idle' });
  const [pw, setPw] = useState({ open: false, a: '', b: '', msg: '', err: '', busy: false });
  const [linkErr, setLinkErr] = useState('');
  const [out, setOut] = useState(false);
  const [tgLink, setTgLink] = useState(null);   // null — noma'lum, false/true — bot ulanganmi
  const [pwSet, setPwSet] = useState(false);
  const [av, setAv] = useState(''), [avBusy, setAvBusy] = useState(false);
  const [del, setDel] = useState({ open: false, reason: '', st: '' });

  useEffect(() => {
    const c = sb();
    c.auth.getUser().then(async ({ data }) => {
      const u = data?.user ?? null; setUser(u); if (!u || u.is_anonymous) return;
      setName(displayName(u));
      try { const { data: p } = await c.from('profiles').select('name,avatar').eq('id', u.id).maybeSingle(); if (p?.name) setName(p.name); if (p?.avatar) setAv(p.avatar); } catch (e) { /* jadval yo'q */ }
      try { const { data: ps } = await c.rpc('wd_pro_status'); setPro(ps || null); } catch (e) { /* yo'q */ }
      botLinked().then(setTgLink);
      setSync({ st: 'busy' }); const ok = await syncAttempts().catch(() => false); setSync({ st: ok ? 'ok' : 'err', at: Date.now() }); setTick((t) => t + 1);
    });
    const q = new URLSearchParams(location.search);
    if (q.get('linked') === 'google') setNameMsg("Google hisobi ulandi.");
    const { data: sub } = c.auth.onAuthStateChange((_e, s) => { if (_e === 'USER_UPDATED' || _e === 'SIGNED_IN') setUser(s?.user ?? null); });
    const onVis = () => { if (!document.hidden) botLinked().then((v) => { if (v !== null) setTgLink(v); }); };
    document.addEventListener('visibilitychange', onVis);
    return () => { sub.subscription.unsubscribe(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  if (user === undefined) return <div class="pf"><div class="card pf-load"><span class="lp-spin" />Yuklanmoqda…</div></div>;
  if (!user || user.is_anonymous) return (
    <div class="pf">
      <section class="card pf-guest">
        <h2>Profil uchun kiring</h2>
        <p>Natijalaringiz, XP va seriya hisobingizda saqlanadi va istalgan qurilmada tiklanadi. WordDrop hisobi bilan bir xil.</p>
        <a class="btn btn-primary" href="/login?next=/profile">Kirish</a>
      </section>
    </div>
  );

  void tick;
  const st = stats(); const ats = attempts();
  const totalQ = ats.reduce((s, a) => s + (a.n || (a.items || []).length || 0), 0);
  const correct = ats.reduce((s, a) => s + (a.c || 0), 0);
  const acc = totalQ ? Math.round((correct / totalQ) * 100) : null;
  const ids = (user.identities || []).map((i) => i.provider);
  const isTg = TGMAIL.test(user.email || '') || !!(user.user_metadata || {}).tg_id;
  const realEmail = user.email && !TGMAIL.test(user.email) ? user.email : '';
  const hasGoogle = ids.includes('google'), hasEmail = ids.includes('email') && !!realEmail;
  const nextLv = LEVELS[st.level] ? LEVELS[st.level][1] : null;

  const saveName = async (e) => {
    e.preventDefault(); const n = name.trim().slice(0, 40); if (!n) return;
    const c = sb(); setNameMsg('');
    const { error } = await c.auth.updateUser({ data: { full_name: n } });
    try { await c.from('profiles').update({ name: n, updated_at: new Date().toISOString() }).eq('id', user.id); } catch (e2) { /* ixtiyoriy */ }
    if (error) setNameMsg(authMsg(error.message)); else { setEdit(false); setNameMsg('Ism saqlandi.'); }
  };
  const pickAvatar = async (f) => {
    if (!/^image\//.test(f.type)) return setNameMsg('Rasm fayli tanlang.');
    setAvBusy(true); setNameMsg('');
    try {
      const url = await shrink(f);
      const { error } = await sb().from('profiles').update({ avatar: url, updated_at: new Date().toISOString() }).eq('id', user.id);
      if (error) throw error;
      setAv(url); setNameMsg('Rasm saqlandi.');
    } catch (e) { setNameMsg("Rasm saqlanmadi. Boshqa rasm bilan urinib ko'ring."); }
    setAvBusy(false);
  };
  const askDelete = async () => {
    setDel({ ...del, st: 'busy' });
    const r = await tgCall({ action: 'delete_request', reason: del.reason, src: 'sat' }).catch(() => null);
    setDel({ open: false, reason: '', st: r && r.ok ? 'sent' : 'err' });
  };
  const linkBot = async () => {
    setLinkErr('');
    const r = await tgCall({ action: 'link_code' }).catch(() => null);
    if (!r || !r.url) return setLinkErr("Telegram havolasi yaratilmadi. Qayta urinib ko'ring.");
    window.open(r.url, '_blank', 'noopener');
  };
  const linkGoogle = async () => {
    setLinkErr('');
    const { error } = await sb().auth.linkIdentity({ provider: 'google', options: { redirectTo: `${location.origin}/profile?linked=google` } });
    if (error) setLinkErr(/manual linking|disabled|not enabled/i.test(error.message) ? "Google'ni ulash hozircha yoqilmagan. Telegram yoki email orqali kirishda davom eting." : authMsg(error.message));
  };
  const savePw = async (e) => {
    e.preventDefault();
    if (pw.a.length < 6) return setPw({ ...pw, err: "Parol kamida 6 belgidan iborat bo'lsin.", msg: '' });
    if (pw.a !== pw.b) return setPw({ ...pw, err: 'Parollar bir xil emas.', msg: '' });
    setPw({ ...pw, busy: true, err: '' });
    const { error } = await sb().auth.updateUser({ password: pw.a });
    setPw(error ? { ...pw, busy: false, err: authMsg(error.message) } : { open: false, a: '', b: '', busy: false, err: '', msg: hasEmail ? 'Parol yangilandi.' : `Parol o'rnatildi. Endi ${realEmail} va shu parol bilan ham kira olasiz.` });
    if (!error) setPwSet(true);
  };
  const resync = async () => { setSync({ st: 'busy' }); const ok = await syncAttempts().catch(() => false); setSync({ st: ok ? 'ok' : 'err', at: Date.now() }); setTick((t) => t + 1); };
  const logout = async (scope) => { setOut(true); await signOutClean(scope); location.href = '/'; };
  const proOn = pro && pro.pro;

  return (
    <div class="pf">
      <section class="pf-hero" aria-label="Profil">
        <Avatar user={user} name={name} src={av} onPick={pickAvatar} busy={avBusy} />
        <div class="pf-id">
          {edit ? (
            <form class="pf-name-f" onSubmit={saveName}>
              <label class="sr" for="pf-name">Ism</label>
              <input id="pf-name" value={name} maxLength={40} onInput={(e) => setName(e.currentTarget.value)} autoComplete="name" />
              <button class="btn btn-white">Saqlash</button>
              <button type="button" class="pf-x" onClick={() => { setEdit(false); setName(displayName(user)); }}>Bekor</button>
            </form>
          ) : (
            <h2 class="pf-name">{name}<button class="pf-edit" aria-label="Ismni o'zgartirish" onClick={() => setEdit(true)}>{I.edit}</button></h2>
          )}
          <p class="pf-sub">A'zo bo'lgan sana: {fmtDate(user.created_at)}</p>
          <div class="pf-badges">
            <span class={'pf-b ' + (proOn ? 'pro' : '')}>{proOn ? `Pro${pro.until ? `, muddati: ${fmtDate(pro.until)}` : ''}` : 'Bepul reja'}</span>
            <span class="pf-b lv">{st.level}-daraja: {st.name}</span>
          </div>
          {nameMsg && <p class="pf-msg" role="status">{nameMsg}</p>}
        </div>
      </section>

      <section class="pf-stats" aria-label="Statistika">
        <div class="card pf-xp">
          <div class="pf-xp-top"><b>{st.xp}</b><span>XP</span></div>
          <div class="pf-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(st.prog * 100)} aria-label="Keyingi darajagacha"><i style={{ width: `${Math.round(st.prog * 100)}%` }} /></div>
          <p>{nextLv ? `«${nextLv}» darajasigacha ${st.toNext} XP` : 'Eng yuqori daraja'}</p>
        </div>
        <div class="card pf-st"><b>{st.streak}</b><span>kunlik seriya</span></div>
        <div class="card pf-st"><b>{totalQ}</b><span>ishlangan savol</span></div>
        <div class="card pf-st"><b>{acc === null ? '—' : `${acc}%`}</b><span>aniqlik</span></div>
      </section>
      <a class="pf-more" href="/progress">Batafsil natijalar va taxminiy ball</a>

      <section class="card pf-sec" aria-labelledby="pf-login-h">
        <h2 id="pf-login-h">Kirish usullari</h2>
        <p class="pf-hint">Bir nechta usul ulansa, ulardan biriga kirolmay qolsangiz ham hisobingizni yo'qotmaysiz.</p>
        <ul class="pf-ways">
          <li><span class="pf-wi tg">{I.tg}</span><div><b>Telegram</b><span>{isTg || tgLink ? (isTg ? 'Istalgan qurilmada bot orqali kirasiz. ' : '') + "Parolni tiklash havolasi va eslatmalar botga keladi." : "Botni ulang: parolni unutsangiz, tiklash havolasi Telegram'ga keladi."}</span></div>{isTg || tgLink ? <span class="pf-on">{I.ok}Ulangan</span> : tgLink === false ? <button class="btn btn-ghost pf-act" onClick={linkBot}>Ulash</button> : null}</li>
          <li><span class="pf-wi g">{I.g}</span><div><b>Google</b><span>{hasGoogle ? 'Google hisobingiz bilan kirasiz.' : 'Google hisobini ulash — yana bir kirish yo\'li.'}</span></div>{hasGoogle ? <span class="pf-on">{I.ok}Ulangan</span> : <button class="btn btn-ghost pf-act" onClick={linkGoogle}>Ulash</button>}</li>
          <li><span class="pf-wi mail">{I.mail}</span><div><b>Email va parol</b><span>{realEmail ? (hasEmail || pwSet ? realEmail : `${realEmail} — parol o'rnatilsa, email bilan ham kirasiz`) : "Telegram hisobida email yo'q — Telegram yoki Google bilan kiring"}</span></div>{hasEmail || pwSet ? <button class="btn btn-ghost pf-act" aria-expanded={pw.open} onClick={() => setPw({ ...pw, open: !pw.open, msg: '', err: '' })}>Parolni o'zgartirish</button> : realEmail ? <button class="btn btn-ghost pf-act" aria-expanded={pw.open} onClick={() => setPw({ ...pw, open: !pw.open, msg: '', err: '' })}>Parol o'rnatish</button> : null}</li>
        </ul>
        {linkErr && <p class="pf-err" role="alert">{linkErr}</p>}
        {pw.open && (
          <form class="pf-pw" onSubmit={savePw}>
            <label class="lp-f"><span>Yangi parol</span><input type="password" value={pw.a} onInput={(e) => setPw({ ...pw, a: e.currentTarget.value })} autoComplete="new-password" minLength={6} required /></label>
            <label class="lp-f"><span>Yana bir marta</span><input type="password" value={pw.b} onInput={(e) => setPw({ ...pw, b: e.currentTarget.value })} autoComplete="new-password" minLength={6} required /></label>
            {pw.err && <p class="pf-err" role="alert">{pw.err}</p>}
            <button class="btn btn-primary" disabled={pw.busy}>{pw.busy ? 'Saqlanmoqda…' : 'Saqlash'}</button>
          </form>
        )}
        {pw.msg && <p class="pf-msg ok" role="status">{pw.msg}</p>}
        {(hasEmail || pwSet) && <p class="pf-hint">Parolni unutsangiz: kirish sahifasida «Parolni unutdingizmi?» — tiklash havolasi Telegram botga keladi (bot ulangan bo'lishi kerak).</p>}
      </section>

      <section class="card pf-sec" aria-labelledby="pf-data-h">
        <h2 id="pf-data-h">Natijalar</h2>
        <div class="pf-sync">
          <span class="pf-wi cl">{I.cloud}</span>
          <div>
            <b>{sync.st === 'busy' ? 'Bulut bilan solishtirilmoqda…' : sync.st === 'ok' ? 'Hammasi bulutda saqlangan' : sync.st === 'err' ? "Bulutga ulanib bo'lmadi" : 'Bulut'}</b>
            <span>{ats.length} ta mashq{sync.at ? `, tekshirildi: ${hm(sync.at)}` : ''}. Yangi qurilmada kirsangiz, natijalar o'zi tiklanadi.</span>
          </div>
          <button class="btn btn-ghost pf-act" onClick={resync} disabled={sync.st === 'busy'}>Qayta yuklash</button>
        </div>
      </section>

      <section class="card pf-sec" aria-labelledby="pf-sec-h">
        <h2 id="pf-sec-h">Xavfsizlik</h2>
        <div class="pf-outs">
          <button class="btn btn-ghost" onClick={() => logout()} disabled={out}>{I.out}Chiqish</button>
          <button class="btn btn-ghost pf-danger" onClick={() => logout('global')} disabled={out}>Barcha qurilmalardan chiqish</button>
        </div>
        <p class="pf-hint">Begona qurilmada kirgan bo'lsangiz yoki telefoningiz yo'qolgan bo'lsa, «Barcha qurilmalardan chiqish»ni bosing. Natijalar bulutda saqlanib qoladi.</p>
        <div class="pf-del">
          {del.st === 'sent' ? <p class="pf-msg ok" role="status">So'rov yuborildi. Hisob WordDrop bilan umumiy bo'lgani uchun uni administrator tekshirib o'chiradi.</p>
            : del.open ? (
              <div class="pf-pw">
                <p class="pf-hint">Hisob o'chirilsa, SATScholar va WordDrop'dagi barcha natijalar, XP va Pro holati qaytarib bo'lmas darajada yo'qoladi.</p>
                <label class="lp-f"><span>Sabab (ixtiyoriy)</span><input value={del.reason} maxLength={300} onInput={(e) => setDel({ ...del, reason: e.currentTarget.value })} /></label>
                <div class="pf-outs"><button class="btn btn-ghost pf-danger" onClick={askDelete} disabled={del.st === 'busy'}>{del.st === 'busy' ? 'Yuborilmoqda…' : "O'chirishni so'rash"}</button><button class="btn btn-ghost" onClick={() => setDel({ open: false, reason: '', st: '' })}>Bekor qilish</button></div>
              </div>
            ) : <button class="lp-link pf-dl" onClick={() => setDel({ ...del, open: true, st: '' })}>Hisobni o'chirish</button>}
          {del.st === 'err' && <p class="pf-err" role="alert">So'rov yuborilmadi. Internetni tekshirib, qayta urinib ko'ring.</p>}
        </div>
      </section>
    </div>
  );
}
