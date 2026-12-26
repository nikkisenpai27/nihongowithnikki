"use client";

import { useEffect, useRef, useState } from "react";
import { useSettings, type EffectMode } from "@/lib/stores/settings-store";
import { assetUrl } from "@/lib/asset";

/**
 * Ambient particle effects — delicate snowfall, maple leaves, sakura petals,
 * soap bubbles, a glowing starlit sky with shooting stars, rainbow matrix
 * rain, and an interactive plexus network.
 *
 * Rendered in a fixed full-screen canvas layer behind the app content
 * (pointer-events: none), driven by requestAnimationFrame.
 *
 * Realism approach:
 *  - Snow mixes soft radial-gradient puffs with rotating crystal snowflakes
 *    (six-armed dendrite sprites), drifting with a slow global wind
 *  - Leaves / petals / blossoms use photographic PNG sprites drawn with a
 *    simulated 3D tumble (rotation + scaleX flip)
 *  - Bubbles are large iridescent rainbow-rimmed glass circles with glow
 *  - Stars twinkle in place with warm gold glow and lens flares; shooting
 *    stars streak diagonally with long glowing gradient trails
 *  - Matrix rain: full-width katakana columns in rainbow hues with bright
 *    heads, mutating glyphs and fading trails
 *  - Plexus: slowly wandering nodes joined by distance-based links, plus
 *    live links to the pointer; palette adapts to light/dark theme
 */

type Mode = Exclude<EffectMode, "none">;

interface Sprite {
  img: CanvasImageSource;
  aspect: number; // w / h
}

interface Particle {
  spriteIdx: number;
  x: number;
  y: number;
  size: number; // drawn height in px
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rot: number;
  rotSpeed: number;
  flipPhase: number;
  flipSpeed: number;
  alpha: number;
  breathe: number; // bubbles only
  hue: number; // rainbow bubbles
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  traveled: number;
  maxDist: number;
  trail: number;
  alpha: number;
  size: number;
}

interface StarField {
  stars: Particle[];
  shooters: ShootingStar[];
  nextShootAt: number;
}

interface MatrixColumn {
  x: number;
  y: number; // head y (top of the leading glyph)
  speed: number;
  fontSize: number;
  glyphs: string[];
  hue: number;
  nextMutate: number;
}

interface PlexusNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const CONFIGS: Record<
  Mode,
  { count: number; size: [number, number]; speed: [number, number]; alpha: [number, number] }
> = {
  // Airy snowfall — translucent puffs mixed with crystal snowflakes
  snow: { count: 78, size: [1.6, 3.4], speed: [14, 34], alpha: [0.45, 0.85] },
  maple: { count: 20, size: [16, 26], speed: [26, 52], alpha: [0.7, 1] },
  sakura: { count: 34, size: [8, 14], speed: [20, 44], alpha: [0.65, 1] },
  bubbles: { count: 18, size: [11, 24], speed: [14, 30], alpha: [0.6, 1] },
  stars: { count: 0, size: [6, 16], speed: [0, 0], alpha: [0.45, 1] },
  matrix: { count: 0, size: [0, 0], speed: [0, 0], alpha: [0, 0] },
  plexus: { count: 0, size: [0, 0], speed: [0, 0], alpha: [0, 0] },
};

/** Sprite sets + spawn weights per sprite-based mode (matrix/plexus are procedural). */
const SPRITE_SETS: Partial<Record<Mode, { path: string; weight: number }[]>> = {
  maple: [
    { path: "/effects/maple-red.png", weight: 1 },
    { path: "/effects/maple-orange.png", weight: 1 },
    { path: "/effects/maple-yellow.png", weight: 1 },
  ],
  sakura: [
    { path: "/effects/sakura-petal.png", weight: 0.62 },
    { path: "/effects/sakura-blossom.png", weight: 0.24 },
    { path: "/effects/sakura-sprig.png", weight: 0.14 },
  ],
  bubbles: [{ path: "/effects/bubble.png", weight: 1 }],
  stars: [{ path: "/effects/star-glow.png", weight: 1 }],
};

/** Full-width katakana + digits for the matrix rain. */
const MATRIX_GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";

/** Overall opacity of the matrix layer so it never fights the app content. */
const MATRIX_ALPHA = 0.85;

/** Deterministic pseudo-random in [min, max). */
function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pickSpriteIdx(mode: Mode): number {
  const set = SPRITE_SETS[mode];
  if (!set) return 0;
  const total = set.reduce((s, e) => s + e.weight, 0);
  let r = Math.random() * total;
  for (let i = 0; i < set.length; i++) {
    r -= set[i].weight;
    if (r <= 0) return i;
  }
  return 0;
}

/* ── Procedural sprites ──────────────────────────────────────────────── */

/** Soft translucent snow puff — replaces the old solid grey circles. */
function makeSnowPuff(): Sprite {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
  grad.addColorStop(0.2, "rgba(246, 249, 255, 0.6)");
  grad.addColorStop(0.48, "rgba(224, 231, 246, 0.26)");
  grad.addColorStop(1, "rgba(224, 231, 246, 0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return { img: c, aspect: 1 };
}

/** Crystal snowflake sprite — six-armed dendrite star with an icy glow. */
function makeSnowflakeSprite(variant: number): Sprite {
  const S = 96;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.translate(S / 2, S / 2);
  g.lineCap = "round";

  // Soft icy halo behind the crystal
  const halo = g.createRadialGradient(0, 0, 2, 0, 0, S / 2);
  halo.addColorStop(0, "rgba(216, 236, 255, 0.55)");
  halo.addColorStop(0.45, "rgba(202, 228, 255, 0.18)");
  halo.addColorStop(1, "rgba(202, 228, 255, 0)");
  g.fillStyle = halo;
  g.fillRect(-S / 2, -S / 2, S, S);

  g.strokeStyle = "rgba(255, 255, 255, 0.95)";
  g.shadowColor = "rgba(186, 220, 255, 0.9)";
  g.shadowBlur = 5;

  const R = 40;
  for (let arm = 0; arm < 6; arm++) {
    const a = (arm * Math.PI) / 3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    // Main spine
    g.lineWidth = 2.3;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(ca * R, sa * R);
    g.stroke();
    // Paired side branches
    const branch = (dist: number, len: number, spread: number) => {
      const bx = ca * dist;
      const by = sa * dist;
      g.lineWidth = 1.4;
      for (const sign of [-1, 1]) {
        const ba = a + spread * sign;
        g.beginPath();
        g.moveTo(bx, by);
        g.lineTo(bx + Math.cos(ba) * len, by + Math.sin(ba) * len);
        g.stroke();
      }
    };
    if (variant === 0) {
      branch(R * 0.38, R * 0.3, 0.9);
      branch(R * 0.62, R * 0.26, 0.85);
      branch(R * 0.82, R * 0.18, 0.8);
    } else if (variant === 1) {
      branch(R * 0.45, R * 0.34, 1.05);
      branch(R * 0.7, R * 0.22, 0.9);
      // Diamond plate near the tip
      g.save();
      g.translate(ca * R * 0.88, sa * R * 0.88);
      g.rotate(a);
      g.fillStyle = "rgba(255, 255, 255, 0.85)";
      g.beginPath();
      g.moveTo(0, -3.4);
      g.lineTo(3.4, 0);
      g.lineTo(0, 3.4);
      g.lineTo(-3.4, 0);
      g.closePath();
      g.fill();
      g.restore();
    } else {
      branch(R * 0.32, R * 0.26, 0.95);
      branch(R * 0.55, R * 0.2, 0.85);
      branch(R * 0.76, R * 0.14, 0.8);
    }
  }

  // Hexagonal core
  g.fillStyle = "rgba(255, 255, 255, 0.9)";
  g.beginPath();
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3;
    const px = Math.cos(a) * 5.5;
    const py = Math.sin(a) * 5.5;
    if (k === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
  g.fill();

  // Warm glints — light catching the crystal edges
  g.shadowBlur = 0;
  g.fillStyle = "rgba(255, 226, 170, 0.5)";
  for (let k = 0; k < 3; k++) {
    const a = rand(0, Math.PI * 2);
    const rr = rand(10, R * 0.85);
    g.beginPath();
    g.arc(Math.cos(a) * rr, Math.sin(a) * rr, 1.1, 0, Math.PI * 2);
    g.fill();
  }

  return { img: c, aspect: 1 };
}

function makeParticle(mode: Mode, w: number, h: number, spawnAnywhere = false): Particle {
  const cfg = CONFIGS[mode];
  const p: Particle = {
    spriteIdx: pickSpriteIdx(mode),
    x: rand(0, w),
    y: spawnAnywhere ? rand(0, h) : rand(-30, -12),
    size: rand(cfg.size[0], cfg.size[1]),
    speedY: rand(cfg.speed[0], cfg.speed[1]),
    swayAmp: 0,
    swayFreq: 0,
    swayPhase: rand(0, Math.PI * 2),
    rot: rand(0, Math.PI * 2),
    rotSpeed: 0,
    flipPhase: rand(0, Math.PI * 2),
    flipSpeed: 0,
    alpha: rand(cfg.alpha[0], cfg.alpha[1]),
    breathe: rand(0, Math.PI * 2),
    hue: rand(0, 360),
  };

  if (mode === "snow") {
    // Mix soft puffs with crystal snowflakes (~40% of the snowfall)
    if (Math.random() < 0.42) {
      p.spriteIdx = 1 + Math.floor(Math.random() * 3);
      p.size = rand(10, 18);
      p.swayAmp = rand(10, 20);
      p.swayFreq = rand(0.3, 0.8);
      p.rotSpeed = rand(-0.6, 0.6);
      p.speedY = rand(12, 26);
      p.alpha = rand(0.6, 0.95);
    } else {
      p.swayAmp = rand(5, 12);
      p.swayFreq = rand(0.4, 1.1);
      // Nearer flakes (bigger) fall faster — subtle parallax
      p.speedY *= 0.8 + (p.size / cfg.size[1]) * 0.4;
    }
  } else if (mode === "maple") {
    p.swayAmp = rand(26, 52);
    p.swayFreq = rand(0.45, 0.95);
    p.rotSpeed = rand(-0.9, 0.9);
    p.flipSpeed = rand(0.7, 1.6) * (Math.random() < 0.5 ? -1 : 1);
    p.speedY = rand(26, 52) * (0.85 + (p.size / cfg.size[1]) * 0.3);
  } else if (mode === "sakura") {
    const isBlossom = p.spriteIdx > 0;
    if (isBlossom) {
      p.size = rand(17, 26);
      p.swayAmp = rand(16, 30);
      p.swayFreq = rand(0.6, 1.0);
      p.rotSpeed = rand(-0.5, 0.5);
      p.flipSpeed = rand(0.4, 0.8) * (Math.random() < 0.5 ? -1 : 1);
      p.speedY = rand(26, 48);
    } else {
      p.swayAmp = rand(16, 34);
      p.swayFreq = rand(1.4, 2.6); // petals flutter quickly
      p.rotSpeed = rand(-1.4, 1.4);
      p.flipSpeed = rand(1.4, 2.8) * (Math.random() < 0.5 ? -1 : 1);
      p.speedY = rand(20, 42);
    }
  } else if (mode === "bubbles") {
    p.swayAmp = rand(9, 20);
    p.swayFreq = rand(0.7, 1.5);
    p.y = spawnAnywhere ? rand(0, h) : h + p.size * 2 + rand(4, 30);
    p.speedY = rand(14, 30);
  }
  return p;
}

function makeShootingStar(w: number, h: number): ShootingStar {
  const dir = Math.random() < 0.5 ? 1 : -1;
  const angle = rand(0.32, 0.68); // ~18°–39° below horizontal
  const speed = rand(460, 780);
  return {
    x: dir === 1 ? rand(-40, w * 0.72) : rand(w * 0.28, w + 40),
    y: rand(-30, h * 0.42),
    vx: Math.cos(angle) * speed * dir,
    vy: Math.sin(angle) * speed,
    traveled: 0,
    maxDist: rand(420, 860),
    trail: rand(150, 290),
    alpha: rand(0.75, 1),
    size: rand(11, 18),
  };
}

/* ── Matrix rain ─────────────────────────────────────────────────────── */

function makeMatrixColumns(w: number): MatrixColumn[] {
  const cols: MatrixColumn[] = [];
  const cell = 19; // horizontal spacing between columns
  const n = Math.ceil(w / cell);
  for (let i = 0; i < n; i++) {
    // Skip some columns for a sparser, more organic rain
    if (Math.random() < 0.18) continue;
    const fontSize = rand(11.5, 15);
    const len = Math.round(rand(6, 16));
    cols.push({
      x: i * cell + (cell - fontSize) / 2,
      y: rand(-600, 200),
      speed: rand(42, 148),
      fontSize,
      glyphs: Array.from(
        { length: len },
        () => MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)]
      ),
      // Full rainbow spread across the screen width
      hue: (i / n) * 360,
      nextMutate: rand(0.1, 0.6),
    });
  }
  return cols;
}

/* ── Plexus network ──────────────────────────────────────────────────── */

function makePlexusNodes(w: number, h: number): PlexusNode[] {
  const count = Math.max(34, Math.min(96, Math.round((w * h) / 19000)));
  return Array.from({ length: count }, () => {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(8, 26);
    return {
      x: rand(0, w),
      y: rand(0, h),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: Math.random() < 0.16 ? rand(3, 4.6) : rand(1.7, 2.9),
    };
  });
}

/* ── Main component ──────────────────────────────────────────────────── */

export function ParticleEffects() {
  const effectMode = useSettings((s) => s.effectMode);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const spritesRef = useRef<Record<string, Sprite[]>>({});
  const particlesRef = useRef<Particle[]>([]);
  const starFieldRef = useRef<StarField | null>(null);
  const matrixRef = useRef<MatrixColumn[]>([]);
  const plexusRef = useRef<PlexusNode[]>([]);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const populatedKeyRef = useRef<string>("");
  const sizeRef = useRef({ w: 0, h: 0 });
  const [ready, setReady] = useState<Mode | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Prepare assets whenever the mode changes (cached across switches)
  useEffect(() => {
    if (!mounted || effectMode === "none") {
      setReady(null);
      return;
    }
    const mode = effectMode as Mode;
    let cancelled = false;

    const cached = spritesRef.current[mode];
    if (cached) {
      setReady(mode);
      return;
    }

    // Procedural modes need no network assets
    if (mode === "snow") {
      spritesRef.current.snow = [
        makeSnowPuff(),
        makeSnowflakeSprite(0),
        makeSnowflakeSprite(1),
        makeSnowflakeSprite(2),
      ];
      setReady("snow");
      return;
    }
    if (mode === "matrix" || mode === "plexus") {
      setReady(mode);
      return;
    }

    const set = SPRITE_SETS[mode] ?? [];
    Promise.all(
      set.map(
        (entry) =>
          new Promise<Sprite | null>((resolve) => {
            const img = new Image();
            img.onload = () =>
              resolve({ img, aspect: img.naturalWidth / img.naturalHeight });
            img.onerror = () => resolve(null);
            img.src = assetUrl(entry.path);
          })
      )
    ).then((results) => {
      if (cancelled) return;
      const ok = results.filter(Boolean) as Sprite[];
      if (ok.length === 0) return; // all failed — stay quiet
      spritesRef.current[mode] = ok;
      setReady(mode);
    });

    return () => {
      cancelled = true;
    };
  }, [effectMode, mounted]);

  // Main animation loop
  useEffect(() => {
    if (!mounted || !ready || ready !== effectMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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

    const mode = ready as Mode;
    const { w, h } = sizeRef.current;

    // (Re)populate particles when the mode changes or window is resized
    const key = `pop-${mode}-${w}`;
    if (populatedKeyRef.current !== key) {
      if (mode === "stars") {
        // Static twinkling star field
        const count = Math.max(70, Math.min(170, Math.round((w * h) / 13000)));
        const stars: Particle[] = Array.from({ length: count }, () => {
          const big = Math.random() < 0.12;
          const p = makeParticle("snow", w, h, true); // reuse struct
          p.size = big ? rand(14, 22) : rand(6, 13);
          p.alpha = big ? rand(0.75, 1) : rand(0.45, 0.9);
          p.swayFreq = rand(0.35, 1.7); // twinkle speed
          p.spriteIdx = 0;
          return p;
        });
        starFieldRef.current = { stars, shooters: [], nextShootAt: 0.4 };
        particlesRef.current = [];
      } else if (mode === "matrix") {
        matrixRef.current = makeMatrixColumns(w);
        particlesRef.current = [];
      } else if (mode === "plexus") {
        plexusRef.current = makePlexusNodes(w, h);
        particlesRef.current = [];
      } else {
        particlesRef.current = Array.from(
          { length: CONFIGS[mode].count },
          () => makeParticle(mode, w, h, true)
        );
        starFieldRef.current = null;
      }
      populatedKeyRef.current = key;
    }

    // Plexus: track the pointer so nodes can link to it
    const trackPointer = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const clearPointer = () => {
      pointerRef.current = null;
    };
    if (mode === "plexus") {
      window.addEventListener("pointermove", trackPointer, { passive: true });
      window.addEventListener("pointerdown", trackPointer, { passive: true });
      window.addEventListener("blur", clearPointer);
      document.documentElement.addEventListener("pointerleave", clearPointer);
    }

    let last = performance.now();
    let elapsed = 0;

    function drawSpriteCentered(
      sprite: Sprite,
      p: Particle,
      scale: number,
      alpha: number
    ) {
      const dh = p.size * scale;
      const dw = dh * sprite.aspect;
      ctx!.save();
      ctx!.translate(p.x, p.y);
      ctx!.rotate(p.rot);
      const flip = Math.cos(p.flipPhase);
      if (Math.abs(flip) < 0.08) {
        ctx!.restore();
        return;
      }
      ctx!.scale(Math.max(Math.abs(flip), 0.08) * (flip < 0 ? -1 : 1), 1);
      ctx!.globalAlpha = alpha;
      ctx!.drawImage(sprite.img, -dw / 2, -dh / 2, dw, dh);
      ctx!.restore();
    }

    function frame(now: number) {
      const c = canvasRef.current;
      const ctx2 = c?.getContext("2d");
      if (!ctx2) return;
      const { w: cw, h: ch } = sizeRef.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      ctx2.clearRect(0, 0, cw, ch);
      const sprites = spritesRef.current[mode] ?? [];

      if (mode === "stars") {
        drawStarsFrame(ctx2, cw, ch, dt, elapsed, sprites[0]);
      } else if (mode === "matrix") {
        drawMatrixFrame(ctx2, cw, ch, dt, elapsed);
      } else if (mode === "plexus") {
        drawPlexusFrame(ctx2, cw, ch, dt);
      } else {
        drawFallingFrame(ctx2, cw, ch, dt, mode, sprites);
      }

      ctx2.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(frame);
    }

    /* Falling modes: snow / maple / sakura / bubbles */
    function drawFallingFrame(
      ctx2: CanvasRenderingContext2D,
      cw: number,
      ch: number,
      dt: number,
      mode: Mode,
      sprites: Sprite[]
    ) {
      const ps = particlesRef.current;
      // Slow global wind for snow — breathes left and right over time
      const wind = mode === "snow" ? Math.sin(elapsed * 0.12) * 9 + 4 : 0;

      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        const sprite = sprites[p.spriteIdx % sprites.length];

        // Motion
        p.swayPhase += dt * p.swayFreq * Math.PI * 2;
        p.rot += p.rotSpeed * dt;
        p.flipPhase += p.flipSpeed * dt;
        const sway = Math.sin(p.swayPhase) * p.swayAmp;

        if (mode === "bubbles") {
          p.breathe += dt * 1.6;
          p.y -= p.speedY * dt;
          p.x += sway * dt * 1.4;
          p.rot = Math.sin(p.swayPhase * 0.5) * 0.12;
        } else {
          p.y += p.speedY * dt;
          if (mode === "snow") {
            // Sway + wind; larger (nearer) flakes catch more wind
            const windScale =
              p.spriteIdx === 0
                ? 0.45 + (p.size / CONFIGS.snow.size[1]) * 0.75
                : 0.7 + (p.size / 18) * 0.5;
            p.x += (sway + wind * windScale) * dt;
          } else {
            p.x += sway * dt;
          }
        }

        // Recycle
        if (mode === "bubbles") {
          if (p.y + p.size * 2 < -14) {
            ps[i] = makeParticle(mode, cw, ch, false);
            continue;
          }
        } else if (p.y - p.size * 3 > ch + 24) {
          ps[i] = makeParticle(mode, cw, ch, false);
          continue;
        }
        if (p.x < -60) p.x = cw + 40;
        if (p.x > cw + 60) p.x = -40;

        if (!sprite) continue;

        // Light catch: dim slightly when edge-on
        const flipFace = Math.abs(Math.cos(p.flipPhase));
        const alpha = p.alpha * (0.72 + 0.28 * flipFace);

        if (mode === "snow") {
          if (p.spriteIdx === 0) {
            // Soft translucent puff — p.size is the bright core, halo is ~3x wider
            const d = p.size * 6;
            ctx2.save();
            ctx2.globalAlpha = p.alpha;
            ctx2.drawImage(sprite.img, p.x - d / 2, p.y - d / 2, d, d);
            ctx2.restore();
          } else {
            // Crystal snowflake: glowing halo + slowly rotating dendrite star
            const d = p.size * 1.7;
            ctx2.save();
            ctx2.translate(p.x, p.y);
            ctx2.rotate(p.rot);
            const halo = ctx2.createRadialGradient(0, 0, 0, 0, 0, d * 0.8);
            halo.addColorStop(0, `rgba(224, 240, 255, ${0.5 * p.alpha})`);
            halo.addColorStop(1, "rgba(224, 240, 255, 0)");
            ctx2.fillStyle = halo;
            ctx2.fillRect(-d * 0.8, -d * 0.8, d * 1.6, d * 1.6);
            ctx2.globalAlpha = p.alpha;
            ctx2.drawImage(sprite.img, -d / 2, -d / 2, d, d);
            ctx2.restore();
          }
        } else if (mode === "bubbles") {
          const breatheScale = 1 + Math.sin(p.breathe) * 0.045;
          drawBubbleProc(ctx2, p, alpha, breatheScale);
        } else {
          drawSpriteCentered(sprite, p, 1, alpha);
        }

        // Sakura petals: tiny white glint when catching light
        if (mode === "sakura" && p.spriteIdx === 0 && flipFace > 0.94) {
          ctx2.save();
          ctx2.globalAlpha = (flipFace - 0.94) * 2.2 * p.alpha;
          ctx2.fillStyle = "#ffffff";
          ctx2.beginPath();
          ctx2.arc(p.x, p.y, p.size * 0.16, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.restore();
        }
      }
    }

    /* Bubbles — large iridescent glass circles: rainbow film, dual-hue rim,
       glossy arc, sparkle and a soft rainbow outer glow. */
    function drawBubbleProc(
      ctx2: CanvasRenderingContext2D,
      p: Particle,
      alpha: number,
      breatheScale: number
    ) {
      const s = p.size * breatheScale;
      const hue2 = (p.hue + 140) % 360;
      ctx2.save();
      ctx2.translate(p.x, p.y);
      ctx2.rotate(p.rot);
      // Soft rainbow outer glow
      const og = ctx2.createRadialGradient(0, 0, s * 0.7, 0, 0, s * 1.55);
      og.addColorStop(0, `hsla(${p.hue}, 95%, 80%, ${0.2 * alpha})`);
      og.addColorStop(0.55, `hsla(${hue2}, 95%, 78%, ${0.1 * alpha})`);
      og.addColorStop(1, "hsla(0, 0%, 100%, 0)");
      ctx2.fillStyle = og;
      ctx2.beginPath();
      ctx2.arc(0, 0, s * 1.55, 0, Math.PI * 2);
      ctx2.fill();
      // Iridescent film — hue shifts across the bubble surface
      const fg = ctx2.createRadialGradient(-s * 0.3, -s * 0.35, s * 0.1, 0, 0, s);
      fg.addColorStop(0, `hsla(${p.hue}, 90%, 92%, ${0.1 * alpha})`);
      fg.addColorStop(0.55, `hsla(${(p.hue + 60) % 360}, 90%, 82%, ${0.16 * alpha})`);
      fg.addColorStop(1, `hsla(${hue2}, 95%, 76%, ${0.24 * alpha})`);
      ctx2.fillStyle = fg;
      ctx2.beginPath();
      ctx2.arc(0, 0, s, 0, Math.PI * 2);
      ctx2.fill();
      // Rainbow rim — two complementary hues around the glass edge
      ctx2.lineWidth = Math.max(1.1, s * 0.11);
      ctx2.globalAlpha = 0.9 * alpha;
      ctx2.strokeStyle = `hsl(${p.hue}, 90%, 72%)`;
      ctx2.beginPath();
      ctx2.arc(0, 0, s, 0, Math.PI * 2);
      ctx2.stroke();
      ctx2.globalAlpha = 0.65 * alpha;
      ctx2.strokeStyle = `hsl(${hue2}, 90%, 68%)`;
      ctx2.beginPath();
      ctx2.arc(0, 0, s * 0.93, Math.PI * 0.15, Math.PI * 1.05);
      ctx2.stroke();
      // Glossy highlight arc
      ctx2.globalAlpha = alpha;
      ctx2.strokeStyle = "rgba(255, 255, 255, 0.95)";
      ctx2.lineWidth = Math.max(0.9, s * 0.11);
      ctx2.beginPath();
      ctx2.arc(0, 0, s * 0.72, Math.PI * 1.05, Math.PI * 1.5);
      ctx2.stroke();
      // Sparkle dot
      ctx2.fillStyle = "#ffffff";
      ctx2.beginPath();
      ctx2.arc(-s * 0.32, -s * 0.4, Math.max(0.8, s * 0.1), 0, Math.PI * 2);
      ctx2.fill();
      ctx2.restore();
    }

    /* Stars: twinkling field + shooting stars */
    function drawStarsFrame(
      ctx2: CanvasRenderingContext2D,
      cw: number,
      ch: number,
      dt: number,
      t: number,
      glowSprite: Sprite | undefined
    ) {
      const field = starFieldRef.current;
      if (!field) return;

      // Twinkling stars — saturated sprite + solid amber core dot so they
      // stay visible on light backgrounds too
      if (glowSprite) {
        for (const s of field.stars) {
          const tw = 0.5 + 0.5 * Math.sin(t * s.swayFreq * Math.PI * 2 + s.swayPhase);
          const alpha = s.alpha * (0.45 + 0.55 * Math.pow(tw, 1.4));
          const scale = 0.85 + 0.3 * tw;
          const dh = s.size * scale;
          const dw = dh * glowSprite.aspect;
          ctx2.save();
          ctx2.translate(s.x, s.y);
          ctx2.globalAlpha = alpha;
          ctx2.drawImage(glowSprite.img, -dw / 2, -dh / 2, dw, dh);
          // Solid core dot (amber) — guarantees visibility on any background
          const coreR = s.size > 12 ? 2.2 : 1.3;
          ctx2.globalAlpha = Math.min(1, alpha * 1.15);
          ctx2.fillStyle = s.size > 12 ? "#ffb765" : "#ffc98a";
          ctx2.beginPath();
          ctx2.arc(0, 0, coreR, 0, Math.PI * 2);
          ctx2.fill();
          // Lens-flare cross on the brightest stars for extra glow
          if (s.size > 12) {
            const fl = s.size * (0.9 + 0.55 * tw);
            const lg = ctx2.createLinearGradient(-fl, 0, fl, 0);
            lg.addColorStop(0, "rgba(255, 205, 130, 0)");
            lg.addColorStop(0.5, `rgba(255, 232, 180, ${0.8 * alpha})`);
            lg.addColorStop(1, "rgba(255, 205, 130, 0)");
            ctx2.strokeStyle = lg;
            ctx2.lineWidth = 1.1;
            ctx2.beginPath();
            ctx2.moveTo(-fl, 0);
            ctx2.lineTo(fl, 0);
            ctx2.stroke();
            const lg2 = ctx2.createLinearGradient(0, -fl, 0, fl);
            lg2.addColorStop(0, "rgba(255, 205, 130, 0)");
            lg2.addColorStop(0.5, `rgba(255, 232, 180, ${0.8 * alpha})`);
            lg2.addColorStop(1, "rgba(255, 205, 130, 0)");
            ctx2.strokeStyle = lg2;
            ctx2.beginPath();
            ctx2.moveTo(0, -fl);
            ctx2.lineTo(0, fl);
            ctx2.stroke();
          }
          ctx2.restore();
        }
      }

      // Shooting stars
      field.nextShootAt -= dt;
      if (field.nextShootAt <= 0 && field.shooters.length < 7) {
        field.shooters.push(makeShootingStar(cw, ch));
        // Busy sky: occasionally launch a pair together
        if (Math.random() < 0.35 && field.shooters.length < 7) {
          field.shooters.push(makeShootingStar(cw, ch));
        }
        field.nextShootAt = rand(0.5, 1.6);
      }

      for (let i = field.shooters.length - 1; i >= 0; i--) {
        const s = field.shooters[i];
        const step = Math.hypot(s.vx, s.vy) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.traveled += step;

        // Fade in fast, fade out near the end of its journey
        const inFade = Math.min(1, s.traveled / (s.maxDist * 0.12));
        const outFade = Math.min(1, (s.maxDist - s.traveled) / (s.maxDist * 0.3));
        const alpha = s.alpha * inFade * Math.max(0, outFade);

        const speed = Math.hypot(s.vx, s.vy);
        const tx = s.x - (s.vx / speed) * s.trail;
        const ty = s.y - (s.vy / speed) * s.trail;

        if (alpha > 0.02) {
          ctx2.save();
          ctx2.lineCap = "round";
          // Wide soft glow beneath the whole trail
          ctx2.strokeStyle = `rgba(255, 190, 110, ${0.2 * alpha})`;
          ctx2.lineWidth = 8;
          ctx2.beginPath();
          ctx2.moveTo(s.x, s.y);
          ctx2.lineTo(tx, ty);
          ctx2.stroke();
          // Gradient trail — saturated amber so it reads on light backgrounds
          const grad = ctx2.createLinearGradient(s.x, s.y, tx, ty);
          grad.addColorStop(0, `rgba(255, 248, 230, ${0.95 * alpha})`);
          grad.addColorStop(0.22, `rgba(255, 208, 130, ${0.75 * alpha})`);
          grad.addColorStop(0.6, `rgba(255, 176, 84, ${0.35 * alpha})`);
          grad.addColorStop(1, "rgba(255, 160, 60, 0)");
          ctx2.strokeStyle = grad;
          ctx2.lineWidth = 3;
          ctx2.beginPath();
          ctx2.moveTo(s.x, s.y);
          ctx2.lineTo(tx, ty);
          ctx2.stroke();
          // Bright core line
          ctx2.strokeStyle = `rgba(255, 255, 255, ${0.9 * alpha})`;
          ctx2.lineWidth = 1.5;
          ctx2.beginPath();
          ctx2.moveTo(s.x, s.y);
          ctx2.lineTo(
            s.x - (s.vx / speed) * s.trail * 0.45,
            s.y - (s.vy / speed) * s.trail * 0.45
          );
          ctx2.stroke();

          // Glowing head — big warm halo + sprite
          const hg = ctx2.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 1.4);
          hg.addColorStop(0, `rgba(255, 236, 200, ${0.8 * alpha})`);
          hg.addColorStop(1, "rgba(255, 200, 120, 0)");
          ctx2.fillStyle = hg;
          ctx2.fillRect(
            s.x - s.size * 1.4,
            s.y - s.size * 1.4,
            s.size * 2.8,
            s.size * 2.8
          );
          if (glowSprite) {
            const dh = s.size * 1.7;
            const dw = dh * glowSprite.aspect;
            ctx2.globalAlpha = alpha;
            ctx2.drawImage(glowSprite.img, s.x - dw / 2, s.y - dh / 2, dw, dh);
          }
          ctx2.globalAlpha = Math.min(1, alpha * 1.2);
          ctx2.fillStyle = "#ffffff";
          ctx2.beginPath();
          ctx2.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.restore();
        }

        if (
          s.traveled >= s.maxDist ||
          s.x < -s.trail - 60 ||
          s.x > cw + s.trail + 60 ||
          s.y > ch + s.trail
        ) {
          field.shooters.splice(i, 1);
        }
      }
    }

    /* Rainbow matrix rain — katakana columns with bright heads and fading
       trails; hue spreads across the screen width and slowly rotates. */
    function drawMatrixFrame(
      ctx2: CanvasRenderingContext2D,
      cw: number,
      ch: number,
      dt: number,
      t: number
    ) {
      const cols = matrixRef.current;
      ctx2.save();
      ctx2.textBaseline = "top";

      for (const col of cols) {
        col.y += col.speed * dt;

        // Occasionally mutate a glyph for that authentic digital-rain shimmer
        if (t >= col.nextMutate) {
          col.glyphs[Math.floor(Math.random() * col.glyphs.length)] =
            MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
          col.nextMutate = t + rand(0.12, 0.55);
        }

        const fs = col.fontSize;
        const hue = (col.hue + t * 12) % 360;
        const len = col.glyphs.length;
        ctx2.font = `500 ${fs}px "Hiragino Kaku Gothic ProN", "Noto Sans JP", monospace`;

        for (let k = 0; k < len; k++) {
          const gy = col.y - k * fs * 1.12;
          if (gy < -fs) break;
          if (gy > ch + fs) continue;
          const fade = 1 - k / len;
          if (k === 0) {
            // Bright head
            ctx2.fillStyle = `rgba(255, 255, 255, ${0.95 * MATRIX_ALPHA})`;
          } else if (k === 1) {
            ctx2.fillStyle = `hsla(${hue}, 100%, 80%, ${0.92 * MATRIX_ALPHA})`;
          } else {
            ctx2.fillStyle = `hsla(${hue}, 92%, 58%, ${fade * 0.85 * MATRIX_ALPHA})`;
          }
          ctx2.fillText(col.glyphs[k], col.x, gy);
        }

        // Soft glow around the head
        if (col.y > -fs && col.y < ch + fs) {
          const hx = col.x + fs / 2;
          const hy = col.y + fs / 2;
          const gr = fs * 1.2;
          const g = ctx2.createRadialGradient(hx, hy, 0, hx, hy, gr);
          g.addColorStop(0, `hsla(${hue}, 100%, 85%, ${0.3 * MATRIX_ALPHA})`);
          g.addColorStop(1, `hsla(${hue}, 100%, 70%, 0)`);
          ctx2.fillStyle = g;
          ctx2.fillRect(hx - gr, hy - gr, gr * 2, gr * 2);
        }

        // Column finished its fall — respawn above the viewport
        if (col.y - len * fs * 1.12 > ch) {
          col.y = rand(-500, -60);
          col.speed = rand(42, 148);
          col.fontSize = rand(11.5, 15);
          col.glyphs.length = Math.round(rand(6, 16));
          for (let m = 0; m < col.glyphs.length; m++) {
            if (!col.glyphs[m]) {
              col.glyphs[m] =
                MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
            }
          }
        }
      }
      ctx2.restore();
    }

    /* Plexus — drifting nodes joined by proximity links + pointer links.
       Palette adapts to the active light/dark theme every frame. */
    function drawPlexusFrame(
      ctx2: CanvasRenderingContext2D,
      cw: number,
      ch: number,
      dt: number
    ) {
      const nodes = plexusRef.current;
      const dark = document.documentElement.classList.contains("dark");
      const lineRGB = dark ? "196, 186, 235" : "122, 112, 158";
      const dotRGB = dark ? "226, 218, 255" : "99, 90, 138";
      const LINK = Math.min(155, Math.max(115, cw / 10));
      const LINK2 = LINK * LINK;

      // Move + bounce inside the viewport
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x <= n.r && n.vx < 0) n.vx = -n.vx;
        if (n.x >= cw - n.r && n.vx > 0) n.vx = -n.vx;
        if (n.y <= n.r && n.vy < 0) n.vy = -n.vy;
        if (n.y >= ch - n.r && n.vy > 0) n.vy = -n.vy;
      }

      // Proximity links
      ctx2.lineWidth = 1.6;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK2) {
            const strength = 1 - Math.sqrt(d2) / LINK;
            ctx2.strokeStyle = `rgba(${lineRGB}, ${strength * 0.5})`;
            ctx2.beginPath();
            ctx2.moveTo(a.x, a.y);
            ctx2.lineTo(b.x, b.y);
            ctx2.stroke();
          }
        }
      }

      // Links to the pointer
      const m = pointerRef.current;
      if (m) {
        const R = 200;
        for (const n of nodes) {
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const d = Math.hypot(dx, dy);
          if (d < R) {
            ctx2.strokeStyle = `rgba(${lineRGB}, ${(1 - d / R) * 0.55})`;
            ctx2.beginPath();
            ctx2.moveTo(n.x, n.y);
            ctx2.lineTo(m.x, m.y);
            ctx2.stroke();
          }
        }
      }

      // Nodes — soft halo on every dot, brighter cores
      for (const n of nodes) {
        if (n.r > 2.9) {
          ctx2.fillStyle = `rgba(${dotRGB}, 0.18)`;
          ctx2.beginPath();
          ctx2.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
          ctx2.fill();
        } else {
          ctx2.fillStyle = `rgba(${dotRGB}, 0.12)`;
          ctx2.beginPath();
          ctx2.arc(n.x, n.y, n.r * 2.4, 0, Math.PI * 2);
          ctx2.fill();
        }
        ctx2.fillStyle = `rgba(${dotRGB}, 0.85)`;
        ctx2.beginPath();
        ctx2.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx2.fill();
      }
    }

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", trackPointer);
      window.removeEventListener("pointerdown", trackPointer);
      window.removeEventListener("blur", clearPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
    };
  }, [effectMode, mounted, ready]);

  // Respect reduced motion preference — draw a static sparse layer
  useEffect(() => {
    if (!mounted || !ready || effectMode === "none") return;
    if (ready === "matrix" || ready === "plexus") return; // inherently animated
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { w, h } = sizeRef.current;
    ctx.clearRect(0, 0, w, h);
    const mode = ready as Mode;
    const sprites = spritesRef.current[mode] ?? [];
    if (!sprites.length) return;
    const cfg = CONFIGS[mode];
    const n = Math.floor(cfg.count / 3);
    for (let i = 0; i < n; i++) {
      const p = makeParticle(mode, w, h, true);
      const sprite = sprites[p.spriteIdx % sprites.length];
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      const scale = mode === "snow" ? (p.spriteIdx === 0 ? 6 : 1.7) : 1;
      const dh = p.size * scale;
      const dw = dh * sprite.aspect;
      ctx.drawImage(sprite.img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    }
  }, [effectMode, mounted, ready]);

  if (!mounted || effectMode === "none" || ready !== effectMode) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
}
