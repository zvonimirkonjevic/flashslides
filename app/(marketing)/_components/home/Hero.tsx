"use client";

import Link from "next/link";
import { useRef } from "react";
import { EASE_OUT, gsap, MM_QUERIES, useGSAP } from "../../_lib/gsap";
import { ProductTour } from "./ProductTour";

export function Hero() {
  const scopeRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MM_QUERIES.allowMotion, () => {
        gsap.from("[data-enter]", {
          y: 18,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: EASE_OUT,
          clearProps: "transform,opacity",
        });
      });
      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <section
      ref={scopeRef}
      aria-labelledby="hero-heading"
      style={{ paddingInline: "var(--gutter-x)" }}
      className="on-paper relative isolate overflow-clip pt-16 pb-20 sm:pt-24 sm:pb-24 lg:pt-28"
    >
      <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
        <h1
          id="hero-heading"
          data-enter
          className="font-serif text-[clamp(2.6rem,5.2vw,4.15rem)] leading-[1.04] font-medium tracking-[-0.038em] text-balance text-[color:var(--color-heading)] [font-feature-settings:'ss01'] [font-synthesis:none]"
        >
          The slide engine built for agents.
        </h1>
        <p
          data-enter
          className="mt-5 max-w-[520px] text-[16.5px] leading-[1.55] text-balance text-[#0b1d3f]/80 sm:text-[18.5px]"
        >
          Turn any document into a designed,{" "}
          <span className="whitespace-nowrap">on-brand</span> deck. Pay only for
          decks that get built.
        </p>
        <div
          data-enter
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3"
        >
          <Link
            href="#waitlist"
            className="btn-pill inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full px-5.5 text-[14.5px] font-medium"
          >
            Join the waitlist
          </Link>
          <a
            href="#agents"
            className="pressable inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-[color:var(--color-rule)] bg-white/85 px-5.5 text-[14.5px] font-medium text-[color:var(--color-heading)] shadow-[0_1px_2px_rgba(11,29,63,0.04)] backdrop-blur-sm transition-colors duration-200 hover:border-[color:var(--color-border-hover)] hover:bg-white"
          >
            Connect your agent
          </a>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[var(--container-wide)] sm:mt-16 lg:mt-20">
        <ProductTour />
      </div>
    </section>
  );
}
