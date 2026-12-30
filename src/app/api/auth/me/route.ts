import { prisma } from "@/lib/server/db";
import { sessionFromRequest } from "@/lib/server/session";
import { jsonError, jsonOk } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/auth/me — who is this session?
 * (POST so the route is never statically exported.)
 * Returns the account when the cookie is valid and the user still exists.
 */
export async function POST(req: Request) {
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
