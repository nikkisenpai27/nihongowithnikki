# Security Policy

**Nihongo with Nikki** — [www.jlptnikki.com](https://www.jlptnikki.com)

The safety of learners and their study data matters more than any feature.
Thank you for helping keep Nikki safe.

<br />

## Reporting a Vulnerability

Please **do not open a public GitHub issue** for security problems.

1. Go to the repository's **Security** tab and use
   **[Report a private vulnerability](https://github.com/nikkisenpai27/nihongowithnikki/security/advisories/new)** (GitHub Private Vulnerability Reporting), or
2. Contact the maintainer directly through the
   [Discord server](https://discord.gg/S8ghkzPErv) if you prefer.

Include: what is vulnerable, how to reproduce it, impact, and (if possible) a
suggested fix. You will get an answer within a few days, and a fix or a
mitigation is normally shipped within two weeks for anything real. Credit is
given in the fix notes unless you ask to stay anonymous.

<br />

## Supported Versions

| Version | Branch | Support |
| ------- | ------ | ------- |
| Production site (`main` → deployed to GitHub Pages) | `main` | Actively maintained |
| Older forks / clones | — | Please rebase onto `main` |

<br />

## How the Backend Is Hardened

The public site is a **static export** (GitHub Pages), so there is no server
surface there — accounts and syncing run locally in the browser with an
offline fallback. The self-hosted backend (Next.js API routes in
`src/app/api/`, used when you run the Node server yourself) applies the
following layers, all reviewed for every change:

| Layer | Implementation |
| ----- | -------------- |
| Password storage | scrypt (N=16384, memory-hard) with per-user salt; parameters capped on verify so a tampered DB cannot OOM the server |
| Sessions | Stateless HMAC-SHA256 tokens in `httpOnly`, `SameSite=Lax`, `Secure` (in production) cookies; server-side expiry; deleting a user kills their sessions |
| CSRF | `SameSite=Lax` cookies **plus** an explicit Origin/Host check on every state-changing endpoint (`sameOrigin()` in `src/lib/server/validate.ts`) |
| CAPTCHA | Stateless HMAC-signed arithmetic challenges, single-use, 5-minute expiry — blocks scripted credential stuffing |
| Brute force | Sliding-window rate limits per IP (signup 5/10 min, login 10/5 min, data 30-40/min, chat 30/min) and per-account lockout after 5 failed passwords (10 min) |
| Input validation | Every body funnels through `readJson()` with size caps; strict username charset/length, password length + control-char rejection, display-name sanitizing |
| AI chat route | Role sanitizing (clients can never inject `system` messages), raw body size cap before parsing, image uploads verified by magic bytes, per-message and history clamps |
| Response headers | CSP, `X-Frame-Options: DENY`, `nosniff`, HSTS (2 years), Referrer-Policy, Permissions-Policy, COOP, `Cache-Control: no-store` on all API responses |
| Secrets | `AUTH_SECRET` env var or a random 48-byte secret persisted `0600` outside git; HMAC secret never leaves the server |
| Error hygiene | Uniform auth errors (no username enumeration); internal errors logged server-side only, never returned raw |

<br />

## Scope Notes

- **GitHub Pages (production):** fully static — no cookies, no server code,
  no analytics, no third-party trackers. Learning data stays in the visitor's
  `localStorage` unless they self-host the backend for cloud sync.
- **Self-hosted backend:** the SQLite database (`db/`) and `.auth-secret`
  are git-ignored. Deploy behind HTTPS (HSTS is already sent).
- Please test responsibly on your own instance — do not probe the live site
  with load, and never touch other people's accounts.
