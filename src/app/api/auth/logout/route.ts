import { clearSessionCookie } from "@/lib/server/session";
import { jsonOk } from "@/lib/server/validate";

export const runtime = "nodejs";

/** POST /api/auth/logout — clear the session cookie. */
export async function POST() {
  const res = jsonOk({ loggedOut: true });
  res.headers.set("Set-Cookie", clearSessionCookie());
  return res;
}
