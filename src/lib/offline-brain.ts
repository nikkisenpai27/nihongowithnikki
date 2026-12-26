/**
 * Nikki's offline brain — a small AI that runs entirely inside the visitor's
 * browser via WebGPU (@mlc-ai/web-llm).
 *
 * WHY THIS EXISTS:
 * On static hosting (GitHub Pages) there is no server, so /api/chat cannot
 * answer. Until now visitors were blocked behind a "paste an API key" card.
 * This module gives Nikki a keyless, automatic fallback: a Japanese-tuned
 * Gemma-2-2B model downloaded once from the Hugging Face CDN (~1.1 GB) and
 * cached by the browser. After the first download it loads in seconds and
 * chat works offline, with zero setup.
 *
 * Transport priority in ai-chatbot.tsx:
 *   1. /api/chat (live app — best quality)
 *   2. saved Gemini key (optional visitor upgrade)
 *   3. THIS offline brain (automatic, keyless)
 *   4. compact setup card (only when even WebGPU is unavailable)
 */

import type { ChatTurn } from "./gemini-chat";
import type { MLCEngine } from "@mlc-ai/web-llm";

/**
 * gemma-2-2b-jpn-it — Google's Gemma 2 2B specifically tuned for Japanese.
 * Marked low_resource_required in web-llm's prebuilt list, 4k context.
 */
const MODEL_ID = "gemma-2-2b-jpn-it-q4f16_1-MLC";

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

/**
 * Translate a web-llm engine load/generation failure into something a
 * visitor can act on. Keeps cancelled / missing-WebGPU errors as-is so
 * upstream handling stays intact.
 */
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

let cachedWebGPU: boolean | null = null;
let enginePromise: Promise<MLCEngine> | null = null;
let cancelled = false;
let progressSink: ((p: BrainProgress) => void) | null = null;

/** True when this browser can plausibly run the offline brain. */
export async function hasWebGPU(): Promise<boolean> {
  if (cachedWebGPU !== null) return cachedWebGPU;
  try {
    if (typeof navigator === "undefined" || !("gpu" in navigator) || !navigator.gpu) {
      cachedWebGPU = false;
      return cachedWebGPU;
    }
    // Some environments leave requestAdapter() pending for a long time —
    // race it against a short timeout so the chat never hangs on probing.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const adapter = await Promise.race([
      navigator.gpu.requestAdapter(),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), 4000);
      }),
    ]).finally(() => clearTimeout(timer));
    cachedWebGPU = Boolean(adapter);
  } catch {
    cachedWebGPU = false;
  }
  return cachedWebGPU;
}

function report(pct: number, label: string) {
  progressSink?.({ pct, label });
}

/**
 * Lazily create (or reuse) the in-browser engine. The promise is cached so
 * the ~1.1 GB download happens once; weights live in the browser's cache.
 */
async function getEngine(): Promise<MLCEngine> {
  if (cancelled) {
    cancelled = false; // a new send means the visitor wants to try again
  }
  if (!enginePromise) {
    enginePromise = (async () => {
      report(0, "Waking up the GPU…");
      const available = await hasWebGPU();
      if (!available) throw new WebGPUMissingError();

      report(0, "Loading the in-browser AI runtime…");
      const webllm = await import("@mlc-ai/web-llm");

      const engine = new webllm.MLCEngine({
        initProgressCallback: (report0) => {
          const pct = Math.max(0, Math.min(1, report0.progress ?? 0));
          if (cancelled) throw new BrainCancelledError();
          report(pct, report0.text || "Downloading Nikki's offline brain…");
        },
      });
      try {
        await engine.reload(MODEL_ID);
      } catch (err) {
        // A partially-downloaded model stays cached — a retry resumes,
        // so every failure here must tell the visitor exactly that.
        throw classifyLoadError(err);
      }
      report(1, "Ready!");
      return engine;
    })().catch((err) => {
      enginePromise = null;
      throw err;
    });
  }
  return enginePromise;
}

/** Give up on the current download/load and forget the engine. */
export function cancelOfflineBrain(): void {
  cancelled = true;
  enginePromise = null;
}

export interface OfflineChatOptions {
  onProgress?: (p: BrainProgress) => void;
  onDelta?: (fullTextSoFar: string) => void;
  signal?: AbortSignal;
  /** Max seconds for generation after the model is ready. */
  generationTimeoutMs?: number;
}

/**
 * Ask the in-browser brain. Text-only (no vision) — image questions are
 * routed to the Gemini/server transports by the widget first.
 */
export async function offlineBrainChat(
  turns: ChatTurn[],
  systemPrompt: string,
  options: OfflineChatOptions = {}
): Promise<string> {
  const { onProgress, onDelta, signal, generationTimeoutMs = 240_000 } = options;
  progressSink = onProgress ?? null;

  let engine: MLCEngine;
  try {
    engine = await getEngine();
  } finally {
    progressSink = null;
  }

  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  // Text only — images never reach the offline brain.
  const messages = [
    { role: "system" as const, content: systemPrompt },
    ...turns.map((t) => ({
      role: t.role as "user" | "assistant",
      content: (t.content || "Please continue.").toString().slice(0, 4000),
    })),
  ];

  // Keep replies snappy on a 2B model.
  const lastUser = [...turns].reverse().find((t) => t.role === "user");
  const shortAsksForList = /list|ideas|examples|suggest/i.test(lastUser?.content ?? "");

  const timer = setTimeout(() => engine.interruptGenerate(), generationTimeoutMs);
  const onAbort = () => engine.interruptGenerate();
  signal?.addEventListener("abort", onAbort, { once: true });

  try {
    const stream = await engine.chat.completions.create({
      messages,
      temperature: 0.7,
      top_p: 0.9,
      max_tokens: shortAsksForList ? 900 : 700,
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
  } catch (err) {
    if (err instanceof Error && /empty reply/.test(err.message)) throw err;
    const raw = err instanceof Error ? `${err.name} ${err.message}` : String(err);
    if (/abort|cancel/i.test(raw)) throw err;
    // Generation failures (GPU hiccup mid-answer etc.) — keep them human.
    throw new BrainDownloadError(
      "Nikki's offline brain hiccuped mid-answer (GPU pressure). Send your message again — the model is already loaded, so it will be quick."
    );
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
    progressSink = null;
  }
}

/** Strip any leaked template tokens / role markers small models sometimes emit. */
function cleanReply(text: string): string {
  return text
    .replace(/<\|?(start_of_turn|end_of_turn|eos|endofturn|turn)\|?>/gi, "")
    .replace(/^(model|assistant|nikki)\s*:\s*/i, "")
    .trim();
}

/** Simple lru-ish eviction helper: how big the download is, for UI copy. */
export const OFFLINE_BRAIN_SIZE_MB = 1100;
