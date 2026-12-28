"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../_lib/gsap";

let activeLenis: Lenis | null = null;

/**
 * Coordinates scroll position with Lenis on route transitions so page switches
 * never fight smooth wheel inertia.
 */
export function resetSmoothScrollPosition(hash?: string) {
  if (hash) {
    const dest = document.querySelector<HTMLElement>(hash);
    if (dest) {
      if (activeLenis) {
        // Still holds the last page's length, and would stop there.
        activeLenis.resize();
        activeLenis.scrollTo(dest, { duration: 0.9 });
      } else {
        dest.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
  }

  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }
}

/** Glides to a page position, through Lenis when it is running. */
export function smoothScrollTo(top: number) {
  if (activeLenis) activeLenis.scrollTo(top, { duration: 0.9 });
  else window.scrollTo({ top });
}

/**
 * Awwwards-grade smooth scrolling powered by Lenis, synced directly to GSAP's
 * ticker and ScrollTrigger. Automatically disabled when reduced motion is preferred.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      let hash = "";
      if (href.startsWith("#") && href.length > 1) {
        hash = href;
      } else if (href.includes("#")) {
        const [pathPart, hashPart] = href.split("#");
        if (hashPart && (pathPart === "" || pathPart === window.location.pathname)) {
          hash = `#${hashPart}`;
        }
      }
      if (!hash) return;

      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;

      e.preventDefault();
      // Lenis reads scroll-padding and scroll-margin from the CSS, so no offset here.
      lenis.scrollTo(dest, { duration: 1.05 });
      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }
    };

    document.addEventListener("click", onClick);

    const onReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        if (activeLenis === lenis) activeLenis = null;
        lenis.destroy();
        gsap.ticker.remove(tick);
      }
    };
    reduced.addEventListener("change", onReducedChange);

    return () => {
      document.removeEventListener("click", onClick);
      reduced.removeEventListener("change", onReducedChange);
      gsap.ticker.remove(tick);
      if (activeLenis === lenis) activeLenis = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
