/**
 * Nikki's offline brain — a small AI that runs entirely inside the visitor's
 * browser via WebGPU (@mlc-ai/web-llm).
 *
 * WHY THIS EXISTS:
 * On static hosting (GitHub Pages) there is no server, so /api/chat cannot
 * answer. This module gives Nikki a keyless, automatic fallback: a
 * Japanese-tuned Gemma-2-2B model downloaded once from the Hugging Face CDN
 * (~1.1–1.7 GB depending on the GPU) and cached by the browser. After the
 * first download it loads in seconds and chat works offline, with zero setup.
 *
 * Transport priority in ai-chatbot.tsx:
 *   1. /api/chat (live app — best quality)
 *   2. saved Gemini key (optional visitor upgrade)
 *   3. THIS offline brain (automatic, keyless)
 *   4. compact setup card (only when even WebGPU is unavailable)
 *
 * ROBUSTNESS RULES (learned the hard way — do not regress):
 *  - web-llm DESTROYS its GPU pipeline when the WebGPU device is lost
 *    (driver hiccup, OOM, tab pressure). Every later call on that engine
 *    then fails instantly with EngineNotLoadedError. So any fatal
 *    generation error MUST throw the cached engine away (and best-effort
 *    unload it) — the next send builds a fresh engine on a fresh device.
 *    Weights stay in the browser cache, so the reload is quick and never
 *    re-downloads.
 *  - Some GPUs lack the `shader-f16` feature. The q4f16 model cannot run
 *    there; pick the q4f32 variant automatically by probing the adapter.
 *  - Gemma-2-2B has a 4k-token context window. A long chat plus the full
 *    system prompt overflows it (ContextWindowSizeExceededError), so the
 *    offline brain uses a compact prompt and trims history to a token budget.
 */

import type { ChatTurn } from "./gemini-chat";
import type { MLCEngine } from "@mlc-ai/web-llm";

/**
 * gemma-2-2b-jpn-it — Google's Gemma 2 2B specifically tuned for Japanese.
 * Both variants are 4k-context and marked low_resource_required in
 * web-llm's prebuilt list; q4f16 needs GPU shader-f16, q4f32 does not.
 */
const MODEL_F16 = "gemma-2-2b-jpn-it-q4f16_1-MLC";
const MODEL_F32 = "gemma-2-2b-jpn-it-q4f32_1-MLC";

export const OFFLINE_BRAIN_SIZE_MB = 1100;
export const OFFLINE_BRAIN_SIZE_MB_F32 = 1700;

export class WebGPUMissingError extends Error {
  constructor() {
    super("This browser cannot run the offline brain (WebGPU unavailable).");
    this.name = "WebGPUMissingError";
  }
}

export class BrainCancelledError extends Error {
  constructor() {
    super("Offline brain download cancelled.");
    this.name = "BrainCancelledError";
  }
}

/**
 * A download/load/generation failure that has been translated into a
 * plain-language, actionable message — never a raw web-llm/technical
 * stack string. The chat widget surfaces these verbatim.
 */
export class BrainDownloadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BrainDownloadError";
  }
}

/** Translate a web-llm engine load failure into something a visitor can act on. */
function classifyLoadError(err: unknown): Error {
  if (err instanceof BrainCancelledError || err instanceof WebGPUMissingError) return err;
  const raw = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  const m = raw.toLowerCase();
  if (/quota|storage.*full|exceeded|storagefull/.test(m)) {
    return new BrainDownloadError(
      "Your browser's storage is full, so the offline brain can't be saved. Free up some site data and send your message again — or paste a free Gemini key in the settings for instant answers."
    );
  }
  if (/device.*(lost|reset)|out of memory|oom|gpu|adapter|validation|pipeline|shader/.test(m)) {
    return new BrainDownloadError(
      "Your device's GPU couldn't load the offline brain. Close a few heavy tabs and send your message again — or paste a free Gemini key in the settings for instant answers."
    );
  }
  if (/fetch|network|timeout|timed out|failed|aborted|connection|socket|http|cors|cdn/.test(m)) {
    return new BrainDownloadError(
      "The offline brain couldn't finish downloading — a network hiccup or data limit interrupted it. Your progress is saved: send your message again to continue where it left off, or paste a free Gemini key in the settings for instant answers."
    );
  }
  return new BrainDownloadError(
    "The offline brain couldn't start on this device. Send your message again to retry, or paste a free Gemini key in the settings for instant answers."
  );
}

export interface BrainProgress {
  /** 0 – 1 */
  pct: number;
  /** Human-readable status line from web-llm (download / shader / warm-up). */
  label: string;
}

/* ------------------------------------------------------------------ */
/* WebGPU capability probe                                             */
/* ------------------------------------------------------------------ */

let cachedWebGPU: boolean | null = null;
/** Tri-state: true/false once an adapter was actually probed, null if unknown. */
let adapterSupportsF16: boolean | null = null;

/** The model variant the offline brain will load for this GPU (null = not probed yet). */
export function preferredBrainModel(): string | null {
  if (adapterSupportsF16 === false) return MODEL_F32;
  if (adapterSupportsF16 === true) return MODEL_F16;
  return null;
}

/** Rough download size in MB for the variant this GPU will get (null = not probed yet). */
export function offlineBrainSizeMB(): number | null {
  if (adapterSupportsF16 === false) return OFFLINE_BRAIN_SIZE_MB_F32;
  if (adapterSupportsF16 === true) return OFFLINE_BRAIN_SIZE_MB;
  return null;
}

/**
 * True when this browser can plausibly run the offline brain.
 *
 * Only a *definitive* "no WebGPU API" result is cached. A timed-out or
 * failed requestAdapter() probe returns false WITHOUT caching — GPUs can
 * be busy (sleep resume, driver reset) and a later send deserves a retry.
 */
export async function hasWebGPU(): Promise<boolean> {
  if (cachedWebGPU !== null) return cachedWebGPU;
  try {
    if (typeof navigator === "undefined" || !("gpu" in navigator) || !navigator.gpu) {
      cachedWebGPU = false; // definitive — this browser has no WebGPU at all
      return cachedWebGPU;
    }
    // Some environments leave requestAdapter() pending for a long time —
    // race it against a short timeout so the chat never hangs on probing.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const adapter = await Promise.race([
      navigator.gpu.requestAdapter(),
      new Promise<GPUAdapter | null>((resolve) => {
        timer = setTimeout(() => resolve(null), 4000);
      }),
    ]).finally(() => clearTimeout(timer));
    if (adapter) {
      cachedWebGPU = true;
      try {
        adapterSupportsF16 = typeof adapter.features?.has === "function" && adapter.features.has("shader-f16");
      } catch {
        adapterSupportsF16 = null;
      }
      return true;
    }
    return false; // probe inconclusive — do NOT cache
  } catch {
    return false; // probe inconclusive — do NOT cache
  }
}

/* ------------------------------------------------------------------ */
/* Engine lifecycle                                                    */
/* ------------------------------------------------------------------ */

let enginePromise: Promise<MLCEngine> | null = null;
/** The engine for the currently cached promise (for best-effort teardown). */
let engineInstance: MLCEngine | null = null;
let cancelled = false;
/** Increments on cancel/reset so superseded loads can't pollute fresh state. */
let loadSeq = 0;

function report(
  sink: ((p: BrainProgress) => void) | null | undefined,
  pct: number,
  label: string
) {
  try {
    sink?.({ pct, label });
  } catch {
    /* progress UI errors must never break the brain */
  }
}

function pickModelId(): string {
  // No probe info yet → assume the smaller q4f16 build; web-llm itself
  // enforces required features during reload and we fall back below.
  return adapterSupportsF16 === false ? MODEL_F32 : MODEL_F16;
}

/**
 * Lazily create (or reuse) the in-browser engine. The promise is cached so
 * the one-time download happens once; weights live in the browser's cache.
 */
async function getEngine(onProgress?: (p: BrainProgress) => void): Promise<MLCEngine> {
  if (cancelled) cancelled = false; // a new send means the visitor wants to try again
  if (!enginePromise) {
    const mySeq = ++loadSeq;
    enginePromise = (async () => {
      report(onProgress, 0, "Waking up the GPU…");
      const available = await hasWebGPU();
      if (!available) throw new WebGPUMissingError();

      report(onProgress, 0, "Loading the in-browser AI runtime…");
      const webllm = await import("@mlc-ai/web-llm");

      const engine = new webllm.MLCEngine({
        initProgressCallback: (r) => {
          if (loadSeq !== mySeq) return; // superseded — ignore stale callbacks
          const pct = Math.max(0, Math.min(1, r.progress ?? 0));
          if (cancelled) throw new BrainCancelledError();
          report(onProgress, pct, r.text || "Downloading Nikki's offline brain…");
        },
      });
      engineInstance = engine;

      // Pick the model variant this GPU can actually run, with an
      // automatic fallback: q4f16 needs shader-f16, q4f32 does not.
      const wanted = pickModelId();
      try {
        await engine.reload(wanted);
      } catch (err) {
        if (err instanceof Error && /ShaderF16|shader-f16/i.test(`${err.name} ${err.message}`) && wanted === MODEL_F16) {
          adapterSupportsF16 = false;
          report(onProgress, 0, "Switching to the GPU-friendly brain format…");
          await engine.reload(MODEL_F32);
        } else {
          throw err;
        }
      }

      if (loadSeq !== mySeq) {
        // A cancel/reset happened while loading — don't adopt this engine.
        void engine.unload().catch(() => {});
        throw new BrainCancelledError();
      }
      report(onProgress, 1, "Ready!");
      return engine;
    })()
      .catch((err) => {
        if (loadSeq === mySeq) {
          enginePromise = null;
          engineInstance = null;
        }
        if (err instanceof BrainCancelledError || err instanceof WebGPUMissingError) throw err;
        throw classifyLoadError(err);
      });
  }
  return enginePromise;
}

/**
 * Throw the cached engine away and release its GPU memory (best effort).
 * This is the recovery path after a fatal generation error: the next send
 * builds a fresh engine + fresh GPU device, reloading weights from cache.
 */
export function resetOfflineBrain(): void {
  ++loadSeq;
  const engine = engineInstance;
  engineInstance = null;
  enginePromise = null;
  if (engine) {
    void engine.unload().catch(() => {});
  }
}

/** Give up on the current download/load and forget the engine. */
export function cancelOfflineBrain(): void {
  cancelled = true;
  resetOfflineBrain();
}

/* ------------------------------------------------------------------ */
/* Conversation shaping for a 4k-context 2B model                      */
/* ------------------------------------------------------------------ */

/**
 * Compact system prompt for the offline brain. The full NIKKI_SYSTEM_PROMPT
 * (~500 tokens) plus chat history crowds gemma's 4k window and slows a 2B
 * model; this says the same thing in ~90 tokens.
 */
const NIKKI_OFFLINE_PROMPT = `You are Nikki (にっき), a cheerful AI tutor for Japanese and Japan who lives in "Nihongo with Nikki".
Answer in the same language the user writes in. You know Japanese (kana, kanji, grammar, JLPT N5–N1, keigo) and Japanese culture, food, history, travel and daily life.
Teach words with kanji/kana plus romaji. Be friendly like a senpai: concise, short paragraphs or bullets, and end with a small encouraging line or follow-up question when natural.`;

/** Per-message cap for the offline brain (chars). Japanese tokenizes ~1 token/char. */
const OFFLINE_MSG_CHARS = 1200;
/** Token budget for prompt (system + history) leaving room for the reply. */
const PROMPT_TOKEN_BUDGET = 2700;

function estimateTokens(text: string): number {
  // Gemma's tokenizer: English ~4 chars/token, Japanese ~1–1.5 chars/token.
  // chars/3 is a safe middle ground; add a small per-message overhead.
  return Math.ceil(text.length / 3) + 8;
}

/**
 * Shape the conversation for a 4k-context 2B model:
 * compact system prompt, most recent turns only, every message capped,
 * and a total token budget so generation always has room.
 * The newest user message is always kept.
 */
export function buildOfflineTurns(turns: ChatTurn[]): { system: string; turns: ChatTurn[] } {
  const capped = turns.map((t) => ({
    ...t,
    content: (t.content || "Please continue.").toString().slice(0, OFFLINE_MSG_CHARS),
  }));
  const kept: ChatTurn[] = [];
  let tokens = estimateTokens(NIKKI_OFFLINE_PROMPT);
  for (let i = capped.length - 1; i >= 0; i--) {
    const t = capped[i];
    const cost = estimateTokens(t.content);
    if (kept.length > 0 && tokens + cost > PROMPT_TOKEN_BUDGET) break;
    kept.unshift(t);
    tokens += cost;
  }
  return { system: NIKKI_OFFLINE_PROMPT, turns: kept };
}

/* ------------------------------------------------------------------ */
/* Generation                                                          */
/* ------------------------------------------------------------------ */

export interface OfflineChatOptions {
  onProgress?: (p: BrainProgress) => void;
  onDelta?: (fullTextSoFar: string) => void;
  signal?: AbortSignal;
  /** Max seconds for generation after the model is ready. */
  generationTimeoutMs?: number;
}

type FailureKind = "abort" | "context" | "gpu" | "unknown";

/** Classify a generation failure so we can pick recovery + message. */
function classifyGenerationError(err: unknown): FailureKind {
  const raw = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  const m = raw.toLowerCase();
  if (/abort|cancel|interrupt/.test(m)) return "abort";
  if (/context window|prompt tokens exceed|context_window|too long/.test(m)) return "context";
  if (
    /device.*(lost|reset)|enginenotloaded|modelnotloaded|out of memory|oom|\bgpu\b|vulkan|dxgi|adreno|adapter|shader|validation|uncaptured|driver|webgpu/.test(
      m
    )
  ) {
    return "gpu";
  }
  return "unknown";
}

/** Strip any leaked template tokens / role markers small models sometimes emit. */
function cleanReply(text: string): string {
  return text
    .replace(/<\|?(start_of_turn|end_of_turn|eos|endofturn|turn)\|?>/gi, "")
    .replace(/^(model|assistant|nikki)\s*:\s*/i, "")
    .trim();
}

async function generateOnce(
  engine: MLCEngine,
  turns: ChatTurn[],
  onDelta?: (fullTextSoFar: string) => void,
  signal?: AbortSignal,
  generationTimeoutMs = 240_000
): Promise<string> {
  const messages = [
    { role: "system" as const, content: NIKKI_OFFLINE_PROMPT },
    ...turns.map((t) => ({
      role: t.role as "user" | "assistant",
      content: t.content,
    })),
  ];

  // Keep replies snappy on a 2B model, and never exceed the room left in
  // the 4k window after the trimmed prompt.
  const promptTokens =
    estimateTokens(NIKKI_OFFLINE_PROMPT) + turns.reduce((sum, t) => sum + estimateTokens(t.content), 0);
  const room = Math.max(128, 4096 - promptTokens - 64);
  const lastUser = [...turns].reverse().find((t) => t.role === "user");
  const wantsList = /list|ideas|examples|suggest/i.test(lastUser?.content ?? "");
  const maxTokens = Math.min(wantsList ? 800 : 640, room);

  const timer = setTimeout(() => void engine.interruptGenerate(), generationTimeoutMs);
  const onAbort = () => void engine.interruptGenerate();
  signal?.addEventListener("abort", onAbort, { once: true });

  try {
    const stream = await engine.chat.completions.create({
      messages,
      temperature: 0.7,
      top_p: 0.9,
      max_tokens: maxTokens,
      stream: true,
    });

    let text = "";
    for await (const chunk of stream) {
      const delta = chunk.choices?.[0]?.delta?.content ?? "";
      if (delta) {
        text += delta;
        onDelta?.(text);
      }
    }

    const cleaned = cleanReply(text);
    if (!cleaned) throw new Error("The offline brain returned an empty reply — please try again.");
    return cleaned;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}

/**
 * Ask the in-browser brain. Text-only (no vision) — image questions are
 * routed to the Gemini/server transports by the widget first.
 *
 * Fatal generation failures (GPU device lost etc.) destroy the engine and
 * automatically retry once on a freshly built one — web-llm cannot recover
 * a lost device in place, but weights are cached so the rebuild is quick.
 */
export async function offlineBrainChat(
  turns: ChatTurn[],
  systemPrompt: string, // accepted for API compatibility; the brain uses its compact prompt
  options: OfflineChatOptions = {}
): Promise<string> {
  const { onProgress, onDelta, signal, generationTimeoutMs = 240_000 } = options;
  const { turns: shaped } = buildOfflineTurns(turns);

  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  const MAX_ATTEMPTS = 2;
  let lastFailure: { kind: FailureKind; err: unknown } | null = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    let engine: MLCEngine;
    try {
      engine = await getEngine(onProgress);
    } catch (err) {
      // Load failures are already human-translated; pass them through.
      throw err;
    }

    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

    try {
      return await generateOnce(engine, shaped, onDelta, signal, generationTimeoutMs);
    } catch (err) {
      if (err instanceof Error && /empty reply/.test(err.message)) {
        // Engine is healthy — surface immediately; the widget's Try again
        // button re-runs with the (already loaded) model.
        throw err;
      }
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

      const kind = classifyGenerationError(err);
      if (kind === "abort") throw err;
      lastFailure = { kind, err };

      if (attempt < MAX_ATTEMPTS) {
        if (kind === "context") {
          throw new BrainDownloadError(
            "This conversation got too long for Nikki's offline brain (it remembers about 4,000 tokens). Tap the eraser icon above to clear the chat and ask again — or paste a free Gemini key in the AI settings for long conversations."
          );
        }
        // gpu / unknown: the engine cannot be trusted anymore — rebuild it
        // from cache on a fresh GPU device, then retry automatically.
        report(onProgress, 0, "Nikki is re-loading her brain — a few seconds…");
        resetOfflineBrain();
        continue;
      }
    }
  }

  // Both attempts failed — translate for the visitor.
  const kind = lastFailure?.kind ?? "unknown";
  if (kind === "context") {
    throw new BrainDownloadError(
      "This conversation got too long for Nikki's offline brain (it remembers about 4,000 tokens). Tap the eraser icon above to clear the chat and ask again — or paste a free Gemini key in the AI settings for long conversations."
    );
  }
  if (kind === "gpu") {
    throw new BrainDownloadError(
      "Nikki's offline brain hit a GPU problem twice in a row. Your device may be low on memory right now — close a few heavy tabs and try again shortly, or paste a free Gemini key in the AI settings for instant answers. (Your downloaded brain is safe — nothing needs to re-download.)"
    );
  }
  throw new BrainDownloadError(
    "Nikki's offline brain couldn't finish that reply. Send your message again — or paste a free Gemini key in the AI settings for instant answers."
  );
}
