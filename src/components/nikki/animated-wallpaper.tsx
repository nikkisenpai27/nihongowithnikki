"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSettings, type AnimatedWallpaperMode } from "@/lib/stores/settings-store";

/**
 * Animated wallpapers — full-screen living canvas backgrounds rendered
 * behind the whole app (portal child of <body>, z-index: -1, below the
 * particle effects at z-[5]).
 *
 * Scenes are the vendored `beautiful-backgrounds` web components
 * (src/lib/bb/, MIT). The components self-register <bb-*> custom
 * elements; they own their canvas, DPR handling, resize, IntersectionObserver
 * pausing and tab-visibility pausing, so mounting one here is all it takes.
 *
 * The register module is dynamically imported so Lit + the canvas engines
 * stay out of the initial page bundle.
 */

/** Custom element tag for each wallpaper mode. */
const TAGS: Record<Exclude<AnimatedWallpaperMode, "none">, string> = {
  "ambient-ribbon": "bb-ambient-ribbon",
  "contour-flow": "bb-contour-flow",
  "digital-glitch": "bb-digital-glitch",
  "digital-rain": "bb-digital-rain",
  "drifting-orbs": "bb-drifting-orbs",
  "fluid-morph": "bb-fluid-morph",
  "glow-swirl": "bb-glow-swirl",
  "gradient-slats": "bb-gradient-slats",
  "hexagon-wave": "bb-hexagon-wave",
  "light-shafts": "bb-light-shafts",
  "liquid-lines": "bb-liquid-lines",
  "neon-rails": "bb-neon-rails",
  "silk-waves": "bb-silk-waves",
  "smoke-ring": "bb-smoke-ring",
  "star-trail": "bb-star-trail",
};

export function AnimatedWallpaper() {
  const mode = useSettings((s) => s.animatedWallpaper);
  const [mounted, setMounted] = useState(false);
  const [registered, setRegistered] = useState(false);

  // Portal target only exists after hydration (avoids SSR mismatch)
  useEffect(() => setMounted(true), []);

  // Load the custom element definitions on first use (one-time)
  useEffect(() => {
    let cancelled = false;
    import("@/lib/bb/register").then(() => {
      if (!cancelled) setRegistered(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Frosted-glass treatment on cards while a living background is active
  useEffect(() => {
    document.body.classList.toggle("has-animated-wallpaper", mode !== "none");
    return () => {
      document.body.classList.remove("has-animated-wallpaper");
    };
  }, [mode]);

  if (!mounted || mode === "none" || !registered) return null;

  const tag = TAGS[mode as Exclude<AnimatedWallpaperMode, "none">];
  // key={mode} forces a fresh mount (and canvas) when the scene changes
  const Scene = tag as unknown as React.ComponentType;

  return createPortal(
    <div className="animated-wallpaper" aria-hidden="true">
      <Scene key={mode} />
    </div>,
    document.body
  );
}
