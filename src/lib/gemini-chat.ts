/**
 * Client-side Gemini fallback for Nikki AI.
 *
 * WHY THIS EXISTS:
 * The GitHub Pages deployment of this site is a static export — there is no
 * server, so /api/chat (which uses z-ai-web-dev-sdk) physically cannot run
 * there and returns GitHub's 404 HTML page. To keep Nikki alive on static
 * hosting, the chat widget can call Google's Gemini API directly from the
 * browser using a key the visitor pastes in once. The key is stored only in
 * that visitor's localStorage and is sent only to Google.
 *
 * On the live app (sandbox preview / any Next.js server) the built-in
 * /api/chat transport answers first and this file is never touched unless
 * the server hiccups AND a key is available.
 */

import { NIKKI_SYSTEM_PROMPT } from "./nikki-prompt";

const KEY_STORAGE = "nikki-gemini-key";
const MODEL_STORAGE = "nikki-gemini-model";

/** Preferred models in order. gemini-2.5-flash is fast + free-tier friendly. */
const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash"] as const;

export class MissingKeyError extends Error {
  constructor() {
    super("No Gemini key saved in this browser.");
    this.name = "MissingKeyError";
  }
}

/** The requested Gemini model does not exist for this key — try the next one. */
export class ModelMissError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ModelMissError";
  }
}

export class SetupNeededError extends Error {
  constructor() {
    super("Static hosting detected and no AI key saved.");
    this.name = "SetupNeededError";
  }
}

export function getGeminiKey(): string | null {
  try {
    return localStorage.getItem(KEY_STORAGE)?.trim() || null;
  } catch {
    return null;
  }
}

export function setGeminiKey(key: string): void {
  try {
    localStorage.setItem(KEY_STORAGE, key.trim());
    localStorage.removeItem(MODEL_STORAGE);
  } catch {
    /* private mode etc. — chat simply stays server-only */
  }
}

export function clearGeminiKey(): void {
  try {
    localStorage.removeItem(KEY_STORAGE);
    localStorage.removeItem(MODEL_STORAGE);
  } catch {
    /* ignore */
  }
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
  images?: string[];
}

interface GeminiPart {
  text?: string;
  inlineData?: { mimeType: string; data: string };
}

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: GeminiPart[] };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
  error?: { code?: number; message?: string; status?: string };
}

/** Convert a data URL into Gemini's inlineData shape. */
function dataUrlToInline(url: string): GeminiPart | null {
  const match = /^data:(image\/[a-z+]+);base64,(.+)$/i.exec(url);
  if (!match) return null;
  return { inlineData: { mimeType: match[1], data: match[2] } };
}

/** Only the newest message keeps its images — keeps payloads small. */
function trimHistory(turns: ChatTurn[]): ChatTurn[] {
  const last = turns.length - 1;
  return turns.map((t, i) => ({
    role: t.role,
    content: t.content,
    images: i === last ? t.images : undefined,
  }));
}

function classify(status: number, message: string): string {
  if (/api key not valid|api_key_invalid/i.test(message)) {
    return "That Gemini API key doesn't look valid. Open the gear icon and double-check it.";
  }
  if (status === 401 || status === 403) {
    return "Google rejected this API key. Make sure you copied the whole key and that the Generative Language API is enabled for it.";
  }
  if (status === 429) {
    return "Gemini's free limit is reached right now — wait a minute and try again, or use the live app.";
  }
  return "Gemini could not reply just now — please try again.";
}

function isModelMiss(status: number, message: string): boolean {
  return (
    status === 404 ||
    (/model/i.test(message) && /not found|not supported|invalid model/i.test(message))
  );
}

async function callModel(
  key: string,
  model: string,
  turns: ChatTurn[],
  signal: AbortSignal
): Promise<string> {
  const contents = turns.map((t) => {
    const parts: GeminiPart[] = [];
    for (const img of t.images ?? []) {
      const inline = dataUrlToInline(img);
      if (inline) parts.push(inline);
    }
    parts.push({ text: t.content || "Please look at this image." });
    return { role: t.role === "assistant" ? "model" : "user", parts };
  });

  const generationConfig: Record<string, unknown> = {
    temperature: 0.75,
    maxOutputTokens: 1200,
  };
  // 2.5 models think by default — switch thinking off for snappy replies.
  if (model.startsWith("gemini-2.5")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: NIKKI_SYSTEM_PROMPT }] },
        contents,
        generationConfig,
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
          { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
          { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
          { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
        ],
      }),
    }
  );

  const data = (await res.json().catch(() => null)) as GeminiResponse | null;

  if (!res.ok || data?.error) {
    const message = data?.error?.message ?? `HTTP ${res.status}`;
    if (isModelMiss(res.status, message)) {
      throw new ModelMissError(`Model ${model} is not available for this key.`);
    }
    throw new Error(classify(res.status, message));
  }

  const text = (data?.candidates?.[0]?.content?.parts ?? [])
    .map((p) => p?.text ?? "")
    .join("")
    .trim();

  if (!text) {
    const reason = data?.promptFeedback?.blockReason ?? data?.candidates?.[0]?.finishReason;
    throw new Error(
      reason && reason !== "STOP"
        ? "Gemini declined to answer that one — try rephrasing the question."
        : "Gemini returned an empty reply — please try again."
    );
  }
  return text;
}

/**
 * Ask Gemini via the visitor's saved key.
 * Tries the preferred model first, remembers the one that works, and
 * automatically falls back to the other model on "not found".
 */
export async function geminiChat(turns: ChatTurn[], signal: AbortSignal): Promise<string> {
  const key = getGeminiKey();
  if (!key) throw new MissingKeyError();

  let saved: string | null = null;
  try {
    saved = localStorage.getItem(MODEL_STORAGE);
  } catch {
    /* ignore */
  }
  const order = saved && (MODELS as readonly string[]).includes(saved)
    ? [saved, ...MODELS.filter((m) => m !== saved)]
    : [...MODELS];

  let lastError: unknown = null;
  for (const model of order) {
    try {
      const reply = await callModel(key, model, trimHistory(turns), signal);
      try {
        localStorage.setItem(MODEL_STORAGE, model);
      } catch {
        /* ignore */
      }
      return reply;
    } catch (err) {
      lastError = err;
      // A missing model is worth retrying with the next one; anything else stops.
      if (!(err instanceof ModelMissError)) throw err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Gemini could not reply just now.");
}
