/**
 * Sliding-window rate limiter (in-memory, per process).
 *
 * Good enough for a self-hosted site: protects the auth endpoints and
 * APIs from brute-force and hammering. For multi-instance deployments
 * swap the store for Redis — the call-sites stay identical.
 */

interface Bucket {
  hits: number[]; // timestamps (ms) of recent hits inside the window
}

const buckets = new Map<string, Bucket>();

// Periodic sweep so the map never grows without bound.
let lastSweep = Date.now();
function sweep(now: number, windowMs: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, b] of buckets) {
    b.hits = b.hits.filter((t) => now - t < windowMs * 2);
    if (b.hits.length === 0) buckets.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  /** ms until the client may retry (only set when blocked) */
  retryAfterMs: number;
  remaining: number;
}

/**
 * Consume one hit for `key`. Allows `limit` hits per `windowMs`.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  sweep(now, windowMs);

  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    const oldest = bucket.hits[0];
    buckets.set(key, bucket);
    return {
      allowed: false,
      retryAfterMs: Math.max(1000, windowMs - (now - oldest)),
      remaining: 0,
    };
  }

  bucket.hits.push(now);
  buckets.set(key, bucket);
  return {
    allowed: true,
    retryAfterMs: 0,
    remaining: limit - bucket.hits.length,
  };
}

/** Forget every hit for a key (used after a successful login so a
 *  legitimate user isn't punished for a couple of typos). */
export function resetRateLimit(key: string) {
  buckets.delete(key);
}

/**
 * Extract the client IP from proxy headers (best-effort).
 * Falls back to "local" when no proxy headers exist (direct dev access).
 */
export function clientIp(req: Request): string {
  const h = req.headers;
  const fwd = h.get("x-forwarded-for");
  if (fwd) {
    // first hop = originating client
    const first = fwd.split(",")[0].trim();
    if (first) return first.slice(0, 64);
  }
  return h.get("x-real-ip")?.slice(0, 64) || "local";
}
