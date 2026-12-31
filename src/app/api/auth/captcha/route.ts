import { createCaptcha } from "@/lib/server/captcha";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { jsonError, jsonOk, sameOrigin } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/auth/captcha — issue a fresh human-verification challenge.
 *
 * POST (not GET) so the route is never statically exported: challenges
 * must be unique per request, and the production static build (GitHub
 * Pages) then simply leaves this endpoint out (the client falls back to
 * a local challenge there).
 *
 * Rate limited: 20 challenges / minute / IP.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError(403, "bad_origin", "Request origin not allowed");

  const ip = clientIp(req);
  const rl = rateLimit(`captcha:${ip}`, 20, 60_000);
  if (!rl.allowed) {
    return jsonError(429, "rate_limited", "Too many requests — please slow down", {
      retryAfterMs: rl.retryAfterMs,
    });
  }
  const challenge = createCaptcha();
  return jsonOk({
    id: challenge.id,
    token: challenge.token,
    svg: challenge.svg,
    expiresAt: challenge.expiresAt,
  });
}
