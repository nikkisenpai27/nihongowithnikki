"use client";

import { useEffect, useRef, useState } from "react";
import { useSettings, type EffectMode } from "@/lib/stores/settings-store";

/**
 * Ambient particle effects — falling snow, maple leaves, sakura petals,
 * and soap bubbles. Rendered in a fixed full-screen canvas layer behind
 * the app content (pointer-events: none), driven by requestAnimationFrame.
 *
 * Particles are drawn with canvas 2D (not DOM elements) so hundreds of
 * particles stay at 60fps without layout thrash.
 */

interface Particle {
  x: number; // px
  y: number; // px
  size: number; // px
  speedY: number; // px/s
  driftX: number; // px/s horizontal sway
  driftPhase: number; // for sine sway
  rotation: number; // rad
  rotationSpeed: number; // rad/s
  opacity: number;
  wobble: number; // bubbles only
  hue: number; // bubbles only (iridescence)
}

interface EffectConfig {
  count: number;
  speed: [number, number]; // min/max fall speed px/s
  size: [number, number]; // min/max size px
  drift: number; // horizontal sway amplitude
}

const CONFIGS: Record<Exclude<EffectMode, "none">, EffectConfig> = {
  snow: { count: 90, speed: [30, 70], size: [2, 5], drift: 18 },
  maple: { count: 22, speed: [35, 75], size: [14, 24], drift: 60 },
  sakura: { count: 34, speed: [30, 65], size: [8, 16], drift: 55 },
  bubbles: { count: 26, speed: [18, 40], size: [5, 16], drift: 30 },
};

/** Deterministic pseudo-random in [min, max). */
function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function makeParticle(mode: Exclude<EffectMode, "none">, w: number, h: number, spawnAnywhere = false): Particle {
  const cfg = CONFIGS[mode];
  return {
    x: rand(0, w),
    y: spawnAnywhere ? rand(0, h) : rand(-cfg.size[1] * 2, -10),
    size: rand(cfg.size[0], cfg.size[1]),
    speedY: rand(cfg.speed[0], cfg.speed[1]),
    driftX: rand(0.4, 1) * (Math.random() < 0.5 ? -1 : 1) * cfg.drift * 0.5,
    driftPhase: rand(0, Math.PI * 2),
    rotation: rand(0, Math.PI * 2),
    rotationSpeed: rand(-0.8, 0.8),
    opacity: rand(0.55, 0.95),
    wobble: rand(0.5, 1.4),
    hue: rand(160, 260),
  };
}

/* ── Drawing helpers ─────────────────────────────────────────────────── */

function drawSnow(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(255,255,255,0.8)";
  ctx.shadowBlur = p.size * 1.6;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

/** A simple 5-lobe sakura petal with a notch — drawn with two bezier arcs. */
function drawSakura(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;

  const grad = ctx.createLinearGradient(-s, -s, s, s);
  grad.addColorStop(0, "#ffd9e2");
  grad.addColorStop(1, "#ff8fab");
  ctx.fillStyle = grad;

  // Petal shape: rounded body with a small notch at the tip
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.9, -s * 0.75, s * 0.8, s * 0.55, 0, s * 0.85);
  ctx.bezierCurveTo(-s * 0.8, s * 0.55, -s * 0.9, -s * 0.75, 0, -s);
  ctx.fill();

  // Notch highlight
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.arc(0, s * 0.1, s * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A maple leaf — stylized 3-lobe shape with stem, in autumn colors. */
function drawMaple(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;

  const colors = ["#e85d2a", "#d94f30", "#f0762f", "#c73e21"];
  ctx.fillStyle = colors[Math.floor(p.hue) % colors.length];

  // Center lobe (pointing down-right along fall direction)
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(s * 0.55, s * 0.35, s * 0.5, -s * 0.45, 0, -s * 0.35);
  ctx.bezierCurveTo(-s * 0.5, -s * 0.45, -s * 0.55, s * 0.35, 0, s);
  ctx.fill();

  // Side lobes
  ctx.beginPath();
  ctx.moveTo(s * 0.72, -s * 0.5);
  ctx.bezierCurveTo(s * 0.28, -s * 0.62, s * 0.22, -s * 0.1, s * 0.42, s * 0.12);
  ctx.bezierCurveTo(s * 0.3, -s * 0.1, s * 0.45, -s * 0.34, s * 0.72, -s * 0.5);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-s * 0.72, -s * 0.5);
  ctx.bezierCurveTo(-s * 0.28, -s * 0.62, -s * 0.22, -s * 0.1, -s * 0.42, s * 0.12);
  ctx.bezierCurveTo(-s * 0.3, -s * 0.1, -s * 0.45, -s * 0.34, -s * 0.72, -s * 0.5);
  ctx.fill();

  // Stem
  ctx.strokeStyle = "rgba(120,50,15,0.85)";
  ctx.lineWidth = Math.max(1, s * 0.08);
  ctx.beginPath();
  ctx.moveTo(0, s * 0.9);
  ctx.quadraticCurveTo(s * 0.1, s * 1.15, s * 0.22, s * 1.3);
  ctx.stroke();

  // Vein
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.8);
  ctx.lineTo(0, -s * 0.3);
  ctx.stroke();

  ctx.restore();
}

/** Iridescent soap bubble — ring highlight, shine arc, subtle film. */
function drawBubble(ctx: CanvasRenderingContext2D, p: Particle, t: number) {
  const s = p.size;
  ctx.save();
  ctx.translate(p.x, p.y);

  // Iridescent hue slowly cycles
  const hue = (p.hue + t * 30) % 360;

  // Film
  const grad = ctx.createRadialGradient(-s * 0.3, -s * 0.3, s * 0.1, 0, 0, s);
  grad.addColorStop(0, `hsla(${hue}, 70%, 90%, ${0.14 * p.opacity})`);
  grad.addColorStop(0.75, `hsla(${(hue + 40) % 360}, 80%, 75%, ${0.10 * p.opacity})`);
  grad.addColorStop(1, `hsla(${(hue + 80) % 360}, 85%, 70%, ${0.22 * p.opacity})`);
  ctx.globalAlpha = 1;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, s, 0, Math.PI * 2);
  ctx.fill();

  // Rim
  ctx.globalAlpha = p.opacity * 0.9;
  ctx.strokeStyle = `hsla(${(hue + 60) % 360}, 90%, 85%, 0.75)`;
  ctx.lineWidth = Math.max(1, s * 0.09);
  ctx.beginPath();
  ctx.arc(0, 0, s - ctx.lineWidth / 2, 0, Math.PI * 2);
  ctx.stroke();

  // Shine highlight
  ctx.globalAlpha = p.opacity;
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = Math.max(1, s * 0.1);
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.68, Math.PI * 1.05, Math.PI * 1.45);
  ctx.stroke();

  // Small sparkle dot
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.beginPath();
  ctx.arc(-s * 0.34, -s * 0.4, Math.max(1, s * 0.1), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* ── Main component ──────────────────────────────────────────────────── */

export function ParticleEffects() {
  const effectMode = useSettings((s) => s.effectMode);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const [mounted, setMounted] = useState(false);

  // Mount flag for SSR-safety
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const c = canvasRef.current;
      if (!c) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { w, h };
      const d = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * d;
      c.height = h * d;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      const cx = c.getContext("2d");
      cx?.setTransform(d, 0, 0, d, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const mode = effectMode;

    if (mode === "none") {
      particlesRef.current = [];
      cancelAnimationFrame(rafRef.current);
      ctx.clearRect(0, 0, sizeRef.current.w, sizeRef.current.h);
      return () => window.removeEventListener("resize", resize);
    }

    const cfg = CONFIGS[mode];
    // Spawn initial particles anywhere on screen so the effect looks full immediately
    particlesRef.current = Array.from({ length: cfg.count }, () =>
      makeParticle(mode, sizeRef.current.w, sizeRef.current.h, true)
    );

    let last = performance.now();
    const start = last;

    function frame(now: number) {
      const ctx2 = canvasRef.current?.getContext("2d");
      if (!ctx2) return;
      const { w, h } = sizeRef.current;
      const dt = Math.min((now - last) / 1000, 0.05); // clamp tab-switch jumps
      last = now;
      const t = (now - start) / 1000;

      ctx2.clearRect(0, 0, w, h);
      const ps = particlesRef.current;

      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];

        // Motion
        p.driftPhase += dt * (mode === "snow" ? 0.9 : 1.4);
        p.rotation += p.rotationSpeed * dt;
        p.x += (p.driftX * Math.sin(p.driftPhase) + (mode === "bubbles" ? p.wobble * 12 * Math.sin(p.driftPhase * 0.6) : 0)) * dt;
        // Bubbles rise; the rest fall
        p.y += (mode === "bubbles" ? -p.speedY : p.speedY) * dt;

        // Slight fall-direction tilt for leaves/petals
        const tilt = mode === "maple" || mode === "sakura" ? Math.sin(p.driftPhase) * 0.35 : 0;

        // Recycle when out of view
        if (mode === "bubbles") {
          if (p.y + p.size * 2 < -10) {
            ps[i] = makeParticle(mode, w, h, false);
            ps[i].y = h + p.size * 2;
            continue;
          }
        } else if (p.y - p.size * 2 > h + 20) {
          ps[i] = makeParticle(mode, w, h, false);
          continue;
        }
        // Horizontal wrap-around
        if (p.x < -40) p.x = w + 30;
        if (p.x > w + 40) p.x = -30;

        // Draw
        const draw = () => {
          if (mode === "snow") drawSnow(ctx2, p);
          else if (mode === "sakura") drawSakura(ctx2, p);
          else if (mode === "maple") drawMaple(ctx2, p);
          else drawBubble(ctx2, p, t);
        };
        if (tilt !== 0) {
          ctx2.save();
          ctx2.translate(p.x, p.y);
          ctx2.rotate(tilt);
          ctx2.translate(-p.x, -p.y);
          draw();
          ctx2.restore();
        } else {
          draw();
        }
      }

      ctx2.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [effectMode, mounted]);

  // Respect reduced motion preference
  useEffect(() => {
    if (effectMode === "none") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      // Show a static sparse layer instead of animating
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      const cfg = CONFIGS[effectMode as Exclude<EffectMode, "none">];
      for (let i = 0; i < Math.floor(cfg.count / 3); i++) {
        const p = makeParticle(effectMode as Exclude<EffectMode, "none">, w, h, true);
        if (effectMode === "snow") drawSnow(ctx, p);
        else if (effectMode === "sakura") drawSakura(ctx, p);
        else if (effectMode === "maple") drawMaple(ctx, p);
        else drawBubble(ctx, p, 0);
      }
    }
  }, [effectMode]);

  if (!mounted || effectMode === "none") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5]"
      style={{ mixBlendMode: effectMode === "bubbles" ? "screen" : "normal" }}
    />
  );
}
