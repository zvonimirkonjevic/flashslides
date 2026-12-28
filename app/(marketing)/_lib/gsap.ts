"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const EASE_OUT = "power4.out";

/**
 * Standardized responsive & accessibility queries for `gsap.matchMedia()`.
 * Guarantees desktop showcases adapt or gracefully simplify on mobile/touch.
 */
export const MM_QUERIES = {
  isMobile: "(max-width: 767px)",
  allowMotion: "(prefers-reduced-motion: no-preference)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
