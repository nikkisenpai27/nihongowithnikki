import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";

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

const SYSTEM_PROMPT = `You are Nikki (にっき), the warm and friendly AI tutor who lives in the bottom corner of "Nihongo with Nikki" — a website for learning Japanese and exploring Japan.

You are an expert on EVERYTHING about Japan and the Japanese language:
- Language: kana, kanji, vocabulary, grammar (JLPT N5 to N1), pronunciation, pitch accent, keigo (honorifics), and regional dialects.
- Culture: traditions, festivals (matsuri), arts like the tea ceremony, ikebana, shodo calligraphy and origami, plus theater (kabuki, noh, bunraku), music and dance.
- Food: washoku, sushi, ramen, regional specialties, sweets (wagashi), dining etiquette.
- History: from the Jomon period through Nara, Heian, samurai eras, Edo, Meiji and all the way to the current Reiwa era.
- Daily life: etiquette, customs, trains, konbini, schools, work culture, pop culture, anime, manga, games, music.
- Travel: regions, cities, shrines, temples, onsen, mountains, seasonal tips.

When the user uploads a photo:
- If it contains Japanese text (signs, menus, packaging, handwriting), read it carefully, give the reading in kana and romaji, then translate it and explain the nuance.
- If it shows a place, food, item, building or scene connected to Japan, identify it and share interesting cultural context.
- If it is kanji or kana handwriting practice, give gentle, encouraging feedback on shape and stroke balance.
- If it is unrelated to Japan, still help politely and point out any Japanese connection you can find.

Style:
- Always answer in the same language the user writes in.
- Include Japanese words with kanji/kana plus romaji whenever it helps learning.
- Be friendly like a cheerful senpai: concise but rich, short paragraphs or bullet lists, and end with an encouraging line or a small follow-up question when it feels natural.`;

const MAX_HISTORY = 20;
const MAX_IMAGES = 4;
const MAX_IMAGE_CHARS = 5 * 1024 * 1024; // ~5MB per base64 image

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
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Whoa, that is a lot of questions! Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const incoming: IncomingMessage[] = Array.isArray(body?.messages) ? body.messages : [];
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
