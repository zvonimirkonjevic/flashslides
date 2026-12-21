"use client";

import { useEffect, useRef } from "react";

export function FooterWordmark() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const span = spanRef.current;
    const mark = markRef.current;
    if (!stage || !canvas || !span || !mark) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;
    let loaded = false;

    const loadGl = () => {
      if (loaded || cancelled) return;
      loaded = true;
      void import("../_lib/wordmarkGl").then(({ mountWordmarkGl }) => {
        if (cancelled) return;
        cleanup = mountWordmarkGl(stage, canvas, span, mark);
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
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8">
        <div
          className="wordmark select-none pt-2 pb-10 sm:pb-14"
          aria-hidden="true"
        >
          <span ref={spanRef}>
            flash
            <span ref={markRef} className="slide-mark" />
            slides
          </span>
        </div>
      </div>
    </div>
  );
}
