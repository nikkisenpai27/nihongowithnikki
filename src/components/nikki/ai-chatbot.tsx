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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/asset";
import { NikkiAvatar } from "./nikki-avatar";
import {
  geminiChat,
  getGeminiKey,
  setGeminiKey,
  clearGeminiKey,
  SetupNeededError,
} from "@/lib/gemini-chat";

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
const TIMEOUT_MSG =
  "That took too long and the connection timed out — please check your internet and try again.";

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

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lastHistoryRef = useRef<ChatMessage[] | null>(null);

  // Load any saved fallback key once, after mount (SSR / prerender safe).
  useEffect(() => {
    setSavedKey(getGeminiKey());
  }, []);

  // Auto-scroll to the newest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, sending, open, error, needsSetup]);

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
   * The transport: try the built-in server brain first (/api/chat).
   * If it is unreachable (static hosting like GitHub Pages returns an HTML
   * 404 page instead of JSON), fall back to the visitor's saved Gemini key.
   */
  const deliver = useCallback(async (history: ChatMessage[]): Promise<string> => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      let staticHosting = false;
      let serverError: string | null = null;

      try {
        // Send images only for the newest message — older base64 images would
        // needlessly bloat every request.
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
          staticHosting = true;
        } else {
          serverError = data.error || `The AI server hiccuped (HTTP ${res.status}).`;
        }
      } catch (err) {
        if (controller.signal.aborted) throw new Error(TIMEOUT_MSG);
        serverError = "Could not reach the AI server.";
      }

      if (getGeminiKey()) {
        try {
          return await geminiChat(history, controller.signal);
        } catch (err) {
          if (controller.signal.aborted) throw new Error(TIMEOUT_MSG);
          throw err;
        }
      }

      if (staticHosting) throw new SetupNeededError();
      throw new Error(serverError || "Nikki could not reply right now. Please try again.");
    } finally {
      window.clearTimeout(timer);
    }
  }, []);

  const runExchange = useCallback(
    async (history: ChatMessage[]) => {
      setSending(true);
      setError(null);
      setNeedsSetup(false);
      setCanRetry(false);
      lastHistoryRef.current = history;
      try {
        const reply = await deliver(history);
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        lastHistoryRef.current = null;
      } catch (err) {
        if (err instanceof SetupNeededError) {
          setNeedsSetup(true);
        } else {
          setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
          setCanRetry(true);
        }
      } finally {
        setSending(false);
        textareaRef.current?.focus();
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

  function clearChat() {
    setMessages([]);
    setPendingImages([]);
    setError(null);
    setNeedsSetup(false);
    setCanRetry(false);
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
    <div className="fixed bottom-[4.75rem] right-3 z-50 flex flex-col items-end gap-3 sm:right-4 lg:bottom-6 lg:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex h-[min(72vh,560px)] w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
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
                  On the live app Nikki chats through the built-in server — no setup needed. On a
                  static build (like GitHub Pages) you can connect a free Google Gemini key
                  instead. It is stored only in this browser and used only to talk to Google.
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
                    {savedKey ? "Gemini key saved — fallback ready." : "No key saved."}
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

              {/* Static-hosting setup card */}
              {needsSetup && (
                <div
                  className="space-y-2 rounded-2xl border border-primary/30 bg-primary/5 p-3 text-xs"
                  role="alert"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <BrainCircuit className="h-4 w-4 text-primary" /> Nikki is missing her server
                    brain here
                  </div>
                  <p className="leading-relaxed text-muted-foreground">
                    This looks like a static build (for example GitHub Pages), so the built-in AI
                    server behind <span className="jp">/api/chat</span> isn&apos;t available. Open
                    the live app preview for instant chat — or paste a free Google Gemini API key
                    below and Nikki will chat with you right here.
                  </p>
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

              {sending && (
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
