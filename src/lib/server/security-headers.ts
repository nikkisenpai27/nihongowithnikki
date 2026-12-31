import { NextResponse } from "next/server";

/**
 * Security headers for API responses.
 *
 * Next.js `middleware` is unavailable in this project because the site is
 * statically exported (output: "export") for GitHub Pages — so the
 * protection layer lives here instead and is applied by every API route.
 *
 * These headers protect the real attack surface (the backend endpoints:
 * auth brute-force, data exfiltration, XSS injection via API responses)
 * whether the app is served by the Node server or proxied.
 */

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: data:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https:",
  "frame-src 'self' https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/** Add the full header set to any JSON response. */
export function secureJson(data: unknown, init?: ResponseInit): NextResponse {
  const res = NextResponse.json(data, init);
  const h = res.headers;
  h.set("Content-Security-Policy", CSP);
  h.set("X-Frame-Options", "DENY");
  h.set("X-Content-Type-Options", "nosniff");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"
  );
  h.set("X-DNS-Prefetch-Control", "off");
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("X-Permitted-Cross-Domain-Policies", "none");
  // Force HTTPS for the next 2 years once a browser has seen it over TLS
  // (ignored on plain-http local dev, exactly as the spec says).
  h.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  h.set("Cache-Control", "no-store");
  return res;
}
