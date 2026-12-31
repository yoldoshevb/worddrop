// Vaqtinchalik yopilish: Drop AI faqat hisobga kirish uchun ishlaydi (docs/TAMIR.md).
// Holat wd_tg_kv `tamir` qatorida: {on, since, until, lib, tarix}. Yoqish: select public.wd_tamir_set(true).
// Sof funksiyalar: tarmoqqa chiqmaydi, sinovi — node scripts/qa/tamir_test.mjs
export type Tamir = { on?: boolean; until?: string | null; lib?: string | null } | null;
export type Yol = "otkaz" | "xabar" | "ogohlantir" | "tolov" | "jim";
export const LIB = "https://bookshelf.worddrop.uz";

/** Yopiq paytda shu yangilanish bilan nima qilinadi. sup — odam /paysupport ga javob yozayapti. */
// deno-lint-ignore no-explicit-any
export function tamirYol(u: any, sup = false): Yol {
  if (u?.my_chat_member) return "otkaz";                                    // bloklagan yoki guruhga qo'shganini yozib qo'yamiz
  if (u?.pre_checkout_query) return "tolov";                                // yopiq paytda yangi Pro sotilmaydi
  if (u?.callback_query) return /^wl:/.test(String(u.callback_query.data ?? "")) ? "otkaz" : "ogohlantir";
  const m = u?.message;
  if (!m?.chat) return "jim";
  if (m.successful_payment || m.refunded_payment) return "otkaz";           // to'langan pul yo'qolmasin
  if (m.chat.type !== "private") return "jim";
  const t = String(m.text ?? "").trim();
  if (/^\/start(@\w+)?\s+wl_[A-Za-z0-9_-]{20,40}$/.test(t)) return "otkaz"; // saytga yoki kutubxonaga kirish
  if (/^\/start(@\w+)?\s+[0-9a-f]{16}$/.test(t)) return "otkaz"; // Bookshelf'dan Telegram ulash kodi (javobi tg-bot'da)
  if (/^\/(paysupport|terms)(@\w+)?$/.test(t)) return "otkaz";
  if (sup && t && !t.startsWith("/")) return "otkaz";
  return "xabar";
}

const OY = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
/** "13-yanvargacha " yoki, muddat o'tgan bo'lsa, "Hozircha " */
export function muddat(until: string | null | undefined, now = Date.now()) {
  const u = Date.parse(String(until ?? ""));
  if (!(u > now + 3600_000)) return "Hozircha ";
  const d = new Date(u + 5 * 3600_000);                                     // Toshkent vaqti
  return `${d.getUTCDate()}-${OY[d.getUTCMonth()]}gacha `;
}
export function tamirXabar(s: Tamir, now = Date.now()) {
  const lib = /^https:\/\/[a-z0-9.-]+(\/|$)/.test(String(s?.lib ?? "")) ? String(s!.lib) : LIB;
  return {
    text: `<b>WordDrop ta’mirda</b>\n\n${muddat(s?.until, now)}faqat hisobga kirishda yordam beraman. Natijalaringiz va Pro kunlaringiz joyida qoladi.\n\nUngacha Bookshelf kutubxonamizda kitob o‘qib turing.`,
    reply_markup: { inline_keyboard: [[{ text: "Bookshelf’da kitob o‘qish", web_app: { url: lib } }]] },
  };
}
export const tamirQisqa = (s: Tamir, now = Date.now()) => `WordDrop ta’mirda. ${muddat(s?.until, now)}faqat hisobga kirish ishlaydi.`;
