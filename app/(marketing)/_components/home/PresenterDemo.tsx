"use client";

import { ArrowRight } from "lucide-react";
import { gsap } from "../../_lib/gsap";
import { useLoopedScene } from "../../_lib/useLoopedScene";
import { SlideThumb } from "../SlideThumb";

/** The first slides of a real deck, with the speaker notes it came with. */
const SLIDES = [
  {
    name: "polestar-1",
    notes: [
      "This is the Polestar 4, reframed: the same model family, now with a second body.",
      "Keep one idea in mind as we go. The SUV adds versatility without giving up the performance and range the line is known for.",
    ],
  },
  {
    name: "polestar-2",
    notes: [
      "Start with the shape. The SUV adds a more upright body to a line that already includes the coupé.",
      "It brings a second way to choose the same electric model family.",
    ],
  },
  {
    name: "polestar-3",
    notes: [
      "Walk the dates in order.",
      "Land on the last step: by 25 November 2026 Polestar confirmed customer deliveries were underway. This is a car people can drive now, not a concept.",
    ],
  },
];
const CURRENT = SLIDES.map(({ name }) => name);
const NEXT = [...CURRENT.slice(1), "polestar-4"];

/** P brings in the presenter's own screen; the arrow key moves both on. */
function buildTimeline(scene: HTMLElement) {
  const q = gsap.utils.selector(scene);
  const presenter = q("[data-presenter]");
  const [timer] = q("[data-timer]");
  const last = SLIDES.length - 1;

  // While --alone is 1, the slide stands in the middle of the stage.
  gsap.set(scene, { "--alone": 1 });
  gsap.set(presenter, { autoAlpha: 0, x: 48 });

  const tl = gsap.timeline({
    repeat: -1,
    paused: true,
    defaults: { ease: "power3.out" },
  });
  const press = (key: string, at: string) =>
    tl.to(
      q(`[data-key="${key}"]`),
      {
        y: 3,
        backgroundColor: "#c3d3f3",
        boxShadow: "0 0px 0 #8fa3c9",
        duration: 0.12,
        repeat: 1,
        repeatDelay: 0.1,
        yoyo: true,
        ease: "power1.out",
      },
      at,
    );

  press("p", "+=1.1")
    .addLabel("open", "<0.12")
    .to(scene, { "--alone": 0, duration: 0.9, ease: "power3.inOut" }, "open")
    .to(presenter, { autoAlpha: 1, x: 0, duration: 0.7 }, "open+=0.4");

  for (let i = 1; i <= last; i++) {
    press("next", "+=2.9")
      .to(q(`[data-slide="${i}"]`), { autoAlpha: 1, duration: 0.45 }, "<0.12")
      .to(q(`[data-text="${i - 1}"]`), { autoAlpha: 0, duration: 0.2 }, "<")
      .to(q(`[data-text="${i}"]`), { autoAlpha: 1, duration: 0.35 }, "<0.15");
  }

  // The deck's own timer, in real seconds from the moment the presenter view opens.
  tl.addLabel("close", "+=3.4");
  const seconds = tl.labels.close - tl.labels.open;
  const clock = { now: 0 };
  tl.to(
    clock,
    {
      now: seconds,
      duration: seconds,
      ease: "none",
      onUpdate: () => {
        const text = `00:${String(Math.floor(clock.now)).padStart(2, "0")}`;
        if (timer.textContent !== text) timer.textContent = text;
      },
    },
    "open",
  );

  // Back to the first slide, on its own.
  return tl
    .to(presenter, { autoAlpha: 0, x: 48, duration: 0.4, ease: "power2.in" }, "close")
    .to(scene, { "--alone": 1, duration: 0.8, ease: "power3.inOut" }, "close+=0.2")
    .to(q("[data-slide]:not([data-slide='0'])"), { autoAlpha: 0, duration: 0.5 }, "close+=0.6")
    .set(q(`[data-text="${last}"]`), { autoAlpha: 0 })
    .set(q('[data-text="0"]'), { autoAlpha: 1 });
}

const later = (i: number) => (i > 0 ? "invisible opacity-0" : "");

function SlideStack({ names, sizes }: { names: string[]; sizes: string }) {
  return (
    <div className="grid">
      {names.map((name, i) => (
        <div key={name} data-slide={i} className={`col-start-1 row-start-1 ${later(i)}`}>
          <SlideThumb name={name} sizes={sizes} className="rounded-none" />
        </div>
      ))}
    </div>
  );
}

function Key({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <span
      data-key={name}
      className="grid size-12 place-items-center rounded-[10px] bg-white text-[17px] font-medium text-black"
      style={{ boxShadow: "0 3px 0 #8fa3c9" }}
    >
      {children}
    </span>
  );
}

const SCREEN =
  "overflow-clip rounded-[10px] bg-[#111] shadow-[0_32px_64px_-28px_rgba(6,13,27,0.75)] sm:rounded-[14px]";
const LABEL = "mt-4 text-[15px] font-medium text-[#0b1d3f]";

/** The slide the room sees, beside the notes, timer and next slide only the presenter sees. */
export function PresenterDemo() {
  const { sceneRef } = useLoopedScene(buildTimeline);

  return (
    <div className="relative">
      <div aria-hidden="true" ref={sceneRef}>
        <div className="mb-6 flex gap-3 md:absolute md:right-0 md:bottom-full md:mb-10">
          <Key name="p">P</Key>
          <Key name="next">
            <ArrowRight className="size-5" />
          </Key>
        </div>

        <div className="grid gap-6 lg:grid-cols-[66%_minmax(0,1fr)] lg:gap-7">
          {/* 25.75% of its own width is half of the space beside it. */}
          <div className="lg:translate-x-[calc(var(--alone,0)*25.75%)]">
            <div className={SCREEN}>
              <SlideStack names={CURRENT} sizes="(min-width: 1024px) 760px, 92vw" />
            </div>
            <p className={LABEL}>Audience view</p>
          </div>

          <div data-presenter className="flex flex-col">
            <div className={`flex-1 p-4 text-[#eee] sm:p-5 ${SCREEN}`}>
              <div className="grid grid-cols-[1.35fr_1fr] gap-4 sm:max-lg:grid-cols-[1fr_1.35fr] sm:gap-5">
                <div>
                  <p className="mb-2 text-[14px] text-[#a5abb8]">Next slide</p>
                  <div className="overflow-clip rounded-[6px] ring-1 ring-white/20">
                    <SlideStack names={NEXT} sizes="(min-width: 1024px) 200px, 50vw" />
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-[14px] text-[#a5abb8]">Timer</p>
                  <p
                    data-timer
                    className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-medium tabular-nums"
                  >
                    00:45
                  </p>
                </div>
              </div>
              <div className="mt-5 grid border-t border-white/15 pt-5 text-[15px] leading-[1.5] xl:text-[16px]">
                {SLIDES.map(({ name, notes }, i) => (
                  <div
                    key={name}
                    data-text={i}
                    className={`col-start-1 row-start-1 ${later(i)}`}
                  >
                    {notes.map((line) => (
                      <p key={line} className="mb-[0.6em] last:mb-0">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <p className={LABEL}>Presenter view</p>
          </div>
        </div>
      </div>
    </div>
  );
}
