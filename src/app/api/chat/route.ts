import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";
import { NIKKI_SYSTEM_PROMPT } from "@/lib/nikki-prompt";

export const runtime = "nodejs";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
  images?: string[];
}

type SdkContent =
  | { type: "text"; text: string }
  | { type: "image_url"; image_url: { url: string } };

interface SdkMessage {
  role: "user" | "assistant";
  content: string | SdkContent[];
}

const SYSTEM_PROMPT = NIKKI_SYSTEM_PROMPT;

const MAX_HISTORY = 20;
const MAX_IMAGES = 4;
const MAX_IMAGE_CHARS = 5 * 1024 * 1024; // ~5MB per base64 image

// The gateway picks a default vision model when `model` is omitted.
// JSON.stringify drops `undefined` values, so the wire payload is unchanged;
// the cast only satisfies the SDK's stricter TypeScript signature.
const VISION_MODEL = undefined as unknown as string;

// Lightweight in-memory rate limiter: 30 requests / minute / IP.
const RATE_LIMIT = 30;
const WINDOW_MS = 60_000;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

function validDataUrl(url: unknown): url is string {
  return typeof url === "string" && url.startsWith("data:image/") && url.length < MAX_IMAGE_CHARS;
}

function buildSdkMessages(history: IncomingMessage[]): SdkMessage[] {
  const messages: SdkMessage[] = [{ role: "assistant", content: SYSTEM_PROMPT }];
  const latestIndex = history.length - 1;

  for (let i = 0; i < history.length; i++) {
    const m = history[i];
    const text = (m.content ?? "").toString().slice(0, 8000);

    if (i === latestIndex && Array.isArray(m.images)) {
      const imgs = m.images.filter(validDataUrl).slice(0, MAX_IMAGES);
      if (imgs.length > 0) {
        messages.push({
          role: "user",
          content: [
            { type: "text", text: text || "Please look at this image." },
            ...imgs.map((url) => ({ type: "image_url" as const, image_url: { url } })),
          ],
        });
        continue;
      }
    }
    messages.push({ role: m.role, content: text || "…" });
  }

  return messages;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Whoa, that is a lot of questions! Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    const incoming: IncomingMessage[] = Array.isArray((body as { messages?: unknown })?.messages)
      ? ((body as { messages: IncomingMessage[] }).messages)
      : [];
    if (incoming.length === 0) {
      return NextResponse.json({ error: "messages are required" }, { status: 400 });
    }

    // Only keep the recent conversation so payloads stay small.
    const history = incoming.slice(-MAX_HISTORY);
    const sdkMessages = buildSdkMessages(history);

    const zai = await ZAI.create();
    const hasImages = sdkMessages.some(
      (m) => Array.isArray(m.content) && m.content.some((c) => c.type === "image_url")
    );

    let reply = "";
    try {
      const completion = hasImages
        ? await zai.chat.completions.createVision({
            model: VISION_MODEL,
            messages: sdkMessages as never,
            thinking: { type: "disabled" },
          })
        : await zai.chat.completions.create({
            messages: sdkMessages as never,
            thinking: { type: "disabled" },
          });
      reply = completion.choices?.[0]?.message?.content ?? "";
    } catch {
      // One automatic retry — the AI endpoint occasionally hiccups.
      const completion = hasImages
        ? await zai.chat.completions.createVision({
            model: VISION_MODEL,
            messages: sdkMessages as never,
            thinking: { type: "disabled" },
          })
        : await zai.chat.completions.create({
            messages: sdkMessages as never,
            thinking: { type: "disabled" },
          });
      reply = completion.choices?.[0]?.message?.content ?? "";
    }

    if (!reply || !reply.trim()) {
      return NextResponse.json(
        { error: "Nikki could not think of an answer just now — please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[/api/chat] error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
