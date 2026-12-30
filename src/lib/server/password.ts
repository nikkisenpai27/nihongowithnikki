import { scrypt as _scrypt, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(_scrypt) as (
  password: string,
  salt: Buffer,
  keylen: number,
  options: { N: number; r: number; p: number }
) => Promise<Buffer>;

/**
 * Password hashing with scrypt (built into Node — no extra deps).
 * Stored format:  scrypt$N$r$p$<salt b64>$<hash b64>
 *
 * scrypt is memory-hard, which makes GPU/ASIC brute-force attacks
 * expensive — the recommended choice for self-hosted apps.
 */

const N = 16384; // 2^14 — ~32MB memory per hash
const r = 8;
const p = 1;
const KEYLEN = 64;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, KEYLEN, { N, r, p });
  return `scrypt$${N}$${r}$${p}$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export async function verifyPassword(
  password: string,
  stored: string
): Promise<boolean> {
  try {
    const parts = stored.split("$");
    if (parts.length !== 6 || parts[0] !== "scrypt") return false;
    const n = Number(parts[1]);
    const rr = Number(parts[2]);
    const pp = Number(parts[3]);
    if (!Number.isFinite(n) || !Number.isFinite(rr) || !Number.isFinite(pp)) return false;
    // Cap parameters so a tampered DB row can't OOM the server.
    if (n < 16384 || n > 4194304 || rr < 1 || rr > 16 || pp < 1 || pp > 8) return false;
    const salt = Buffer.from(parts[4], "base64");
    const expected = Buffer.from(parts[5], "base64");
    const hash = await scrypt(password, salt, expected.length, { N: n, r: rr, p: pp });
    return hash.length === expected.length && timingSafeEqual(hash, expected);
  } catch {
    return false;
  }
}
