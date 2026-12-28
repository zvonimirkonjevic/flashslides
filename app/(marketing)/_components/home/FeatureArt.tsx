import Image from "next/image";
import { ArrowUp, Check } from "lucide-react";
import { FileGlyph } from "./FileGlyph";
import { LogoTile } from "../Logo";

export const FLOAT = "bg-white text-[#0b1d3f] shadow-[var(--shadow-window)]";

interface SlideProps {
  name: string;
  sizes: string;
  /** Must position the slide: relative or absolute. */
  className: string;
  children?: React.ReactNode;
}

/**
 * A slide from a real deck Flashslides built. Pick ones without a customer's
 * name or logo in view.
 */
export function Slide({ name, sizes, className, children }: SlideProps) {
  return (
    <div
      className={`aspect-video overflow-clip rounded-lg shadow-[var(--shadow-window)] ${className}`}
    >
      <Image src={`/features/${name}.webp`} alt="" fill sizes={sizes} />
      {children}
    </div>
  );
}

/** The lighter panel a scene sits on, running off the card's right and bottom edges. */
export function Stage({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 left-6 overflow-clip rounded-tl-xl bg-[color:var(--stage)] sm:left-10">
      {children}
    </div>
  );
}

/** Lines an illustration up with the card's text. */
const INSET = "px-6 sm:px-10";

/** Outlines a part of a slide, as a design tool would. */
export function Selection({ className, handles }: { className: string; handles?: boolean }) {
  return (
    <span className={`absolute border border-[#2a6af2] ${className}`}>
      {handles &&
        ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map(
          (corner) => (
            <span
              key={corner}
              className={`absolute size-[7px] border border-[#2a6af2] bg-white ${corner}`}
            />
          ),
        )}
    </span>
  );
}

/** What was checked on a slide, and the result. */
function Checks({ rows, className }: { rows: [string, string][]; className: string }) {
  return (
    <ul className={`divide-y divide-[#e6ebf5] rounded-lg px-4 text-[14px] ${FLOAT} ${className}`}>
      {rows.map(([part, result]) => (
        <li key={part} className="flex h-10 items-center justify-between">
          {part}
          <span className="flex items-center gap-1.5 tabular-nums">
            <Check className="size-4 text-black" />
            {result}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A figure in source.md, followed to the slide it ends up on. */
export function ChartArt() {
  return (
    <div
      className={`grid pb-7 sm:absolute sm:inset-0 sm:mx-auto sm:max-w-[760px] sm:grid-cols-[200px_1fr] sm:gap-x-12 sm:pb-0 ${INSET}`}
    >
      <div
        className={`rounded-lg pb-4 text-[14px] leading-[1.5] sm:rounded-b-none sm:pb-0 ${FLOAT}`}
      >
        <p className="flex h-10 items-center gap-2 border-b border-[#e6ebf5] px-3.5 font-medium">
          <FileGlyph type="MD" />
          source.md
        </p>
        <p className="px-3.5 pt-3.5 sm:h-[69px]">
          <span className="mr-1.5 text-[#2a6af2]">#</span>
          One tonne can reach low Earth orbit
        </p>
        {/* The line starts at the figure and, on wide cards, ends at the slide. */}
        <p className="flex h-6 items-center pl-3.5 text-[#46597f] max-sm:mt-2 sm:-mr-12">
          Up to
          <span className="ml-1.5 rounded-[5px] bg-[#dbe6fc] px-1.5 font-medium text-[#0b1d3f]">
            1,000 kg
          </span>
          <span className="hidden h-px flex-1 bg-[#0b1d3f] sm:block" />
          <span className="ml-1.5 sm:hidden">to low Earth orbit.</span>
        </p>
        <p className="px-3.5 text-[#46597f] max-sm:hidden">to low Earth orbit.</p>
        <div className="mt-4 border-t border-[#e6ebf5] px-3.5 pt-3.5 max-sm:hidden">
          <p>
            <span className="mr-1.5 text-[#2a6af2]">#</span>
            Designed and built <span className="whitespace-nowrap">in-house</span>
          </p>
          <p className="mt-1.5 text-[#46597f]">
            Spectrum is made in-house, including its high-pressure
            turbopump-fed engines. This keeps vehicle development and propulsion
            engineering under one roof.
          </p>
        </div>
      </div>

      <span className="mx-auto h-6 w-px bg-[#0b1d3f] sm:hidden" />

      {/* Raised so the figure on the slide, 43% down, meets the line at 121px. */}
      <div className="sm:absolute sm:top-[121px] sm:right-10 sm:left-[288px]">
        <Slide
          name="spectrum-3"
          sizes="(min-width: 1024px) 440px, 90vw"
          className="relative sm:-translate-y-[43%]"
        >
          <Selection className="top-[30.5%] left-[3.6%] h-[25%] w-[50%] rounded-[3px] bg-[#2a6af2]/8" />
        </Slide>
        <p className="flex items-center justify-center gap-2 text-[14px] font-medium text-[color:var(--color-text)] max-sm:mt-5 sm:-mt-[18%]">
          <Check className="size-4" />
          Matches source.md
        </p>
      </div>
    </div>
  );
}

const LANGUAGES = [
  "Deutsch",
  "Français",
  "Hrvatski",
  "Español",
  "Italiano",
  "Português",
  "Polski",
  "Svenska",
];

export function LanguagesArt() {
  return (
    <p className="display absolute inset-x-6 bottom-7 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[34px] leading-[1.2] text-[color:var(--color-heading)] sm:inset-x-10 sm:bottom-9 xl:text-[42px]">
      {LANGUAGES.map((language, i) => (
        <span key={language} className={i % 2 === 1 ? "display-muted" : ""}>
          {language}
        </span>
      ))}
    </p>
  );
}

const SUPPLIED = [
  { file: "hero.jpg", image: "spectrum-hero" },
  { file: "landscape.jpg", image: "spectrum-landscape" },
];

export function ImagesArt() {
  return (
    <div className={`mx-auto w-full max-w-[560px] pb-7 sm:pb-10 ${INSET}`}>
      <Slide name="spectrum-7" sizes="(min-width: 640px) 480px, 90vw" className="relative" />
      <p className="mt-6 mb-2.5 text-[14px] text-[color:var(--color-text-soft)]">
        Your images in this deck
      </p>
      <ul className="grid grid-cols-2 gap-2.5">
        {SUPPLIED.map(({ file, image }) => (
          <li
            key={file}
            className="flex items-center gap-2 rounded-lg bg-white/10 p-1.5 text-[14px] text-white xl:gap-2.5"
          >
            <Image
              src={`/features/${image}.webp`}
              alt=""
              width={44}
              height={44}
              className="size-9 shrink-0 rounded-[5px] xl:size-11"
            />
            <span className="truncate">{file}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The slide being changed, with its neighbours running off the card. */
export function EditArt() {
  const column = "w-[250px] shrink-0 text-[14px] sm:w-[430px]";
  const label = "mt-3 flex items-center font-medium text-[color:var(--color-text)]";

  return (
    <div className="flex flex-col gap-6 overflow-clip pb-7 sm:pb-9">
      {/* Room above and below for the shadows. */}
      <div className="-my-4 flex justify-center gap-5 overflow-clip py-4">
        <div className={column}>
          <Slide name="spectrum-1" sizes="430px" className="relative" />
          <p className={`justify-end ${label}`}>Slide 1</p>
        </div>
        <div className={column}>
          <Slide name="spectrum-2" sizes="430px" className="relative">
            <Selection handles className="top-[38.5%] left-[3.6%] h-[27.5%] w-[92.8%]" />
          </Slide>
          <p className={`justify-between ${label}`}>
            Slide 2
            <span className="flex items-center gap-1.5 font-normal">
              <Check className="size-4" />
              Updated
            </span>
          </p>
        </div>
        <div className={column}>
          <Slide name="spectrum-3" sizes="430px" className="relative" />
          <p className={label}>Slide 3</p>
        </div>
      </div>

      <div
        className={`mx-6 flex items-center gap-3 rounded-xl p-2 pr-3 text-[15px] leading-[1.35] sm:mx-auto sm:w-[430px] ${FLOAT}`}
      >
        {/* The slide as it was before the edit. */}
        <Slide
          name="spectrum-2-before"
          sizes="84px"
          className="relative w-[84px] shrink-0 rounded-[6px]"
        />
        <p>Slide 2: show the points as cards</p>
        <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-[#0b1d3f] text-white">
          <ArrowUp className="size-4" />
        </span>
      </div>
    </div>
  );
}

/**
 * A slide seen up close, wide enough that its right column stays out of view on
 * narrow cards. The ratios are WCAG contrast, measured on its pixels.
 */
export function ContrastArt() {
  return (
    <div className="relative ml-6 min-h-[300px] overflow-clip rounded-tl-xl shadow-[var(--shadow-window)] sm:ml-10">
      <Slide
        name="spectrum-4"
        sizes="(min-width: 768px) 100vw, 740px"
        className="absolute top-0 left-0 w-[max(740px,100%)] rounded-none lg:w-[640px] xl:w-[740px]"
      />
      <Checks
        rows={[
          ["Headline", "18.5 : 1"],
          ["Body text", "6.8 : 1"],
        ]}
        className="absolute right-6 bottom-7 left-6 max-w-[320px] sm:right-7 sm:bottom-10 sm:left-7"
      />
    </div>
  );
}

export function FitArt() {
  return (
    <div className={`mx-auto w-full max-w-[520px] pb-7 sm:pb-10 ${INSET}`}>
      <Slide name="spectrum-5" sizes="(min-width: 640px) 440px, 90vw" className="relative">
        <Selection handles className="top-[6.5%] left-[3.4%] h-[20.5%] w-[42.6%]" />
        <Selection className="top-[38%] left-[3.4%] h-[36%] w-[52%]" />
      </Slide>
      <Checks
        rows={[
          ["Headline", "Fits"],
          ["Body text", "Fits"],
        ]}
        className="mt-4"
      />
    </div>
  );
}

/** The hold becomes a charge only once the deck is ready. */
const RECEIPT = [
  { label: "Held at checkout", time: "14:02" },
  { label: "10 slides ready", time: "14:26" },
  { label: "Card charged", time: "14:26" },
];

/** The buyer's bank card, with the order's receipt in front of it. */
export function ChargeArt() {
  return (
    <div className={`mx-auto flex w-full max-w-[480px] flex-col ${INSET}`}>
      <div className="relative mx-4 h-[136px] overflow-clip rounded-t-[14px] bg-linear-to-br from-[#1a3566] to-[#0b1d3f] shadow-[inset_0_1px_0_#ffffff40,0_18px_36px_-18px_#0b1d3f80]">
        {/* Engraved rings, centred off the lower right corner. */}
        <svg fill="none" stroke="#fff" strokeOpacity="0.16" className="absolute inset-0 size-full">
          {Array.from({ length: 26 }, (_, i) => (
            <circle key={i} cx="100%" cy="190" r={30 + i * 13} />
          ))}
        </svg>
        <svg
          viewBox="0 0 38 28"
          fill="none"
          stroke="#0b1d3f"
          strokeOpacity="0.45"
          className="absolute top-6 left-5 w-[38px]"
        >
          <rect width="38" height="28" rx="5" fill="#cfd9ea" stroke="none" />
          <path d="M0 9.5h12v9H0M38 9.5H26v9h12M12 0v28M26 0v28" />
        </svg>
        <span className="absolute top-[27px] right-5 text-[15px] tracking-[0.06em] text-white tabular-nums">
          •••• 4242
        </span>
      </div>

      <div className={`relative -mt-12 flex-1 rounded-t-xl px-4 pb-3 text-[14px] ${FLOAT}`}>
        <div className="flex items-center gap-3 py-4">
          <LogoTile className="size-10 shrink-0" />
          <p className="min-w-0 text-[15.5px] leading-[1.35] font-medium">
            Flashslides
            <span className="block truncate text-[14px] font-normal text-[#586c94]">
              Spectrum deck
            </span>
          </p>
        </div>
        <ul className="divide-y divide-[#e6ebf5] border-t border-[#e6ebf5]">
          {RECEIPT.map(({ label, time }, i) => (
            <li
              key={label}
              className={`flex h-11 items-center gap-2.5 ${
                i === RECEIPT.length - 1 ? "font-medium" : "text-[#46597f]"
              }`}
            >
              <Check className="size-4 shrink-0 text-black" />
              {label}
              <span className="ml-auto tabular-nums">{time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
