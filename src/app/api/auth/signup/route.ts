import { clientIp, rateLimit, resetRateLimit } from "@/lib/server/rate-limit";
import { verifyCaptcha } from "@/lib/server/captcha";
import { createSessionToken, sessionCookie } from "@/lib/server/session";
import { createUser } from "@/lib/server/users";
import { jsonError, jsonOk, readJson, sameOrigin, vCaptchaFields, vName, vPassword, vUsername } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/auth/signup — create an account.
 *
 * Defenses layered here:
 *  1. human verification (captcha) must pass
 *  2. per-IP rate limit: 5 signups / 10 minutes
 *  3. strict input validation (username charset/length, password length)
 *  4. password stored as a scrypt hash only
 *  5. session issued as an httpOnly cookie
 */
export async function POST(req: Request) {
  // ---- 0. CSRF guard: cross-site requests are rejected ----
  if (!sameOrigin(req)) return jsonError(403, "bad_origin", "Request origin not allowed");

  const ip = clientIp(req);

  // ---- 1. rate limit (per IP) ----
  const rl = rateLimit(`signup:${ip}`, 5, 10 * 60_000);
  if (!rl.allowed) {
    return jsonError(429, "rate_limited", "Too many sign-up attempts. Try again later.", {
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
  if (!username.ok) return jsonError(400, "invalid_username", username.reason);
  const password = vPassword(body.password);
  if (!password.ok) return jsonError(400, "invalid_password", password.reason);
  const name = vName(body.name);
  if (!name.ok) return jsonError(400, "invalid_name", name.reason);

  // ---- 4. create the account ----
  const result = await createUser(username.value, password.value, name.value);
  if (!result.ok) return jsonError(409, "username_taken", result.reason);

  // ---- 5. issue session ----
  const { token, expiresAt } = createSessionToken(result.user.id);
  resetRateLimit(`login:${ip}:${result.user.id}`);
  const res = jsonOk({ user: result.user });
  res.headers.set("Set-Cookie", sessionCookie(token, expiresAt));
  return res;
}
