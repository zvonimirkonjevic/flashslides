"use client";

import { useEffect, useRef } from "react";
import { FLASH_WORDMARK, SLIDES_WORDMARK, SYMBOL } from "./Logo";

const VIEW_Y = -6;
const VIEW_H = 192;
const FLASH_W = 546.34;
const SLIDES_W = 677.9;

/** X-height locked between 'h' and 's' on the 180-unit baseline. */
const MARK_H = 131;
const MARK_SCALE = MARK_H / 158;
const MARK_W = 192 * MARK_SCALE;
const MARK_X = FLASH_W + 42;
const MARK_Y = 180 - MARK_H;
const SLIDES_X = MARK_X + MARK_W + 38;
const VIEW_W = SLIDES_X + SLIDES_W;

export function FooterWordmark() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const markRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const svg = svgRef.current;
    const mark = markRef.current;
    if (!stage || !canvas || !svg || !mark) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;
    let loaded = false;

    const loadGl = () => {
      if (loaded || cancelled) return;
      loaded = true;
      void import("../_lib/wordmarkGl").then(({ mountWordmarkGl }) => {
        if (cancelled) return;
        cleanup = mountWordmarkGl(stage, canvas, svg, mark, {
          viewY: VIEW_Y,
          viewW: VIEW_W,
          slidesX: SLIDES_X,
          flashD: FLASH_WORDMARK,
          slidesD: SLIDES_WORDMARK,
          markD: SYMBOL,
          markX: MARK_X,
          markY: MARK_Y,
          markScale: MARK_SCALE,
        });
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          loadGl();
        }
      },
      { rootMargin: "320px 0px" },
    );
    io.observe(stage);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <div ref={stageRef} className="wordmark-stage">
      <div aria-hidden="true" className="wordmark-light">
        <canvas ref={canvasRef} />
      </div>
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="wordmark select-none pt-2 pb-8 sm:pb-12" aria-hidden="true">
          <svg
            ref={svgRef}
            viewBox={`0 ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
            width={VIEW_W}
            height={VIEW_H}
            aria-hidden="true"
            className="block h-auto w-full overflow-visible"
          >
            <defs>
              <linearGradient id="fs-footer-mark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9cc0ff" />
                <stop offset="45%" stopColor="#2a6af2" />
                <stop offset="100%" stopColor="#1b4fcc" />
              </linearGradient>
              <filter
                id="fs-footer-glow"
                x="-35%"
                y="-35%"
                width="170%"
                height="170%"
              >
                <feDropShadow
                  dx="0"
                  dy="1"
                  stdDeviation="2.5"
                  floodColor="#2a6af2"
                  floodOpacity="0.45"
                />
              </filter>
            </defs>

            <g className="wordmark-glyphs" fill="currentColor">
              <path d={FLASH_WORDMARK} />
              <path transform={`translate(${SLIDES_X} 0)`} d={SLIDES_WORDMARK} />
            </g>

            <g
              ref={markRef}
              className="wordmark-mark"
              transform={`translate(${MARK_X} ${MARK_Y}) scale(${MARK_SCALE})`}
              filter="url(#fs-footer-glow)"
            >
              <path fill="url(#fs-footer-mark)" d={SYMBOL} />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
