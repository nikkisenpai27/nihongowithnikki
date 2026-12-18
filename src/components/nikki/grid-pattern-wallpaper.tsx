"use client";

import { GridPattern } from "@/components/ui/grid-pattern";

/**
 * Grid Pattern (格子) wallpaper — an animated engineering grid anchored
 * to the viewport centre, with an accent glow and bright lit lines that
 * trail the pointer and a small square that periodically travels across
 * the cells. Pure CSS rendering, theme-tinted via --primary.
 */
export function GridPatternWallpaper() {
  return (
    <GridPattern
      size={44}
      major={5}
      dashed
      fade="radial"
      glow
      glowRadius={190}
      lit
      square
      speed={1.1}
      accent="var(--primary)"
      className="h-full w-full"
      data-slot="grid-pattern-wallpaper"
    />
  );
}
