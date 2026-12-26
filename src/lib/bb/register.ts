/**
 * Registration entry for the vendored beautiful-backgrounds web components
 * (https://github.com/Niekes/beautiful-backgrounds, MIT).
 *
 * The library sources live in src/lib/bb/*.ts for reference; the app loads
 * the prebuilt `dist/register.js` bundle instead of the raw TS sources.
 * (Bun compiled the bundle with legacy decorator semantics, which Lit
 * requires — Turbopack's default class-field transform breaks @property,
 * so importing the sources directly would crash every scene.)
 *
 * Importing this module registers all 15 <bb-*> custom elements on
 * `customElements`. Import it dynamically (only once the user picks an
 * animated wallpaper) so Lit and the canvas engines stay out of the
 * initial bundle.
 */
import "./dist/register.js";
