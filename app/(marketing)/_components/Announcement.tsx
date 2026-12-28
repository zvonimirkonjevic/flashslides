"use client";

import { useState } from "react";
import { ArrowRight, X } from "lucide-react";

export function Announcement() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="on-navy relative z-40 border-b border-white/8 bg-[#060d1b] px-11 py-2.5 text-center text-[13px] leading-[1.4] text-[#fafbff] sm:text-[13.5px]">
      <p className="mx-auto flex max-w-[var(--container-wide)] flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span className="text-white/90">
          Introducing Flashslides for Claude Code, Codex &amp; Cursor.
        </span>
        <a
          href="#waitlist"
          className="group inline-flex items-center gap-1 font-medium text-white underline decoration-white/60 underline-offset-4 transition-colors hover:decoration-white"
        >
          Join the waitlist
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
      </p>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setOpen(false)}
        className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
