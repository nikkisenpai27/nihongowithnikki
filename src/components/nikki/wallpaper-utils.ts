"use client";

/** Shared helpers for the React-based wallpaper scenes. */

/** True when the user prefers reduced motion. */
export function matchMediaReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Reads a CSS custom property (e.g. --primary) from :root and returns it
 * resolved to a concrete colour string, falling back when unavailable.
 */
export function readRootColor(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return v || fallback;
}
