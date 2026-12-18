"use client";

import { Particles } from "@/components/ui/particles";

/**
 * Particles (粒子) wallpaper — four drifting layers of luminous dots
 * (the uploaded shadcn "particles" scene) rendered through the
 * BackgroundCanvas WebGL engine. The accent colour is passed as the
 * CSS var(--primary) token so the scene harmonises with every theme;
 * the plain dot colour and surface tone are read straight from the
 * theme's CSS variables inside the shader.
 */
export function ParticlesWallpaper() {
  return (
    <Particles
      accent={0.4}
      count={320}
      depth={0.85}
      drift={0.7}
      twinkle={0.5}
      wander={1.1}
      accentColor="var(--primary)"
      className="h-full w-full"
      data-slot="particles-wallpaper"
    />
  );
}
