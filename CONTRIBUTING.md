# Contributing to Nihongo with Nikki

First of all — **dōmo arigatō gozaimasu** for wanting to help! ✿

Nikki is built for learners first, so every contribution should make the
site warmer, faster, or clearer without breaking the calm.

<br />

## Quick Start

```bash
bun install                 # Bun is the package manager / runtime
bunx prisma generate        # generate the SQLite client (backend only)
bun run dev                 # http://localhost:3000
```

The production build is a **static export**:

```bash
bun run build               # outputs ./out (Next.js output: "export")
```

> Note: `src/app/api/*` (auth, cloud sync, AI chat) only runs when you host
> the Node server yourself. On GitHub Pages the app automatically falls back
> to its offline mode — that is by design, so don't rely on API routes in
> purely client-side features.

<br />

## Ground Rules

1. **Keep the visual language.** Glass cards, rounded corners, soft
   sakura/matcha tints, `text-foreground`/`text-muted-foreground` for text.
   If your change fights the cozy look, it probably belongs in a theme.
2. **Data stays in the browser by default.** No new trackers, no new
   third-party requests, no collecting study data without an explicit
   local-only design.
3. **Do not weaken the auth layer.** Rate limits, captcha, scrypt hashing,
   session and origin checks in `src/lib/server/` are load-bearing. If you
   think one is wrong, open a discussion first (see `SECURITY.md`).
4. **Performance matters.** Study datasets are lazy-loaded per view
   (`src/components/views/loader.tsx`). Anything that grows the first-paint
   bundle is a regression.
5. **TypeScript must pass:** `bunx tsc --noEmit`, then `bun run build`.

<br />

## How to Send Changes

1. Fork / branch from `main` (`feat/…`, `fix/…`, `docs/…`).
2. Keep commits small and descriptive
   (`fix(kanji): restore the original clean tile boxes`).
3. Test on mobile widths too — the app is used on phones as much as desktops.
4. Open a PR with a short description and screenshots/GIFs for UI changes.
   The PR template will walk you through it.

<br />

## Reporting Bugs & Security Issues

- Bugs and feature ideas → GitHub Issues (templates provided).
- Security problems → **never** in public issues; follow
  [`SECURITY.md`](./SECURITY.md) (private vulnerability reporting).

<br />

## Where Things Live

| Path | What it is |
| ---- | ---------- |
| `src/components/views/` | One file per section (kanji, vocab, stories…) |
| `src/components/nikki/` | Shared UI: app shell, avatar, AI chat, contribution graph |
| `src/lib/data/` | The study datasets (kanji, vocab, grammar, stories…) |
| `src/lib/stores/` | Zustand stores (nav, marks, progress, activity, settings) |
| `src/lib/server/` | Backend security layer (password, session, captcha, rate limit, validate) |
| `scripts/` | Build/content tooling |

Come say hi in the [Discord server](https://discord.gg/S8ghkzPErv) if you
want to discuss an idea before coding it. Happy hacking! 🌸
