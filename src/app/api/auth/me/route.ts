import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { sessionFromRequest } from "@/lib/server/session";
import { sameOrigin } from "@/lib/server/validate";
import { prisma } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/auth/me — who is this session?
 * (POST so the route is never statically exported.)
 * Returns the account when the cookie is valid and the user still exists.
 *
 * Rate limited (60/min/IP) so a stolen cookie can't be hammered against
 * the database in a tight loop.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError(403, "bad_origin", "Request origin not allowed");

  const rl = rateLimit(`me:${clientIp(req)}`, 60, 60_000);
  if (!rl.allowed) return jsonError(429, "rate_limited", "Too many requests — slow down a little");

  const session = sessionFromRequest(req);
  if (!session) return jsonError(401, "no_session", "Not signed in");

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, name: true, provider: true, createdAt: true },
  });
  if (!user) return jsonError(401, "no_session", "Session no longer valid");

  return jsonOk({
    user: { id: user.id, username: user.email, name: user.name || user.email, provider: user.provider },
  });
}
