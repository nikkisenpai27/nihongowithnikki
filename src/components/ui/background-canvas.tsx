"use client";

import { useEffect, useRef } from "react";

/**
 * BackgroundCanvas — a tiny WebGL2 shader engine for decorative,
 * pointer-aware background scenes. Compiles a user-supplied GLSL
 * `scene(vec2 frag)` function against a preamble of shared helpers
 * (OKLab colour, hashing, compositing) and drives the standard
 * uniforms: uTime, uResolution, uPixelRatio, uPointer (x, y, presence),
 * uDark, uSurface (linear-RGB of the surface behind the canvas) and
 * uIntro (0→1 fade-in).
 *
 * Colours declared in `colors` accept any CSS colour (including
 * var(--…) references); they are resolved and converted to linear RGB
 * before upload. `uniforms` maps scalar float uniforms. `atlas` uploads
 * an image as sampler2D uAtlas (+ uAtlasSize). With reduced motion the
 * scene renders a single, fully-formed still frame (uTime = `still`).
 */

export interface BackgroundCanvasProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** GLSL body defining `vec4 scene(vec2 frag)` (device-pixel coords). */
  scene?: string;
  /** Reserved for simulation-style scenes. */
  simulation?: string;
  /** CSS colours uploaded as vec3 uniforms (linear RGB). */
  colors?: Record<string, string>;
  /** CSS colours uploaded as vec3[] uniforms (linear RGB). */
  palettes?: Record<string, string[]>;
  /** Scalar float uniforms. */
  uniforms?: Record<string, number>;
  /** Image URL uploaded as sampler2D `uAtlas` (+ vec2 `uAtlasSize`). */
  atlas?: string;
  /** Time in seconds the still frame represents under reduced motion. */
  still?: number;
}

const VERTEX = `#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const PREAMBLE = `#version 300 es
precision highp float;

out vec4 outColor;

#define TAU 6.283185307179586

uniform float uTime;
uniform float uDark;
uniform float uIntro;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform vec3 uSurface;
uniform vec3 uPointer;

// -- Hash without sine (Dave Hoskins) --
vec3 hash32(vec2 p) {
  uvec3 q = uvec3(
    floatBitsToUint(p.x),
    floatBitsToUint(p.y),
    floatBitsToUint(p.x) ^ floatBitsToUint(p.y));
  q = q * 1664525u + 1013904223u;
  q.x += q.y * q.z; q.y += q.z * q.x; q.z += q.x * q.y;
  q ^= q >> 16u;
  q.x += q.y * q.z; q.y += q.z * q.x; q.z += q.x * q.y;
  q ^= q >> 16u;
  q.x += q.y * q.z; q.y += q.z * q.x; q.z += q.x * q.y;
  q ^= q >> 16u;
  return vec3(q) * (1.0 / 4294967295.0);
}

// -- OKLab (linear sRGB <-> OKLab, Björn Ottosson) --
vec3 toOklab(vec3 c) {
  vec3 lms = vec3(
    dot(c, vec3(0.4122214708, 0.5363325363, 0.0514459929)),
    dot(c, vec3(0.2119034982, 0.6806995451, 0.1073969566)),
    dot(c, vec3(0.0883024619, 0.2817188376, 0.6299787005)));
  lms = sqrt(max(lms, vec3(0.0)));
  return vec3(
    lms.x * 0.2104542553 + lms.y * 0.7936177850 - lms.z * 0.0040720468,
    lms.x * -1.9779984951 + lms.y * 2.4285922050 + lms.z * 0.4505937099,
    lms.x * 0.0259040371 + lms.y * 0.7827717662 - lms.z * 0.8086757660);
}
vec3 fromOklab(vec3 lab) {
  vec3 lms = vec3(
    lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z,
    lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z,
    lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z);
  vec3 lms2 = lms * lms;
  return vec3(
    dot(lms2, vec3(4.0767416621, -3.3077115913, 0.2309699292)),
    dot(lms2, vec3(-1.2684380046, 2.6097574011, -0.3413193965)),
    dot(lms2, vec3(-0.0041960863, -0.7034186147, 1.7076147010)));
}

// Fragment position re-centred and scaled to CSS pixels.
vec2 centered(vec2 frag) {
  return (frag - 0.5 * uResolution) / uPixelRatio;
}

mat2 rotate(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// Premultiplied-alpha "over".
vec4 over(vec4 a, vec4 b) {
  float alpha = a.a + b.a * (1.0 - a.a);
  return vec4(a.rgb + b.rgb * (1.0 - a.a), alpha);
}

// Soft light veil, premultiplied.
vec4 glow(vec3 c, float s) {
  return vec4(c * s, s);
}
`;

const MAIN = `
void main() {
  vec4 c = clamp(scene(gl_FragCoord.xy), vec4(0.0), vec4(65504.0));
  float a = min(c.a, 1.0);
  vec3 rgb = a > 0.0 ? min(c.rgb / max(c.a, 1e-4), vec3(1.0)) : vec3(0.0);
  outColor = vec4(rgb, a);
}`;

const DEFAULT_SCENE = `
vec4 scene(vec2 frag) {
  return vec4(0.0);
}`;

// ---------------------------------------------------------------------------
// Colour helpers (CPU side)
// ---------------------------------------------------------------------------

let parseCtx: CanvasRenderingContext2D | null = null;
function getParseCtx(): CanvasRenderingContext2D | null {
  if (!parseCtx) {
    const c = document.createElement("canvas");
    parseCtx = c.getContext("2d");
  }
  return parseCtx;
}

/** Resolves `var(--x[, fallback])` against the element's computed style. */
function resolveColorSpec(spec: string, el: HTMLElement | null): string {
  const s = spec.trim();
  const m = s.match(/^var\((--[^,\s)]+)(?:,\s*([^)]+))?\)$/);
  if (m) {
    const target = el ?? document.documentElement;
    const v = getComputedStyle(target).getPropertyValue(m[1]).trim();
    if (v) return v;
    if (m[2]) return resolveColorSpec(m[2].trim(), el);
    return "#000000";
  }
  return s;
}

/** Any CSS colour -> sRGB floats (0..1). */
function cssToRgb(spec: string): [number, number, number] {
  const ctx = getParseCtx();
  if (!ctx) return [0, 0, 0];
  try {
    ctx.fillStyle = "#000000";
    ctx.fillStyle = spec;
    const s = ctx.fillStyle;
    if (s.startsWith("#")) {
      let h = s.slice(1);
      if (h.length === 3 || h.length === 4) {
        h = h
          .slice(0, 3)
          .split("")
          .map((ch) => ch + ch)
          .join("");
      }
      const n = parseInt(h, 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const parts = m[1]
        .split(/[\s,/]+/)
        .filter(Boolean)
        .map(parseFloat);
      if (parts.length >= 3 && parts.slice(0, 3).every((v) => !isNaN(v))) {
        return [parts[0] / 255, parts[1] / 255, parts[2] / 255];
      }
    }
  } catch {
    /* invalid colour */
  }
  return [0, 0, 0];
}

const toLinear = (c: number) =>
  c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

function cssToLinear(spec: string, el: HTMLElement | null): [number, number, number] {
  const [r, g, b] = cssToRgb(resolveColorSpec(spec, el));
  return [toLinear(r), toLinear(g), toLinear(b)];
}

/** Walks up from `el` to find the first opaque background colour. */
function surfaceColor(el: HTMLElement): { rgb: [number, number, number]; dark: boolean } {
  const dark =
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark");
  let node: HTMLElement | null = el;
  while (node) {
    const bg = getComputedStyle(node).backgroundColor;
    const m = bg.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
      const alpha = parts.length >= 4 ? parts[3] : 1;
      if (alpha > 0.5) {
        const rgb: [number, number, number] = [
          parts[0] / 255,
          parts[1] / 255,
          parts[2] / 255,
        ];
        return { rgb, dark };
      }
    }
    node = node.parentElement;
  }
  return { rgb: dark ? [0.05, 0.05, 0.07] : [0.98, 0.98, 0.97], dark };
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - Math.min(t, 1), 3);

// ---------------------------------------------------------------------------

export function BackgroundCanvas(props: BackgroundCanvasProps) {
  const {
    scene = DEFAULT_SCENE,
    simulation: _simulation,
    colors = {},
    palettes = {},
    uniforms = {},
    atlas,
    still,
    ...rest
  } = props;

  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let destroyed = false;
    let raf = 0;
    let gl: WebGL2RenderingContext | null = null;
    let observer: ResizeObserver | null = null;
    let classObserver: MutationObserver | null = null;
    const cleanups: (() => void)[] = [];

    try {
      gl = canvas.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: false,
        depth: false,
        stencil: false,
        antialias: false,
        preserveDrawingBuffer: false,
      });
    } catch {
      gl = null;
    }
    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    // -- program --
    const compile = (type: number, src: string) => {
      const sh = gl!.createShader(type)!;
      gl!.shaderSource(sh, src);
      gl!.compileShader(sh);
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS)) {
        console.warn("background-canvas shader:", gl!.getShaderInfoLog(sh));
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, PREAMBLE + scene + MAIN);
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("background-canvas link:", gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);

    const loc = (name: string) => gl!.getUniformLocation(program, name);

    // -- geometry --
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // -- static uniforms --
    gl.uniform1f(loc("uPixelRatio"), Math.min(window.devicePixelRatio || 1, 2));

    const surface = surfaceColor(canvas);
    gl.uniform1f(loc("uDark"), surface.dark ? 1 : 0);
    gl.uniform3f(loc("uSurface"), ...surface.rgb.map(toLinear) as [number, number, number]);

    for (const [name, spec] of Object.entries(colors)) {
      const l = loc(name);
      if (l) {
        const [r, g, b] = cssToLinear(spec, host);
        gl.uniform3f(l, r, g, b);
      }
    }
    for (const [name, list] of Object.entries(palettes)) {
      const l = loc(name);
      if (l) {
        const flat: number[] = [];
        for (const spec of list) flat.push(...cssToLinear(spec, host));
        gl.uniform3fv(l, new Float32Array(flat));
      }
    }
    for (const [name, value] of Object.entries(uniforms)) {
      const l = loc(name);
      if (l) gl.uniform1f(l, value);
    }

    // -- atlas texture --
    if (atlas) {
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([255, 255, 255, 255])
      );
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (destroyed) return;
        gl!.bindTexture(gl!.TEXTURE_2D, tex);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl!.useProgram(program);
        gl!.uniform1i(loc("uAtlas"), 0);
        gl!.uniform2f(loc("uAtlasSize"), img.width, img.height);
      };
      img.src = atlas;
    }

    // -- sizing --
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl!.viewport(0, 0, w, h);
        gl!.useProgram(program);
        gl!.uniform2f(loc("uResolution"), w, h);
        gl!.uniform1f(loc("uPixelRatio"), dpr);
        return true;
      }
      return false;
    };
    resize();
    observer = new ResizeObserver(() => {
      if (resize() && prefersReduced) renderStill();
    });
    observer.observe(host);

    // -- pointer --
    let px = -1e6;
    let py = -1e6;
    let lastMove = -1e9;
    const track = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      px = (e.clientX - rect.left) * dpr;
      py = (e.clientY - rect.top) * dpr;
      lastMove = performance.now();
    };
    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", track, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("pointermove", track);
      window.removeEventListener("pointerdown", track);
    });

    // -- theme changes re-resolve surface/dark --
    const refreshSurface = () => {
      const s = surfaceColor(canvas);
      gl!.useProgram(program);
      gl!.uniform1f(loc("uDark"), s.dark ? 1 : 0);
      gl!.uniform3f(loc("uSurface"), ...s.rgb.map(toLinear) as [number, number, number]);
    };
    classObserver = new MutationObserver(() => {
      refreshSurface();
      if (prefersReduced) renderStill();
    });
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // -- render --
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const prefersReduced = reducedMq.matches;

    const draw = (t: number, intro: number, pz: number) => {
      gl!.useProgram(program);
      gl!.bindVertexArray(vao);
      gl!.uniform1f(loc("uTime"), t);
      gl!.uniform1f(loc("uIntro"), intro);
      gl!.uniform3f(loc("uPointer"), px, py, pz);
      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    };

    const renderStill = () => {
      draw(still ?? 1.2, 1, 0);
    };

    if (prefersReduced) {
      renderStill();
    } else {
      const start = performance.now();
      let prev = start;
      let z = 0;
      const loop = (now: number) => {
        if (destroyed) return;
        const dt = Math.min((now - prev) / 1000, 0.05);
        prev = now;
        const t = (now - start) / 1000;
        const intro = easeOutCubic(t / 1.4);
        const target =
          now - lastMove < 1400 && px > -1e5 ? 1 : 0;
        z += (target - z) * Math.min(1, dt * 5);
        draw(t, intro, z);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    // -- cleanup --
    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      classObserver?.disconnect();
      for (const fn of cleanups) fn();
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
    // Scenes are static strings — run once per mount.
  }, []);

  return (
    <div ref={hostRef} {...rest}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
