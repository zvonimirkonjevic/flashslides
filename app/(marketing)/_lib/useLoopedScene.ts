"use client";

import { useRef } from "react";
import { gsap, MM_QUERIES, ScrollTrigger, useGSAP } from "./gsap";

/**
 * Plays a paused, repeating timeline while its scene is on screen. With reduced
 * motion nothing is built, so the markup itself is the still picture. `build`
 * must be defined outside the component.
 */
export function useLoopedScene(build: (scene: HTMLElement) => gsap.core.Timeline) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scene = sceneRef.current;
      if (!scene) return;
      const mm = gsap.matchMedia();

      // `wide` matches the scenes' own breakpoint, so positions are measured again there.
      mm.add(
        { motion: MM_QUERIES.allowMotion, wide: "(min-width: 640px)" },
        (context) => {
          if (!context.conditions?.motion) return;
          const tl = build(scene);
          ScrollTrigger.create({
            trigger: scene,
            start: "top 75%",
            end: "bottom 15%",
            onToggle: ({ isActive }) => {
              if (isActive) tl.play();
              else tl.pause();
            },
          });
        },
      );

      return () => mm.revert();
    },
    { scope: sceneRef },
  );

  return { sceneRef };
}
