"use client";

import { useEffect, useRef } from "react";
import { matchMediaReducedMotion } from "@/components/nikki/wallpaper-utils";
import type { FluidConfig } from "@/lib/fluid/fluid-engine";

/**
 * Fluid wallpapers — WebGL fluid-simulation backgrounds adapted from
 * Pavel Dobryakov's WebGL-Fluid-Simulation via the WebGL-Fluid-Background
 * fork (Thomas Kabalin). Marbled liquid swirls behind the app and reacts
 * to the pointer anywhere on the page; gentle ambient splats keep it
 * alive on its own. The engine is dynamically imported so its ~1,800
 * lines stay out of the initial bundle until a fluid style is picked.
 *
 * Three styles mirroring the upstream project's showcase configurations:
 *  - Fluid Ink   — random rainbow hues, calm (low vorticity) marbling
 *  - Fluid Swirl — high-vorticity eddies that curl into living spirals
 *  - Azure Flow  — monochromatic deep-blue ink pooling like liquid glass
 */

interface FluidVariantOptions {
  /** Overrides applied on top of the engine's default config. */
  config?: Partial<FluidConfig>;
  /** Interval (ms) between ambient auto-splats. @default 2600 */
  autoSplatMs?: number;
  /** Ambient splat force scale (pointer splats keep full force). @default 0.55 */
  autoSplatStrength?: number;
}

function FluidCanvas({ config, autoSplatMs, autoSplatStrength }: FluidVariantOptions) {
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
        config,
        autoSplatMs,
        autoSplatStrength,
      });
    });

    return () => {
      destroyed = true;
      sim?.destroy();
    };
    // Presets are static constants — safe to run once per mount.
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

/** Fluid Ink (墨流し) — calm marbled ink in drifting rainbow hues. */
export function FluidWallpaper() {
  return <FluidCanvas />;
}

/** Fluid Swirl (渦潮) — high-vorticity ink curling into spiral eddies. */
export function FluidSwirlWallpaper() {
  return (
    <FluidCanvas
      config={{
        CURL: 35,
        DENSITY_DISSIPATION: 1.0,
        VELOCITY_DISSIPATION: 0.55,
        SPLAT_RADIUS: 0.22,
        SPLAT_FORCE: 6500,
      }}
    />
  );
}

/** Azure Flow (青流) — deep-blue monochrome ink pooling like liquid glass. */
export function FluidAzureWallpaper() {
  return (
    <FluidCanvas
      config={{
        RANDOM_COLORS: false,
        SPLAT_HUE: 0.585,
        CURL: 14,
        DENSITY_DISSIPATION: 0.45,
        VELOCITY_DISSIPATION: 0.35,
        SPLAT_RADIUS: 0.24,
        SUNRAYS: true,
      }}
      autoSplatMs={2200}
    />
  );
}
