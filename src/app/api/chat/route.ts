import ZAI from "z-ai-web-dev-sdk";
import { NIKKI_SYSTEM_PROMPT } from "@/lib/nikki-prompt";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { secureJson } from "@/lib/server/security-headers";
import { sameOrigin } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/chat — talk to Nikki (AI tutor).
 *
 * Hardening layered here:
 *  1. CSRF origin guard — cross-site POSTs are rejected
 *  2. sliding-window rate limit: 30 requests / minute / IP (shared lib)
 *  3. raw body size cap BEFORE parsing (no memory-blowup attacks)
 *  4. history is clamped to the last 20 turns, roles are forced to
 *     "user"/"assistant" (a client can never inject a "system" message)
 *  5. per-message text capped at 8,000 chars
 *  6. images must be data: URLs of a real image type — the magic bytes
 *     are sniffed, not just the MIME string — max 4 per turn, ≤5MB each
 *  7. every response carries the full security-header set (CSP, nosniff,
 *     frame-deny, HSTS, …) via secureJson()
 */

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
const MAX_BODY_CHARS = 12 * 1024 * 1024; // hard cap on the raw JSON body
const MAX_TEXT_CHARS = 8000;
const RATE_LIMIT = 30;
const WINDOW_MS = 60_000;

// The gateway picks a default vision model when `model` is omitted.
// JSON.stringify drops `undefined` values, so the wire payload is unchanged;
// the cast only satisfies the SDK's stricter TypeScript signature.
const VISION_MODEL = undefined as unknown as string;

function errorJson(status: number, message: string) {
  return secureJson({ error: message }, { status });
}

/** Real image check: data URL prefix AND matching magic bytes. */
function isValidImageDataUrl(url: unknown): url is string {
  if (typeof url !== "string") return false;
  if (!url.startsWith("data:image/") || url.length > MAX_IMAGE_CHARS) return false;
  const m = /^data:image\/(png|jpeg|jpg|gif|webp);base64,([A-Za-z0-9+/=]+)$/.exec(url);
  if (!m) return false;
  try {
    const head = Buffer.from(m[2].slice(0, 24), "base64"); // first ~18 bytes
    const ascii = (from: number, to: number) => head.subarray(from, to).toString("latin1");
    switch (m[1]) {
      case "png":
        return head.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
      case "jpeg":
      case "jpg":
        return head.length >= 2 && head[0] === 0xff && head[1] === 0xd8;
      case "gif":
        return ascii(0, 3) === "GIF";
      case "webp":
        return ascii(0, 4) === "RIFF" && head.length >= 12 && ascii(8, 12) === "WEBP";
      default:
        return false;
    }
  } catch {
    return false;
  }
}

/** Keep only well-formed turns; never trust the client's role field. */
function sanitizeHistory(raw: unknown[]): IncomingMessage[] {
  const out: IncomingMessage[] = [];
  for (const item of raw.slice(-MAX_HISTORY)) {
    if (item == null || typeof item !== "object") continue;
    const m = item as { role?: unknown; content?: unknown; images?: unknown };
    const role = m.role === "assistant" ? "assistant" : "user"; // force — no "system"
    const text = typeof m.content === "string" ? m.content.slice(0, MAX_TEXT_CHARS) : "";
    const images =
      role === "user" && Array.isArray(m.images)
        ? m.images.filter(isValidImageDataUrl).slice(0, MAX_IMAGES)
        : undefined;
    out.push({ role, content: text, ...(images && images.length > 0 ? { images } : {}) });
  }
  return out;
}

function buildSdkMessages(history: IncomingMessage[]): SdkMessage[] {
  const messages: SdkMessage[] = [{ role: "assistant", content: SYSTEM_PROMPT }];
  const latestIndex = history.length - 1;

  for (let i = 0; i < history.length; i++) {
    const m = history[i];
    if (i === latestIndex && m.images && m.images.length > 0) {
      messages.push({
        role: "user",
        content: [
          { type: "text", text: m.content || "Please look at this image." },
          ...m.images.map((url) => ({ type: "image_url" as const, image_url: { url } })),
        ],
      });
      continue;
    }
    messages.push({ role: m.role, content: m.content || "…" });
  }

  return messages;
}

async function askZai(sdkMessages: SdkMessage[], hasImages: boolean): Promise<string> {
  const zai = await ZAI.create();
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
    return completion.choices?.[0]?.message?.content ?? "";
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
    return completion.choices?.[0]?.message?.content ?? "";
  }
}

export async function POST(req: Request) {
  // ---- 1. CSRF guard ----
  if (!sameOrigin(req)) return errorJson(403, "Request origin not allowed.");

  // ---- 2. rate limit (sliding window, per IP) ----
  const rl = rateLimit(`chat:${clientIp(req)}`, RATE_LIMIT, WINDOW_MS);
  if (!rl.allowed) {
    return errorJson(
      429,
      "Whoa, that is a lot of questions! Please wait a minute and try again."
    );
  }

  try {
    // ---- 3. body size cap BEFORE parsing (memory-safety) ----
    let body: unknown;
    try {
      const text = await req.text();
      if (text.length > MAX_BODY_CHARS) {
        return errorJson(413, "That message is too large to send.");
      }
      body = JSON.parse(text);
    } catch {
      return errorJson(400, "Invalid request body.");
    }

    const rawMessages = Array.isArray((body as { messages?: unknown })?.messages)
      ? ((body as { messages: unknown[] }).messages)
      : [];
    if (rawMessages.length === 0) {
      return errorJson(400, "messages are required");
    }

    const history = sanitizeHistory(rawMessages);
    if (history.length === 0) {
      return errorJson(400, "messages are required");
    }

    const sdkMessages = buildSdkMessages(history);
    const hasImages = sdkMessages.some(
      (m) => Array.isArray(m.content) && m.content.some((c) => c.type === "image_url")
    );

    const reply = await askZai(sdkMessages, hasImages);

    if (!reply || !reply.trim()) {
      return errorJson(502, "Nikki could not think of an answer just now — please try again.");
    }

    return secureJson({ reply });
  } catch (error) {
    console.error("[/api/chat] error:", error instanceof Error ? error.message : error);
    return errorJson(500, "Something went wrong. Please try again.");
  }
}
