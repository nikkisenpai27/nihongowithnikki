import { randomBytes } from "node:crypto";
import { sign, safeEqual } from "./secret";

/**
 * Stateless, HMAC-signed session tokens stored in an httpOnly cookie.
 *
 * Token format:  <userId>.<expiryEpochMs>.<hmac(userId.expiry)>
 * - The signature proves the token was issued by this server.
 * - Expiry bounds the lifetime (30 days); /api/auth/me re-validates the
 *   user still exists, so deleting a user kills their sessions too.
 * - httpOnly → JavaScript (XSS payloads) can never read the token.
 * - sameSite lax → classic CSRF POSTs from other origins don't carry it.
 */

export const SESSION_COOKIE = "nikki_session";
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

export interface SessionInfo {
  userId: string;
  expiresAt: number;
}

export function createSessionToken(userId: string): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const body = `${userId}.${expiresAt}`;
  const token = `${body}.${sign(body)}`;
  return { token, expiresAt };
}

export function verifySessionToken(token: string | undefined | null): SessionInfo | null {
  try {
    if (!token || typeof token !== "string") return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [userId, expStr, sig] = parts;
    const body = `${userId}.${expStr}`;
    if (!safeEqual(sig, sign(body))) return null;
    const expiresAt = Number(expStr);
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return null;
    if (userId.length < 1 || userId.length > 64 || /[^\w-]/.test(userId)) return null;
    return { userId, expiresAt };
  } catch {
    return null;
  }
}

/** Extract the session token from a Request's Cookie header. */
export function sessionFromRequest(req: Request): SessionInfo | null {
  const cookie = req.headers.get("cookie") ?? "";
  for (const part of cookie.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === SESSION_COOKIE) {
      return verifySessionToken(decodeURIComponent(rest.join("=")));
    }
  }
  return null;
}

/** Set-Cookie header value for a fresh session. */
export function sessionCookie(token: string, expiresAt: number): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return (
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax` +
    `${secure}; Expires=${new Date(expiresAt).toUTCString()}`
  );
}

/** Set-Cookie header value that clears the session. */
export function clearSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return (
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax${secure}; ` +
    `Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0`
  );
}

/** Random CSP-safe nonce/id helper (not used for secrets). */
export function newRequestId(): string {
  return randomBytes(8).toString("base64url");
}
