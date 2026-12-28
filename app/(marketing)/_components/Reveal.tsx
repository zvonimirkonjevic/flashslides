"use client";

import { useRef } from "react";
import { EASE_OUT, gsap, MM_QUERIES, useGSAP } from "../_lib/gsap";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in milliseconds. */
  delay?: number;
  /** Desktop vertical offset in px (automatically clamped to <= 16px on mobile). */
  y?: number;
  /** Optional subtle scale-in (e.g. 0.985) for visual frames. */
  scale?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  scale = 1,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduce: MM_QUERIES.reduceMotion,
          mobile: `${MM_QUERIES.allowMotion} and ${MM_QUERIES.isMobile}`,
          desktop: `${MM_QUERIES.allowMotion} and (min-width: 768px)`,
        },
        (context) => {
          const { reduce, mobile } = context.conditions ?? {};

          if (reduce) {
            el.dataset.visible = "true";
            gsap.set(el, { opacity: 1, y: 0, scale: 1 });
            return;
          }

          const offset = mobile ? Math.min(y, 16) : y;
          const startScale = mobile && scale < 1 ? Math.max(scale, 0.99) : scale;

          gsap.fromTo(
            el,
            { opacity: 0, y: offset, scale: startScale },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: mobile ? 0.66 : 0.78,
              delay: delay / 1000,
              ease: EASE_OUT,
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: mobile ? "top 91%" : "top 86%",
                once: true,
                onEnter: () => {
                  el.dataset.visible = "true";
                },
              },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
