import { randomBytes } from "node:crypto";
import { sign, safeEqual } from "./secret";

/**
 * Stateless human-verification challenges ("captcha").
 *
 * - `GET /api/auth/captcha` returns an SVG showing a small arithmetic
 *   problem, with every glyph randomly rotated/offset over noise, plus a
 *   signed token that encodes {id, answerHash, exp}.
 * - The submit endpoint calls verifyCaptcha(): the HMAC proves the token
 *   came from this server (no tampering), the hash proves the answer, the
 *   expiry bounds the window, and a single-use cache blocks replay.
 *
 * No third-party service, no tracking, works fully self-hosted.
 */

const CHALLENGE_TTL_MS = 5 * 60_000; // 5 minutes to solve

/** Single-use enforcement: ids already consumed. Swept periodically. */
const consumed = new Map<string, number>();
let lastSweep = Date.now();

function markConsumed(id: string) {
  const now = Date.now();
  if (now - lastSweep > 120_000) {
    lastSweep = now;
    for (const [k, t] of consumed) if (now - t > CHALLENGE_TTL_MS * 2) consumed.delete(k);
  }
  consumed.set(id, now);
}

function hashAnswer(answer: string): string {
  return sign(`captcha-answer:${answer}`);
}

export interface CaptchaChallenge {
  id: string;
  /** Signed token the client must send back unchanged. */
  token: string;
  /** SVG image showing the challenge (rendered by the client). */
  svg: string;
  expiresAt: number;
}

interface CaptchaPayload {
  id: string;
  h: string; // answer hash
  exp: number; // expiry ms
}

/** Verify a client answer against the signed token. */
export function verifyCaptcha(token: string, answer: string): boolean {
  try {
    if (typeof token !== "string" || token.length < 20 || token.length > 2048) return false;
    if (typeof answer !== "string" || answer.length === 0 || answer.length > 8) return false;

    const dot = token.indexOf(".");
    if (dot < 0) return false;
    const payloadB64 = token.slice(0, dot);
    const sig = token.slice(dot + 1);
    const expectedSig = sign(payloadB64);
    if (!safeEqual(sig, expectedSig)) return false; // tampered → reject

    const json = Buffer.from(payloadB64, "base64url").toString("utf8");
    const payload = JSON.parse(json) as CaptchaPayload;

    if (Date.now() > payload.exp) return false; // expired
    if (consumed.has(payload.id)) return false; // replayed
    markConsumed(payload.id);

    // normalize: trim, drop spaces/commas, lowercase "x"
    const cleaned = answer.trim().replace(/[\s,]/g, "").toLowerCase();
    return safeEqual(hashAnswer(cleaned), payload.h);
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Challenge generation                                                */
/* ------------------------------------------------------------------ */

const OPS = ["+", "−", "×"] as const;

function randInt(min: number, max: number): number {
  return min + (randomBytes(1)[0] % (max - min + 1));
}

function makeProblem(): { text: string; answer: string } {
  const op = OPS[randInt(0, OPS.length - 1)];
  let a: number, b: number, result: number;
  switch (op) {
    case "+": {
      a = randInt(2, 9);
      b = randInt(2, 9);
      result = a + b;
      break;
    }
    case "−": {
      a = randInt(5, 15);
      b = randInt(1, a - 1);
      result = a - b;
      break;
    }
    default: {
      a = randInt(2, 6);
      b = randInt(2, 6);
      result = a * b;
      break;
    }
  }
  return { text: `${a} ${op} ${b} =`, answer: String(result) };
}

/** Jittered SVG: each glyph rotated/shifted, noise dots + squiggle line. */
function renderSvg(problem: string): string {
  const chars = problem.split("");
  const glyphs = chars
    .map((ch, i) => {
      const x = 26 + i * 30;
      const y = 40 + randInt(-4, 4);
      const rot = randInt(-22, 22);
      const size = randInt(22, 28);
      const opacity = (70 + randInt(0, 30)) / 100;
      return (
        `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" ` +
        `font-family="Georgia, 'Times New Roman', serif" font-size="${size}" ` +
        `font-weight="700" fill="#1f2937" fill-opacity="${opacity}" ` +
        `text-anchor="middle">${esc(ch)}</text>`
      );
    })
    .join("");

  const dots = Array.from({ length: 90 }, () => {
    const cx = randInt(2, 238);
    const cy = randInt(2, 58);
    const r = randInt(1, 2);
    const o = randInt(8, 30) / 100;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#6b7280" fill-opacity="${o}"/>`;
  }).join("");

  const line = `M4 ${randInt(18, 50)} Q 60 ${randInt(8, 56)}, 120 ${randInt(18, 50)} T 236 ${randInt(14, 50)}`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="60" viewBox="0 0 240 60" role="img" aria-label="Human verification challenge">` +
    `<rect width="240" height="60" rx="10" fill="#f3f4f6"/>` +
    dots +
    `<path d="${line}" stroke="#9ca3af" stroke-opacity="0.45" stroke-width="1.5" fill="none"/>` +
    glyphs +
    `</svg>`
  );
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Create a fresh challenge. */
export function createCaptcha(): CaptchaChallenge {
  const { text, answer } = makeProblem();
  const id = randomBytes(12).toString("base64url");
  const exp = Date.now() + CHALLENGE_TTL_MS;
  const payload: CaptchaPayload = { id, h: hashAnswer(answer), exp };
  const token = `${Buffer.from(JSON.stringify(payload)).toString("base64url")}.${sign(
    Buffer.from(JSON.stringify(payload)).toString("base64url")
  )}`;
  return {
    id,
    token,
    svg: renderSvg(text),
    expiresAt: exp,
  };
}
