import { clientIp, rateLimit } from "@/lib/server/rate-limit";
import { sessionFromRequest } from "@/lib/server/session";
import { getUserData, setUserData } from "@/lib/server/users";
import { jsonError, jsonOk, readJson, sameOrigin } from "@/lib/server/validate";

export const runtime = "nodejs";

/**
 * POST /api/user/data — load or save the signed-in user's learning data
 * (progress, marks, activity, quiz + JLPT history as one JSON blob).
 *
 * POST-only so the route is never statically exported, and so every
 * request is authenticated against the httpOnly session cookie.
 *
 * Body: { op: "load" }                       → { data: <blob string> }
 *       { op: "save", data: <blob string> }  → { saved: true }
 */
export async function POST(req: Request) {
  // ---- CSRF guard ----
  if (!sameOrigin(req)) return jsonError(403, "bad_origin", "Request origin not allowed");

  const session = sessionFromRequest(req);
  if (!session) return jsonError(401, "no_session", "Not signed in");

  // ---- rate limits: per IP (shared networks) AND per account ----
  const rlIp = rateLimit(`udata-ip:${clientIp(req)}`, 40, 60_000);
  const rlUser = rateLimit(`udata-user:${session.userId}`, 30, 60_000);
  if (!rlIp.allowed || !rlUser.allowed) return jsonError(429, "rate_limited", "Too many requests");

  const body = await readJson(req, 2 * 1024 * 1024 + 4096);
  if (!body) return jsonError(400, "bad_request", "Invalid request body");

  // ---------- load ----------
  if (body.op === "load") {
    const data = await getUserData(session.userId);
    return jsonOk({ data });
  }

  // ---------- save ----------
  if (body.op === "save") {
    if (typeof body.data !== "string") {
      return jsonError(400, "bad_request", "Invalid data payload");
    }
    if (body.data.length > 2 * 1024 * 1024) {
      return jsonError(413, "too_large", "Your learning data is too large to sync");
    }
    // Reject non-JSON blobs — the client always sends JSON.stringify output.
    try {
      JSON.parse(body.data);
    } catch {
      return jsonError(400, "bad_request", "Data payload must be valid JSON");
    }
    const saved = await setUserData(session.userId, body.data);
    if (!saved) return jsonError(500, "save_failed", "Could not save your data right now");
    return jsonOk({ saved: true, savedAt: new Date().toISOString() });
  }

  return jsonError(400, "bad_request", "Unknown op — use \"load\" or \"save\"");
}
