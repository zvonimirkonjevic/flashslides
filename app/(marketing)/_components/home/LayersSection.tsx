"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, MM_QUERIES, ScrollTrigger, useGSAP } from "../../_lib/gsap";
import { LayerStack } from "./LayerStack";
import { smoothScrollTo } from "../SmoothScroll";

/** Bottom to top, in the order the stack is built. */
const LAYERS = [
  {
    title: "Your files",
    body: "PDFs, Word files, spreadsheets and notes, combined into one source.",
  },
  {
    title: "Your images",
    body: "Only the images you send. No stock photos, nothing generated.",
  },
  {
    title: "Your brand",
    body: "Colours and typefaces from your website, or a few lines you write.",
  },
  {
    title: "Flashslides engine",
    body: "Shapes your content into a story and designs every slide around it.",
  },
  {
    title: "Slide checks",
    body: "Text fits, contrast is readable, and numbers match your source.",
  },
  {
    title: "Finished deck",
    body: "Interactive HTML, PDF and editable PowerPoint, saved in your folder.",
  },
];

/** One unit of scroll per landing layer, then a short rest on the full stack. */
const SCROLL_UNITS = LAYERS.length - 1 + 0.6;

export function LayersSection() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MM_QUERIES.allowMotion, () => {
        const layers = gsap.utils.toArray<SVGGElement>("[data-layer]");
        const shades = gsap.utils.toArray<SVGGElement>("[data-shade]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            onUpdate: ({ progress }) =>
              setActive(
                Math.min(
                  LAYERS.length - 1,
                  Math.floor(progress * SCROLL_UNITS + 0.5),
                ),
              ),
          },
        });

        layers.slice(1).forEach((layer, i) => {
          tl.fromTo(
            layer,
            { y: -230 },
            { y: 0, duration: 0.8, ease: "power2.out" },
            i + 0.1,
          )
            .fromTo(
              layer,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.35, ease: "none" },
              i + 0.1,
            )
            .fromTo(
              shades[i],
              { opacity: 0 },
              { opacity: 1, duration: 0.55, ease: "power1.in" },
              i + 0.35,
            );
        });
        tl.set({}, {}, SCROLL_UNITS);

        triggerRef.current = tl.scrollTrigger ?? null;
        return () => {
          triggerRef.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const goTo = (i: number) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const { start, end } = trigger;
    smoothScrollTo(start + ((end - start) * i) / SCROLL_UNITS);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="layers-heading"
      style={{ paddingInline: "var(--gutter-x)" }}
      className="on-wash border-y border-[color:var(--color-rule-soft)] motion-safe:h-[440svh]"
    >
      <div className="mx-auto flex w-full max-w-[var(--container-main)] flex-col gap-5 pt-24 pb-8 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh lg:grid lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:pb-7">
        <div className="contents lg:flex lg:flex-col lg:gap-7">
          <h2
            id="layers-heading"
            className="display text-balance text-[clamp(2.05rem,3.6vw,3.1rem)] leading-[1.07] text-[color:var(--color-heading)]"
          >
            Your content at the base.{" "}
            <span className="display-muted lg:block">Our engine on top.</span>
          </h2>

          <ol className="order-last flex flex-col gap-1.5 lg:order-none">
            {LAYERS.map(({ title, body }, i) => {
              const isActive = i === active;
              return (
                <li
                  key={title}
                  className={`rounded-[18px] transition-colors duration-300 motion-reduce:bg-white motion-reduce:text-[#0b1d3f] ${
                    isActive
                      ? "bg-[#0b1d3f] text-white"
                      : `text-[#0b1d3f] motion-safe:max-lg:sr-only ${
                          i < active ? "bg-[#dbe6fb]" : "bg-white"
                        }`
                  }`}
                >
                  <button
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => goTo(i)}
                    className="flex min-h-10 w-full cursor-pointer items-center justify-between rounded-[18px] px-4.5 text-left text-[15px] font-medium motion-reduce:cursor-default"
                  >
                    {title}
                    <Plus
                      aria-hidden="true"
                      className={`size-4 transition-[rotate,opacity] duration-300 motion-reduce:hidden ${
                        isActive ? "rotate-45 opacity-0" : "opacity-50"
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:grid-rows-[1fr] motion-reduce:opacity-100 ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden px-4.5 text-pretty text-[15.5px] leading-[1.5]">
                      <span className="block pb-4">{body}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <LayerStack className="min-h-0 w-full flex-1 lg:h-full lg:max-h-[720px]" />
      </div>
    </section>
  );
}
