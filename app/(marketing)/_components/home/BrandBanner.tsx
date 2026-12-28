"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { EASE_OUT, gsap, MM_QUERIES, useGSAP } from "../../_lib/gsap";
import { AppWindow } from "./AppWindow";
import { Section, SectionHeading } from "../Section";
import { SlideThumb } from "../SlideThumb";

/** Real websites, and decks Flashslides built from them. */
const BRANDS = [
  {
    name: "Isar Aerospace",
    domain: "isaraerospace.com",
    site: "site-isar",
    font: "Aeonik",
    type: "type-isar",
    colours: ["#000b27", "#095edd", "#f4f4f4"],
    cover: "spectrum-1",
    slides: ["spectrum-3", "spectrum-5", "spectrum-7"],
  },
  {
    name: "Polestar",
    domain: "polestar.com",
    site: "site-polestar",
    font: "Polestar Unica",
    type: "type-polestar",
    colours: ["#000000", "#666666", "#f0f0f0"],
    cover: "polestar-1",
    slides: ["polestar-2", "polestar-3", "polestar-10"],
  },
  {
    name: "Heart Aerospace",
    domain: "heartaerospace.com",
    site: "site-heart",
    font: "Archivo",
    type: "type-heart",
    colours: ["#0a1628", "#3451ff", "#f7f8fa"],
    cover: "heart-1",
    slides: ["heart-3", "heart-4", "heart-7"],
  },
] as const;

const FLOAT = "shadow-[0_24px_48px_-28px_rgba(11,29,63,0.55)]";

/** Fine dashed lines crossing behind the samples. */
function Lattice() {
  return (
    <svg
      aria-hidden="true"
      stroke="#fff"
      strokeOpacity={0.65}
      strokeWidth={1.25}
      strokeDasharray="1.25 1.25"
      className="absolute inset-0 -z-10 size-full"
    >
      <pattern id="lattice" width="230" height="134" patternUnits="userSpaceOnUse">
        {/* A path length of 100 makes the dashes meet where the tiles do. */}
        <path d="M0 0L230 134" pathLength={100} />
        <path d="M0 134L230 0" pathLength={100} />
      </pattern>
      <rect width="100%" height="100%" fill="url(#lattice)" stroke="none" />
    </svg>
  );
}

export function BrandBanner() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  // The website arrives first, then what was read from it, then the deck.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MM_QUERIES.allowMotion, () => {
        const parts = (part: string) => `[data-brand="${active}"] [data-${part}]`;
        gsap
          .timeline({
            defaults: { ease: EASE_OUT, duration: 0.7, clearProps: "transform,opacity" },
            scrollTrigger: { trigger: stageRef.current, start: "top 75%", once: true },
          })
          .from(parts("site"), { y: 16, opacity: 0 })
          .from(parts("type"), { y: 12, opacity: 0 }, "<0.25")
          .from(
            parts("colour"),
            { scaleY: 0, transformOrigin: "bottom", stagger: 0.07 },
            "<0.1",
          )
          .from(parts("slide"), { x: -28, opacity: 0, stagger: 0.09 }, "<0.2");
      });
      return () => mm.revert();
    },
    { dependencies: [active], scope: stageRef, revertOnUpdate: true },
  );

  return (
    <Section headingId="brand-heading" compact className="on-paper">
      <SectionHeading
        id="brand-heading"
        title="Your website"
        titleMuted="is the template."
        align="left"
      >
        Point your agent at a domain and the deck takes on its colours and
        typefaces. No website yet? Describe your brand in a few lines.
      </SectionHeading>

      <div className="on-sky relative isolate overflow-clip rounded-[var(--radius-outer)] p-4 sm:p-8 lg:p-10">
        <Lattice />
        <div
          role="group"
          aria-label="Sample websites"
          className="mb-5 flex w-fit max-w-full gap-1 rounded-full bg-white/45 p-1 sm:mb-7"
        >
          {BRANDS.map(({ name, domain }, i) => (
            <button
              key={domain}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`h-10 cursor-pointer rounded-full px-4 text-[14.5px] font-medium transition-colors duration-200 sm:px-5 sm:text-[15px] ${
                i === active
                  ? "bg-[#0b1d3f] text-white"
                  : "text-[#46597f] hover:text-[#0b1d3f]"
              }`}
            >
              {/* Three domains don't fit side by side on a phone. */}
              <span className="sm:hidden">{name.split(" ")[0]}</span>
              <span className="max-sm:hidden">{domain}</span>
            </button>
          ))}
        </div>

        {/* All samples share one cell, so switching never moves the page. */}
        <div ref={stageRef} className="grid">
          {BRANDS.map(({ name, domain, site, font, type, colours, cover, slides }, i) => (
            <div
              key={domain}
              data-brand={i}
              role="img"
              aria-label={`The ${name} website, and a deck Flashslides built to match it.`}
              className={`col-start-1 row-start-1 grid gap-4 lg:grid-cols-[0.74fr_1fr] lg:gap-8 ${
                i === active ? "" : "invisible"
              }`}
            >
              <div className="flex flex-col gap-3 lg:gap-4">
                <div data-site>
                  <AppWindow title={domain}>
                    <div className="relative aspect-video">
                      <Image
                        src={`/features/${site}.webp`}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 480px, 92vw"
                      />
                    </div>
                  </AppWindow>
                </div>

                <div className="grid min-h-[136px] flex-1 grid-cols-[1.35fr_1fr] gap-3 lg:gap-4">
                  <div
                    data-type
                    className={`flex items-end justify-between gap-3 rounded-xl bg-white p-4 sm:p-5 ${FLOAT}`}
                  >
                    <Image
                      src={`/features/${type}.svg`}
                      alt=""
                      width={116}
                      height={71}
                      className="h-auto w-[78px] sm:w-[116px]"
                    />
                    <span className="text-right text-[14px] leading-[1.25] text-[#0b1d3f]">
                      {font}
                    </span>
                  </div>
                  <div className={`flex overflow-clip rounded-xl ${FLOAT}`}>
                    {colours.map((colour, n) => (
                      <span
                        key={colour}
                        data-colour
                        style={{ backgroundColor: colour, flexGrow: 3 - n }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:gap-4">
                <div data-slide>
                  <SlideThumb
                    name={cover}
                    sizes="(min-width: 1024px) 640px, 92vw"
                    className={`rounded-xl ${FLOAT}`}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                  {slides.map((slide) => (
                    <div key={slide} data-slide>
                      <SlideThumb
                        name={slide}
                        sizes="(min-width: 1024px) 210px, 30vw"
                        className={`rounded-lg ${FLOAT}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[13.5px] text-[color:var(--color-muted)]">
        Sample decks. Flashslides is not affiliated with Isar Aerospace,
        Polestar or Heart Aerospace.
      </p>
    </Section>
  );
}
