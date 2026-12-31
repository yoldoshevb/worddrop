// lit-sovga mantiqini soxta Telegram va soxta baza bilan sinaydi. Hech qayerga ulanmaydi: node backend/supabase/tests/lit_sovga.test.mjs
import zlib from "node:zlib";
import { matn, sabab, sovga } from "../functions/lit-sovga/asos.ts";
let xato = 0; const ok = (n, c) => { console.log(c ? "ok  " : "XATO", n); if (!c) xato = 1; };
const A = "00000000-0000-0000-0000-000000000001", ID = "10000000-0000-0000-0000-000000000001";
const LOT = { v: "5.5", layers: [], w: 512, h: 512 };
function muhit(o = {}) {
  const s = { balans: 90, t: 1e12, log: [], rasm: {}, cfg: null, tr: [], w: { id: ID, holat: "kutmoqda", tg: null, uladi: 77, gift_id: "g50", stars: 50, claimed_at: null }, ...o };
  const gifts = [{ id: "g50", star_count: 50, sticker: { file_id: "f", is_animated: true } }, { id: "g15", star_count: 15, sticker: { file_id: "f", is_animated: true } }, { id: "g25", star_count: 25, sticker: { file_id: "v", is_video: true } },
    { id: "tugagan", star_count: 25, remaining_count: 0, sticker: {} }, { id: "prem", star_count: 25, is_premium: true, sticker: {} }];
  s.m = { hozir: () => s.t, golib: async (i) => i === ID ? { ...s.w } : null,
    tg: async (method, b) => { s.log.push([method, b]); if (s.yiq?.[method]) { const v = s.yiq[method]; if (v === "otish") throw new Error("uzildi"); return v; }
      if (method === "getMyStarBalance") return { ok: true, result: { amount: s.balans } };
      if (method === "getAvailableGifts") return { ok: true, result: { gifts } };
      if (method === "getFile") return { ok: true, result: { file_path: "x" } };
      if (method === "sendGift") { s.balans -= s.w.stars; return { ok: true, result: true }; }
      if (method === "getStarTransactions") return { ok: true, result: { transactions: s.tr.slice(b.offset, b.offset + b.limit) } };
      if (method === "createInvoiceLink") return { ok: true, result: "https://t.me/$x" }; return { ok: false, description: "?" }; },
    rpc: async (f, a) => { s.log.push([f, a]); const w = s.w;
      if (f === "wd_lit_prize_claim") { if (!["kutmoqda", "xato"].includes(w.holat)) return { ok: false, h: w.holat }; if (!w.uladi) return { ok: false, h: "tgsiz" }; w.holat = "yuborilmoqda"; w.tg = w.uladi; w.claimed_at = new Date(s.t).toISOString(); return { ok: true, tg: w.tg, g: w.gift_id, stars: w.stars, o: 1, p: 612 }; }
      if (f === "wd_lit_prize_done") { if (s.bazaYiq) throw new Error("baza"); if (!["yuborilmoqda", "noaniq"].includes(w.holat)) return false; w.holat = a.p_holat; w.izoh = a.p_izoh; w.tx = a.p_tx; return true; }
      if (f === "wd_lit_prize_set") { s.cfg = a; return null; } if (f === "wd_lit_prize_swap") { w.gift_id = a.p_g; w.stars = a.p_stars; return true; } },
    rasm: { bor: async (g) => !!s.rasm[g], yoz: async (r) => { s.rasm[r.gift_id] = r; } }, fayl: async () => zlib.gzipSync(JSON.stringify(LOT)) };
  s.n = (m) => s.log.filter((x) => x[0] === m).length; return [s, sovga(s.m)];
}
{ const [s, S] = muhit(), h = await S.holat(); ok("ro'yxat: tugagani va Premiumlisi yo'q, arzonidan boshlanadi", h.gifts.map((g) => g.g).join() === "g15,g25,g50" && h.balans === 90);
  ok("saqlash: narx Telegramdan olinadi, brauzerdan emas", (await S.saqla(A, { yoq: true, min: 100, g: ["g50", "g25", "g15"], stars: [1, 1, 1] })).ok && JSON.stringify(s.cfg.p_sov) === '[{"g":"g50","stars":50},{"g":"g25","stars":25},{"g":"g15","stars":15}]');
  ok("animatsiya ochilib saqlandi, video ham", s.rasm.g50.anim.w === 512 && /^data:video\/webm;base64,/.test(s.rasm.g25.fayl));
  ok("ikkinchi saqlashda animatsiya qayta olinmaydi", (await S.saqla(A, { yoq: true, min: 100, g: ["g50", "g50", "g50"] })).ok && s.n("getFile") === 3);
  ok("tugagan sovg'ani tanlab bo'lmaydi", (await S.saqla(A, { yoq: true, min: 100, g: ["g50", "tugagan", "g15"] })).o === 2);
  ok("noto'g'ri eng kam ball", (await S.saqla(A, { yoq: true, min: 0, g: ["g50", "g25", "g15"] })).h === "sozlama"); }
{ const [s, S] = muhit({ yiq: { getAvailableGifts: { ok: null } } }); ok("Telegram javob bermasa ham o'chirsa bo'ladi", (await S.saqla(A, { yoq: false })).ok && s.cfg.p_yoq === false); }
{ const [s, S] = muhit({ yiq: { getFile: { ok: false } } }); ok("animatsiya olinmasa ham sozlama saqlanadi", (await S.saqla(A, { yoq: true, min: 100, g: ["g50", "g25", "g15"] })).ok && !s.rasm.g50); }
{ const [s, S] = muhit(), r = await S.yubor(A, ID), b = s.log.find((x) => x[0] === "sendGift")[1]; ok("yuborildi", r.ok && s.w.holat === "yuborildi" && b.user_id === 77 && b.gift_id === "g50");
  ok("matn 128 belgidan oshmaydi", b.text.length <= 128 && /1-o'rni, 612 ball/.test(b.text) && matn(3, 99999).length <= 128);
  const q = await S.yubor(A, ID); ok("qayta bosish ikkinchi sovg'a yubormaydi", !q.ok && s.n("sendGift") === 1); }
{ const [s, S] = muhit(), r = await Promise.all([1, 2, 3, 4, 5].map(() => S.yubor(A, ID))); ok("besh marta birdan bosish: bitta sovg'a", r.filter((x) => x.ok).length === 1 && s.n("sendGift") === 1); }
{ const [s, S] = muhit({ balans: 49 }), r = await S.yubor(A, ID); ok("balans yetmasa band qilinmaydi va yuborilmaydi", r.h === "balans" && r.kerak === 50 && s.w.holat === "kutmoqda" && !s.n("sendGift")); }
{ const [s, S] = muhit({ yiq: { getMyStarBalance: { ok: null } } }); ok("balans o'qilmasa yuborilmaydi", (await S.yubor(A, ID)).h === "telegram" && !s.n("sendGift")); }
{ const [s, S] = muhit(); s.w.uladi = null; ok("Telegram ulanmagan", (await S.yubor(A, ID)).h === "tgsiz" && !s.n("sendGift")); }
{ const [s, S] = muhit({ yiq: { sendGift: { ok: false, description: "Bad Request: STARGIFT_USAGE_LIMITED" } } }), r = await S.yubor(A, ID); ok("aniq rad: xato, sababi yoziladi, keyin qayta yuborsa bo'ladi", r.h === "xato" && s.w.izoh === "tugagan"); s.yiq = null; ok("qayta urinish o'tdi", (await S.yubor(A, ID)).ok); }
for (const v of [{ ok: null }, "otish"]) { const [s, S] = muhit({ yiq: { sendGift: v } }), r = await S.yubor(A, ID); ok("javob kelmasa: noaniq, qayta yuborilmaydi", r.h === "noaniq" && (await S.yubor(A, ID)).h === "noaniq" && s.n("sendGift") === 1);
  ok("darrov tekshirib bo'lmaydi", (await S.tekshir(ID)).h === "erta"); s.t += 3e5;
  if (v === "otish") { s.tr = Array.from({ length: 250 }, (_, i) => ({ id: "x" + i, date: 1, source: {} })); s.tr[230] = { id: "TX", date: 1e9 + 5, receiver: { type: "user", user: { id: 77 }, gift: { id: "g50" } } }; ok("chiqimlar ichidan topildi: yuborilgan", (await S.tekshir(ID)).h === "yuborildi" && s.w.tx === "TX"); }
  else { s.tr = [{ id: "eski", date: 1e9 - 9e5, receiver: { type: "user", user: { id: 77 }, gift: { id: "g50" } } }, { id: "boshqa", date: 1e9 + 5, receiver: { type: "user", user: { id: 78 }, gift: { id: "g50" } } }]; ok("topilmadi: xato, endi qayta yuborsa bo'ladi", (await S.tekshir(ID)).h === "xato" && s.w.izoh === "yetmagan"); } }
{ const [s, S] = muhit({ bazaYiq: 1 }); await S.yubor(A, ID).catch(() => 0); ok("yuborildi-yu bazaga yozilmadi: qayta yuborilmaydi", s.w.holat === "yuborilmoqda" && !(await S.yubor(A, ID)).ok && s.n("sendGift") === 1); }
{ const [s, S] = muhit({ yiq: { sendGift: { ok: null }, getStarTransactions: { ok: null } } }); await S.yubor(A, ID); s.t += 3e5; ok("ro'yxat o'qilmasa holat o'zgarmaydi", (await S.tekshir(ID)).h === "telegram" && s.w.holat === "noaniq"); }
{ const [s, S] = muhit(); ok("to'ldirish havolasi", (await S.toldir(A, 90)).url && s.log.at(-1)[1].payload === "sovga:90:" + A && s.log.at(-1)[1].payload.length <= 128 && (await S.toldir(A, 0)).h === "sozlama"); ok("almashtirish faqat bor sovg'aga", (await S.almash(A, ID, "yoq")).h === "tugagan" && (await S.almash(A, ID, "g25")).ok && s.w.stars === 25); }
ok("sabablar", sabab("BALANCE_TOO_LOW") === "balans" && sabab("USER_DISALLOWED_STARGIFTS") === "qabul" && sabab("PEER_ID_INVALID") === "topilmadi" && sabab("qwe") === "boshqa: qwe");
process.exit(xato);
