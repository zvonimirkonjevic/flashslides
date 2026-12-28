"use client";

import { useEffect, useRef } from "react";
import { MM_QUERIES } from "../../_lib/gsap";

const VERTEX = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

/** Slow folds of light, like silk. Kept pale where the headline is. */
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform float time;
uniform float aspect;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y);
}

void main() {
  vec2 p = vec2(uv.x * aspect, uv.y);
  float a = noise(p * 1.3 + vec2(time * 0.10, -time * 0.06));
  float b = noise(p * 1.7 + vec2(3.1 - time * 0.07, 7.4 + time * 0.09) + a * 1.2);

  // Each fold darkens slowly, then ends in a soft edge.
  float along = p.x * 0.62 - p.y * 0.5 + (a - 0.5) * 1.0 + (b - 0.5) * 0.7 - time * 0.03;
  float f = fract(along);
  float fold = smoothstep(0.1, 0.86, f) * (1.0 - smoothstep(0.88, 1.0, f));

  vec3 pale = vec3(0.945, 0.965, 1.0);
  vec3 sky = vec3(0.68, 0.80, 0.99);
  vec3 blue = vec3(0.23, 0.45, 0.93);
  vec3 violet = vec3(0.70, 0.70, 0.98);

  vec3 colour = mix(pale, sky, smoothstep(0.15, 0.8, b));
  colour = mix(colour, violet, 0.55 * smoothstep(0.5, 0.85, a) * uv.x);

  // Soften only the centered pocket behind the headline so silk folds stay vivid around it.
  float centerX = 1.0 - smoothstep(0.20, 0.48, abs(uv.x - 0.5));
  float quiet = centerX * smoothstep(0.58, 0.84, uv.y);
  float strength = mix(0.85, 0.22, quiet) * mix(0.45, 1.0, smoothstep(0.0, 0.3, uv.y));
  colour = mix(colour, blue, fold * strength);
  colour = mix(colour, pale, quiet * 0.55);
  gl_FragColor = vec4(colour, 1.0);
}`;

/** The picture is soft, so few pixels are enough and it stays light to draw. */
const MAX_WIDTH = 480;
const FRAME_MS = 1000 / 30;

function createPainter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle large enough to cover the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(program, "time");
  const aspect = gl.getUniformLocation(program, "aspect");

  return {
    resize() {
      const { clientWidth, clientHeight } = canvas;
      canvas.width = Math.min(clientWidth, MAX_WIDTH);
      canvas.height = Math.round((canvas.width * clientHeight) / clientWidth);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(aspect, clientWidth / clientHeight);
    },
    draw(seconds: number) {
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/**
 * The waitlist section's curved, feathered edge, turned upside down. Everything
 * outside a very large ellipse takes the colour of the section below (.on-wash).
 */
const HORIZON =
  "radial-gradient(150% 2000px at 50% calc(100% - 2030px), #f1f5ff00 86%, #f1f5ff0a 87.5%, #f1f5ff21 89%, #f1f5ff42 90.5%, #f1f5ff80 93%, #f1f5ffa8 94.5%, #f1f5ffdb 97.5%, #f1f5ff)";

/** A slowly moving sky behind the hero. A still gradient stands in without WebGL. */
export function HeroBackdrop({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const painter = createPainter(canvas);
    if (!painter) return;

    const still = window.matchMedia(MM_QUERIES.reduceMotion);
    let seconds = 12;
    let last = 0;
    let frame = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const passed = now - last;
      if (passed < FRAME_MS) return;
      last = now;
      if (pausedRef.current || still.matches) return;
      // After a pause or a hidden tab, carry on from the same picture.
      seconds += Math.min(passed, 100) / 1000;
      painter.draw(seconds);
    };

    const resizing = new ResizeObserver(() => {
      painter.resize();
      painter.draw(seconds);
    });
    const visible = new IntersectionObserver(([{ isIntersecting }]) => {
      cancelAnimationFrame(frame);
      if (isIntersecting) frame = requestAnimationFrame(tick);
    });
    resizing.observe(canvas);
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      visible.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <canvas
        ref={canvasRef}
        className="size-full bg-[linear-gradient(115deg,#f1f6ff_30%,#adccfc_70%,#6f98f2)]"
      />
      <div className="absolute inset-0" style={{ background: HORIZON }} />
    </div>
  );
}
