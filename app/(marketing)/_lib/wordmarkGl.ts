export interface WordmarkVectorSpec {
  viewY: number;
  viewW: number;
  slidesX: number;
  flashD: string;
  slidesD: string;
  markD: string;
  markX: number;
  markY: number;
  markScale: number;
}

interface RasterLayout {
  offsetX: number;
  offsetY: number;
  unitPx: number;
  viewY: number;
  slidesX: number;
  flashPath: Path2D;
  slidesPath: Path2D;
  width: number;
  height: number;
}

interface MarkRasterLayout {
  offsetX: number;
  offsetY: number;
  unitPx: number;
  viewY: number;
  markX: number;
  markY: number;
  markScale: number;
  markPath: Path2D;
  width: number;
  height: number;
}

const VERTEX_SHADER_SOURCE = `#version 300 es
precision highp float;

out vec2 vUv;

void main() {
  vec2 pos = vec2(
    gl_VertexID == 1 ? 3.0 : -1.0,
    gl_VertexID == 2 ? 3.0 : -1.0
  );
  gl_Position = vec4(pos, 0.0, 1.0);
  vUv = vec2(pos.x * 0.5 + 0.5, 0.5 - pos.y * 0.5);
}
`;

const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uGlyphs;
uniform sampler2D uField;
uniform vec2 uSize;
uniform vec2 uLamp;
uniform vec2 uLampBase;
uniform vec2 uLampExtent;
uniform float uEm;
uniform float uTime;
uniform float uIntensity;
uniform float uDark;
uniform vec3 uInk;

// Flashslides Electric Cobalt lighting palette (#2A6AF2 core, #7AA6FF highlight, #0B1D3F ink)
const vec3 DEEP   = vec3(0.05, 0.13, 0.36);
const vec3 COBALT = vec3(0.165, 0.416, 0.949);
const vec3 HOT    = vec3(0.55, 0.75, 1.0);
const vec3 ICE    = vec3(0.91, 0.95, 1.0);
const vec3 HALO   = vec3(0.24, 0.52, 1.0);
const vec3 SHADOW = vec3(0.09, 0.16, 0.30);
const vec3 TINT   = vec3(0.08, 0.22, 0.56);

const int STEPS = 32;
const float LIFT = 0.36;

const float SIMPLEX_F3 = 0.3333333333333333;
const float SIMPLEX_G3 = 0.16666666666666666;
const float SIMPLEX_G3_2 = 0.3333333333333333;
const float SIMPLEX_G3_3 = 0.5;

uvec2 pcg2d(uvec2 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * 1664525u;
  v.y += v.x * 1664525u;
  v ^= (v >> 16u);
  v.x += v.y * 1664525u;
  v.y += v.x * 1664525u;
  v ^= (v >> 16u);
  return v;
}

uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= (v >> 16u);
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= (v >> 16u);
  return v;
}

float unitFloat(uint h) {
  return float(h >> 8u) * (1.0 / 16777216.0);
}

vec2 hash2(vec2 seed) {
  uvec2 b = pcg2d(floatBitsToUint(seed));
  return vec2(unitFloat(b.x), unitFloat(b.y));
}

uint gradIndex3(ivec3 cell) {
  return pcg3d(uvec3(cell)).x % 12u;
}

float gradDot3(uint idx, vec3 d) {
  uint oct = idx / 4u;
  float h = (oct == 2u) ? d.y : d.x;
  float i = (oct == 2u) ? d.z : ((oct == 1u) ? d.z : d.y);
  float p = ((idx & 1u) != 0u) ? -h : h;
  float q = ((idx & 2u) != 0u) ? -i : i;
  return p + q;
}

float contrib3(ivec3 cell, vec3 d) {
  float t = 0.5 - dot(d, d);
  if (t <= 0.0) return 0.0;
  float t2 = t * t;
  return t2 * t2 * gradDot3(gradIndex3(cell), d);
}

float simplex3d(vec3 p) {
  float s = (p.x + p.y + p.z) * SIMPLEX_F3;
  vec3 i = floor(p + vec3(s));
  ivec3 cell = ivec3(i);
  float t = (i.x + i.y + i.z) * SIMPLEX_G3;
  vec3 x0 = p - (i - vec3(t));

  vec3 i1 = vec3(0.0);
  vec3 i2 = vec3(0.0);
  if (x0.x >= x0.y) {
    if (x0.y >= x0.z) {
      i1 = vec3(1.0, 0.0, 0.0);
      i2 = vec3(1.0, 1.0, 0.0);
    } else if (x0.x >= x0.z) {
      i1 = vec3(1.0, 0.0, 0.0);
      i2 = vec3(1.0, 0.0, 1.0);
    } else {
      i1 = vec3(0.0, 0.0, 1.0);
      i2 = vec3(1.0, 0.0, 1.0);
    }
  } else {
    if (x0.y < x0.z) {
      i1 = vec3(0.0, 0.0, 1.0);
      i2 = vec3(0.0, 1.0, 1.0);
    } else if (x0.x < x0.z) {
      i1 = vec3(0.0, 1.0, 0.0);
      i2 = vec3(0.0, 1.0, 1.0);
    } else {
      i1 = vec3(0.0, 1.0, 0.0);
      i2 = vec3(1.0, 1.0, 0.0);
    }
  }

  vec3 x1 = x0 - i1 + vec3(SIMPLEX_G3);
  vec3 x2 = x0 - i2 + vec3(SIMPLEX_G3_2);
  vec3 x3 = x0 - vec3(1.0) + vec3(SIMPLEX_G3_3);

  float acc = contrib3(cell, x0);
  acc += contrib3(cell + ivec3(i1), x1);
  acc += contrib3(cell + ivec3(i2), x2);
  acc += contrib3(cell + ivec3(1, 1, 1), x3);
  return 76.0 * acc;
}

float fbmSimplex3d(vec3 p) {
  float sum = 0.0;
  float amp = 1.0;
  float norm = 0.0;
  vec3 pos = p;
  for (int i = 0; i < 3; i++) {
    sum += amp * simplex3d(pos);
    norm += amp;
    pos *= 2.0;
    amp *= 0.5;
  }
  return sum / norm;
}

float sampleField(vec2 p) {
  return texture(uField, p / uSize).r;
}

float sampleLampField(vec2 p) {
  return texture(uField, p / uSize).g;
}

float lampSdf(vec2 p) {
  return sampleLampField(p - (uLamp - uLampBase));
}

float traceVisibility(vec2 p) {
  vec2 toLamp = uLamp - p;
  float dist = max(length(toLamp), 0.001);
  vec2 dir = toLamp / dist;
  float maxT = min(lampSdf(p), dist * LIFT);
  float softness = mix(18.0, 9.0, uDark);

  float t = 1.5;
  float vis = 1.0;
  float prevD = 1e9;

  for (int i = 0; i < STEPS; i++) {
    if (t >= maxT) break;
    float d = max(sampleField(p + dir * t), 0.0);
    float y = d;
    float x = t;
    if (d < prevD) {
      float z = (d * d) / (2.0 * prevD);
      y = sqrt(max(d * d - z * z, 0.0));
      x = max(t - z, 0.001);
    }
    float fade = smoothstep(0.5, 1.0, t / max(maxT, 0.001));
    vis = min(vis, mix(softness * y / x, 1.0, fade));
    if (vis < 0.004) break;
    prevD = d;
    t += max(d, 1.0);
  }

  return smoothstep(0.0, 1.0, clamp(vis, 0.0, 1.0));
}

void main() {
  vec2 h = vUv * uSize;
  float em = uEm;
  float intensity = uIntensity;
  float glyph = texture(uGlyphs, vUv).r;

  float q = max(lampSdf(h), 0.0) / em;
  float wideFalloff = exp(-q * 2.3);
  float coreFalloff = exp(-q * q * 18.0);

  float edgeDist = min(min(h.x, uSize.x - h.x), min(h.y, uSize.y - h.y));
  float mask = smoothstep(0.0, 0.4 * em, edgeDist) * (1.0 - smoothstep(2.5, 3.4, q)) * intensity;

  if (glyph <= 0.0 && mask <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }

  float sdf = sampleField(h);
  float insideDepth = max(-sdf, 0.0);
  float rimNarrow = 0.016 * em;
  float rimWide = 0.044 * em;

  float eps = 2.0;
  vec2 grad = vec2(
    sampleField(h + vec2(eps, 0.0)) - sampleField(h - vec2(eps, 0.0)),
    sampleField(h + vec2(0.0, eps)) - sampleField(h - vec2(0.0, eps))
  );
  vec2 normal = grad / max(length(grad), 0.0001);

  float vis = 0.0;
  if (glyph < 0.999 || insideDepth < rimWide) {
    vis = traceVisibility(h + normal * max(2.0 - sdf, 0.0));
  }

  float haloWeight = uDark > 0.5
    ? coreFalloff * 0.5 + wideFalloff * 0.3
    : coreFalloff * 0.36 + wideFalloff * 0.26;
  float noise = glyph < 1.0 && vis * mask * haloWeight > 0.004
    ? fbmSimplex3d(vec3((h / em) * 1.3, uTime * 0.06))
    : 0.0;
  float breath = 1.0 + 0.05 * sin(uTime * 0.8);
  float flicker = (1.0 + noise * 0.2) * breath;
  float lit = vis * mask * flicker;

  vec4 env = vec4(0.0);
  if (uDark > 0.5) {
    float n = min(haloWeight * lit + wideFalloff * 0.04 * mask, 1.0);
    vec3 glow = mix(DEEP, COBALT, smoothstep(0.0, 0.4, n));
    glow = mix(glow, HOT, smoothstep(0.6, 1.0, n) * 0.6);
    env = vec4(glow * n, n);
  } else {
    float halo = min(haloWeight * lit, 1.0);
    float castShadow = exp(-q * 1.9) * (1.0 - vis) * 0.27 * mask;
    env = vec4(HALO * halo + SHADOW * castShadow, min(halo + castShadow, 1.0));
  }

  float dither = (hash2(gl_FragCoord.xy).x - 0.5) / 255.0;
  env *= max(1.0 + dither / max(env.a, 0.004), 0.0);

  vec2 toLamp = normalize(uLamp - h);
  float facing = max(dot(normal, toLamp), 0.0);
  float rimAtten = exp(-q * 1.35) * vis * intensity;
  float specRim = pow(facing, 1.5) * (1.0 - smoothstep(0.0, rimNarrow, insideDepth)) * rimAtten;
  float softRim = facing * (1.0 - smoothstep(0.0, rimWide, insideDepth)) * rimAtten * 0.3;
  float proximity = exp(-q * 1.15) * intensity;

  vec3 inkCol = uInk;
  if (uDark > 0.5) {
    inkCol = mix(inkCol * mix(1.0, 0.44, intensity), ICE, proximity * 0.92);
    inkCol = min(inkCol + HOT * (specRim * 0.95 + softRim), vec3(1.0));
  } else {
    inkCol = mix(inkCol, TINT, proximity * 0.7);
    inkCol = mix(inkCol, mix(COBALT, HOT, specRim), clamp((specRim + softRim) * 1.5, 0.0, 1.0));
  }

  vec3 rgb = env.rgb * (1.0 - glyph) + inkCol * glyph;
  float alpha = env.a * (1.0 - glyph) + glyph;
  fragColor = vec4(rgb, clamp(alpha, 0.0, 1.0));
}
`;

const f32Buf = new Float32Array(1);
const u32Buf = new Uint32Array(f32Buf.buffer);

function floatToHalf(val: number): number {
  f32Buf[0] = val;
  const bits = u32Buf[0];
  const sign = (bits >>> 16) & 0x8000;
  const exp = ((bits >>> 23) & 0xff) - 112;
  if (exp <= 0) return sign;
  if (exp >= 31) return sign | 0x7c00;
  return sign | (exp << 10) | ((bits & 0x7fffff) >>> 13);
}

function edt1d(
  grid: Float64Array,
  offset: number,
  stride: number,
  length: number,
  f: Float64Array,
  v: Uint32Array,
  z: Float64Array,
) {
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;
  f[0] = grid[offset];

  for (let q = 1, k = 0, s = 0; q < length; q++) {
    f[q] = grid[offset + q * stride];
    const q2 = q * q;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    v[++k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }

  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    const dq = q - r;
    grid[offset + q * stride] = f[r] + dq * dq;
  }
}

function edt2d(
  grid: Float64Array,
  width: number,
  height: number,
  f: Float64Array,
  v: Uint32Array,
  z: Float64Array,
) {
  for (let x = 0; x < width; x++) {
    edt1d(grid, x, width, height, f, v, z);
  }
  for (let y = 0; y < height; y++) {
    edt1d(grid, y * width, 1, width, f, v, z);
  }
}

function boxBlur1d(
  src: Float64Array,
  dst: Float64Array,
  width: number,
  height: number,
  radius: number,
  horizontal: boolean,
) {
  const inv = 1 / (2 * radius + 1);
  if (horizontal) {
    for (let y = 0; y < height; y++) {
      const row = y * width;
      let acc = src[row] * (radius + 1);
      for (let x = 1; x <= radius; x++) {
        acc += src[row + Math.min(x, width - 1)];
      }
      for (let x = 0; x < width; x++) {
        dst[row + x] = acc * inv;
        const outIdx = Math.max(x - radius, 0);
        const inIdx = Math.min(x + radius + 1, width - 1);
        acc += src[row + inIdx] - src[row + outIdx];
      }
    }
  } else {
    for (let x = 0; x < width; x++) {
      let acc = src[x] * (radius + 1);
      for (let y = 1; y <= radius; y++) {
        acc += src[Math.min(y, height - 1) * width + x];
      }
      for (let y = 0; y < height; y++) {
        dst[y * width + x] = acc * inv;
        const outIdx = Math.max(y - radius, 0);
        const inIdx = Math.min(y + radius + 1, height - 1);
        acc += src[inIdx * width + x] - src[outIdx * width + x];
      }
    }
  }
}

function computeSdfHalfFloat(
  alpha: Uint8Array,
  width: number,
  height: number,
  pixelScale: number,
  smoothRadius = 0,
): Uint16Array {
  const count = width * height;
  const outer = new Float64Array(count);
  const inner = new Float64Array(count);

  for (let i = 0; i < count; i++) {
    const a = alpha[i] / 255;
    if (a === 0) {
      outer[i] = 1e20;
    } else if (a === 1) {
      inner[i] = 1e20;
    } else {
      const d = 0.5 - a;
      outer[i] = d > 0 ? d * d : 0;
      inner[i] = d < 0 ? d * d : 0;
    }
  }

  const maxDim = Math.max(width, height);
  const f = new Float64Array(maxDim);
  const z = new Float64Array(maxDim + 1);
  const v = new Uint32Array(maxDim);

  edt2d(outer, width, height, f, v, z);
  edt2d(inner, width, height, f, v, z);

  const distGrid = outer;
  for (let i = 0; i < count; i++) {
    distGrid[i] =
      Math.min(4096, Math.max(-4096, Math.sqrt(outer[i]) - Math.sqrt(inner[i]))) *
      pixelScale;
  }

  if (smoothRadius > 0) {
    const tmp = inner;
    for (let pass = 0; pass < 3; pass++) {
      boxBlur1d(distGrid, tmp, width, height, smoothRadius, true);
      boxBlur1d(tmp, distGrid, width, height, smoothRadius, false);
    }
  }

  const half = new Uint16Array(count);
  for (let i = 0; i < count; i++) {
    half[i] = floatToHalf(distGrid[i]);
  }
  return half;
}

function rasterizeGlyphs(
  ctx: CanvasRenderingContext2D,
  layout: RasterLayout,
  width: number,
  height: number,
): Uint8Array {
  ctx.canvas.width = width;
  ctx.canvas.height = height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#000";

  const sx = width / layout.width;
  const sy = height / layout.height;
  const u = layout.unitPx;
  const baseY = sy * (layout.offsetY - layout.viewY * u);

  ctx.setTransform(sx * u, 0, 0, sy * u, sx * layout.offsetX, baseY);
  ctx.fill(layout.flashPath);

  ctx.setTransform(
    sx * u,
    0,
    0,
    sy * u,
    sx * (layout.offsetX + layout.slidesX * u),
    baseY,
  );
  ctx.fill(layout.slidesPath);

  const data = ctx.getImageData(0, 0, width, height).data;
  const alpha = new Uint8Array(width * height);
  for (let i = 0; i < alpha.length; i++) {
    alpha[i] = data[i * 4 + 3];
  }
  return alpha;
}

function rasterizeMark(
  ctx: CanvasRenderingContext2D,
  layout: MarkRasterLayout,
  width: number,
  height: number,
): Uint8Array {
  ctx.canvas.width = width;
  ctx.canvas.height = height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#000";

  const sx = width / layout.width;
  const sy = height / layout.height;
  const u = layout.unitPx;
  const s = u * layout.markScale;

  ctx.setTransform(
    sx * s,
    0,
    0,
    sy * s,
    sx * (layout.offsetX + layout.markX * u),
    sy * (layout.offsetY + (layout.markY - layout.viewY) * u),
  );
  ctx.fill(layout.markPath);

  const data = ctx.getImageData(0, 0, width, height).data;
  const alpha = new Uint8Array(width * height);
  for (let i = 0; i < alpha.length; i++) {
    alpha[i] = data[i * 4 + 3];
  }
  return alpha;
}

function parseColorRgb(
  colorStr: string,
  probeCtx: CanvasRenderingContext2D | null,
): [number, number, number] {
  if (colorStr.startsWith("rgb")) {
    const nums = (colorStr.match(/-?[\d.]+/g) ?? []).slice(0, 3).map(Number);
    if (nums.length >= 3 && !nums.some((n) => Number.isNaN(n))) {
      return [nums[0] / 255, nums[1] / 255, nums[2] / 255];
    }
  }
  // Fallback via 1x1 canvas handles oklch/oklab/display-p3/hex cleanly
  if (probeCtx) {
    probeCtx.clearRect(0, 0, 1, 1);
    probeCtx.fillStyle = colorStr;
    probeCtx.fillRect(0, 0, 1, 1);
    const d = probeCtx.getImageData(0, 0, 1, 1).data;
    return [d[0] / 255, d[1] / 255, d[2] / 255];
  }
  return [11 / 255, 29 / 255, 63 / 255];
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

const ACTIVE_FRAME_MS = 1000 / 60;
const IDLE_FRAME_MS = 1000 / 30;
const LAMP_FOLLOW_RATE = 3.7;

export function mountWordmarkGl(
  stage: HTMLDivElement,
  canvas: HTMLCanvasElement,
  svg: SVGSVGElement,
  mark: SVGGElement,
  spec: WordmarkVectorSpec,
): () => void {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return () => {};

  const rasterCanvas = document.createElement("canvas");
  const rasterCtx = rasterCanvas.getContext("2d", {
    willReadFrequently: true,
  });
  if (!rasterCtx) return () => {};

  const probeCanvas = document.createElement("canvas");
  probeCanvas.width = 1;
  probeCanvas.height = 1;
  const probeCtx = probeCanvas.getContext("2d", { willReadFrequently: true });

  let program = createProgram(gl);
  if (!program) return () => {};

  let vao = gl.createVertexArray();
  if (!vao) {
    gl.deleteProgram(program);
    return () => {};
  }

  const getLocations = (prog: WebGLProgram) => ({
    glyphs: gl.getUniformLocation(prog, "uGlyphs"),
    field: gl.getUniformLocation(prog, "uField"),
    size: gl.getUniformLocation(prog, "uSize"),
    lamp: gl.getUniformLocation(prog, "uLamp"),
    lampBase: gl.getUniformLocation(prog, "uLampBase"),
    lampExtent: gl.getUniformLocation(prog, "uLampExtent"),
    em: gl.getUniformLocation(prog, "uEm"),
    time: gl.getUniformLocation(prog, "uTime"),
    intensity: gl.getUniformLocation(prog, "uIntensity"),
    dark: gl.getUniformLocation(prog, "uDark"),
    ink: gl.getUniformLocation(prog, "uInk"),
  });

  let loc = getLocations(program);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let disposed = false;
  let contextLost = false;
  let visible = false;
  let hasBuiltOnce = false;
  let rafId = 0;
  let resizeTimer = 0;
  let lastStageWidth = stage.clientWidth;

  let glyphTex: WebGLTexture | null = null;
  let fieldTex: WebGLTexture | null = null;

  let sizeW = 1;
  let sizeH = 1;
  let emPx = 1;
  let cachedRect: DOMRect | null = null;
  const lampBase = { x: 0, y: 0 };
  const lampOffset = { x: 0, y: 0 };
  const lampExtent = { x: 1, y: 1 };
  const pointer = { x: 0, y: 0, live: false };

  let elapsed = 0;
  let fade = 0;
  let lastFrameMs = 0;
  let themeInk: [number, number, number] = [11 / 255, 29 / 255, 63 / 255];
  let themeDark = 0;

  const readTheme = () => {
    const ink = parseColorRgb(getComputedStyle(stage).color, probeCtx);
    const luma = 0.2126 * ink[0] + 0.7152 * ink[1] + 0.0722 * ink[2];
    themeInk = ink;
    themeDark = luma > 0.5 ? 1 : 0;
  };

  const drawFrame = () => {
    if (disposed || contextLost || !program || !vao || !glyphTex || !fieldTex) {
      return;
    }

    const intensity = reducedMotion.matches ? 1 : 1 - (1 - fade) ** 3;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);

    gl.useProgram(program);
    gl.bindVertexArray(vao);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, glyphTex);
    gl.uniform1i(loc.glyphs, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fieldTex);
    gl.uniform1i(loc.field, 1);

    gl.uniform2f(loc.size, sizeW, sizeH);
    gl.uniform2f(
      loc.lamp,
      lampBase.x + lampOffset.x,
      lampBase.y + lampOffset.y,
    );
    gl.uniform2f(loc.lampBase, lampBase.x, lampBase.y);
    gl.uniform2f(loc.lampExtent, lampExtent.x, lampExtent.y);
    gl.uniform1f(loc.em, emPx);
    gl.uniform1f(loc.time, 40 + elapsed);
    gl.uniform1f(loc.intensity, intensity);
    gl.uniform1f(loc.dark, themeDark);
    gl.uniform3f(loc.ink, themeInk[0], themeInk[1], themeInk[2]);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (now: number) => {
    rafId = 0;
    if (disposed || contextLost) return;

    const live = pointer.live ? 1 : 0;
    const targetX =
      0.14 * Math.tanh((pointer.x - lampBase.x) / (1.5 * emPx)) * emPx * live;
    const targetY =
      0.06 * Math.tanh((pointer.y - lampBase.y) / emPx) * emPx * live;

    const settled =
      fade >= 1 &&
      Math.abs(targetX - lampOffset.x) < 0.5 &&
      Math.abs(targetY - lampOffset.y) < 0.5;
    const frameMs = (settled ? IDLE_FRAME_MS : ACTIVE_FRAME_MS) - 2;

    if (now - lastFrameMs >= frameMs) {
      const dt = Math.min((now - lastFrameMs) / 1000, 0.1);
      lastFrameMs = now;
      elapsed += dt;
      fade = Math.min(fade + dt / 1.4, 1);

      const follow = 1 - Math.exp(-dt * LAMP_FOLLOW_RATE);
      lampOffset.x += (targetX - lampOffset.x) * follow;
      lampOffset.y += (targetY - lampOffset.y) * follow;

      drawFrame();
    }

    if (
      visible &&
      document.visibilityState === "visible" &&
      !reducedMotion.matches &&
      stage.dataset.lit === "true"
    ) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const syncLoop = () => {
    if (disposed || contextLost || stage.dataset.lit !== "true") return;
    if (reducedMotion.matches) {
      stopLoop();
      drawFrame();
      return;
    }
    if (visible && document.visibilityState === "visible") {
      if (!rafId) {
        lastFrameMs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    } else {
      stopLoop();
    }
  };

  const configureTexture = (tex: WebGLTexture) => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  const flashPath = new Path2D(spec.flashD);
  const slidesPath = new Path2D(spec.slidesD);
  const markPath = new Path2D(spec.markD);

  const rebuild = () => {
    if (disposed || contextLost || !program || !vao) return;

    const canvasRect = canvas.getBoundingClientRect();
    cachedRect = canvasRect;
    if (canvasRect.width < 4 || canvasRect.height < 4) return;

    const svgRect = svg.getBoundingClientRect();
    if (svgRect.width < 4 || svgRect.height < 4) return;

    const unitPx = svgRect.width / spec.viewW;
    emPx = Math.max(1, 225 * unitPx);

    const markRect = mark.getBoundingClientRect();
    lampBase.x = markRect.left - canvasRect.left + markRect.width / 2;
    lampBase.y = markRect.top - canvasRect.top + markRect.height / 2;
    lampExtent.x = markRect.width / 2;
    lampExtent.y = markRect.height / 2;
    sizeW = canvasRect.width;
    sizeH = canvasRect.height;

    const maxTex = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096, 4096);
    const rawDpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
    const dpr = Math.min(rawDpr, maxTex / Math.max(sizeW, sizeH, 1));
    const texW = Math.max(1, Math.round(sizeW * dpr));
    const texH = Math.max(1, Math.round(sizeH * dpr));
    // 1/3 scale cuts 2D EDT work by >55% while linear-filtered SDF stays silky smooth
    const fieldW = Math.max(1, Math.ceil(texW / 3));
    const fieldH = Math.max(1, Math.ceil(texH / 3));

    canvas.width = texW;
    canvas.height = texH;

    const layout: RasterLayout = {
      offsetX: svgRect.left - canvasRect.left,
      offsetY: svgRect.top - canvasRect.top,
      unitPx,
      viewY: spec.viewY,
      slidesX: spec.slidesX,
      flashPath,
      slidesPath,
      width: sizeW,
      height: sizeH,
    };

    const glyphAlpha = rasterizeGlyphs(rasterCtx, layout, texW, texH);
    const fieldAlpha = rasterizeGlyphs(rasterCtx, layout, fieldW, fieldH);
    const sdfHalf = computeSdfHalfFloat(
      fieldAlpha,
      fieldW,
      fieldH,
      sizeW / fieldW,
    );

    const markLayout: MarkRasterLayout = {
      offsetX: svgRect.left - canvasRect.left,
      offsetY: svgRect.top - canvasRect.top,
      unitPx,
      viewY: spec.viewY,
      markX: spec.markX,
      markY: spec.markY,
      markScale: spec.markScale,
      markPath,
      width: sizeW,
      height: sizeH,
    };
    const pixelScale = sizeW / fieldW;
    const lampSmoothRadius = Math.max(2, Math.round((0.042 * emPx) / pixelScale));
    const markFieldAlpha = rasterizeMark(rasterCtx, markLayout, fieldW, fieldH);
    const markSdfHalf = computeSdfHalfFloat(
      markFieldAlpha,
      fieldW,
      fieldH,
      pixelScale,
      lampSmoothRadius,
    );

    const combinedFieldHalf = new Uint16Array(fieldW * fieldH * 2);
    for (let i = 0; i < sdfHalf.length; i++) {
      combinedFieldHalf[i * 2] = sdfHalf[i];
      combinedFieldHalf[i * 2 + 1] = markSdfHalf[i];
    }

    const nextGlyphTex = gl.createTexture();
    const nextFieldTex = gl.createTexture();
    if (!nextGlyphTex || !nextFieldTex) {
      if (nextGlyphTex) gl.deleteTexture(nextGlyphTex);
      if (nextFieldTex) gl.deleteTexture(nextFieldTex);
      return;
    }

    // Clear any prior error before uploading textures
    gl.getError();
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

    configureTexture(nextGlyphTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.R8,
      texW,
      texH,
      0,
      gl.RED,
      gl.UNSIGNED_BYTE,
      glyphAlpha,
    );

    configureTexture(nextFieldTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RG16F,
      fieldW,
      fieldH,
      0,
      gl.RG,
      gl.HALF_FLOAT,
      combinedFieldHalf,
    );

    if (gl.getError() !== gl.NO_ERROR) {
      gl.deleteTexture(nextGlyphTex);
      gl.deleteTexture(nextFieldTex);
      delete stage.dataset.lit;
      return;
    }

    if (glyphTex) gl.deleteTexture(glyphTex);
    if (fieldTex) gl.deleteTexture(fieldTex);
    glyphTex = nextGlyphTex;
    fieldTex = nextFieldTex;

    readTheme();
    if (!hasBuiltOnce) {
      fade = 0;
      hasBuiltOnce = true;
    }
    drawFrame();
    stage.dataset.lit = "true";
    syncLoop();
  };

  const scheduleRebuild = () => {
    stopLoop();
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      try {
        rebuild();
      } catch {
        delete stage.dataset.lit;
      }
    }, 160);
  };

  const invalidateRect = () => {
    cachedRect = null;
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!visible) return;
    if (!cachedRect) cachedRect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - cachedRect.left;
    pointer.y = e.clientY - cachedRect.top;
    pointer.live = true;
  };

  const onPointerLeave = () => {
    pointer.live = false;
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    stopLoop();
    delete stage.dataset.lit;
  };

  const onContextRestored = () => {
    contextLost = false;
    program = createProgram(gl);
    vao = gl.createVertexArray();
    if (!program || !vao) return;
    loc = getLocations(program);
    glyphTex = null;
    fieldTex = null;
    try {
      rebuild();
    } catch {
      delete stage.dataset.lit;
    }
  };

  const onThemeChange = () => {
    readTheme();
    if (!rafId && stage.dataset.lit === "true") {
      drawFrame();
    }
  };

  const onVisibilityOrMotion = () => syncLoop();

  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) cachedRect = canvas.getBoundingClientRect();
    syncLoop();
  });
  io.observe(canvas);

  const ro = new ResizeObserver(() => {
    invalidateRect();
    if (stage.clientWidth !== lastStageWidth) {
      lastStageWidth = stage.clientWidth;
      scheduleRebuild();
    }
  });
  ro.observe(stage);

  const mo = new MutationObserver(onThemeChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  document.addEventListener("visibilitychange", onVisibilityOrMotion);
  document.addEventListener("pointerleave", onPointerLeave);
  reducedMotion.addEventListener("change", onVisibilityOrMotion);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", invalidateRect, { passive: true });
  window.addEventListener("blur", onPointerLeave);

  void document.fonts.ready.then(() => {
    if (disposed) return;
    try {
      rebuild();
    } catch {
      delete stage.dataset.lit;
    }
  });

  return () => {
    disposed = true;
    stopLoop();
    window.clearTimeout(resizeTimer);
    io.disconnect();
    ro.disconnect();
    mo.disconnect();
    canvas.removeEventListener("webglcontextlost", onContextLost);
    canvas.removeEventListener("webglcontextrestored", onContextRestored);
    document.removeEventListener("visibilitychange", onVisibilityOrMotion);
    document.removeEventListener("pointerleave", onPointerLeave);
    reducedMotion.removeEventListener("change", onVisibilityOrMotion);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", invalidateRect);
    window.removeEventListener("blur", onPointerLeave);
    delete stage.dataset.lit;
    if (glyphTex) gl.deleteTexture(glyphTex);
    if (fieldTex) gl.deleteTexture(fieldTex);
    if (vao) gl.deleteVertexArray(vao);
    if (program) gl.deleteProgram(program);
  };
}
