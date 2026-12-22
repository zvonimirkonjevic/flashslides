import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-14 pb-14 sm:px-8 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="mx-auto flex max-w-[960px] flex-col items-center text-center">
          <a
            href="#features"
            className="group rise badge-ring pressable inline-flex h-8 items-center gap-2.5 rounded-full bg-[color:var(--color-panel)] px-3 text-[13px] font-medium text-[color:var(--color-text-soft)] shadow-[var(--shadow-edge),0_1px_2px_rgb(11_29_63/0.05)] hover:text-[color:var(--color-text)]"
            style={{ animationDelay: "30ms" }}
          >
            <span className="badge-light" aria-hidden="true" />
            <span className="slide-mark live-mark w-[13px]" aria-hidden="true" />
            Introducing the Flashslides MCP server
            <span
              aria-hidden="true"
              className="text-[color:var(--color-muted)] transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>

          <h1
            id="hero-heading"
            className="display mt-8 text-[46px] leading-[1] text-[color:var(--color-text)] sm:mt-9 sm:text-[76px] sm:leading-[0.98] lg:text-[100px]"
          >
            <span className="block">
              <span
                className="rise rise-word"
                style={{ animationDelay: "80ms" }}
              >
                The
              </span>{" "}
              <span
                className="rise rise-word"
                style={{ animationDelay: "125ms" }}
              >
                slide
              </span>{" "}
              <span
                className="rise rise-word"
                style={{ animationDelay: "170ms" }}
              >
                engine
              </span>
            </span>
            <span className="block">
              <span
                className="rise rise-word brand-ink"
                style={{ animationDelay: "215ms" }}
              >
                built
              </span>{" "}
              <span
                className="rise rise-word brand-ink"
                style={{ animationDelay: "260ms" }}
              >
                for
              </span>{" "}
              <span
                className="rise rise-word brand-ink"
                style={{ animationDelay: "305ms" }}
              >
                agents
                <span className="slide-mark stop" aria-hidden="true" />
                <span className="sr-only">.</span>
              </span>
            </span>
          </h1>

          <p
            className="rise mt-9 max-w-[580px] text-balance text-[17px] leading-[1.55] text-[color:var(--color-text-soft)] sm:mt-10 sm:text-[19px]"
            style={{ animationDelay: "380ms" }}
          >
            <span className="block">
              Turn any document into an{" "}
              <span className="whitespace-nowrap">on-brand</span> HTML, PDF and PPTX deck.
            </span>{" "}
            <span className="block">
              Every slide checked. Pay only for decks that get built.
            </span>
          </p>

          <div
            className="rise mt-9 sm:mt-10"
            style={{ animationDelay: "460ms" }}
          >
            <div className="flex flex-col items-center gap-5">
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href="#waitlist"
                  className="btn-primary inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14.5px] font-medium"
                >
                  Join the waitlist
                  <ArrowRight
                    aria-hidden="true"
                    className="btn-arrow -mr-1 size-3.5 opacity-70"
                  />
                </a>

                <a
                  href="#how-it-works"
                  className="group pressable inline-flex h-11 max-w-full items-center gap-2.5 rounded-full border border-[color:var(--color-rule)] bg-[color:var(--color-panel)] pl-4 pr-3 font-mono text-[13.5px] text-[color:var(--color-text)] hover:border-[color:var(--color-dim)]"
                >
                  <span
                    aria-hidden="true"
                    className="text-[color:var(--color-accent-soft)]"
                  >
                    /
                  </span>
                  <span className="truncate tracking-[-0.01em]">
                    flashslides
                  </span>
                  <span className="rounded-full bg-[color:var(--color-accent)]/12 px-2 py-0.5 font-sans text-[11px] font-medium text-[color:var(--color-accent-soft)]">
                    Soon
                  </span>
                </a>
              </div>

              <a
                href="#features"
                className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-[13px] text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-text)]"
              >
                <span>Works with Claude Code, Codex, Cursor &amp; more.</span>
                <span className="font-medium text-[color:var(--color-text-soft)] underline decoration-[color:var(--color-rule)] underline-offset-4 transition-colors group-hover:text-[color:var(--color-text)] group-hover:decoration-[color:var(--color-dim)]">
                  Explore what it builds
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
