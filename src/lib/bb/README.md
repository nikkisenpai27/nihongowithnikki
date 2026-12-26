# Vendored: beautiful-backgrounds

This directory vendors **[beautiful-backgrounds](https://github.com/Niekes/beautiful-backgrounds)**
(v2.6.0, MIT license, © Niekes) — a collection of animated canvas backgrounds
implemented as drop-in web components. It powers the site's animated
wallpapers, picked from the wallpaper button in the top-right header or the
Account settings page.

## Layout

| Path | Purpose |
| --- | --- |
| `BeautifulBackground.ts` | LitElement base: canvas, DPR, resize, visibility pausing, trail fading |
| `ParticleBackground.ts` | Particle-system base (orbs, rails, trails, …) |
| `Particle.ts`, `Symbol.ts`, `TextBackground.ts` | Particle + glyph drawing (used by Digital Rain / Digital Glitch) |
| `components/*.ts` | The 15 `<bb-*>` custom elements |
| `utils/*.ts` | Color / math / canvas helpers (`lucide-stub.ts` replaces the optional `lucide` peer dep) |
| `all.ts` | Build-time entry importing every component |
| `register.ts` | App entry — imports the prebuilt `dist/register.js` |
| `dist/register.js` | Prebuilt browser bundle (committed) |

## Rebuilding

```bash
bash scripts/build-bb.sh
```

The bundle must be rebuilt after any change to the vendored sources. Do **not**
import `components/*` directly from app code — Turbopack's class-field
transform breaks Lit's `@property` decorators (see the header comment in
`scripts/build-bb.sh` for details).
