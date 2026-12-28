"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { gsap } from "../../_lib/gsap";
import { useLoopedScene } from "../../_lib/useLoopedScene";
import { ClaudeMark, CodexMark, CursorMark } from "../AgentIcons";
import { FileGlyph } from "./FileGlyph";

/** Heights of the card in each state. The markup below is laid out to match. */
const DOC = 88;
const HEADER = 64;
const ROW = 42;
const TASK_PAD = 14;
/** How far below the middle the agent waits, leaving room for the files above it. */
const AGENT_DROP = 52;

/** What the user sends, and the section each file becomes in source.md. */
const FILES = [
  { type: "PDF", name: "Vehicle.pdf", section: "Vehicle" },
  { type: "DOCX", name: "Flights.docx", section: "Flights" },
  { type: "CSV", name: "Milestones.csv", section: "Milestones" },
] as const;

const STEPS = [
  { label: "Read source.md", extra: <FileGlyph type="MD" /> },
  { label: "Matched isaraerospace.com", extra: <Swatches /> },
  { label: "Designed 10 slides", extra: <MiniSlide /> },
  { label: "Checked every slide", extra: null },
];

/** Slides from one real deck. Left and right sit beside the middle one. */
const SLIDES = [
  { name: "spectrum-7", place: "left-1/2 w-[var(--slide)]" },
  {
    name: "spectrum-3",
    place: "left-[calc(50%-var(--slide)*0.9-20px)] w-[calc(var(--slide)*0.8)]",
  },
  {
    name: "spectrum-5",
    place: "left-[calc(50%+var(--slide)*0.9+20px)] w-[calc(var(--slide)*0.8)]",
  },
];

export const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")`;

function buildTimeline(scene: HTMLElement) {
  const q = gsap.utils.selector(scene);
  const [card] = q("[data-card]");
  const [agent] = q("[data-agent]");
  const [write] = q("[data-write]");
  const [doc] = q("[data-doc]");
  const [task] = q("[data-task]");
  const [done] = q("[data-done]");
  const files = q("[data-file]");
  const slides = q("[data-slide]");
  // The markup rests on the final frame, with the card raised to make room for the slides.
  const middle = scene.offsetHeight / 2 - card.offsetTop;

  const tl = gsap.timeline({
    repeat: -1,
    paused: true,
    defaults: { ease: "power3.out" },
  });
  const resize = (height: number) => ({ height, duration: 0.6, ease: "power3.inOut" });

  /** Shows a panel's title and grows the card row by row, one every `pace` seconds. */
  const playList = (panel: Element, pace: number, sweeps: number) => {
    const inPanel = gsap.utils.selector(panel);
    const start = tl.duration() - 0.05;
    tl.to(panel, { autoAlpha: 1, duration: 0.3 }, start)
      // 200% is exactly one gradient tile, so the sweep repeats without a gap.
      .fromTo(
        inPanel("[data-title]"),
        { backgroundPosition: "200% 0" },
        { backgroundPosition: "0% 0", duration: 1.6, ease: "none", repeat: sweeps - 1 },
        start,
      );
    inPanel("[data-row]").forEach((row, i) => {
      const at = start + 0.1 + i * pace;
      tl.to(card, resize(HEADER + ROW * (i + 1) + TASK_PAD), at).fromTo(
        row,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.5 },
        at + 0.2,
      );
    });
  };

  // The user's files go to their agent.
  tl.set(card, { y: middle + AGENT_DROP, height: DOC })
    .set(agent, { autoAlpha: 1 })
    .set([write, doc, task, done, ...slides], { autoAlpha: 0 })
    .fromTo(
      files,
      { autoAlpha: 0, x: 0, y: 20, scale: 1 },
      { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 },
      0,
    )
    .fromTo(
      card,
      { autoAlpha: 0, scale: 0.96 },
      { autoAlpha: 1, scale: 1, duration: 0.5 },
      0.4,
    )
    .to(
      files,
      {
        x: (i: number) => (files[1].offsetLeft - files[i].offsetLeft) * 0.7,
        y: 2 * AGENT_DROP + 8,
        scale: 0.6,
        duration: 0.6,
        stagger: 0.25,
        ease: "power2.in",
      },
      "+=0.8",
    )
    .set(files, { autoAlpha: 0 })
    // The agent writes them into one source.md.
    .to(agent, { autoAlpha: 0, duration: 0.25 })
    .to(card, { y: middle, duration: 0.6, ease: "power3.inOut" }, "<");
  playList(write, 0.75, 2);
  tl.to(write, { autoAlpha: 0, duration: 0.25 }, "+=0.7")
    .to(card, resize(DOC), "<")
    .to(doc, { autoAlpha: 1, duration: 0.35 }, "<0.3")
    .fromTo(
      q("[data-doc-check]"),
      { scale: 0, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2)" },
      "<0.3",
    )
    .to(doc, { autoAlpha: 0, duration: 0.25 }, "+=0.9");
  // Flashslides builds the deck from it.
  playList(task, 1.05, 3);
  tl.to(task, { autoAlpha: 0, duration: 0.25 }, "+=0.1")
    .to(card, resize(HEADER), "<")
    .to(done, { autoAlpha: 1, duration: 0.35 }, "<0.3")
    .to(card, { y: 0, duration: 0.8, ease: "power3.inOut" }, "+=0.35")
    .fromTo(
      slides,
      { autoAlpha: 0, y: 70, scale: 0.92 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12 },
      "<0.3",
    )
    .to([card, ...slides], { autoAlpha: 0, duration: 0.4 }, "+=3.4");

  return tl;
}

/**
 * Files turning into a deck: the user's agent merges them into source.md, then
 * Flashslides builds from it. One card changes from step to step.
 * Without motion it rests on the finished deck.
 */
export function BuildStage() {
  const { sceneRef } = useLoopedScene(buildTimeline);

  return (
    // No background here: it would show as a dark hairline around the rounded corners.
    <div className="relative isolate overflow-hidden rounded-[var(--radius-outer)]">
      <Backdrop />

      <div
        ref={sceneRef}
        role="img"
        aria-label="Your agent combines a PDF, a Word file and a spreadsheet into one source.md. Flashslides reads it, matches the brand, designs 10 slides and checks each one."
        className="relative h-[390px] [--slide:250px] sm:h-[480px] sm:[--slide:400px]"
      >
        <div className="absolute top-[calc(50%-60px)] left-1/2 grid w-[min(600px,calc(100%-40px))] -translate-x-1/2 -translate-y-1/2 grid-cols-3 gap-2 text-[#0b1d3f] sm:gap-3">
          {FILES.map(({ type, name }) => (
            <div
              key={name}
              data-file
              className="invisible flex h-[72px] flex-col items-center justify-center gap-1.5 rounded-xl bg-white text-[11.5px] font-medium shadow-[0_18px_40px_-22px_rgba(4,9,20,0.7)] sm:h-16 sm:flex-row sm:gap-3 sm:text-[15.5px]"
            >
              <FileGlyph type={type} />
              {name}
            </div>
          ))}
        </div>

        <div
          data-card
          className="absolute top-[calc(50%-var(--slide)*0.28125-10px)] left-1/2 z-10 h-16 w-[min(600px,calc(100%-40px))] -translate-x-1/2 -translate-y-1/2 text-[#0b1d3f]"
        >
          {/* The shadow keeps one size on its own layer: redrawing it while the card grows is slow. */}
          <div className="absolute inset-x-0 bottom-0 h-16 rounded-2xl shadow-[0_28px_60px_-28px_rgba(4,9,20,0.75)] will-change-transform" />
          <div className="absolute inset-0 overflow-clip rounded-2xl bg-linear-to-b from-white to-[#eef3fd] will-change-transform">
            <div
              data-agent
              className="invisible absolute inset-x-0 top-0 flex h-[88px] items-center gap-4 px-5 sm:px-6"
            >
              <TwoLines title="Your agent" detail="Make a 10-slide deck, styled like isaraerospace.com" />
              <span className="flex shrink-0 gap-2.5 text-black">
                <ClaudeMark className="size-5" />
                <CodexMark className="size-5" />
                <CursorMark className="size-5" />
              </span>
            </div>

            <div data-write className="invisible absolute inset-x-0 top-0 px-5 sm:px-6">
              <PanelTitle>Your agent writes source.md</PanelTitle>
              <ul>
                {FILES.map(({ name, section }) => (
                  <li
                    key={name}
                    data-row
                    className="flex h-[42px] items-center gap-2.5 text-[15.5px] sm:text-[17px]"
                  >
                    <span className="text-[#2a6af2]">#</span>
                    {section}
                    <span className="ml-auto text-[14px] text-[#586c94] sm:text-[15px]">
                      from {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-doc
              className="invisible absolute inset-x-0 top-0 flex h-[88px] items-center gap-4 px-5 sm:px-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e3ebfb]">
                <FileGlyph type="MD" />
              </span>
              <TwoLines title="source.md" detail="All your files in one, sent to Flashslides" />
              <span data-doc-check>
                <DoneMark />
              </span>
            </div>

            <div data-task className="invisible absolute inset-x-0 top-0 px-5 sm:px-6">
              <PanelTitle>Flashslides builds your deck</PanelTitle>
              <ol>
                {STEPS.map(({ label, extra }, i) => (
                  <li
                    key={label}
                    data-row
                    className="relative flex h-[42px] items-center gap-4 text-[15.5px] text-[#46597f] sm:text-[17px]"
                  >
                    {i > 0 && (
                      <span className="absolute bottom-[29px] left-[9.5px] h-[26px] border-l border-dotted border-[#9db0d6]" />
                    )}
                    <span className="grid size-5 shrink-0 place-items-center">
                      <span
                        className={`size-2 rounded-full ${
                          i === STEPS.length - 1 ? "bg-[#2a6af2]" : "bg-[#c3d0ea]"
                        }`}
                      />
                    </span>
                    {label}
                    {extra}
                  </li>
                ))}
              </ol>
            </div>

            <div
              data-done
              className="absolute inset-x-0 top-0 flex h-16 items-center gap-4 px-5 sm:px-6"
            >
              <DoneMark />
              <span className="text-[18px] font-medium sm:text-[20px]">Deck ready</span>
              <span className="ml-auto text-[15px] text-[#586c94]">
                <span className="hidden sm:inline">HTML, PDF and PPTX</span>
                <span className="sm:hidden">3 files</span>
              </span>
            </div>
          </div>
        </div>

        {SLIDES.map(({ name, place }) => (
          <div
            key={name}
            data-slide
            className={`absolute top-[calc(50%+42px)] aspect-video -translate-x-1/2 -translate-y-1/2 overflow-clip rounded-xl shadow-[0_28px_60px_-28px_rgba(4,9,20,0.75)] ${place}`}
          >
            <Image
              src={`/features/${name}.webp`}
              alt=""
              fill
              sizes="(min-width: 640px) 400px, 250px"
              loading="eager"
            />
          </div>
        ))}
      </div>

      <div className="relative px-6 pb-8 text-white sm:px-10 sm:pb-10">
        <h3 className="display text-balance text-[24px] leading-[1.2] sm:text-[28px]">
          From your files to a deck in 10–30 minutes
        </h3>
        <p className="mt-2 max-w-[54ch] text-[16px] leading-[1.5] text-pretty text-[#d6e1f8]">
          Your agent combines your files into one source.md. Flashslides builds
          the deck from it and checks every slide.
        </p>
      </div>
    </div>
  );
}

/** Fine white curves that cross the full width of a stage. */
export function DrawnLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1224 620"
      preserveAspectRatio="none"
      fill="none"
      stroke="#fff"
      className="absolute inset-0 size-full"
    >
      {/* Both ends sit outside the frame, so every line crosses the full width. */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M-20 ${20 + i * 84}C${340 + i * 20} ${120 + i * 88} ${820 + i * 15} ${70 + i * 80} 1244 ${-130 + i * 88}`}
          strokeOpacity={0.2}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Soft light from the top left, falling to navy behind the caption, with fine drawn lines. */
function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10"
      style={{
        background:
          "linear-gradient(180deg, transparent 45%, #0b1d3fd9 82%), radial-gradient(75% 95% at 0% 0%, #dbe6fb, transparent 70%), radial-gradient(60% 90% at 100% 10%, #8fa9da, transparent 75%), linear-gradient(120deg, #7f9fe0, #3f63b4 55%, #274a94)",
      }}
    >
      <DrawnLines />
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

/** The heading of a panel at work, with light sweeping through the text. */
function PanelTitle({ children }: { children: string }) {
  return (
    <div className="flex h-16 items-center">
      <span
        data-title
        className="bg-[linear-gradient(90deg,#0b1d3f_15%,#2a6af2_38%,#8fb5ff_50%,#2a6af2_62%,#0b1d3f_85%)] bg-[length:200%_100%] bg-clip-text will-change-transform text-[18px] font-medium text-transparent sm:text-[20px]"
      >
        {children}
      </span>
    </div>
  );
}

function TwoLines({ title, detail }: { title: string; detail: string }) {
  return (
    <span className="min-w-0 flex-1 leading-[1.35]">
      <span className="block text-[17px] font-medium sm:text-[19px]">{title}</span>
      <span className="block text-[14px] text-[#586c94] sm:text-[15px]">{detail}</span>
    </span>
  );
}

function DoneMark() {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#0b1d3f] text-white">
      <Check className="size-4" strokeWidth={2.5} />
    </span>
  );
}

function Swatches() {
  return (
    <span className="flex -space-x-1">
      <span className="size-4 rounded-full bg-[#095edd] ring-2 ring-white" />
      <span className="size-4 rounded-full bg-[#000b27] ring-2 ring-white" />
      <span className="size-4 rounded-full bg-[#d5d9e0] ring-2 ring-white" />
    </span>
  );
}

function MiniSlide() {
  return (
    <span className="relative aspect-video h-[22px] overflow-clip rounded-[4px]">
      <Image
        src="/features/spectrum-7.webp"
        alt=""
        fill
        sizes="40px"
        loading="eager"
      />
    </span>
  );
}
