// Drop AI uchun model zanjiri: avval Groq modellari, oxirida zaxira sifatida Gemini.
// Groq bepul tarifida limit har bir model uchun alohida (14-dekabr 2026 dan: kuniga 100 so'rov),
// shuning uchun bir model 429 qaytarsa, keyingisiga o'tamiz. 429 olgan model bir muddat
// chetlab o'tiladi, toki har so'rov behuda kutmasin.
// Gemini bepul tarifi tez-tez 429/503 qaytaradi, shuning uchun u faqat oxirgi chora
// va qisqa kutish vaqti bilan chaqiriladi.

const GROQ = Deno.env.get("GROQ_API_KEY") ?? "";
const GEMINI = Deno.env.get("GEMINI_API_KEY") ?? "";
const GEMINI_MODELS = (Deno.env.get("GEMINI_MODELS") ?? "gemini-3.1-flash-lite,gemini-3.5-flash-lite")
  .split(",").map((s) => s.trim()).filter(Boolean);

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";

export type Route = { name: string; url: string; key: string; model: string; gemini: boolean };

const cool = new Map<string, number>();
const cooling = (name: string) => (cool.get(name) ?? 0) > Date.now();

/** Model limitga urilsa yoki band bo'lsa, uni bir muddat chetlab o'tamiz. */
export function note(route: Route, status: number, retryAfter: string | null) {
  if (status !== 429 && status !== 503) return;
  const sec = Number(retryAfter) || (status === 429 ? 120 : 30);
  cool.set(route.name, Date.now() + Math.min(Math.max(sec, 10), 3600) * 1000);
  console.warn("[llm] cooling", route.name, status, sec);
}

/** Groq modellari berilgan tartibda, so'ng (kalit bo'lsa) Gemini. Limitdagilar oxiriga suriladi. */
export function routes(groqModels: string[]): Route[] {
  const all: Route[] = [
    ...(GROQ ? groqModels.map((model) => ({ name: "groq:" + model, url: GROQ_URL, key: GROQ, model, gemini: false })) : []),
    ...(GEMINI ? GEMINI_MODELS.map((model) => ({ name: "gemini:" + model, url: GEMINI_URL, key: GEMINI, model, gemini: true })) : []),
  ];
  return [...all.filter((r) => !cooling(r.name)), ...all.filter((r) => cooling(r.name))];
}

/** Har provayderga mos so'rov tanasi. */
export function body(route: Route, base: { messages: unknown[]; max: number; temp?: number; json?: boolean; stream?: boolean }) {
  const b: Record<string, unknown> = { model: route.model, messages: base.messages };
  if (base.temp !== undefined) b.temperature = base.temp;
  if (base.json) b.response_format = { type: "json_object" };
  if (base.stream) b.stream = true;
  if (route.gemini) {
    // Gemini 3 modellari o'ylash tokenlarini ham max_tokens ichida sanaydi — zaxira qo'shamiz.
    b.max_tokens = base.max + 1024;
    b.reasoning_effort = "low";
  } else {
    b.max_completion_tokens = base.max;
    Object.assign(b, route.model.startsWith("qwen")
      ? { reasoning_effort: "none", reasoning_format: "hidden" }
      : route.model.startsWith("openai/") ? { include_reasoning: false, reasoning_effort: "low" } : {});
  }
  return b;
}

/** So'rov yuboradi; muvaffaqiyatsiz bo'lsa null qaytaradi va sababini yozib qo'yadi. */
export async function call(route: Route, payload: Record<string, unknown>, timeoutMs: number): Promise<Response | null> {
  try {
    const r = await fetch(route.url, {
      method: "POST", signal: AbortSignal.timeout(route.gemini ? Math.min(timeoutMs, 25000) : timeoutMs),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${route.key}` },
      body: JSON.stringify(payload),
    });
    if (r.ok && r.body) return r;
    note(route, r.status, r.headers.get("retry-after"));
    console.error("[llm]", route.name, r.status, (await r.text().catch(() => "")).slice(0, 200));
  } catch (e) {
    console.error("[llm]", route.name, String(e).slice(0, 160));
  }
  return null;
}

/** Har bir modelga bitta qisqa so'rov: kalitlar va limitlarni tekshirish uchun. */
export async function check(groqModels: string[]) {
  const out: Record<string, string> = {};
  for (const route of routes(groqModels)) {
    const t = Date.now();
    try {
      const r = await fetch(route.url, {
        method: "POST", signal: AbortSignal.timeout(25000),
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${route.key}` },
        body: JSON.stringify(body(route, { max: 20, messages: [{ role: "user", content: "Reply with: ok" }] })),
      });
      const txt = await r.text();
      let reply = "";
      try { reply = String(JSON.parse(txt)?.choices?.[0]?.message?.content ?? "").trim().slice(0, 20); } catch { /* */ }
      out[route.name] = r.ok ? `ok ${Date.now() - t}ms "${reply}"` : `${r.status} ${txt.slice(0, 160)}`;
    } catch (e) {
      out[route.name] = "error " + String(e).slice(0, 120);
    }
  }
  if (!GEMINI) out.gemini = "GEMINI_API_KEY topilmadi";
  return out;
}
