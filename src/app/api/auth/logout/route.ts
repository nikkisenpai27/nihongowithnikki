import { clearSessionCookie } from "@/lib/server/session";
import { jsonError, jsonOk, sameOrigin } from "@/lib/server/validate";

export const runtime = "nodejs";

/** POST /api/auth/logout — clear the session cookie. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError(403, "bad_origin", "Request origin not allowed");

  const res = jsonOk({ loggedOut: true });
  res.headers.set("Set-Cookie", clearSessionCookie());
  return res;
}
