// Haftalik sovg'alarning mantiqi: Telegram va baza tashqaridan beriladi, shuning uchun Node'da soxta Telegram bilan sinaladi (sinov.mjs).
// Asosiy qoida: sovg'a yuborish takrorlanmaydi. Javobi noma'lum qolgan yuborish "noaniq" bo'lib turadi va faqat
// Telegramdagi o'tkazmalar ro'yxati bilan aniqlanadi, hech qachon o'zi qayta yuborilmaydi.

// ok: true = bajarildi, false = Telegram aniq rad etdi, null = javob noma'lum (uzilish, vaqt tugashi, 5xx)
export type Javob = { ok: boolean | null; result?: any; description?: string; error_code?: number };
export type Muhit = {
  tg: (method: string, body?: Record<string, unknown>) => Promise<Javob>;
  rpc: (fn: string, args: Record<string, unknown>) => Promise<any>;
  golib: (id: string) => Promise<any | null>;
  rasm: { bor: (g: string) => Promise<boolean>; yoz: (r: Record<string, unknown>) => Promise<void> };
  fayl: (path: string) => Promise<Uint8Array>;
  hozir: () => number;
};
export const UUID = /^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export function sabab(d = ""): string {
  if (/balance|not enough|insufficient/i.test(d)) return "balans";
  if (/sold|usage_limited|unavailable|gift.*(invalid|not found)|stargift_invalid/i.test(d)) return "tugagan";
  if (/disallow|not accept|gifts? .*(restrict|forbid)/i.test(d)) return "qabul";
  if (/user.*(not found|invalid|deactivated)|peer_id|chat not found/i.test(d)) return "topilmadi";
  if (/too many|flood|retry/i.test(d)) return "band";
  return "boshqa: " + d.slice(0, 120);
}
export function matn(o: number, p: number): string {
  return `Haftaning ${o}-o'rni, ${p} ball. Tabriklaymiz! Bookshelf kutubxonasi, bookshelf.worddrop.uz`.slice(0, 128);
}
async function ochish(b: Uint8Array): Promise<string> {
  return await new Response(new Blob([b as unknown as BlobPart]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

export function sovga(m: Muhit) {
  async function balans(): Promise<number | null> {
    const r = await m.tg("getMyStarBalance"); return r.ok ? Number(r.result?.amount ?? 0) : null;
  }
  // hozir bot sotib ola oladigan sovg'alar, arzonidan qimmatiga
  async function royxat(): Promise<any[] | null> {
    const r = await m.tg("getAvailableGifts"); if (!r.ok) return null;
    return (r.result?.gifts ?? []).filter((g: any) => g?.id && g.star_count > 0 && g.remaining_count !== 0 && g.personal_remaining_count !== 0 && !g.is_premium)
      .sort((a: any, b: any) => a.star_count - b.star_count);
  }
  // Telegramning o'z animatsiyasi bir marta olib qo'yiladi. Olinmasa ham sovg'a ishlayveradi: sahifa o'z chizmasini ko'rsatadi.
  async function rasm(g: any): Promise<boolean> {
    if (await m.rasm.bor(g.id)) return true;
    try {
      const f = await m.tg("getFile", { file_id: g.sticker?.file_id }); if (!f.ok || !f.result?.file_path) return false;
      const b = await m.fayl(f.result.file_path), r: Record<string, unknown> = { gift_id: g.id, stars: g.star_count };
      if (b.length > 600_000) return false;
      if (g.sticker.is_animated) { const j = JSON.parse(await ochish(b)); if (!Array.isArray(j.layers)) return false; r.anim = j; }
      else { let s = ""; for (const x of b) s += String.fromCharCode(x); r.fayl = `data:${g.sticker.is_video ? "video/webm" : "image/webp"};base64,${btoa(s)}`; }
      await m.rasm.yoz(r); return true;
    } catch { return false; }
  }

  return {
    async holat() {
      const [b, l] = await Promise.all([balans(), royxat()]);
      return { balans: b, gifts: l && l.map((g) => ({ g: g.id, stars: g.star_count, qoldi: g.remaining_count ?? null })) };
    },
    async rasm(id: unknown) {
      const l = await royxat(), g = l?.find((x) => x.id === String(id)); return { ok: !!g && await rasm(g) };
    },
    async saqla(admin: string, b: any) {
      if (b.yoq === false) { await m.rpc("wd_lit_prize_set", { p_admin: admin, p_yoq: false, p_min: null, p_sov: null }); return { ok: true }; }
      const min = Math.round(Number(b.min)), ids = Array.isArray(b.g) ? b.g.map(String) : [];
      if (!(min >= 1 && min <= 20000) || ids.length !== 3) return { ok: false, h: "sozlama" };
      const l = await royxat(); if (!l) return { ok: false, h: "telegram" };
      const gs = ids.map((i: string) => l.find((x) => x.id === i)), yoq = gs.findIndex((x: any) => !x);
      if (yoq >= 0) return { ok: false, h: "tugagan", o: yoq + 1 };
      for (const g of gs) await rasm(g);
      await m.rpc("wd_lit_prize_set", { p_admin: admin, p_yoq: b.yoq === true, p_min: min, p_sov: gs.map((g: any) => ({ g: g.id, stars: g.star_count })) });
      return { ok: true };
    },
    // bitta g'olibga bitta sovg'a. Faqat admin panelda tasdiqlaganda chaqiriladi.
    async yubor(admin: string, id: string) {
      const w = await m.golib(id); if (!w) return { ok: false, h: "yoq" };
      const b = await balans(); if (b === null) return { ok: false, h: "telegram" };
      if (b < w.stars) return { ok: false, h: "balans", balans: b, kerak: w.stars };
      const c = await m.rpc("wd_lit_prize_claim", { p_admin: admin, p_id: id }); if (!c?.ok) return { ok: false, h: c?.h ?? "yoq" };
      let r: Javob; try { r = await m.tg("sendGift", { user_id: c.tg, gift_id: c.g, text: matn(c.o, c.p) }); } catch { r = { ok: null }; }
      const h = r.ok ? "yuborildi" : r.ok === false ? "xato" : "noaniq", izoh = r.ok === false ? sabab(r.description) : null;
      // natija yozilmay qolsa, qator "yuborilmoqda" bo'lib turadi va ikki daqiqadan keyin noaniq sanaladi
      await m.rpc("wd_lit_prize_done", { p_id: id, p_holat: h, p_izoh: izoh, p_tx: null });
      return { ok: h === "yuborildi", h, izoh };
    },
    // noaniq qolgan yuborishni Telegramdagi chiqim ro'yxatidan qidiradi
    async tekshir(id: string) {
      const w = await m.golib(id); if (!w) return { ok: false, h: "yoq" };
      if (!(w.holat === "noaniq" || w.holat === "yuborilmoqda")) return { ok: true, h: w.holat };
      const t0 = Date.parse(w.claimed_at) / 1000; if (m.hozir() / 1000 - t0 < 120) return { ok: false, h: "erta" };
      let tugadi = false, top: any = null;
      for (let i = 0; i < 100 && !tugadi && !top; i++) {
        const r = await m.tg("getStarTransactions", { offset: i * 100, limit: 100 }); if (!r.ok) return { ok: false, h: "telegram" };
        const l = r.result?.transactions ?? [];
        top = l.find((x: any) => x.receiver?.type === "user" && Number(x.receiver.user?.id) === Number(w.tg) && x.receiver.gift?.id === w.gift_id && x.date >= t0 - 60 && x.date <= t0 + 3600);
        tugadi = l.length < 100;
      }
      if (!top && !tugadi) return { ok: false, h: "noaniq" };
      await m.rpc("wd_lit_prize_done", { p_id: id, p_holat: top ? "yuborildi" : "xato", p_izoh: top ? null : "yetmagan", p_tx: top ? String(top.id) : null });
      return { ok: true, h: top ? "yuborildi" : "xato" };
    },
    async almash(admin: string, id: string, g: unknown) {
      const l = await royxat(), x = l?.find((q) => q.id === String(g)); if (!x) return { ok: false, h: l ? "tugagan" : "telegram" };
      await rasm(x); return { ok: !!await m.rpc("wd_lit_prize_swap", { p_admin: admin, p_id: id, p_g: x.id, p_stars: x.star_count }) };
    },
    // bot balansini to'ldirish havolasi. To'lovni admin Telegramda o'zi tasdiqlaydi.
    async toldir(admin: string, stars: unknown) {
      const n = Math.round(Number(stars)); if (!(n >= 1 && n <= 10000)) return { ok: false, h: "sozlama" };
      const r = await m.tg("createInvoiceLink", { title: "Haftalik sovg'alar", description: `Bot balansiga ${n} Stars. G'oliblarga sovg'a shu balansdan yuboriladi.`, payload: `sovga:${n}:${admin}`, provider_token: "", currency: "XTR", prices: [{ label: "Bot balansi", amount: n }] });
      return r.ok ? { ok: true, url: r.result } : { ok: false, h: "telegram" };
    },
  };
}
