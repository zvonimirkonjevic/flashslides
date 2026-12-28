"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MM_QUERIES, useGSAP } from "../../_lib/gsap";
import { StepScenes } from "./StepScenes";

export interface Step {
  shortLabel: string;
  title: string;
  lead: string;
  body: string;
}

const PILL_HEIGHT = 60;
const GRID = {
  backgroundImage:
    "linear-gradient(#ffffff1f 1px, transparent 1px), linear-gradient(90deg, #ffffff1f 1px, transparent 1px)",
  backgroundSize: "36px 36px",
  backgroundPosition: "center",
};

/** One step: the shape settles into a pill, gets its input, is clicked, and grows into the result. */
function buildStep(stage: HTMLElement, step: number) {
  const find = (selector: string, root: ParentNode = stage) =>
    root.querySelector<HTMLElement>(selector)!;
  const all = (selector: string, root: ParentNode = stage) =>
    root.querySelectorAll<HTMLElement>(selector);

  const shape = find("[data-shape]");
  const pointer = find("[data-pointer]");
  const pill = find(`[data-pill="${step}"]`);
  const panel = find(`[data-panel="${step}"]`);
  const button = find("[data-press]", pill);
  const items = all("[data-item]", panel);
  const everyState = all("[data-pill], [data-panel]");
  const panelBox = {
    width: panel.offsetWidth,
    height: panel.offsetHeight,
    borderRadius: 20,
  };

  if (window.matchMedia(MM_QUERIES.reduceMotion).matches) {
    gsap.set(everyState, { autoAlpha: 0 });
    gsap.set(shape, panelBox);
    gsap.set(panel, { autoAlpha: 1 });
    return null;
  }

  const target = {
    x: stage.offsetWidth / 2 + pill.offsetWidth / 2 - 10 - button.offsetWidth / 2,
    y: stage.offsetHeight / 2,
  };

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

  tl.to(everyState, { autoAlpha: 0, duration: 0.2 })
    .to(pointer, { autoAlpha: 0, duration: 0.2 }, 0)
    .set(items, { autoAlpha: 0, y: 10 })
    .to(
      shape,
      {
        width: pill.offsetWidth,
        height: PILL_HEIGHT,
        borderRadius: PILL_HEIGHT / 2,
        duration: 0.65,
        ease: "power3.inOut",
      },
      0.1,
    );

  const input = pill.querySelector<HTMLElement>("[data-typed]");
  if (input) {
    const text = input.dataset.typed!;
    const typed = input.firstChild as Text;
    const progress = { chars: 0 };
    tl.call(() => void (typed.data = ""), undefined, 0.21)
      .to(pill, { autoAlpha: 1, duration: 0.25 })
      .to(progress, {
        chars: text.length,
        duration: text.length * 0.045,
        ease: "none",
        onUpdate: () => void (typed.data = text.slice(0, Math.round(progress.chars))),
      });
  } else {
    tl.set(find('[data-face="pay"]', pill), { autoAlpha: 1 }, 0.21)
      .set(find('[data-face="build"]', pill), { autoAlpha: 0 }, 0.21)
      .set(find("[data-progress]", pill), { scaleX: 0 }, 0.21)
      .to(pill, { autoAlpha: 1, duration: 0.25 });
  }

  tl.set(pointer, { x: target.x + 70, y: target.y + 130, scale: 1 })
    .to(pointer, { autoAlpha: 1, duration: 0.2 })
    .to(pointer, { ...target, duration: 0.8, ease: "power3.inOut" }, "<")
    .to([pointer, button], { scale: 0.88, duration: 0.11, ease: "power1.out" }, "+=0.1")
    .to([pointer, button], { scale: 1, duration: 0.18 })
    .to(pointer, { autoAlpha: 0, duration: 0.2 });

  if (!input) {
    tl.to(find('[data-face="pay"]', pill), { autoAlpha: 0, duration: 0.2 }, "<")
      .to(find('[data-face="build"]', pill), { autoAlpha: 1, duration: 0.3 })
      .to(find("[data-progress]", pill), { scaleX: 1, duration: 1.5, ease: "power1.inOut" });
  }

  tl.to(pill, { autoAlpha: 0, duration: 0.2 }, input ? "<" : ">")
    .to(shape, { ...panelBox, duration: 0.75, ease: "power3.inOut" }, "<0.08")
    .set(panel, { autoAlpha: 1 }, "-=0.25")
    .to(items, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.09 }, "<");

  if (step === 0) {
    const on = find("[data-toggle-on]", panel);
    const knob = find("[data-toggle-knob]", panel);
    tl.set(on, { opacity: 0 }, 0.21)
      .set(knob, { x: -20 }, 0.21)
      .to([on, knob], { opacity: 1, x: 0, duration: 0.35 }, "-=0.45");
  }

  // Hold the finished result long enough to read it.
  return tl.to({}, { duration: 2.6 });
}

/**
 * The step list drives, and follows, a looping demo. It only runs while on screen;
 * picking a step plays that step once and stops the loop.
 */
export function StepCarousel({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  /** Bumped to replay the current step, or to rebuild it for a new width. */
  const [run, setRun] = useState(0);
  const scopeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const loopingRef = useRef(true);
  const onScreen = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting;
        const tl = timeline.current;
        if (entry.isIntersecting) tl?.play();
        else tl?.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(stage);

    let width = stage.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (stage.offsetWidth === width) return;
      width = stage.offsetWidth;
      setRun((n) => n + 1);
    });
    ro.observe(stage);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      timeline.current?.kill();
      const stage = stageRef.current;
      const bar = scopeRef.current?.querySelector<HTMLElement>(`[data-bar="${active}"]`);
      const tl = stage && buildStep(stage, active);
      timeline.current = tl;
      if (!tl) return;

      tl.eventCallback("onUpdate", () => {
        if (bar) bar.style.transform = `scaleY(${tl.progress()})`;
      });
      tl.eventCallback("onComplete", () => {
        if (loopingRef.current) setActive((active + 1) % steps.length);
      });
      if (onScreen.current) tl.play();
    },
    { dependencies: [active, run], scope: scopeRef },
  );

  const pick = (step: number) => {
    loopingRef.current = false;
    if (step === active) setRun((n) => n + 1);
    else setActive(step);
  };

  return (
    <div
      ref={scopeRef}
      className="on-navy relative isolate grid grid-cols-1 overflow-hidden rounded-[var(--radius-outer)] lg:min-h-[580px] lg:grid-cols-[0.82fr_1.18fr]"
    >
      <div className="grid grid-cols-3 gap-1 p-3 lg:hidden">
        {steps.map(({ shortLabel }, i) => (
          <button
            key={shortLabel}
            type="button"
            aria-pressed={i === active}
            onClick={() => pick(i)}
            className={`min-h-11 cursor-pointer rounded-full px-2 text-[14px] font-medium transition-colors ${
              i === active ? "bg-white text-[#0b1d3f]" : "text-white/75 hover:text-white"
            }`}
          >
            {shortLabel}
          </button>
        ))}
      </div>

      <ol className="relative z-10 hidden flex-col justify-center py-10 pl-10 lg:flex">
        {steps.map(({ title, lead, body }, i) => {
          const isActive = i === active;
          return (
            <li key={title}>
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => pick(i)}
                className="group relative flex w-full cursor-pointer flex-col py-4 pl-7 text-left"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 overflow-clip bg-white/14"
                >
                  <span
                    data-bar={i}
                    className={`block size-full origin-top bg-white transition-opacity duration-300 ${
                      isActive ? "" : "opacity-0"
                    }`}
                  />
                </span>
                <span
                  className={`display text-[26px] leading-[1.15] transition-colors duration-300 xl:text-[30px] ${
                    isActive ? "text-white" : "text-white/50 group-hover:text-white/80"
                  }`}
                >
                  {title}
                </span>
                <span
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <span className="overflow-hidden">
                    {/* Equal heights keep the list still while the demo moves on. */}
                    <span className="block min-h-[164px] pt-3 xl:min-h-[140px]">
                      <span className="block text-[16px] leading-[1.4] font-medium text-white">
                        {lead}
                      </span>
                      <span className="mt-1.5 block max-w-[44ch] text-[15px] leading-[1.6] text-pretty text-[color:var(--color-text-soft)]">
                        {body}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative">
        <div
          aria-hidden="true"
          style={GRID}
          className="absolute inset-0 -z-10 lg:-left-1/3 lg:[mask-image:linear-gradient(90deg,transparent,#000_45%)]"
        />
        <div
          ref={stageRef}
          aria-hidden="true"
          className="@container relative h-[430px] sm:h-[520px] lg:h-full"
        >
          <StepScenes />
        </div>
      </div>

      {/* Phone and tablet copy. All three share one cell, so its height never changes. */}
      <div className="grid border-t border-white/12 p-6 sm:p-8 lg:hidden">
        {steps.map(({ title, lead, body }, i) => (
          <div
            key={title}
            className={`col-start-1 row-start-1 transition-opacity duration-300 ${
              i === active ? "" : "invisible opacity-0"
            }`}
          >
            <h3 className="display text-[26px] leading-[1.15] text-white sm:text-[30px]">
              {title}
            </h3>
            <p className="mt-2 text-[16px] leading-[1.4] font-medium text-white">{lead}</p>
            <p className="mt-1.5 text-[15px] leading-[1.6] text-pretty text-[color:var(--color-text-soft)]">
              {body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
