"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { AgentInlineStrip } from "./AgentIcons";

const SKILL_COMMAND = "/flashslides";

const PROMPTS = [
  "10 slides from Q3-strategy.pdf, styled like acme.com",
  "an investor deck from our board notes",
  "a research talk from findings.md, in German",
];

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

export function PromptRotator() {
  const [promptIdx, setPromptIdx] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setPromptIdx((i) => (i + 1) % PROMPTS.length);
      }
    }, 3800);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <div className="w-full rounded-xl bg-[color:var(--color-panel)] shadow-[var(--shadow-window)]">
      <div className="flex min-h-[176px] items-center px-5 py-8 font-mono text-[14.5px] leading-[1.6] text-[color:var(--color-text)] sm:text-[15px]">
        <p key={promptIdx} className="swap-in">
          <span className="text-[color:var(--color-accent-soft)]">{SKILL_COMMAND}</span>{" "}
          {PROMPTS[promptIdx]}
          <span
            aria-hidden="true"
            className="cursor-blink ml-0.5 inline-block h-[1.15em] w-[1.5px] translate-y-[0.22em] bg-[color:var(--color-text)]"
          />
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[color:var(--color-rule-soft)] px-3 py-2.5">
        <span className="min-w-0 px-2 py-1.5">
          <AgentInlineStrip />
        </span>
        <a
          href="#install"
          aria-label="See how to get started"
          className="pressable group flex size-8 items-center justify-center rounded-full bg-[color:var(--color-text)] text-[color:var(--color-ink)] hover:opacity-85"
        >
          <ArrowUp
            aria-hidden="true"
            className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </div>
  );
}
