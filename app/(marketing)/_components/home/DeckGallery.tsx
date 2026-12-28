"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "../Reveal";
import { SlideThumb } from "../SlideThumb";

/** Real decks Flashslides built, with the slides shown from each. */
const DECKS = [
  {
    company: "Isar Aerospace",
    title: "Spectrum reaches orbit: a launch update",
    key: "isar",
    logo: [222, 42],
    logoClass: "h-7",
    slides: ["spectrum-1", "spectrum-3", "spectrum-2", "spectrum-5", "spectrum-7"],
  },
  {
    company: "Polestar",
    title: "The Polestar 4 SUV, from reveal to delivery",
    key: "polestar",
    logo: [101, 24],
    logoClass: "h-7",
    slides: ["polestar-1", "polestar-2", "polestar-3", "polestar-6", "polestar-10"],
  },
  {
    company: "Heart Aerospace",
    title: "A regional aircraft with electric propulsion",
    key: "heart",
    logo: [754, 284],
    logoClass: "h-11",
    slides: ["heart-1", "heart-3", "heart-4", "heart-5", "heart-7"],
  },
  {
    company: "Ørsted",
    title: "Annual results 2025, ready for investors",
    key: "orsted",
    logo: [302, 91],
    logoClass: "h-9",
    slides: ["orsted-1", "orsted-4", "orsted-7", "orsted-8", "orsted-10"],
  },
];
type Deck = (typeof DECKS)[number];

/** Lines the first card up with the page, while the row itself runs to the screen's edge. */
const INSET =
  "max(var(--gutter-x), calc((100% - var(--container-main)) / 2))";
const ROUND =
  "grid size-11 cursor-pointer place-items-center rounded-full transition-colors duration-200 disabled:cursor-default disabled:opacity-35";

export function DeckGallery() {
  const rowRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [deck, setDeck] = useState<Deck | null>(null);
  const [slide, setSlide] = useState(0);

  const scrollRow = (direction: 1 | -1) => {
    const row = rowRef.current!;
    const [first, second] = row.children as HTMLCollectionOf<HTMLElement>;
    row.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  const open = (next: Deck) => {
    setDeck(next);
    setSlide(0);
    dialogRef.current?.showModal();
  };

  const last = deck ? deck.slides.length - 1 : 0;
  const step = (by: 1 | -1) => setSlide((n) => Math.min(Math.max(n + by, 0), last));

  return (
    <section
      id="decks"
      aria-labelledby="gallery-heading"
      className="on-paper overflow-x-clip py-[var(--space-section)]"
    >
      <Reveal className="px-[var(--gutter-x)]">
        <h2
          id="gallery-heading"
          className="display mx-auto max-w-[var(--container-main)] text-[clamp(2.05rem,4vw,3.35rem)] leading-[1.07] text-balance text-[color:var(--color-heading)]"
        >
          Made with Flashslides.{" "}
          <span className="display-muted sm:block">
            Four documents, four brands. Open a deck.
          </span>
        </h2>
      </Reveal>

      <Reveal y={20}>
        <ul
          ref={rowRef}
          onScroll={({ currentTarget: row }) => {
            const start = row.scrollLeft < 8;
            const end = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
            if (start !== edge.start || end !== edge.end) setEdge({ start, end });
          }}
          style={{ paddingInline: INSET, scrollPaddingInline: INSET }}
          className="mt-10 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto sm:mt-12 lg:mt-14 lg:gap-5"
        >
          {DECKS.map((item) => (
            <li key={item.key} className="w-[min(80vw,395px)] shrink-0 snap-start">
              <button
                type="button"
                onClick={() => open(item)}
                className="group relative isolate flex aspect-3/4 w-full cursor-pointer flex-col items-start overflow-clip rounded-[14px] p-7 text-left text-white sm:p-10"
              >
                <Image
                  src={`/features/photo-${item.key}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 500px) 395px, 80vw"
                  className="-z-10 object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 -z-10 bg-[linear-gradient(#060d1bb3,#060d1b66_38%,#060d1b1a_62%,#060d1b8c)]" />
                <span className="text-[21px] leading-[1.25] font-medium text-balance">
                  {item.title}
                </span>
                <span className="mt-5 grid size-9 place-items-center rounded-full bg-white/25 transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                  <ArrowRight aria-hidden="true" className="size-4.5" />
                </span>
                <Image
                  src={`/features/logo-${item.key}.svg`}
                  alt={item.company}
                  width={item.logo[0]}
                  height={item.logo[1]}
                  className={`mt-auto w-auto ${item.logoClass}`}
                />
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="px-[var(--gutter-x)]">
        <div className="mx-auto mt-6 flex max-w-[var(--container-main)] items-center justify-between gap-6">
          <p className="text-[13.5px] text-[color:var(--color-muted)]">
            Sample decks. Flashslides is not affiliated with these companies.
          </p>
          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="Previous decks"
              disabled={edge.start}
              onClick={() => scrollRow(-1)}
              className={`${ROUND} bg-[#e8eefb] text-black enabled:hover:bg-[#d5dff3]`}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="More decks"
              disabled={edge.end}
              onClick={() => scrollRow(1)}
              className={`${ROUND} bg-[#e8eefb] text-black enabled:hover:bg-[#d5dff3]`}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={deck ? `${deck.company}: ${deck.title}` : undefined}
        data-lenis-prevent
        onClose={() => setDeck(null)}
        onKeyDown={({ key }) => {
          if (key === "ArrowRight") step(1);
          if (key === "ArrowLeft") step(-1);
        }}
        className="on-navy m-0 h-dvh max-h-none w-full max-w-none flex-col justify-between gap-5 p-4 outline-none transition-opacity duration-300 open:flex sm:p-7 starting:open:opacity-0"
      >
        {deck && (
          <>
            <div className="flex items-center justify-between gap-6">
              <p className="min-w-0 text-[15px] leading-[1.35] sm:text-[17px]">
                <span className="block font-medium">{deck.company}</span>
                <span className="block text-[color:var(--color-text-soft)]">
                  {deck.slides.length} of the deck&rsquo;s 10 slides
                </span>
              </p>
              <button
                type="button"
                aria-label="Close deck"
                onClick={() => dialogRef.current?.close()}
                className={`${ROUND} shrink-0 bg-white/12 hover:bg-white/25`}
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mx-auto grid w-[min(100%,calc((100dvh-220px)*16/9))]">
              {deck.slides.map((name, i) => (
                <div
                  key={name}
                  role="img"
                  aria-label={`Slide ${i + 1} of ${deck.slides.length}`}
                  className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-300 ${
                    i === slide ? "" : "invisible opacity-0"
                  }`}
                >
                  <SlideThumb
                    name={name}
                    sizes="(min-width: 1400px) 1250px, 96vw"
                    className="rounded-[10px] sm:rounded-[14px]"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                aria-label="Previous slide"
                disabled={slide === 0}
                onClick={() => step(-1)}
                className={`${ROUND} bg-white/12 enabled:hover:bg-white/25`}
              >
                <ChevronLeft className="size-5" />
              </button>
              <p aria-live="polite" className="min-w-12 text-center text-[15px] tabular-nums">
                {slide + 1} / {deck.slides.length}
              </p>
              <button
                type="button"
                aria-label="Next slide"
                disabled={slide === last}
                onClick={() => step(1)}
                className={`${ROUND} bg-white/12 enabled:hover:bg-white/25`}
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
