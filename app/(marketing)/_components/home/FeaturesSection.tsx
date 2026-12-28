"use client";

import { useRef } from "react";
import { EASE_OUT, gsap, MM_QUERIES, useGSAP } from "../../_lib/gsap";
import { PillLink } from "./Buttons";
import {
  ChargeArt,
  ChartArt,
  ContrastArt,
  EditArt,
  FitArt,
  ImagesArt,
  LanguagesArt,
} from "./FeatureArt";
import { FeatureCard } from "./FeatureCard";
import { Section, SectionHeading } from "../Section";

const SKY = "on-sky";
const MIST = "on-mist";
const NAVY = "on-navy";

const TALL = "sm:min-h-[480px] lg:min-h-[520px]";
const SHORT = "lg:min-h-[460px]";

const ROWS = [
  {
    columns: "lg:grid-cols-[7fr_5fr]",
    height: TALL,
    cards: [
      {
        surface: SKY,
        title: "Every number comes from your source",
        body: "Flashslides never invents or extrapolates a figure.",
        Art: ChartArt,
      },
      {
        // Its art is only text at the bottom, so it needs a height on phones too.
        surface: `${MIST} min-h-[480px]`,
        title: "Your language",
        body: "Ask for the deck in any language — even when it differs from your source document.",
        Art: LanguagesArt,
      },
    ],
  },
  {
    columns: "lg:grid-cols-[2fr_3fr]",
    height: TALL,
    cards: [
      {
        surface: NAVY,
        title: "Your photos, never stock",
        body: "Only the images you send. Nothing generated.",
        Art: ImagesArt,
      },
      {
        surface: SKY,
        title: "Change one slide, keep the rest",
        body: "Name the slide and the change. Your original deck stays untouched.",
        Art: EditArt,
      },
    ],
  },
  {
    columns: "lg:grid-cols-3",
    height: SHORT,
    cards: [
      {
        surface: MIST,
        title: "Every word stays readable",
        body: "Contrast is measured on every slide.",
        Art: ContrastArt,
      },
      {
        surface: SKY,
        title: "No text runs off the slide",
        body: "Every slide is checked for overflow.",
        Art: FitArt,
      },
      {
        surface: MIST,
        title: "Pay only for a finished deck",
        body: "Held at checkout, charged once built.",
        Art: ChargeArt,
      },
    ],
  },
];

export function FeaturesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          mobile: `${MM_QUERIES.allowMotion} and ${MM_QUERIES.isMobile}`,
          desktop: `${MM_QUERIES.allowMotion} and (min-width: 768px)`,
        },
        (context) => {
          const { mobile } = context.conditions ?? {};
          const rows = gsap.utils.toArray<HTMLElement>(".bento-row");
          rows.forEach((row) => {
            const cards = row.querySelectorAll<HTMLElement>(".bento-card");
            gsap.from(cards, {
              y: mobile ? 16 : 26,
              opacity: 0,
              duration: mobile ? 0.65 : 0.76,
              stagger: 0.08,
              ease: EASE_OUT,
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: mobile ? "top 90%" : "top 84%",
                once: true,
              },
            });
          });
        },
      );

      return () => mm.revert();
    },
    { scope: gridRef },
  );

  return (
    <Section
      id="features"
      headingId="features-heading"
      className="on-wash border-t border-[color:var(--color-rule-soft)]"
    >
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-12 lg:mb-16 lg:flex-row lg:items-end">
        <SectionHeading
          id="features-heading"
          title="Your brand. Your numbers."
          titleMuted="Verified on every slide."
          align="left"
        >
          Every slide follows one brand look, in any language, and passes
          automated checks for readable contrast and text geometry.
        </SectionHeading>

        <div className="lg:mb-16">
          <PillLink href="#waitlist" className="h-11 px-5 text-[14.5px]">
            Join the waitlist
          </PillLink>
        </div>
      </div>

      <div ref={gridRef} className="flex flex-col gap-4 lg:gap-5">
        {ROWS.map(({ columns, height, cards }) => (
          <div
            key={columns}
            className={`bento-row grid grid-cols-1 gap-4 lg:gap-5 ${columns}`}
          >
            {cards.map(({ surface, ...card }) => (
              <FeatureCard
                key={card.title}
                {...card}
                className={`bento-card ${height} ${surface}`}
              />
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}
