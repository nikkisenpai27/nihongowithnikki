/* WebGL Fluid Background — dynamic wallpaper engine.
 *
 * Adapted from Pavel Dobryakov's WebGL-Fluid-Simulation (MIT) via the
 * WebGL-Fluid-Background fork by Thomas Kabalin, rewritten as a
 * self-contained TypeScript module that drives a single <canvas>:
 *   - pointer events are tracked on `window` (the wallpaper canvas sits
 *     behind the app, so it can never receive them directly),
 *   - the config file fetch, screenshot tooling, keyboard shortcuts and
 *     dithering-texture asset were removed,
 *   - transparent rendering clears to alpha 0 instead of drawing a
 *     checkerboard so the fluid floats over the app's own background,
 *   - periodic "auto splats" keep the fluid alive without interaction,
 *   - destroy() fully releases the GL context and listeners.
 */

"use client";

export interface FluidConfig {
  SIM_RESOLUTION: number;
  DYE_RESOLUTION: number;
  DENSITY_DISSIPATION: number;
  VELOCITY_DISSIPATION: number;
  PRESSURE: number;
  PRESSURE_ITERATIONS: number;
  CURL: number;
  SPLAT_RADIUS: number;
  SPLAT_FORCE: number;
  SHADING: boolean;
  COLORFUL: boolean;
  COLOR_UPDATE_SPEED: number;
  PAUSED: boolean;
  TRANSPARENT: boolean;
  BACK_COLOR: { r: number; g: number; b: number };
  BLOOM: boolean;
  BLOOM_ITERATIONS: number;
  BLOOM_RESOLUTION: number;
  BLOOM_INTENSITY: number;
  BLOOM_THRESHOLD: number;
  BLOOM_SOFT_KNEE: number;
  SUNRAYS: boolean;
  SUNRAYS_RESOLUTION: number;
  SUNRAYS_WEIGHT: number;
  RANDOM_COLORS: boolean;
  SPLAT_HUE: number;
}

export const DEFAULT_FLUID_CONFIG: FluidConfig = {
  SIM_RESOLUTION: 128,
  DYE_RESOLUTION: 1024,
  DENSITY_DISSIPATION: 1.2,
  VELOCITY_DISSIPATION: 1.2,
  PRESSURE: 0.25,
  PRESSURE_ITERATIONS: 20,
  CURL: 0,
  SPLAT_RADIUS: 0.15,
  SPLAT_FORCE: 6000,
  SHADING: true,
  COLORFUL: true,
  COLOR_UPDATE_SPEED: 10,
  PAUSED: false,
  TRANSPARENT: true,
  BACK_COLOR: { r: 255, g: 255, b: 255 },
  BLOOM: false,
  BLOOM_ITERATIONS: 8,
  BLOOM_RESOLUTION: 256,
  BLOOM_INTENSITY: 0.8,
  BLOOM_THRESHOLD: 0.6,
  BLOOM_SOFT_KNEE: 0.7,
  SUNRAYS: true,
  SUNRAYS_RESOLUTION: 196,
  SUNRAYS_WEIGHT: 1.0,
  RANDOM_COLORS: true,
  SPLAT_HUE: 0,
};

export interface FluidOptions {
  config?: Partial<FluidConfig>;
  /** Interval (ms) between ambient auto-splats. 0 disables. @default 2600 */
  autoSplatMs?: number;
  /** Ambient splat force scale (pointer splats keep full force). @default 0.55 */
  autoSplatStrength?: number;
}

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  attach(id: number): number;
}

interface DoubleFBO {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: FBO;
  write: FBO;
  swap(): void;
}

interface RGBAFormat {
  internalFormat: number;
  format: number;
}

interface PointerData {
  id: number;
  texcoordX: number;
  texcoordY: number;
  prevTexcoordX: number;
  prevTexcoordY: number;
  deltaX: number;
  deltaY: number;
  down: boolean;
  moved: boolean;
  color: { r: number; g: number; b: number };
}

export function createFluidSim(
  canvas: HTMLCanvasElement,
  options: FluidOptions = {}
): { destroy(): void } {
  const config: FluidConfig = { ...DEFAULT_FLUID_CONFIG, ...options.config };
  const autoSplatMs = options.autoSplatMs ?? 2600;
  const autoSplatStrength = options.autoSplatStrength ?? 0.55;

  const scaleByPixelRatio = (input: number) =>
    Math.floor(input * (window.devicePixelRatio || 1));

  function resizeCanvas(): boolean {
    const width = scaleByPixelRatio(canvas.clientWidth);
    const height = scaleByPixelRatio(canvas.clientHeight);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    return false;
  }
  resizeCanvas();

  // ------------------------------------------------------------------
  // GL context
  // ------------------------------------------------------------------
  const params: WebGLContextAttributes = {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
  };

  let gl = canvas.getContext("webgl2", params) as WebGL2RenderingContext | null;
  const isWebGL2 = !!gl;
  if (!gl) {
    gl = ((canvas.getContext("webgl", params) ??
      canvas.getContext("experimental-webgl", params)) as unknown) as WebGL2RenderingContext | null;
  }
  if (!gl) return { destroy() {} };

  const g0 = gl;

  let halfFloat: OES_texture_half_float | null = null;
  let supportLinearFiltering: OES_texture_float_linear | null = null;
  if (isWebGL2) {
    g0.getExtension("EXT_color_buffer_float");
    supportLinearFiltering = g0.getExtension("OES_texture_float_linear");
  } else {
    halfFloat = g0.getExtension("OES_texture_half_float");
    supportLinearFiltering = g0.getExtension("OES_texture_half_float_linear");
  }

  const halfFloatTexType = isWebGL2
    ? g0.HALF_FLOAT
    : halfFloat
      ? halfFloat.HALF_FLOAT_OES
      : g0.UNSIGNED_BYTE;

  function getSupportedFormat(
    internalFormat: number,
    format: number,
    type: number
  ): RGBAFormat | null {
    if (!supportRenderTextureFormat(internalFormat, format, type)) {
      if (isWebGL2) {
        if (internalFormat === g0.R16F)
          return getSupportedFormat(g0.RG16F, g0.RG, type);
        if (internalFormat === g0.RG16F)
          return getSupportedFormat(g0.RGBA16F, g0.RGBA, type);
      }
      return null;
    }
    return { internalFormat, format };
  }

  function supportRenderTextureFormat(
    internalFormat: number,
    format: number,
    type: number
  ): boolean {
    const texture = g0.createTexture();
    g0.bindTexture(g0.TEXTURE_2D, texture);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_MIN_FILTER, g0.NEAREST);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_MAG_FILTER, g0.NEAREST);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_WRAP_S, g0.CLAMP_TO_EDGE);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_WRAP_T, g0.CLAMP_TO_EDGE);
    g0.texImage2D(g0.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

    const fbo = g0.createFramebuffer();
    g0.bindFramebuffer(g0.FRAMEBUFFER, fbo);
    g0.framebufferTexture2D(
      g0.FRAMEBUFFER,
      g0.COLOR_ATTACHMENT0,
      g0.TEXTURE_2D,
      texture,
      0
    );
    return g0.checkFramebufferStatus(g0.FRAMEBUFFER) === g0.FRAMEBUFFER_COMPLETE;
  }

  const formatRGBA = isWebGL2
    ? getSupportedFormat(g0.RGBA16F, g0.RGBA, halfFloatTexType)
    : getSupportedFormat(g0.RGBA, g0.RGBA, halfFloatTexType);
  const formatRG = isWebGL2
    ? getSupportedFormat(g0.RG16F, g0.RG, halfFloatTexType)
    : formatRGBA;
  const formatR = isWebGL2
    ? getSupportedFormat(g0.R16F, g0.RED, halfFloatTexType)
    : formatRGBA;

  if (!formatRGBA || !formatRG || !formatR) {
    return { destroy() {} };
  }

  const ext = {
    formatRGBA,
    formatRG,
    formatR,
    halfFloatTexType,
    supportLinearFiltering: !!supportLinearFiltering,
  };

  function isMobile() {
    return /Mobi|Android/i.test(navigator.userAgent);
  }

  if (isMobile()) {
    config.DYE_RESOLUTION = 512;
  }
  if (!ext.supportLinearFiltering) {
    config.DYE_RESOLUTION = 512;
    config.SHADING = false;
    config.BLOOM = false;
    config.SUNRAYS = false;
  }

  // ------------------------------------------------------------------
  // Shaders / programs
  // ------------------------------------------------------------------
  function createProgram(
    vertexShader: WebGLShader,
    fragmentShader: WebGLShader
  ): WebGLProgram {
    const program = g0.createProgram()!;
    g0.attachShader(program, vertexShader);
    g0.attachShader(program, fragmentShader);
    g0.linkProgram(program);
    if (!g0.getProgramParameter(program, g0.LINK_STATUS))
      console.warn("fluid:", g0.getProgramInfoLog(program));
    return program;
  }

  function getUniforms(program: WebGLProgram) {
    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    const uniformCount = g0.getProgramParameter(
      program,
      g0.ACTIVE_UNIFORMS
    ) as number;
    for (let i = 0; i < uniformCount; i++) {
      const info = g0.getActiveUniform(program, i);
      if (!info) continue;
      uniforms[info.name] = g0.getUniformLocation(program, info.name);
    }
    return uniforms;
  }

  function compileShader(type: number, source: string, keywords?: string[]) {
    let src = source;
    if (keywords) {
      src = keywords.map((k) => `#define ${k}\n`).join("") + source;
    }
    const shader = g0.createShader(type)!;
    g0.shaderSource(shader, src);
    g0.compileShader(shader);
    if (!g0.getShaderParameter(shader, g0.COMPILE_STATUS))
      console.warn("fluid:", g0.getShaderInfoLog(shader));
    return shader;
  }

  const baseVertexShader = compileShader(
    g0.VERTEX_SHADER,
    `
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`
  );

  const blurVertexShader = compileShader(
    g0.VERTEX_SHADER,
    `
    precision highp float;

    attribute vec2 aPosition;
    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform vec2 texelSize;

    void main () {
        vUv = aPosition * 0.5 + 0.5;
        float offset = 1.33333333;
        vL = vUv - texelSize * offset;
        vR = vUv + texelSize * offset;
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
`
  );

  const blurShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = texture2D(uTexture, vUv) * 0.29411764;
        sum += texture2D(uTexture, vL) * 0.35294117;
        sum += texture2D(uTexture, vR) * 0.35294117;
        gl_FragColor = sum;
    }
`
  );

  const copyShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        gl_FragColor = texture2D(uTexture, vUv);
    }
`
  );

  const clearShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;

    void main () {
        gl_FragColor = value * texture2D(uTexture, vUv);
    }
`
  );

  const colorShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;

    uniform vec4 color;

    void main () {
        gl_FragColor = color;
    }
`
  );

  const displayShaderSource = `
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform sampler2D uBloom;
    uniform sampler2D uSunrays;
    uniform sampler2D uDithering;
    uniform vec2 ditherScale;
    uniform vec2 texelSize;

    vec3 linearToGamma (vec3 color) {
        color = max(color, vec3(0));
        return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
    }

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;

    #ifdef SHADING
        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;

        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);

        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);

        float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
        c *= diffuse;
    #endif

    #ifdef BLOOM
        vec3 bloom = texture2D(uBloom, vUv).rgb;
    #endif

    #ifdef SUNRAYS
        float sunrays = texture2D(uSunrays, vUv).r;
        c *= sunrays;
    #ifdef BLOOM
        bloom *= sunrays;
    #endif
    #endif

    #ifdef BLOOM
        float noise = texture2D(uDithering, vUv * ditherScale).r;
        noise = noise * 2.0 - 1.0;
        bloom += noise / 255.0;
        bloom = linearToGamma(bloom);
        c += bloom;
    #endif

        float a = max(c.r, max(c.g, c.b));
        gl_FragColor = vec4(c, a);
    }
`;

  const bloomPrefilterShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform vec3 curve;
    uniform float threshold;

    void main () {
        vec3 c = texture2D(uTexture, vUv).rgb;
        float br = max(c.r, max(c.g, c.b));
        float rq = clamp(br - curve.x, 0.0, curve.y);
        rq = curve.z * rq * rq;
        c *= max(rq, br - threshold) / max(br, 0.0001);
        gl_FragColor = vec4(c, 0.0);
    }
`
  );

  const bloomBlurShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum;
    }
`
  );

  const bloomFinalShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uTexture;
    uniform float intensity;

    void main () {
        vec4 sum = vec4(0.0);
        sum += texture2D(uTexture, vL);
        sum += texture2D(uTexture, vR);
        sum += texture2D(uTexture, vT);
        sum += texture2D(uTexture, vB);
        sum *= 0.25;
        gl_FragColor = sum * intensity;
    }
`
  );

  const sunraysMaskShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;

    void main () {
        vec4 c = texture2D(uTexture, vUv);
        float br = max(c.r, max(c.g, c.b));
        c.a = 1.0 - min(max(br * 20.0, 0.0), 0.8);
        gl_FragColor = c;
    }
`
  );

  const sunraysShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform float weight;

    #define ITERATIONS 16

    void main () {
        float Density = 0.3;
        float Decay = 0.95;
        float Exposure = 0.7;

        vec2 coord = vUv;
        vec2 dir = vUv - 0.5;

        dir *= 1.0 / float(ITERATIONS) * Density;
        float illuminationDecay = 1.0;

        float color = texture2D(uTexture, vUv).a;

        for (int i = 0; i < ITERATIONS; i++)
        {
            coord -= dir;
            float col = texture2D(uTexture, coord).a;
            color += col * illuminationDecay * weight;
            illuminationDecay *= Decay;
        }

        gl_FragColor = vec4(color * Exposure, 0.0, 0.0, 1.0);
    }
`
  );

  const splatShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;

    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
    }
`
  );

  const advectionShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform vec2 dyeTexelSize;
    uniform float dt;
    uniform float dissipation;

    vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
        vec2 st = uv / tsize - 0.5;

        vec2 iuv = floor(st);
        vec2 fuv = fract(st);

        vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
        vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
        vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
        vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

        return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
    }

    void main () {
    #ifdef MANUAL_FILTERING
        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
        vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
        vec4 result = texture2D(uSource, coord);
    #endif
        float decay = 1.0 + dissipation * dt;
        gl_FragColor = result / decay;
    }`,
    ext.supportLinearFiltering ? undefined : ["MANUAL_FILTERING"]
  );

  const divergenceShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).x;
        float R = texture2D(uVelocity, vR).x;
        float T = texture2D(uVelocity, vT).y;
        float B = texture2D(uVelocity, vB).y;

        vec2 C = texture2D(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }

        float div = 0.5 * (R - L + T - B);
        gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
`
  );

  const curlShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uVelocity, vL).y;
        float R = texture2D(uVelocity, vR).y;
        float T = texture2D(uVelocity, vT).x;
        float B = texture2D(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
`
  );

  const vorticityShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision highp float;
    precision highp sampler2D;

    varying vec2 vUv;
    varying vec2 vL;
    varying vec2 vR;
    varying vec2 vT;
    varying vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;

    void main () {
        float L = texture2D(uCurl, vL).x;
        float R = texture2D(uCurl, vR).x;
        float T = texture2D(uCurl, vT).x;
        float B = texture2D(uCurl, vB).x;
        float C = texture2D(uCurl, vUv).x;

        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;

        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity += force * dt;
        velocity = min(max(velocity, -1000.0), 1000.0);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`
  );

  const pressureShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        float C = texture2D(uPressure, vUv).x;
        float divergence = texture2D(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
`
  );

  const gradientSubtractShader = compileShader(
    g0.FRAGMENT_SHADER,
    `
    precision mediump float;
    precision mediump sampler2D;

    varying highp vec2 vUv;
    varying highp vec2 vL;
    varying highp vec2 vR;
    varying highp vec2 vT;
    varying highp vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;

    void main () {
        float L = texture2D(uPressure, vL).x;
        float R = texture2D(uPressure, vR).x;
        float T = texture2D(uPressure, vT).x;
        float B = texture2D(uPressure, vB).x;
        vec2 velocity = texture2D(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
`
  );

  // ------------------------------------------------------------------
  // Blit
  // ------------------------------------------------------------------
  const blit = (() => {
    g0.bindBuffer(g0.ARRAY_BUFFER, g0.createBuffer());
    g0.bufferData(
      g0.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      g0.STATIC_DRAW
    );
    g0.bindBuffer(g0.ELEMENT_ARRAY_BUFFER, g0.createBuffer());
    g0.bufferData(
      g0.ELEMENT_ARRAY_BUFFER,
      new Uint16Array([0, 1, 2, 0, 2, 3]),
      g0.STATIC_DRAW
    );
    g0.vertexAttribPointer(0, 2, g0.FLOAT, false, 0, 0);
    g0.enableVertexAttribArray(0);

    return (target: FBO | null, clear = false) => {
      if (target == null) {
        g0.viewport(0, 0, g0.drawingBufferWidth, g0.drawingBufferHeight);
        g0.bindFramebuffer(g0.FRAMEBUFFER, null);
      } else {
        g0.viewport(0, 0, target.width, target.height);
        g0.bindFramebuffer(g0.FRAMEBUFFER, target.fbo);
      }
      if (clear) {
        g0.clearColor(0.0, 0.0, 0.0, 1.0);
        g0.clear(g0.COLOR_BUFFER_BIT);
      }
      g0.drawElements(g0.TRIANGLES, 6, g0.UNSIGNED_SHORT, 0);
    };
  })();

  // ------------------------------------------------------------------
  // Programs
  // ------------------------------------------------------------------
  class Program {
    uniforms: Record<string, WebGLUniformLocation | null>;
    program: WebGLProgram;
    constructor(vertexShader: WebGLShader, fragmentShader: WebGLShader) {
      this.program = createProgram(vertexShader, fragmentShader);
      this.uniforms = getUniforms(this.program);
    }
    bind() {
      g0.useProgram(this.program);
    }
  }

  class Material {
    vertexShader: WebGLShader;
    fragmentShaderSource: string;
    programs: Record<number, WebGLProgram> = {};
    activeProgram: WebGLProgram | null = null;
    uniforms: Record<string, WebGLUniformLocation | null> = {};
    constructor(vertexShader: WebGLShader, fragmentShaderSource: string) {
      this.vertexShader = vertexShader;
      this.fragmentShaderSource = fragmentShaderSource;
    }
    setKeywords(keywords: string[]) {
      let hash = 0;
      for (let i = 0; i < keywords.length; i++) hash += hashCode(keywords[i]);
      let program = this.programs[hash];
      if (program == null) {
        const fragmentShader = compileShader(
          g0.FRAGMENT_SHADER,
          this.fragmentShaderSource,
          keywords
        );
        program = createProgram(this.vertexShader, fragmentShader);
        this.programs[hash] = program;
      }
      if (program === this.activeProgram) return;
      this.uniforms = getUniforms(program);
      this.activeProgram = program;
    }
    bind() {
      g0.useProgram(this.activeProgram!);
    }
  }

  const blurProgram = new Program(blurVertexShader, blurShader);
  const copyProgram = new Program(baseVertexShader, copyShader);
  const clearProgram = new Program(baseVertexShader, clearShader);
  const colorProgram = new Program(baseVertexShader, colorShader);
  const bloomPrefilterProgram = new Program(
    baseVertexShader,
    bloomPrefilterShader
  );
  const bloomBlurProgram = new Program(baseVertexShader, bloomBlurShader);
  const bloomFinalProgram = new Program(baseVertexShader, bloomFinalShader);
  const sunraysMaskProgram = new Program(baseVertexShader, sunraysMaskShader);
  const sunraysProgram = new Program(baseVertexShader, sunraysShader);
  const splatProgram = new Program(baseVertexShader, splatShader);
  const advectionProgram = new Program(baseVertexShader, advectionShader);
  const divergenceProgram = new Program(baseVertexShader, divergenceShader);
  const curlProgram = new Program(baseVertexShader, curlShader);
  const vorticityProgram = new Program(baseVertexShader, vorticityShader);
  const pressureProgram = new Program(baseVertexShader, pressureShader);
  const gradienSubtractProgram = new Program(
    baseVertexShader,
    gradientSubtractShader
  );

  const displayMaterial = new Material(baseVertexShader, displayShaderSource);

  // 1x1 white dithering texture (bloom is off for the wallpaper; kept
  // so the render path stays functional without an external asset).
  const ditheringTexture = (() => {
    const texture = g0.createTexture()!;
    g0.bindTexture(g0.TEXTURE_2D, texture);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_MIN_FILTER, g0.LINEAR);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_MAG_FILTER, g0.LINEAR);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_WRAP_S, g0.REPEAT);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_WRAP_T, g0.REPEAT);
    g0.texImage2D(
      g0.TEXTURE_2D,
      0,
      g0.RGB,
      1,
      1,
      0,
      g0.RGB,
      g0.UNSIGNED_BYTE,
      new Uint8Array([255, 255, 255])
    );
    return { texture, width: 1, height: 1 };
  })();

  // ------------------------------------------------------------------
  // Framebuffers
  // ------------------------------------------------------------------
  let dye: DoubleFBO | null = null;
  let velocity: DoubleFBO | null = null;
  let divergence: FBO | null = null;
  let curl: FBO | null = null;
  let pressure: DoubleFBO | null = null;
  let bloom: FBO | null = null;
  let bloomFramebuffers: FBO[] = [];
  let sunrays: FBO | null = null;
  let sunraysTemp: FBO | null = null;

  function createFBO(
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): FBO {
    g0.activeTexture(g0.TEXTURE0);
    const texture = g0.createTexture()!;
    g0.bindTexture(g0.TEXTURE_2D, texture);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_MIN_FILTER, param);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_MAG_FILTER, param);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_WRAP_S, g0.CLAMP_TO_EDGE);
    g0.texParameteri(g0.TEXTURE_2D, g0.TEXTURE_WRAP_T, g0.CLAMP_TO_EDGE);
    g0.texImage2D(g0.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

    const fbo = g0.createFramebuffer()!;
    g0.bindFramebuffer(g0.FRAMEBUFFER, fbo);
    g0.framebufferTexture2D(
      g0.FRAMEBUFFER,
      g0.COLOR_ATTACHMENT0,
      g0.TEXTURE_2D,
      texture,
      0
    );
    g0.viewport(0, 0, w, h);
    g0.clear(g0.COLOR_BUFFER_BIT);

    return {
      texture,
      fbo,
      width: w,
      height: h,
      texelSizeX: 1.0 / w,
      texelSizeY: 1.0 / h,
      attach(id: number) {
        g0.activeTexture(g0.TEXTURE0 + id);
        g0.bindTexture(g0.TEXTURE_2D, texture);
        return id;
      },
    };
  }

  function createDoubleFBO(
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): DoubleFBO {
    let fbo1 = createFBO(w, h, internalFormat, format, type, param);
    let fbo2 = createFBO(w, h, internalFormat, format, type, param);
    return {
      width: w,
      height: h,
      texelSizeX: fbo1.texelSizeX,
      texelSizeY: fbo1.texelSizeY,
      get read() {
        return fbo1;
      },
      set read(value) {
        fbo1 = value;
      },
      get write() {
        return fbo2;
      },
      set write(value) {
        fbo2 = value;
      },
      swap() {
        const temp = fbo1;
        fbo1 = fbo2;
        fbo2 = temp;
      },
    };
  }

  function resizeFBO(
    target: FBO,
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): FBO {
    const newFBO = createFBO(w, h, internalFormat, format, type, param);
    copyProgram.bind();
    g0.uniform1i(copyProgram.uniforms.uTexture!, target.attach(0));
    blit(newFBO);
    return newFBO;
  }

  function resizeDoubleFBO(
    target: DoubleFBO,
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): DoubleFBO {
    if (target.width === w && target.height === h) return target;
    target.read = resizeFBO(
      target.read,
      w,
      h,
      internalFormat,
      format,
      type,
      param
    );
    target.write = createFBO(w, h, internalFormat, format, type, param);
    target.width = w;
    target.height = h;
    target.texelSizeX = 1.0 / w;
    target.texelSizeY = 1.0 / h;
    return target;
  }

  function initFramebuffers() {
    const simRes = getResolution(config.SIM_RESOLUTION);
    const dyeRes = getResolution(config.DYE_RESOLUTION);

    const texType = ext.halfFloatTexType;
    const rgba = ext.formatRGBA;
    const rg = ext.formatRG;
    const r = ext.formatR;
    const filtering = ext.supportLinearFiltering ? g0.LINEAR : g0.NEAREST;

    g0.disable(g0.BLEND);

    if (dye == null)
      dye = createDoubleFBO(
        dyeRes.width,
        dyeRes.height,
        rgba.internalFormat,
        rgba.format,
        texType,
        filtering
      );
    else
      dye = resizeDoubleFBO(
        dye,
        dyeRes.width,
        dyeRes.height,
        rgba.internalFormat,
        rgba.format,
        texType,
        filtering
      );

    if (velocity == null)
      velocity = createDoubleFBO(
        simRes.width,
        simRes.height,
        rg.internalFormat,
        rg.format,
        texType,
        filtering
      );
    else
      velocity = resizeDoubleFBO(
        velocity,
        simRes.width,
        simRes.height,
        rg.internalFormat,
        rg.format,
        texType,
        filtering
      );

    divergence = createFBO(
      simRes.width,
      simRes.height,
      r.internalFormat,
      r.format,
      texType,
      g0.NEAREST
    );
    curl = createFBO(
      simRes.width,
      simRes.height,
      r.internalFormat,
      r.format,
      texType,
      g0.NEAREST
    );
    pressure = createDoubleFBO(
      simRes.width,
      simRes.height,
      r.internalFormat,
      r.format,
      texType,
      g0.NEAREST
    );

    initBloomFramebuffers();
    initSunraysFramebuffers();
  }

  function initBloomFramebuffers() {
    const res = getResolution(config.BLOOM_RESOLUTION);
    const texType = ext.halfFloatTexType;
    const rgba = ext.formatRGBA;
    const filtering = ext.supportLinearFiltering ? g0.LINEAR : g0.NEAREST;

    bloom = createFBO(
      res.width,
      res.height,
      rgba.internalFormat,
      rgba.format,
      texType,
      filtering
    );

    bloomFramebuffers = [];
    for (let i = 0; i < config.BLOOM_ITERATIONS; i++) {
      const width = res.width >> (i + 1);
      const height = res.height >> (i + 1);
      if (width < 2 || height < 2) break;
      bloomFramebuffers.push(
        createFBO(width, height, rgba.internalFormat, rgba.format, texType, filtering)
      );
    }
  }

  function initSunraysFramebuffers() {
    const res = getResolution(config.SUNRAYS_RESOLUTION);
    const texType = ext.halfFloatTexType;
    const r = ext.formatR;
    const filtering = ext.supportLinearFiltering ? g0.LINEAR : g0.NEAREST;

    sunrays = createFBO(
      res.width,
      res.height,
      r.internalFormat,
      r.format,
      texType,
      filtering
    );
    sunraysTemp = createFBO(
      res.width,
      res.height,
      r.internalFormat,
      r.format,
      texType,
      filtering
    );
  }

  // ------------------------------------------------------------------
  // Startup
  // ------------------------------------------------------------------
  function updateKeywords() {
    const displayKeywords: string[] = [];
    if (config.SHADING) displayKeywords.push("SHADING");
    if (config.BLOOM) displayKeywords.push("BLOOM");
    if (config.SUNRAYS) displayKeywords.push("SUNRAYS");
    displayMaterial.setKeywords(displayKeywords);
  }

  const pointers: PointerData[] = [newPointer()];
  const splatStack: number[] = [];

  function newPointer(): PointerData {
    return {
      id: -1,
      texcoordX: 0,
      texcoordY: 0,
      prevTexcoordX: 0,
      prevTexcoordY: 0,
      deltaX: 0,
      deltaY: 0,
      down: false,
      moved: false,
      color: { r: 30, g: 0, b: 300 },
    };
  }

  function generateColor() {
    if (config.RANDOM_COLORS) {
      const c = HSVtoRGB(Math.random(), 1.0, 1.0);
      c.r *= 0.15;
      c.g *= 0.15;
      c.b *= 0.15;
      return c;
    }
    const c = HSVtoRGB(config.SPLAT_HUE, 1.0, 1.0);
    c.r *= 0.15;
    c.g *= 0.15;
    c.b *= 0.15;
    return c;
  }

  function HSVtoRGB(h: number, s: number, v: number) {
    let r: number, g: number, b: number;
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    switch (i % 6) {
      case 0: r = v; g = t; b = p; break;
      case 1: r = q; g = v; b = p; break;
      case 2: r = p; g = v; b = t; break;
      case 3: r = p; g = q; b = v; break;
      case 4: r = t; g = p; b = v; break;
      default: r = v; g = p; b = q; break;
    }
    return { r, g, b };
  }

  updateKeywords();
  initFramebuffers();
  multipleSplats(parseInt(String(Math.random() * 20)) + 5);

  let lastUpdateTime = Date.now();
  let colorUpdateTimer = 0.0;
  let rafId = 0;
  let autoSplatTimer: ReturnType<typeof setInterval> | null = null;
  let stopped = false;

  update();

  function update() {
    if (stopped) return;
    const dt = calcDeltaTime();
    if (resizeCanvas()) initFramebuffers();
    updateColors(dt);
    applyInputs();
    if (!config.PAUSED) step(dt);
    render(null);
    rafId = requestAnimationFrame(update);
  }

  function calcDeltaTime() {
    const now = Date.now();
    let dt = (now - lastUpdateTime) / 1000;
    dt = Math.min(dt, 0.016666);
    lastUpdateTime = now;
    return dt;
  }

  function updateColors(dt: number) {
    if (!config.COLORFUL) return;
    colorUpdateTimer += dt * config.COLOR_UPDATE_SPEED;
    if (colorUpdateTimer >= 1) {
      colorUpdateTimer = wrap(colorUpdateTimer, 0, 1);
      pointers.forEach((p) => {
        p.color = generateColor();
      });
    }
  }

  function applyInputs() {
    if (splatStack.length > 0) multipleSplats(splatStack.pop()!);
    pointers.forEach((p) => {
      if (p.moved) {
        p.moved = false;
        splatPointer(p);
      }
    });
  }

  // ------------------------------------------------------------------
  // Simulation step
  // ------------------------------------------------------------------
  function step(dt: number) {
    g0.disable(g0.BLEND);

    curlProgram.bind();
    g0.uniform2f(
      curlProgram.uniforms.texelSize!,
      velocity!.texelSizeX,
      velocity!.texelSizeY
    );
    g0.uniform1i(curlProgram.uniforms.uVelocity!, velocity!.read.attach(0));
    blit(curl);

    vorticityProgram.bind();
    g0.uniform2f(
      vorticityProgram.uniforms.texelSize!,
      velocity!.texelSizeX,
      velocity!.texelSizeY
    );
    g0.uniform1i(vorticityProgram.uniforms.uVelocity!, velocity!.read.attach(0));
    g0.uniform1i(vorticityProgram.uniforms.uCurl!, curl!.attach(1));
    g0.uniform1f(vorticityProgram.uniforms.curl!, config.CURL);
    g0.uniform1f(vorticityProgram.uniforms.dt!, dt);
    blit(velocity!.write);
    velocity!.swap();

    divergenceProgram.bind();
    g0.uniform2f(
      divergenceProgram.uniforms.texelSize!,
      velocity!.texelSizeX,
      velocity!.texelSizeY
    );
    g0.uniform1i(divergenceProgram.uniforms.uVelocity!, velocity!.read.attach(0));
    blit(divergence);

    clearProgram.bind();
    g0.uniform1i(clearProgram.uniforms.uTexture!, pressure!.read.attach(0));
    g0.uniform1f(clearProgram.uniforms.value!, config.PRESSURE);
    blit(pressure!.write);
    pressure!.swap();

    pressureProgram.bind();
    g0.uniform2f(
      pressureProgram.uniforms.texelSize!,
      velocity!.texelSizeX,
      velocity!.texelSizeY
    );
    g0.uniform1i(pressureProgram.uniforms.uDivergence!, divergence!.attach(0));
    for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
      g0.uniform1i(pressureProgram.uniforms.uPressure!, pressure!.read.attach(1));
      blit(pressure!.write);
      pressure!.swap();
    }

    gradienSubtractProgram.bind();
    g0.uniform2f(
      gradienSubtractProgram.uniforms.texelSize!,
      velocity!.texelSizeX,
      velocity!.texelSizeY
    );
    g0.uniform1i(
      gradienSubtractProgram.uniforms.uPressure!,
      pressure!.read.attach(0)
    );
    g0.uniform1i(
      gradienSubtractProgram.uniforms.uVelocity!,
      velocity!.read.attach(1)
    );
    blit(velocity!.write);
    velocity!.swap();

    advectionProgram.bind();
    g0.uniform2f(
      advectionProgram.uniforms.texelSize!,
      velocity!.texelSizeX,
      velocity!.texelSizeY
    );
    if (!ext.supportLinearFiltering)
      g0.uniform2f(
        advectionProgram.uniforms.dyeTexelSize!,
        velocity!.texelSizeX,
        velocity!.texelSizeY
      );
    const velocityId = velocity!.read.attach(0);
    g0.uniform1i(advectionProgram.uniforms.uVelocity!, velocityId);
    g0.uniform1i(advectionProgram.uniforms.uSource!, velocityId);
    g0.uniform1f(advectionProgram.uniforms.dt!, dt);
    g0.uniform1f(
      advectionProgram.uniforms.dissipation!,
      config.VELOCITY_DISSIPATION
    );
    blit(velocity!.write);
    velocity!.swap();

    if (!ext.supportLinearFiltering)
      g0.uniform2f(
        advectionProgram.uniforms.dyeTexelSize!,
        dye!.texelSizeX,
        dye!.texelSizeY
      );
    g0.uniform1i(advectionProgram.uniforms.uVelocity!, velocity!.read.attach(0));
    g0.uniform1i(advectionProgram.uniforms.uSource!, dye!.read.attach(1));
    g0.uniform1f(
      advectionProgram.uniforms.dissipation!,
      config.DENSITY_DISSIPATION
    );
    blit(dye!.write);
    dye!.swap();
  }

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------
  function render(target: FBO | null) {
    if (config.BLOOM) applyBloom(dye!.read, bloom!);
    if (config.SUNRAYS) {
      applySunrays(dye!.read, dye!.write, sunrays!);
      blur(sunrays!, sunraysTemp!, 1);
    }

    if (target == null || !config.TRANSPARENT) {
      g0.blendFunc(g0.ONE, g0.ONE_MINUS_SRC_ALPHA);
      g0.enable(g0.BLEND);
    } else {
      g0.disable(g0.BLEND);
    }

    if (!config.TRANSPARENT)
      drawColor(target, normalizeColor(config.BACK_COLOR));
    if (target == null && config.TRANSPARENT) {
      // Clear the default framebuffer to transparent so the fluid
      // floats above the app's own background.
      g0.clearColor(0.0, 0.0, 0.0, 0.0);
      g0.bindFramebuffer(g0.FRAMEBUFFER, null);
      g0.viewport(0, 0, g0.drawingBufferWidth, g0.drawingBufferHeight);
      g0.clear(g0.COLOR_BUFFER_BIT);
    }
    drawDisplay(target);
  }

  function drawColor(
    target: FBO | null,
    color: { r: number; g: number; b: number }
  ) {
    colorProgram.bind();
    g0.uniform4f(colorProgram.uniforms.color!, color.r, color.g, color.b, 1);
    blit(target);
  }

  function drawDisplay(target: FBO | null) {
    const width = target == null ? g0.drawingBufferWidth : target.width;
    const height = target == null ? g0.drawingBufferHeight : target.height;

    displayMaterial.bind();
    if (config.SHADING)
      g0.uniform2f(
        displayMaterial.uniforms.texelSize!,
        1.0 / width,
        1.0 / height
      );
    g0.uniform1i(displayMaterial.uniforms.uTexture!, dye!.read.attach(0));
    if (config.BLOOM) {
      g0.uniform1i(displayMaterial.uniforms.uBloom!, bloom!.attach(1));
      g0.uniform1i(
        displayMaterial.uniforms.uDithering!,
        ditheringAttachment(2)
      );
      const scale = getTextureScale(ditheringTexture, width, height);
      g0.uniform2f(displayMaterial.uniforms.ditherScale!, scale.x, scale.y);
    }
    if (config.SUNRAYS)
      g0.uniform1i(displayMaterial.uniforms.uSunrays!, sunrays!.attach(3));
    blit(target);
  }

  function ditheringAttachment(id: number): number {
    g0.activeTexture(g0.TEXTURE0 + id);
    g0.bindTexture(g0.TEXTURE_2D, ditheringTexture.texture);
    return id;
  }

  function applyBloom(source: FBO, destination: FBO) {
    if (bloomFramebuffers.length < 2) return;

    let last = destination;

    g0.disable(g0.BLEND);
    bloomPrefilterProgram.bind();
    const knee = config.BLOOM_THRESHOLD * config.BLOOM_SOFT_KNEE + 0.0001;
    const curve0 = config.BLOOM_THRESHOLD - knee;
    const curve1 = knee * 2;
    const curve2 = 0.25 / knee;
    g0.uniform3f(bloomPrefilterProgram.uniforms.curve!, curve0, curve1, curve2);
    g0.uniform1f(
      bloomPrefilterProgram.uniforms.threshold!,
      config.BLOOM_THRESHOLD
    );
    g0.uniform1i(bloomPrefilterProgram.uniforms.uTexture!, source.attach(0));
    blit(last);

    bloomBlurProgram.bind();
    for (let i = 0; i < bloomFramebuffers.length; i++) {
      const dest = bloomFramebuffers[i];
      g0.uniform2f(
        bloomBlurProgram.uniforms.texelSize!,
        last.texelSizeX,
        last.texelSizeY
      );
      g0.uniform1i(bloomBlurProgram.uniforms.uTexture!, last.attach(0));
      blit(dest);
      last = dest;
    }

    g0.blendFunc(g0.ONE, g0.ONE);
    g0.enable(g0.BLEND);

    for (let i = bloomFramebuffers.length - 2; i >= 0; i--) {
      const baseTex = bloomFramebuffers[i];
      g0.uniform2f(
        bloomBlurProgram.uniforms.texelSize!,
        last.texelSizeX,
        last.texelSizeY
      );
      g0.uniform1i(bloomBlurProgram.uniforms.uTexture!, last.attach(0));
      g0.viewport(0, 0, baseTex.width, baseTex.height);
      blit(baseTex);
      last = baseTex;
    }

    g0.disable(g0.BLEND);
    bloomFinalProgram.bind();
    g0.uniform2f(
      bloomFinalProgram.uniforms.texelSize!,
      last.texelSizeX,
      last.texelSizeY
    );
    g0.uniform1i(bloomFinalProgram.uniforms.uTexture!, last.attach(0));
    g0.uniform1f(bloomFinalProgram.uniforms.intensity!, config.BLOOM_INTENSITY);
    blit(destination);
  }

  function applySunrays(source: FBO, mask: FBO, destination: FBO) {
    g0.disable(g0.BLEND);
    sunraysMaskProgram.bind();
    g0.uniform1i(sunraysMaskProgram.uniforms.uTexture!, source.attach(0));
    blit(mask);

    sunraysProgram.bind();
    g0.uniform1f(sunraysProgram.uniforms.weight!, config.SUNRAYS_WEIGHT);
    g0.uniform1i(sunraysProgram.uniforms.uTexture!, mask.attach(0));
    blit(destination);
  }

  function blur(target: FBO, temp: FBO, iterations: number) {
    blurProgram.bind();
    for (let i = 0; i < iterations; i++) {
      g0.uniform2f(blurProgram.uniforms.texelSize!, target.texelSizeX, 0.0);
      g0.uniform1i(blurProgram.uniforms.uTexture!, target.attach(0));
      blit(temp);

      g0.uniform2f(blurProgram.uniforms.texelSize!, 0.0, target.texelSizeY);
      g0.uniform1i(blurProgram.uniforms.uTexture!, temp.attach(0));
      blit(target);
    }
  }

  // ------------------------------------------------------------------
  // Splats
  // ------------------------------------------------------------------
  function splatPointer(pointer: PointerData) {
    const dx = pointer.deltaX * config.SPLAT_FORCE;
    const dy = pointer.deltaY * config.SPLAT_FORCE;
    splat(pointer.texcoordX, pointer.texcoordY, dx, dy, pointer.color);
  }

  function multipleSplats(amount: number) {
    for (let i = 0; i < amount; i++) {
      const color = generateColor();
      color.r *= 10.0;
      color.g *= 10.0;
      color.b *= 10.0;
      const x = Math.random();
      const y = Math.random();
      const dx = 1000 * (Math.random() - 0.5);
      const dy = 1000 * (Math.random() - 0.5);
      splat(x, y, dx, dy, color);
    }
  }

  /** A gentler ambient splat so the fluid stays alive without input. */
  function autoSplat() {
    const color = generateColor();
    const s = autoSplatStrength;
    color.r *= 10.0 * s;
    color.g *= 10.0 * s;
    color.b *= 10.0 * s;
    const x = 0.1 + Math.random() * 0.8;
    const y = 0.1 + Math.random() * 0.8;
    const dx = 500 * autoSplatStrength * (Math.random() - 0.5);
    const dy = 500 * autoSplatStrength * (Math.random() - 0.5);
    splat(x, y, dx, dy, color);
  }

  function splat(
    x: number,
    y: number,
    dx: number,
    dy: number,
    color: { r: number; g: number; b: number }
  ) {
    splatProgram.bind();
    g0.uniform1i(splatProgram.uniforms.uTarget!, velocity!.read.attach(0));
    g0.uniform1f(
      splatProgram.uniforms.aspectRatio!,
      canvas.width / canvas.height
    );
    g0.uniform2f(splatProgram.uniforms.point!, x, y);
    g0.uniform3f(splatProgram.uniforms.color!, dx, dy, 0.0);
    g0.uniform1f(
      splatProgram.uniforms.radius!,
      correctRadius(config.SPLAT_RADIUS / 100.0)
    );
    blit(velocity!.write);
    velocity!.swap();

    g0.uniform1i(splatProgram.uniforms.uTarget!, dye!.read.attach(0));
    g0.uniform3f(splatProgram.uniforms.color!, color.r, color.g, color.b);
    blit(dye!.write);
    dye!.swap();
  }

  function correctRadius(radius: number) {
    const aspectRatio = canvas.width / canvas.height;
    if (aspectRatio > 1) radius *= aspectRatio;
    return radius;
  }

  // ------------------------------------------------------------------
  // Pointer input (tracked on window — the canvas sits behind the app)
  // ------------------------------------------------------------------
  function updatePointerDownData(
    pointer: PointerData,
    id: number,
    posX: number,
    posY: number
  ) {
    pointer.id = id;
    pointer.down = true;
    pointer.moved = false;
    pointer.texcoordX = posX / canvas.width;
    pointer.texcoordY = 1.0 - posY / canvas.height;
    pointer.prevTexcoordX = pointer.texcoordX;
    pointer.prevTexcoordY = pointer.texcoordY;
    pointer.deltaX = 0;
    pointer.deltaY = 0;
    pointer.color = generateColor();
  }

  function updatePointerMoveData(
    pointer: PointerData,
    posX: number,
    posY: number
  ) {
    pointer.prevTexcoordX = pointer.texcoordX;
    pointer.prevTexcoordY = pointer.texcoordY;
    pointer.texcoordX = posX / canvas.width;
    pointer.texcoordY = 1.0 - posY / canvas.height;
    pointer.deltaX = correctDeltaX(pointer.texcoordX - pointer.prevTexcoordX);
    pointer.deltaY = correctDeltaY(pointer.texcoordY - pointer.prevTexcoordY);
    pointer.moved =
      Math.abs(pointer.deltaX) > 0 || Math.abs(pointer.deltaY) > 0;
  }

  function updatePointerUpData(pointer: PointerData) {
    pointer.down = false;
  }

  function correctDeltaX(delta: number) {
    const aspectRatio = canvas.width / canvas.height;
    if (aspectRatio < 1) delta *= aspectRatio;
    return delta;
  }

  function correctDeltaY(delta: number) {
    const aspectRatio = canvas.width / canvas.height;
    if (aspectRatio > 1) delta /= aspectRatio;
    return delta;
  }

  const toCanvasCoords = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: scaleByPixelRatio(clientX - rect.left),
      y: scaleByPixelRatio(clientY - rect.top),
    };
  };

  const onPointerDown = (e: PointerEvent) => {
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    let pointer = pointers.find((p) => p.id === e.pointerId);
    if (!pointer) {
      if (pointers.length < 8) {
        pointer = newPointer();
        pointers.push(pointer);
      } else {
        pointer = pointers[0];
      }
    }
    updatePointerDownData(pointer, e.pointerId, x, y);
  };

  const onPointerMove = (e: PointerEvent) => {
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);
    const isMouseHover = e.pointerType === "mouse" && e.buttons === 0;
    let pointer = pointers.find((p) => p.id === e.pointerId);
    if (!pointer) {
      if (isMouseHover) {
        // Hover without press — reuse the idle default pointer.
        pointer = pointers.find((p) => p.id === -1);
        if (!pointer && pointers.length < 8) {
          pointer = newPointer();
          pointers.push(pointer);
        }
        if (!pointer) return;
      } else {
        return;
      }
    }
    if (!pointer.down) {
      updatePointerDownData(pointer, pointer.id, x, y);
    }
    updatePointerMoveData(pointer, x, y);
  };

  const onPointerUp = (e: PointerEvent) => {
    const pointer = pointers.find((p) => p.id === e.pointerId);
    if (pointer) updatePointerUpData(pointer);
  };

  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });
  window.addEventListener("pointercancel", onPointerUp, { passive: true });

  // Ambient life: gentle splats at a fixed interval.
  if (autoSplatMs > 0) {
    autoSplatTimer = setInterval(() => {
      if (!stopped && !config.PAUSED && !document.hidden) autoSplat();
    }, autoSplatMs);
  }

  // ------------------------------------------------------------------
  // Math helpers
  // ------------------------------------------------------------------
  function normalizeColor(input: { r: number; g: number; b: number }) {
    return {
      r: input.r / 255,
      g: input.g / 255,
      b: input.b / 255,
    };
  }

  function wrap(value: number, min: number, max: number) {
    const range = max - min;
    if (range === 0) return min;
    return ((value - min) % range) + min;
  }

  function getResolution(resolution: number) {
    let aspectRatio = g0.drawingBufferWidth / g0.drawingBufferHeight;
    if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;

    const min = Math.round(resolution);
    const max = Math.round(resolution * aspectRatio);

    if (g0.drawingBufferWidth > g0.drawingBufferHeight)
      return { width: max, height: min };
    return { width: min, height: max };
  }

  function getTextureScale(
    texture: { width: number; height: number },
    width: number,
    height: number
  ) {
    return {
      x: width / texture.width,
      y: height / texture.height,
    };
  }

  function hashCode(s: string) {
    if (s.length === 0) return 0;
    let hash = 0;
    for (let i = 0; i < s.length; i++) {
      hash = (hash << 5) - hash + s.charCodeAt(i);
      hash |= 0;
    }
    return hash;
  }

  // ------------------------------------------------------------------
  // Teardown
  // ------------------------------------------------------------------
  function destroy() {
    stopped = true;
    cancelAnimationFrame(rafId);
    if (autoSplatTimer) clearInterval(autoSplatTimer);
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
    g0.getExtension("WEBGL_lose_context")?.loseContext();
  }

  return { destroy };
}
