"use client";

import { useEffect, useRef } from "react";
import { matchMediaReducedMotion } from "@/components/nikki/wallpaper-utils";

/**
 * Fluid Ink (墨流し) — WebGL fluid-simulation wallpaper, adapted from
 * Pavel Dobryakov's WebGL-Fluid-Simulation via the WebGL-Fluid-Background
 * fork. Marbled ink swirls behind the app and reacts to the pointer
 * anywhere on the page; gentle ambient splats keep it alive on its own.
 * The engine is dynamically imported so its ~1,500 lines stay out of the
 * initial bundle until the user actually picks this wallpaper.
 */
export function FluidWallpaper() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMediaReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let destroyed = false;
    let sim: { destroy(): void } | null = null;

    import("@/lib/fluid/fluid-engine").then((m) => {
      if (destroyed || !canvasRef.current) return;
      sim = m.createFluidSim(canvas, {
        autoSplatMs: 2600,
        autoSplatStrength: 0.55,
      });
    });

    return () => {
      destroyed = true;
      sim?.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
      data-slot="fluid-wallpaper"
    />
  );
}
