// action "note" — Daftar yozuvi bo'yicha Mentor: soddaroq tushuntirish, yangi misol, xatoni topish.
// Yozuv matni (bloklardan yig'ilgan) keladi; javob — yozuv oxiriga qo'shiladigan markdown + $LaTeX$.
import { llmFetch } from "../_shared/llm.ts";

type J = (b: unknown, status?: number) => Response;
const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

const SYS = `Sen Mentor — o'quvchining shaxsiy matematika daftaridagi yozuvi bo'yicha yordamchisan.
Qoidalar: faqat o'zbek tilida (lotin), «siz» deb. Formulalar $...$ ichida LaTeX, alohida formula $$...$$ (alohida qatorda).
Sarlavha (#), jadval va emoji ishlatma. Hisoblarni o'zing tekshir. Yozuvda bo'lmagan narsani o'quvchi yozgan deb aytma.
Ro'yxat kerak bo'lsa «1.» yoki «-» bilan. Inglizcha atamani faqat qavsda ber.`;

const TASK: Record<string, string> = {
  explain: "Yozuvdagi asosiy g'oyani 8-sinf o'quvchisi tushunadigan darajada soddaroq tushuntir: nima uchun shunday, qachon ishlatiladi, bitta hayotiy o'xshatish. 5–9 gap.",
  example: "Yozuv mavzusiga bitta YANGI misol tuz (yozuvdagilarni takrorlama) va uni qadamma-qadam yech (3–6 qadam). Oxirida o'quvchi o'zi yechishi uchun javobi bilan bitta qisqa mashq qo'sh: «Mashq: ...» va keyingi qatorda «Javob: ...».",
  check: "Yozuvdagi formula, ta'rif va hisoblarni tekshir. Xato yoki noaniqlik bo'lsa, har birini aniq ko'rsat va to'g'risini yoz. Hamma narsa to'g'ri bo'lsa, shuni ayt va yozuvga qo'shsa foydali bo'ladigan 1–2 muhim narsani (shart, istisno, tipik tuzoq) taklif qil.",
};

export async function noteHelp(b: any, json: J, left: number | null) {
  const mode = String(b.mode || "");
  if (!TASK[mode]) return json({ error: "bad_request" }, 400);
  const text = clip(b.text, 6000).trim();
  if (!text && !clip(b.title, 200).trim()) return json({ error: "empty", msg: "Yozuv bo'sh — avval biror narsa yozing." }, 400);
  const user = `Yozuv sarlavhasi: ${clip(b.title, 200) || "(yo'q)"}\nYozuv mazmuni (bloklar: [text] matn, [tex] formula, [graph] grafik ifodalari, [surf] 3D sirt, [table] jadval, [prob] masala):\n${text}\n\nVazifa: ${TASK[mode]}`;
  const r = await llmFetch({ body: JSON.stringify({ model: "openai/gpt-oss-120b", messages: [{ role: "system", content: SYS }, { role: "user", content: user }], temperature: 0.3, max_tokens: 4000, reasoning_effort: "medium", include_reasoning: false }) }, { timeoutMs: 55000 });
  if (!r.ok) return json({ error: "ai_unavailable", msg: "Mentor hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring." }, 503);
  const d = await r.json().catch(() => null);
  const t = String(d?.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "").replace(/^#{1,6}\s+/gm, "").trim();
  if (!t) return json({ error: "ai_unavailable", msg: "Mentor hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring." }, 503);
  return json({ text: t, left });
}
