import { secureJson } from "./security-headers";

/**
 * Input validation + safe JSON responses.
 *
 * Every auth/submit route funnels through here so no raw user input ever
 * reaches Prisma without a shape/length/charset check first.
 */

/* ---------------- responses (all carry the security header set) ---------------- */

export function jsonOk(data: Record<string, unknown>, init?: ResponseInit) {
  return secureJson({ ok: true, ...data }, init);
}

export function jsonError(status: number, code: string, message: string, extra?: Record<string, unknown>) {
  return secureJson(
    { ok: false, error: code, message, ...extra },
    { status }
  );
}

/* ---------------- field validators ---------------- */

export type Valid<T> = { ok: true; value: T } | { ok: false; reason: string };

const USERNAME_RE = /^[a-zA-Z0-9_.-]{3,24}$/;

/** Usernames: 3–24 chars, letters/digits/_ . - (no spaces, no control chars). */
export function vUsername(raw: unknown): Valid<string> {
  if (typeof raw !== "string") return { ok: false, reason: "Username is required" };
  const value = raw.trim();
  if (!USERNAME_RE.test(value)) {
    return {
      ok: false,
      reason: "Username must be 3–24 characters: letters, numbers, dot, dash or underscore",
    };
  }
  return { ok: true, value: value.toLowerCase() };
}

export function vPassword(raw: unknown): Valid<string> {
  if (typeof raw !== "string" || raw.length < 6) {
    return { ok: false, reason: "Password must be at least 6 characters" };
  }
  if (raw.length > 128) return { ok: false, reason: "Password is too long" };
  // reject control characters (defense against log-injection style tricks)
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001F\u007F]/.test(raw)) {
    return { ok: false, reason: "Password contains invalid characters" };
  }
  return { ok: true, value: raw };
}

/** Display name: trimmed, sane length, control chars stripped. */
export function vName(raw: unknown): Valid<string> {
  if (raw == null || raw === "") return { ok: true, value: "" };
  if (typeof raw !== "string") return { ok: false, reason: "Invalid name" };
  // eslint-disable-next-line no-control-regex
  const value = raw.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 40);
  if (value.length === 0) return { ok: true, value: "" };
  return { ok: true, value };
}

export function vCaptchaFields(body: Record<string, unknown>): { token: string; answer: string } | null {
  const token = body.captchaToken;
  const answer = body.captchaAnswer;
  if (typeof token !== "string" || typeof answer !== "string") return null;
  return { token, answer };
}

/** Parse + clamp a JSON body; rejects bodies larger than maxBytes. */
export async function readJson(req: Request, maxBytes = 64 * 1024): Promise<Record<string, unknown> | null> {
  try {
    const text = await req.text();
    if (text.length > maxBytes) return null;
    const parsed = JSON.parse(text);
    if (parsed == null || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

/* ---------------- CSRF / origin guard ---------------- */

/**
 * Defense-in-depth CSRF check for state-changing endpoints.
 *
 * Browsers always attach an Origin header to cross-site POSTs, so a
 * forged form or fetch from another site can never pass this guard.
 * Same-site requests keep Origin on POST too — it then simply matches
 * the Host. Non-browser clients (curl, health checks) send no Origin at
 * all and fall through to the rate limits + validation that follow.
 *
 * `x-forwarded-host` is honored (first hop) so this also works behind a
 * reverse proxy that rewrites the Host header.
 */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // no Origin header → not a browser CSRF attempt
  try {
    const o = new URL(origin);
    const forwarded = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const target = forwarded || req.headers.get("host") || "";
    if (!target) return false;
    return o.host === target; // includes port on both sides
  } catch {
    return false; // malformed Origin → reject
  }
}
