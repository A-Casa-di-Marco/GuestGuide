import { env } from "cloudflare:workers";
import { isLang, type Lang } from "../../../lib/i18n";
import { marcoSystemPrompt, MARCO_UI, NO_INFO } from "../../../lib/marco-kb";
import { isContentQuery, kbEntries, retrieve } from "../../../lib/marco-retrieval";
import { answer, guideFallback, isThanks, linksFromChunks } from "../../../lib/marco-answer.mjs";
import { linkFor } from "../../../lib/marco-sections.mjs";
import { categories, mapsUrlFor as foodMaps } from "../../../lib/legacy/mangiare-data.generated";
import { placeCategories } from "../../../lib/legacy/luoghi-data.generated";
import { getCachedReply, storeCachedReply } from "../../../lib/marco-cache";

export const dynamic = "force-dynamic";

// Modelli :free in ordine di preferenza (il primo è il default).
// Override con la env MARCO_MODEL (anche lista separata da virgole).
const DEFAULT_MODELS = [
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "nvidia/nemotron-3.5-lightning:free",
];
const BUDGET_MS = 10000;
const ATTEMPT_MS = 6000;

// Fallback su Cloudflare Workers AI (binding `AI`), indipendente dalla quota OpenRouter.
// I modelli vengono ritirati spesso: si prova la lista e si ricorda il primo che risponde.
// Solo modelli che rispondono subito: quelli "thinking" finiscono i token ragionando.
const DEFAULT_AI_MODELS = [
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/mistralai/mistral-small-3.1-24b-instruct",
  "@cf/ibm-granite/granite-4.0-h-micro",
];

// Dati della guida per le risposte certe (nessuna AI).
const GUIDE = { categories, placeCategories, mapsUrl: foodMaps };
const AI_ATTEMPT_MS = 8000;
let aiModelOk = "";

// Throttle leggero anti-abuso (per isolate, come il login host).
const attempts = new Map<string, { n: number; reset: number }>();
function throttled(ip: string): boolean {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || rec.reset < now) {
    attempts.set(ip, { n: 1, reset: now + 60_000 });
    return false;
  }
  rec.n++;
  return rec.n > 10;
}

type ChatMsg = { role: "user" | "assistant"; content: string };

function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function modelList(override?: string): string[] {
  const custom = (override || "").split(",").map((m) => m.trim()).filter(Boolean);
  return custom.length ? custom : DEFAULT_MODELS;
}

/** Toglie il ragionamento dei modelli "thinking" e il markdown, che la chat non mostra. */
function cleanReply(text: string): string {
  return text
    .replace(/<think>[\s\S]*?(<\/think>|$)/gi, "")
    .replace(/\*\*|__|^#+\s*/gm, "")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .trim();
}

/** Scarta risposte vuote o palesemente rotte (es. rifiuti dei modelli content-safety). */
function validReply(text: string): boolean {
  const s = text.trim();
  if (s.includes(NO_INFO)) return true;
  if (s.length < 12) return false;
  if (/user safety|content[- ]safety|\bmoderation\b/i.test(s)) return false;
  return true;
}

async function askModel(
  model: string,
  apiKey: string,
  origin: string,
  messages: { role: string; content: string }[],
  budgetLeft: number,
): Promise<{ ok: true; reply: string } | { ok: false; status: number; quota?: boolean }> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), Math.min(budgetLeft, ATTEMPT_MS));
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": origin,
        "X-Title": "A Casa di Marco - Marco Chat",
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 500,
        reasoning: { enabled: false },
        messages,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("marco-chat openrouter", res.status, model, detail.slice(0, 200));
      // 429 "per-day" = quota dell'account finita; altrimenti è occupato solo quel modello.
      return { ok: false, status: res.status, quota: res.status === 429 && /per-day|free-models/i.test(detail) };
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const reply = cleanReply(data.choices?.[0]?.message?.content || "");
    if (!validReply(reply)) {
      console.error("marco-chat risposta scartata", model, JSON.stringify(reply.slice(0, 120)));
      return { ok: false, status: 502 };
    }
    return { ok: true, reply };
  } catch (err) {
    console.error("marco-chat fetch failed", model, err instanceof Error ? err.message : err);
    return { ok: false, status: 502 };
  } finally {
    clearTimeout(timer);
  }
}

type AiBinding = { run: (model: string, input: unknown) => Promise<unknown> };

async function askWorkersAi(
  ai: AiBinding,
  model: string,
  messages: { role: string; content: string }[],
): Promise<string | null> {
  try {
    const run = ai.run(model, {
      messages,
      max_tokens: 400,
      temperature: 0.3,
    }) as Promise<{ response?: string; choices?: { message?: { content?: string } }[] }>;
    const out = await Promise.race([
      run,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`timeout ${AI_ATTEMPT_MS}ms`)), AI_ATTEMPT_MS),
      ),
    ]);
    // I modelli recenti rispondono nel formato OpenAI (choices), i vecchi in `response`.
    const reply = cleanReply(out?.response || out?.choices?.[0]?.message?.content || "");
    if (!validReply(reply)) {
      console.error("marco-chat workers-ai risposta scartata", model, JSON.stringify(reply.slice(0, 120)));
      return null;
    }
    return reply;
  } catch (err) {
    console.error("marco-chat workers-ai failed", model, err instanceof Error ? err.message : err);
    return null;
  }
}

const noStore = (extra?: Record<string, string>) => ({
  "Cache-Control": "no-store",
  ...extra,
});

export async function POST(request: Request) {
  let body: { message?: unknown; lang?: unknown; history?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: MARCO_UI.badRequest.it }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
  // Marco risponde sempre nella lingua scelta nel sito: le domande sono capite in tutte e 5.
  const lang: Lang = isLang(body.lang) ? body.lang : "it";
  const history = Array.isArray(body.history)
    ? (body.history as ChatMsg[])
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
    : [];

  if (!message) {
    return Response.json({ error: MARCO_UI.badRequest[lang] }, { status: 400 });
  }
  const thanks = isThanks(message);
  if (thanks || !isContentQuery(message)) {
    return Response.json({ reply: (thanks ? MARCO_UI.thanks : MARCO_UI.greeting)[lang], links: [] }, { headers: noStore() });
  }

  // 1) Risposta certa dalla guida: immediata, senza AI e senza limiti.
  const sure = answer(message, lang, GUIDE);
  const isLong = message.split(/\s+/).length > 22;
  if (sure && (!isLong || sure.ids.length > 1)) {
    return Response.json({ reply: sure.reply, links: sure.links }, { headers: noStore({ "X-Marco-Source": "guida" }) });
  }

  const whatsapp = linkFor("whatsapp", lang, message);
  // 3) Se l'AI non è disponibile: risposta certa, brano della guida, oppure WhatsApp.
  const withoutAi = (reason: string) => {
    const out = sure || guideFallback(kbEntries, message, lang);
    const links = out ? out.links.filter((l) => l.kind !== "whatsapp") : [];
    return Response.json(
      { reply: out ? out.reply : MARCO_UI.unknown[lang], links: [...links, whatsapp] },
      { headers: noStore({ "X-Marco-Source": out ? "guida-ricerca" : "whatsapp", "X-Marco-Reason": reason }) },
    );
  };

  const chunks = retrieve(message, lang);
  if (chunks.length === 0 && history.length === 0) return withoutAi("no-context");

  // 2) Domanda libera: AI con i soli brani pertinenti della guida.
  const fromAi = (reply: string, headers: Record<string, string>) =>
    reply.includes(NO_INFO)
      ? withoutAi("ai-no-info")
      : Response.json(
          { reply, links: [...linksFromChunks(chunks, lang), whatsapp] },
          { headers: noStore({ "X-Marco-Source": "ai", ...headers }) },
        );

  // La cache vale solo per domande a sé stanti: le altre dipendono dalla conversazione.
  const cacheable = !history.some((m) => m.role === "user");
  const cached = cacheable ? await getCachedReply(message, lang) : null;
  if (cached) return fromAi(cached, { "X-Marco-Cache": "hit" });

  const e = env as unknown as Record<string, string | undefined>;
  const ai = (env as unknown as { AI?: AiBinding }).AI;
  const apiKey = e.OPENROUTER_API_KEY || "";
  if (!apiKey && !ai) return withoutAi("no-ai");
  if (throttled(clientIp(request))) return withoutAi("throttled");

  const context = chunks.map((c) => `- ${c.text}`).join("\n");
  const messages = [
    { role: "system", content: marcoSystemPrompt(lang, context) },
    ...history,
    { role: "user", content: message },
  ];

  // Esito di ogni tentativo, visibile in X-Marco-Reason per capire i guasti (nessun dato riservato).
  const tried: string[] = [];
  const origin = new URL(request.url).origin;
  const deadline = Date.now() + BUDGET_MS;

  if (apiKey) {
    for (const model of modelList(e.MARCO_MODEL)) {
      const left = deadline - Date.now();
      if (left < 3000) break;
      const out = await askModel(model, apiKey, origin, messages, left);
      if (out.ok) {
        if (cacheable && !out.reply.includes(NO_INFO)) await storeCachedReply(message, lang, out.reply, model);
        return fromAi(out.reply, { "X-Marco-Cache": "miss", "X-Marco-Model": model });
      }
      tried.push(`${model}=${out.quota ? "quota" : out.status}`);
      if (out.quota) break;
    }
  }

  if (ai) {
    const override = (e.MARCO_AI_MODEL || "").trim();
    const candidates = override ? [override] : aiModelOk ? [aiModelOk] : DEFAULT_AI_MODELS;
    const aiDeadline = Date.now() + BUDGET_MS + 4000;
    for (const aiModel of candidates) {
      if (aiDeadline - Date.now() < 3000) break;
      const reply = await askWorkersAi(ai, aiModel, messages);
      if (reply) {
        aiModelOk = aiModel;
        if (cacheable && !reply.includes(NO_INFO)) await storeCachedReply(message, lang, reply, `workers-ai:${aiModel}`);
        return fromAi(reply, { "X-Marco-Cache": "miss-ai", "X-Marco-Model": `workers-ai:${aiModel}` });
      }
      tried.push(`${aiModel}=ko`);
      // Il modello che funzionava ha smesso: alla prossima domanda si riprova tutta la lista.
      if (aiModel === aiModelOk) aiModelOk = "";
    }
  }

  return withoutAi(`ai-failed ${tried.join(" ")}`);
}
