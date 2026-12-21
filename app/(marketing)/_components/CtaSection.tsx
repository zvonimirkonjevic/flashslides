import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaSection() {
  return (
    <section id="install" aria-labelledby="install-heading">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-20 sm:px-8 sm:pb-24">
        <Reveal>
          <div className="brand-slide flex flex-col rounded-[22px] px-6 py-6 sm:rounded-[36px] sm:px-10 sm:py-8 lg:aspect-[16/9] lg:px-14 lg:py-11">
            <div className="folio">
              <span className="flex items-center gap-2.5">
                <span className="slide-mark w-[13px]" aria-hidden="true" />
                <span>
                  <span className="text-[color:var(--color-text)]">flashslides</span>
                  <span className="mx-2 text-[color:var(--color-dim)]" aria-hidden="true">·</span>
                  Get started
                </span>
              </span>
              <span>
                <span className="text-[color:var(--color-text)]">04</span>
                <span className="mx-1.5 text-[color:var(--color-dim)]" aria-hidden="true">/</span>
                04
              </span>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-8 py-14 text-center sm:py-18 lg:py-0">
              <div className="flex flex-col items-center gap-5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-white"
                  />
                  Public release coming soon
                </span>
                <h2
                  id="install-heading"
                  className="display max-w-[14ch] text-balance text-[42px] leading-[1] sm:text-[64px] lg:text-[84px]"
                >
                  Your next deck, built for you
                  <span className="slide-mark stop" aria-hidden="true" />
                  <span className="sr-only">.</span>
                </h2>
                <p className="max-w-[44ch] text-pretty text-[16px] leading-[1.55] text-white sm:text-[18px]">
                  Send one document, get an on-brand deck as HTML, PDF and PPTX
                  in 10–30 minutes. Works with Claude Code, Codex, Cursor,
                  claude.ai, Claude Cowork and any other agent that can run
                  shell commands.
                </p>
              </div>

              <a
                href="#how-it-works"
                className="btn-paper inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14.5px] font-medium"
              >
                See how it works
                <ArrowRight aria-hidden="true" className="btn-arrow -mr-0.5 size-4 opacity-70" />
              </a>
            </div>

            <div className="caption flex items-center justify-between">
              <span>HTML · PDF · PPTX</span>
              <span>1920 × 1080</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
