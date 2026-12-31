import { clientIp, rateLimit, resetRateLimit } from "@/lib/server/rate-limit";
import { verifyCaptcha } from "@/lib/server/captcha";
import { createSessionToken, sessionCookie } from "@/lib/server/session";
import { verifyLogin } from "@/lib/server/users";
import { jsonError, jsonOk, readJson, sameOrigin, vCaptchaFields, vPassword, vUsername } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/auth/login — sign in.
 *
 * Defenses layered here:
 *  1. human verification (captcha) must pass — blocks scripted credential stuffing
 *  2. per-IP rate limit: 10 logins / 5 minutes
 *  3. per-account lockout after 5 failed passwords (10 min) — in users.ts
 *  4. uniform error message (no username enumeration)
 *  5. httpOnly session cookie on success
 */
export async function POST(req: Request) {
  // ---- 0. CSRF guard: cross-site requests are rejected ----
  if (!sameOrigin(req)) return jsonError(403, "bad_origin", "Request origin not allowed");

  const ip = clientIp(req);

  // ---- 1. rate limit (per IP) ----
  const rl = rateLimit(`login-ip:${ip}`, 10, 5 * 60_000);
  if (!rl.allowed) {
    return jsonError(429, "rate_limited", "Too many login attempts. Take a short break and try again.", {
      retryAfterMs: rl.retryAfterMs,
    });
  }

  // ---- 2. body + captcha ----
  const body = await readJson(req);
  if (!body) return jsonError(400, "bad_request", "Invalid request body");

  const captcha = vCaptchaFields(body);
  if (!captcha) return jsonError(400, "captcha_missing", "Please complete the human verification");
  if (!verifyCaptcha(captcha.token, captcha.answer)) {
    return jsonError(400, "captcha_failed", "Human verification failed — solve the challenge and try again");
  }

  // ---- 3. validate fields ----
  const username = vUsername(body.username);
  if (!username.ok) return jsonError(400, "invalid_username", "Invalid username or password");
  const password = vPassword(body.password);
  if (!password.ok) return jsonError(400, "invalid_password", "Invalid username or password");

  // ---- 4. verify credentials (per-account lockout inside) ----
  const result = await verifyLogin(username.value, password.value);
  if (!result.ok) {
    return jsonError(401, "invalid_credentials", result.reason, {
      lockedForMs: result.lockedForMs,
    });
  }

  // ---- 5. issue session ----
  const { token, expiresAt } = createSessionToken(result.user.id);
  resetRateLimit(`login-ip:${ip}`);
  const res = jsonOk({ user: result.user });
  res.headers.set("Set-Cookie", sessionCookie(token, expiresAt));
  return res;
}
