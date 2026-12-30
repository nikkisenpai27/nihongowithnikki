import { prisma } from "./db";
import { hashPassword, verifyPassword } from "./password";

/**
 * User account storage (SQLite via Prisma).
 *
 * - Passwords are stored ONLY as scrypt hashes, never plaintext.
 * - Failed logins increment `failedLogins`; after 5 the account locks for
 *   10 minutes (brute-force protection) — reset on success.
 * - Each user has one UserData row holding their learning data as a JSON
 *   blob (progress, marks, activity, quiz + JLPT history).
 */

const MAX_FAILED_LOGINS = 5;
const LOCK_MS = 10 * 60_000;

export interface PublicUser {
  id: string;
  username: string; // the login handle (User.email column)
  name: string;
  provider: string;
  createdAt: Date;
}

function toPublic(u: {
  id: string;
  email: string;
  name: string | null;
  provider: string;
  createdAt: Date;
}): PublicUser {
  return {
    id: u.id,
    username: u.email,
    name: u.name || u.email,
    provider: u.provider,
    createdAt: u.createdAt,
  };
}

export async function findUserByUsername(username: string) {
  return prisma.user.findUnique({ where: { email: username } });
}

export interface CreateResult {
  ok: true;
  user: PublicUser;
}
export interface CreateError {
  ok: false;
  reason: string;
}

export async function createUser(
  username: string,
  password: string,
  name: string
): Promise<CreateResult | CreateError> {
  const existing = await findUserByUsername(username);
  if (existing) return { ok: false, reason: "This username is already taken" };

  const passwordHash = await hashPassword(password);
  try {
    const user = await prisma.user.create({
      data: {
        email: username,
        name: name || username,
        password: passwordHash,
        provider: "credentials",
      },
    });
    return { ok: true, user: toPublic(user) };
  } catch {
    // unique constraint race or db hiccup — never leak internals
    return { ok: false, reason: "Could not create the account. Please try again." };
  }
}

export type LoginResult =
  | { ok: true; user: PublicUser }
  | { ok: false; reason: string; lockedForMs?: number };

export async function verifyLogin(username: string, password: string): Promise<LoginResult> {
  const user = await prisma.user.findUnique({ where: { email: username } });
  // Uniform error for "no user" vs "bad password" (no account enumeration).
  const INVALID = { ok: false as const, reason: "Invalid username or password" };
  if (!user || !user.password) return INVALID;

  if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
    return {
      ok: false,
      reason: "Too many failed attempts — this account is locked for a few minutes",
      lockedForMs: user.lockedUntil.getTime() - Date.now(),
    };
  }

  const valid = await verifyPassword(password, user.password);
  if (!valid) {
    const failed = user.failedLogins + 1;
    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLogins: failed,
        lockedUntil: failed >= MAX_FAILED_LOGINS ? new Date(Date.now() + LOCK_MS) : null,
      },
    });
    return INVALID;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() },
  });
  return { ok: true, user: toPublic(user) };
}

/* ------------------------------------------------------------------ */
/* Per-user learning data (single JSON blob)                           */
/* ------------------------------------------------------------------ */

export const USER_DATA_MAX_BYTES = 2 * 1024 * 1024; // 2MB

export async function getUserData(userId: string): Promise<string> {
  const row = await prisma.userData.findUnique({ where: { userId } });
  return row?.data ?? "{}";
}

export async function setUserData(userId: string, data: string): Promise<boolean> {
  if (data.length > USER_DATA_MAX_BYTES) return false;
  try {
    // upsert keyed by the unique userId
    await prisma.userData.upsert({
      where: { userId },
      create: { userId, data },
      update: { data },
    });
    return true;
  } catch {
    return false;
  }
}
