import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

/**
 * Server secret for HMAC signing (session tokens + captcha challenges).
 *
 * Priority:
 *  1. AUTH_SECRET env var (if you set one when hosting)
 *  2. A random secret persisted to db/.auth-secret so sessions and
 *     in-flight captchas survive dev-server restarts.
 *
 * The secret never leaves the server and is not committed (db/.gitignore).
 */

let cached: Buffer | null = null;

function loadSecret(): Buffer {
  if (cached) return cached;

  if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 32) {
    cached = Buffer.from(process.env.AUTH_SECRET, "utf8");
    return cached;
  }

  // Persist a random secret next to the database.
  const dir = join(process.cwd(), "db");
  const file = join(dir, ".auth-secret");
  try {
    const existing = readFileSync(file, "utf8").trim();
    if (existing.length >= 32) {
      cached = Buffer.from(existing, "utf8");
      return cached;
    }
  } catch {
    /* first run — create below */
  }

  const secret = randomBytes(48).toString("base64url");
  try {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, secret, { encoding: "utf8", mode: 0o600 });
  } catch {
    /* read-only fs — fall back to an ephemeral secret */
  }
  cached = Buffer.from(secret, "utf8");
  return cached;
}

/** HMAC-SHA256 of a message, base64url encoded (URL-safe for tokens). */
export function sign(message: string): string {
  return createHmac("sha256", loadSecret()).update(message).digest("base64url");
}

/** Constant-time string comparison — no early-exit timing leaks. */
export function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export { randomBytes };
