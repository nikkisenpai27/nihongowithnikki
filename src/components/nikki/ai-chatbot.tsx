"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircleHeart,
  X,
  ImagePlus,
  Send,
  Eraser,
  AlertCircle,
  Settings2,
  KeyRound,
  ExternalLink,
  RotateCcw,
  BrainCircuit,
  Cpu,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/asset";
import { NikkiAvatar } from "./nikki-avatar";
import { NIKKI_SYSTEM_PROMPT } from "@/lib/nikki-prompt";
import {
  geminiChat,
  getGeminiKey,
  setGeminiKey,
  clearGeminiKey,
  SetupNeededError,
} from "@/lib/gemini-chat";
import {
  offlineBrainChat,
  hasWebGPU,
  cancelOfflineBrain,
  offlineBrainSizeMB,
  type BrainProgress,
} from "@/lib/offline-brain";

/** Human-readable one-time download size for the variant this GPU will get. */
function brainSizeLabel(): string {
  const mb = offlineBrainSizeMB();
  return mb ? `${Math.round(mb / 100) / 10} GB` : "1–2 GB";
}

/** Debug/diagnostic flag: `?nikki-brain=1` forces the offline brain transport,
 * skipping the server and any saved key. Lets visitors (and tests) exercise
 * the in-browser model directly, e.g. to check WebGPU on a specific device. */
function forceOfflineBrain(): boolean {
  try {
    return new URLSearchParams(window.location.search).get("nikki-brain") === "1";
  } catch {
    return false;
  }
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  images?: string[];
}

const SUGGESTIONS = [
  "What is the difference between a shrine and a temple?",
  "Teach me 3 phrases for ordering ramen in Japanese",
  "Which JLPT level should I start with?",
  "Tell me about Tanabata, the star festival",
];

const MAX_IMAGES = 4;
const TIMEOUT_MS = 90_000;

/** True when the visitor asked their browser to minimize data usage —
 * never auto-download a ~1.1 GB model behind their back. */
function dataSaverOn(): boolean {
  try {
    const c = (navigator as { connection?: { saveData?: boolean } }).connection;
    return Boolean(c?.saveData);
  } catch {
    return false;
  }
}
const TIMEOUT_MSG =
  "That took too long and the connection timed out — please check your internet and try again.";

const VISION_OFFLINE_MSG =
  "My offline brain can read but it can't see photos — analyzing images needs the live app preview or a free Gemini key (tap the gear icon above). Text questions work right here, though — ask away!";

/** Downscale + compress a picked image so uploads stay small and fast. */
async function fileToDataUrl(file: File): Promise<string | null> {
  try {
    const bitmap = await createImageBitmap(file);
    const max = 1024;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    return canvas.toDataURL("image/jpeg", 0.85);
  } catch {
    return null;
  }
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 py-1" aria-label="Nikki is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 animate-bounce rounded-full bg-primary/70"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pendingImages, setPendingImages] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [canRetry, setCanRetry] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [savedKey, setSavedKey] = useState<string | null>(null);
  const [keyDraft, setKeyDraft] = useState("");
  /** Offline-brain download/load progress (null = not downloading). */
  const [brain, setBrain] = useState<BrainProgress | null>(null);
  /** WebGPU capability, probed once on mount (null = still probing). */
  const [gpuOk, setGpuOk] = useState<boolean | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lastHistoryRef = useRef<ChatMessage[] | null>(null);
  /** Invalidates superseded exchanges (cancel button, clear chat). */
  const activeRunRef = useRef(0);

  // Load any saved fallback key once, after mount (SSR / prerender safe).
  useEffect(() => {
    setSavedKey(getGeminiKey());
    void hasWebGPU().then(setGpuOk);
  }, []);

  // Auto-scroll to the newest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, sending, open, error, needsSetup, brain]);

  // Escape closes the chat panel.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /**
   * The transport: try the built-in server brain first (/api/chat), then the
   * visitor's saved Gemini key, and finally the keyless offline brain that
   * runs in the browser itself (WebGPU). Only when even WebGPU is missing
   * does the compact setup card appear — chat should never dead-end.
   */
  const deliver = useCallback(
    async (history: ChatMessage[], isCurrent: () => boolean, onDelta?: (t: string) => void): Promise<string> => {
      const controller = new AbortController();
      let timer: number | undefined = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

      try {
        const debugOffline = forceOfflineBrain();
        let staticHosting = false;
        let serverUnreachable = false;
        let serverError: string | null = null;

        if (debugOffline) {
          // Diagnostics: go straight to the in-browser brain.
          staticHosting = true;
        }

        if (!debugOffline) {
          try {
            // Send images only for the newest message — older base64 images
            // would needlessly bloat every request.
            const res = await fetch(assetUrl("/api/chat"), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              signal: controller.signal,
              body: JSON.stringify({
                messages: history.map((m, i) => ({
                  role: m.role,
                  content: m.content,
                  images: i === history.length - 1 ? m.images : undefined,
                })),
              }),
            });
            const text = await res.text();
            let data: { reply?: string; error?: string } | null = null;
            try {
              data = JSON.parse(text) as { reply?: string; error?: string };
            } catch {
              data = null; // HTML page or empty body — never trust it blindly
            }
            if (data?.reply) return data.reply;
            if (res.status === 404 || res.status === 405 || !data) {
              staticHosting = true; // e.g. GitHub Pages serves an HTML 404
            } else {
              serverError = data.error || `The AI server hiccuped (HTTP ${res.status}).`;
            }
          } catch (err) {
            if (controller.signal.aborted) throw new Error(TIMEOUT_MSG);
            serverUnreachable = true;
            serverError = serverError ?? "Could not reach the AI server.";
          }
        }

        window.clearTimeout(timer);
        timer = undefined;

        const noServer = staticHosting || serverUnreachable;
        const hasImages = history.some((m) => (m.images?.length ?? 0) > 0);

        // Optional upgrade: the visitor's own Gemini key.
        if (!debugOffline && getGeminiKey()) {
          try {
            return await geminiChat(history, controller.signal);
          } catch (err) {
            if (controller.signal.aborted) throw new Error(TIMEOUT_MSG);
            // On the live app surface the key error directly; on static
            // hosting keep going — the offline brain can still answer.
            if (!noServer) throw err;
            serverError = err instanceof Error ? err.message : serverError;
          }
        }

        if (noServer && hasImages) {
          // The offline brain is text-only: route photo questions honestly.
          throw new Error(VISION_OFFLINE_MSG);
        }

        // The controller's signal lets a superseded run interrupt its
        // in-browser generation immediately instead of queueing behind it.
        if (noServer && (debugOffline || !dataSaverOn()) && (await hasWebGPU())) {
          try {
            return await offlineBrainChat(history, NIKKI_SYSTEM_PROMPT, {
              onProgress: (p) => {
                if (isCurrent()) setBrain(p);
              },
              onDelta,
              signal: controller.signal,
            });
          } finally {
            if (isCurrent()) setBrain(null);
          }
        }

        if (noServer) throw new SetupNeededError();
        throw new Error(serverError || "Nikki could not reply right now. Please try again.");
      } finally {
        if (timer !== undefined) window.clearTimeout(timer);
      }
    },
    []
  );

  const runExchange = useCallback(
    async (history: ChatMessage[]) => {
      const myRun = ++activeRunRef.current;
      const isCurrent = () => activeRunRef.current === myRun;

      setSending(true);
      setError(null);
      setNeedsSetup(false);
      setCanRetry(false);
      lastHistoryRef.current = history;
      try {
        const reply = await deliver(history, isCurrent, (partial) => {
          if (!isCurrent()) return;
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last && last.role === "assistant") {
              next[next.length - 1] = { ...last, content: partial };
            } else {
              next.push({ role: "assistant", content: partial });
            }
            return next;
          });
        });
        if (!isCurrent()) return;
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last && last.role === "assistant" && last.content === reply) return prev;
          if (last && last.role === "assistant") {
            next[next.length - 1] = { ...last, content: reply };
          } else {
            next.push({ role: "assistant", content: reply });
          }
          return next;
        });
        lastHistoryRef.current = null;
      } catch (err) {
        if (!isCurrent()) return;
        // An interrupted stream can leave an empty assistant bubble behind —
        // remove it so the error card and a retry start clean.
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === "assistant" && !last.content.trim()) return prev.slice(0, -1);
          return prev;
        });
        if (err instanceof SetupNeededError) {
          setNeedsSetup(true);
        } else {
          setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
          setCanRetry(true);
        }
      } finally {
        if (isCurrent()) {
          setSending(false);
          setBrain(null);
          textareaRef.current?.focus();
        }
      }
    },
    [deliver]
  );

  const send = useCallback(async () => {
    const text = input.trim();
    const images = pendingImages;
    if ((!text && images.length === 0) || sending) return;

    const outgoing: ChatMessage = {
      role: "user",
      content: text || "Please look at this image.",
      images: images.length ? images : undefined,
    };
    const history = [...messages, outgoing];

    setMessages(history);
    setInput("");
    setPendingImages([]);
    await runExchange(history);
  }, [input, pendingImages, messages, sending, runExchange]);

  const retry = useCallback(async () => {
    const history = lastHistoryRef.current;
    if (!history || sending) return;
    setError(null);
    setCanRetry(false);
    await runExchange(history);
  }, [sending, runExchange]);

  const pickImages = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      setError(null);
      const room = MAX_IMAGES - pendingImages.length;
      const picked = Array.from(files).slice(0, Math.max(0, room));
      const urls: string[] = [];
      for (const file of picked) {
        if (!file.type.startsWith("image/")) continue;
        const url = await fileToDataUrl(file);
        if (url) urls.push(url);
      }
      if (urls.length > 0) setPendingImages((prev) => [...prev, ...urls].slice(0, MAX_IMAGES));
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [pendingImages]
  );

  const saveKey = useCallback(() => {
    const key = keyDraft.trim();
    if (!key) return;
    setGeminiKey(key);
    setSavedKey(key);
    setKeyDraft("");
    setNeedsSetup(false);
    setError(null);
    // If a message was waiting for a brain, chat right away.
    const pending = lastHistoryRef.current;
    if (pending) void runExchange(pending);
  }, [keyDraft, runExchange]);

  const removeKey = useCallback(() => {
    clearGeminiKey();
    setSavedKey(null);
    setKeyDraft("");
  }, []);

  /** Cancel an in-flight offline-brain download and invalidate the run. */
  const cancelDownload = useCallback(() => {
    activeRunRef.current += 1;
    cancelOfflineBrain();
    setSending(false);
    setBrain(null);
    setError("Offline brain download cancelled — send a message any time to try again.");
    setCanRetry(false);
    lastHistoryRef.current = null;
  }, []);

  function clearChat() {
    activeRunRef.current += 1;
    setMessages([]);
    setPendingImages([]);
    setError(null);
    setNeedsSetup(false);
    setCanRetry(false);
    setBrain(null);
    setSending(false);
    lastHistoryRef.current = null;
  }

  const keyInput = (
    <input
      value={keyDraft}
      onChange={(e) => setKeyDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          saveKey();
        }
      }}
      placeholder="Paste Gemini API key (AIza…)"
      className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs outline-none focus:border-primary"
      aria-label="Gemini API key"
      autoComplete="off"
      spellCheck={false}
    />
  );

  const keyLink = (
    <a
      href="https://aistudio.google.com/apikey"
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
    >
      Get a free key at aistudio.google.com <ExternalLink className="h-3 w-3" />
    </a>
  );

  return (
    <div className="fixed bottom-[9.5rem] right-3 z-50 flex flex-col items-end gap-3 sm:right-4 lg:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex h-[min(calc(100dvh-14.5rem),560px)] w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            aria-label="Ask Nikki AI chat"
          >
            {/* Header */}
            <header className="flex items-center gap-2.5 border-b border-border bg-gradient-to-r from-primary/15 via-card to-coral/10 px-3.5 py-3">
              <NikkiAvatar size={36} />
              <div className="min-w-0 flex-1 leading-tight">
                <div className="truncate text-sm font-bold">Ask Nikki AI</div>
                <div className="jp truncate text-[10px] text-muted-foreground">
                  日本語・文化の何でも質問してね
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={() => setSettingsOpen((s) => !s)}
                aria-label="AI connection settings"
                title="AI connection settings"
                aria-expanded={settingsOpen}
              >
                <Settings2 className={cn("h-4 w-4", settingsOpen && "text-primary")} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={clearChat}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <Eraser className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                title="Close chat"
              >
                <X className="h-4 w-4" />
              </Button>
            </header>

            {/* Connection settings */}
            {settingsOpen && (
              <div className="space-y-2 border-b border-border bg-muted/40 px-3.5 py-3 text-xs">
                <div className="flex items-center gap-1.5 font-bold">
                  <KeyRound className="h-3.5 w-3.5 text-primary" /> AI connection
                </div>
                <p className="leading-relaxed text-muted-foreground">
                  Nikki uses three brains, best first: the built-in server on the live app, then
                  your optional free Google Gemini key, then her keyless offline brain that runs in
                  this browser (WebGPU, ~{brainSizeLabel()} one-time download sized for your GPU).
                  A key simply upgrades quality — chat works without one.
                </p>
                <div className="flex gap-1.5">
                  {keyInput}
                  <Button size="sm" className="h-7 shrink-0" onClick={saveKey} disabled={!keyDraft.trim()}>
                    Save
                  </Button>
                  {savedKey && (
                    <Button size="sm" variant="outline" className="h-7 shrink-0" onClick={removeKey}>
                      Remove
                    </Button>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className={savedKey ? "font-medium text-emerald-600" : "text-muted-foreground"}>
                    {savedKey ? "Gemini key saved — quality upgrade ready." : "No key saved — offline brain still available."}
                  </span>
                  {keyLink}
                </div>
              </div>
            )}

            {/* Messages */}
            <div
              ref={scrollRef}
              className="scroll-pretty flex-1 space-y-3 overflow-y-auto px-3.5 py-3"
              role="log"
              aria-live="polite"
            >
              {messages.length === 0 && !needsSetup && (
                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-2">
                    <NikkiAvatar size={30} />
                    <div className="rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-sm leading-relaxed">
                      こんにちは！ I&apos;m Nikki, your Japan &amp; Japanese AI senpai. Ask me anything —
                      language, culture, travel… or upload a photo (a menu, a sign, your kanji
                      practice) and I&apos;ll take a look! がんばろう！
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 pl-1">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setInput(s);
                          textareaRef.current?.focus();
                        }}
                        className="rounded-xl border border-border bg-background/60 px-3 py-2 text-left text-xs text-foreground/85 transition-colors hover:border-primary/50 hover:bg-accent/60 hover:text-accent-foreground"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Rare fallback: no server, no WebGPU, no key */}
              {needsSetup && (
                <div
                  className="space-y-2 rounded-2xl border border-primary/30 bg-primary/5 p-3 text-xs"
                  role="alert"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <BrainCircuit className="h-4 w-4 text-primary" /> One small step to chat here
                  </div>
                  <p className="leading-relaxed text-muted-foreground">
                    This static build has no AI server. Nikki&apos;s offline brain can run right in
                    your browser — a one-time ~{brainSizeLabel()} download sized for your GPU, cached
                    afterwards —
                    {gpuOk === false
                      ? " but this browser doesn't support WebGPU, so that route is unavailable."
                      : " or she can answer instantly with a free Google Gemini key below."}
                  </p>
                  {gpuOk === true && (
                    <p className="leading-relaxed text-muted-foreground">
                      Your browser can run the offline brain — send a message again (with Data
                      Saver off) to start the one-time download.
                    </p>
                  )}
                  <div className="flex gap-1.5">
                    {keyInput}
                    <Button
                      size="sm"
                      className="h-7 shrink-0"
                      onClick={saveKey}
                      disabled={!keyDraft.trim()}
                    >
                      Save &amp; chat
                    </Button>
                  </div>
                  <div>{keyLink}</div>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn("flex items-start gap-2", m.role === "user" && "flex-row-reverse")}
                >
                  {m.role === "assistant" && <NikkiAvatar size={30} />}
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                      m.role === "user"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm bg-muted"
                    )}
                  >
                    {m.images && m.images.length > 0 && (
                      <div className="mb-1.5 flex flex-wrap gap-1.5">
                        {m.images.map((src, j) => (
                          <img
                            key={j}
                            src={src}
                            alt={`Uploaded attachment ${j + 1}`}
                            className="h-20 w-20 rounded-lg border border-black/10 object-cover"
                          />
                        ))}
                      </div>
                    )}
                    {m.content}
                  </div>
                </div>
              ))}

              {sending && !brain && (
                <div className="flex items-start gap-2">
                  <NikkiAvatar size={30} />
                  <div className="rounded-2xl rounded-bl-sm bg-muted px-3 py-2">
                    <TypingDots />
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 text-destructive" role="alert">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="flex-1 space-y-1.5 rounded-xl bg-destructive/10 px-3 py-2 text-xs leading-relaxed">
                    <p>{error}</p>
                    {canRetry && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7"
                        onClick={() => void retry()}
                        disabled={sending}
                      >
                        <RotateCcw className="mr-1 h-3 w-3" /> Try again
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Offline brain download banner */}
            {brain && (
              <div className="border-t border-border bg-primary/5 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold">Downloading Nikki&apos;s offline brain…</span>
                      <span className="shrink-0 tabular-nums font-bold text-primary">
                        {Math.round(brain.pct * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-primary/15">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(2, Math.round(brain.pct * 100))}%`,
                          background: "linear-gradient(90deg, var(--sakura), var(--coral))",
                        }}
                      />
                    </div>
                    <p className="mt-1 truncate text-[10px] text-muted-foreground">
                      {brain.label} · one-time ~{brainSizeLabel()}, cached by your browser afterwards
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 shrink-0"
                    onClick={cancelDownload}
                    aria-label="Cancel offline brain download"
                  >
                    <LoaderCircle className="mr-1 h-3 w-3 animate-spin" /> Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Pending image previews */}
            {pendingImages.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-border px-3.5 py-2">
                {pendingImages.map((src, i) => (
                  <div key={i} className="relative">
                    <img
                      src={src}
                      alt={`Attachment ${i + 1} preview`}
                      className="h-14 w-14 rounded-lg border border-border object-cover"
                    />
                    <button
                      onClick={() => setPendingImages((prev) => prev.filter((_, j) => j !== i))}
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white shadow"
                      aria-label={`Remove attachment ${i + 1}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Input row */}
            <div className="flex items-end gap-1.5 border-t border-border bg-background/40 p-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => void pickImages(e.target.files)}
                aria-hidden
                tabIndex={-1}
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 shrink-0 text-muted-foreground hover:text-primary"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload an image"
                title="Upload an image"
                disabled={sending || pendingImages.length >= MAX_IMAGES}
              >
                <ImagePlus className="h-5 w-5" />
              </Button>
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send();
                  }
                }}
                placeholder="Ask about Japan or Japanese…"
                rows={1}
                className="max-h-24 min-h-[38px] flex-1 resize-none"
                aria-label="Chat message"
              />
              <Button
                size="icon"
                className="h-9 w-9 shrink-0 rounded-full"
                onClick={() => void send()}
                disabled={sending || (!input.trim() && pendingImages.length === 0)}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating launcher */}
      <motion.button
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl ring-2 ring-white/40"
        style={{ background: "linear-gradient(135deg, var(--sakura) 0%, var(--coral) 100%)" }}
        aria-label={open ? "Close Nikki AI chat" : "Ask Nikki AI — open chat"}
        aria-expanded={open}
      >
        {!open && (
          <span
            className="absolute inset-0 animate-ping rounded-full opacity-25"
            style={{ background: "var(--sakura)" }}
            aria-hidden
          />
        )}
        {open ? <X className="relative h-6 w-6" /> : <MessageCircleHeart className="relative h-6 w-6" />}
        {!open && (
          <span className="jp absolute -right-1 -top-1 hidden rounded-full bg-warm-yellow px-1.5 py-0.5 text-[9px] font-bold text-foreground shadow sm:block">
            AI
          </span>
        )}
      </motion.button>
    </div>
  );
}
