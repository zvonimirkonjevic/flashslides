"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { EASE_OUT, gsap, MM_QUERIES, ScrollTrigger } from "../_lib/gsap";
import { resetSmoothScrollPosition } from "./SmoothScroll";

/**
 * Choreographs client-side route transitions across `/` and all subpages:
 * - Zero initial-load LCP delay (SSR/prerendered HTML paints immediately at opacity 1).
 * - On route change: sweeps a 2px cobalt/sky progress hairline across the viewport top,
 *   synchronizes Lenis scroll position, settles the incoming page stage with `power4.out`,
 *   and refreshes `ScrollTrigger` coordinates once layout stabilizes.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const hash = window.location.hash;
    resetSmoothScrollPosition(hash || undefined);

    const reduced = window.matchMedia(MM_QUERIES.reduceMotion).matches;
    const stage = stageRef.current;
    const bar = barRef.current;

    if (reduced || !stage) {
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => {
      if (bar) {
        gsap.killTweensOf(bar);
        gsap.fromTo(
          bar,
          { scaleX: 0, opacity: 1, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.36,
            ease: EASE_OUT,
            onComplete: () => {
              gsap.to(bar, { opacity: 0, duration: 0.22, ease: "power2.out" });
            },
          },
        );
      }

      gsap.killTweensOf(stage);
      gsap.fromTo(
        stage,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: EASE_OUT,
          clearProps: "transform,opacity",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        },
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <>
      <div ref={barRef} aria-hidden="true" className="fs-page-bar" />
      <div ref={stageRef} className="flex flex-1 flex-col">
        {children}
      </div>
    </>
  );
}
