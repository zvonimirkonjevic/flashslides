import { AgentInlineStrip } from "./AgentIcons";
import { Reveal } from "./Reveal";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-10 pb-24 sm:px-8 sm:pt-14 sm:pb-32">
        <Reveal className="mb-12 sm:mb-16">
          <div className="folio">
            <span className="flex items-center gap-2.5">
              <span className="slide-mark w-[13px]" aria-hidden="true" />
              <span>
                <span className="text-[color:var(--color-text)]">flashslides</span>
                <span className="mx-2 text-[color:var(--color-dim)]" aria-hidden="true">·</span>
                How it works
              </span>
            </span>
            <span>
              <span className="text-[color:var(--color-text)]">01</span>
              <span className="mx-1.5 text-[color:var(--color-dim)]" aria-hidden="true">/</span>
              04
            </span>
          </div>

          <div className="mx-auto mt-16 flex max-w-[820px] flex-col items-center gap-5 text-center sm:mt-24">
            <h2
              id="how-it-works-heading"
              className="display text-balance text-[36px] leading-[1.04] text-[color:var(--color-text)] sm:text-[48px] lg:text-[60px]"
            >
              Three steps to a finished deck.
            </h2>
            <p className="max-w-[52ch] text-pretty text-[16px] leading-[1.6] text-[color:var(--color-text-soft)] sm:text-[17.5px]">
              Hand your agent a document and your brand. Get back an on-brand deck
              as HTML, PDF and PPTX. No manual slide pushing.
            </p>
          </div>
        </Reveal>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <li className="flex">
            <Reveal delay={0} className="bento-card flex w-full flex-col rounded-[20px] border border-[color:var(--color-rule-soft)] bg-[color:var(--color-panel)] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="caption">
                  Step <span className="text-[color:var(--color-text)]">01</span>
                </span>
                <span className="flex items-center gap-[5px]" aria-hidden="true">
                  <span className="slide-mark w-[15px]" />
                  <span className="slide-mark-hollow w-[15px]" />
                  <span className="slide-mark-hollow w-[15px]" />
                </span>
              </div>
              <h3 className="display mt-12 text-[26px] leading-[1.1] sm:mt-14 sm:text-[28px]">
                Add the MCP server
              </h3>
              <p className="mt-3 max-w-[36ch] pb-8 text-[14.5px] leading-[1.6] text-[color:var(--color-muted)]">
                One URL in Claude Code, Codex, Cursor or any other agent that can run shell commands, or the Flashslides plugin in claude.ai and Claude Cowork.
              </p>
              <div className="mt-auto rounded-xl bg-[color:var(--color-panel-hi)] px-4 py-3.5 text-[13px]">
                <div className="flex gap-2 leading-[1.5]">
                  <span className="shrink-0 font-mono text-[color:var(--color-accent-soft)]">›</span>
                  <span className="text-[color:var(--color-text)]">Public release coming soon.</span>
                </div>
                <div className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[color:var(--color-muted)]">
                  <AgentInlineStrip />
                </div>
              </div>
            </Reveal>
          </li>

          <li className="flex">
            <Reveal delay={80} className="bento-card flex w-full flex-col rounded-[20px] border border-[color:var(--color-rule-soft)] bg-[color:var(--color-panel)] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="caption">
                  Step <span className="text-[color:var(--color-text)]">02</span>
                </span>
                <span className="flex items-center gap-[5px]" aria-hidden="true">
                  <span className="slide-mark-hollow w-[15px]" />
                  <span className="slide-mark w-[15px]" />
                  <span className="slide-mark-hollow w-[15px]" />
                </span>
              </div>
              <h3 className="display mt-12 text-[26px] leading-[1.1] sm:mt-14 sm:text-[28px]">
                Ask for a deck
              </h3>
              <p className="mt-3 max-w-[36ch] pb-8 text-[14.5px] leading-[1.6] text-[color:var(--color-muted)]">
                Your agent asks for slide count, language and brand: a website, a description, or both. Then it uploads your document.
              </p>
              <div className="mt-auto flex flex-col gap-2 rounded-xl bg-[color:var(--color-panel-hi)] px-4 py-3.5 text-[13px]">
                <div className="flex gap-2 leading-[1.5]">
                  <span className="shrink-0 font-mono text-[color:var(--color-muted)]">you</span>
                  <span className="text-[color:var(--color-text)]">Make a 12-slide deck from Q3-strategy.pdf, styled like acme.com</span>
                </div>
                <div className="flex gap-2 leading-[1.5]">
                  <span className="shrink-0 font-mono text-[color:var(--color-accent-soft)]">agent</span>
                  <span className="text-[color:var(--color-text)]">Which language?</span>
                </div>
              </div>
            </Reveal>
          </li>

          <li className="flex">
            <Reveal delay={160} className="bento-card flex w-full flex-col rounded-[20px] border border-[color:var(--color-rule-soft)] bg-[color:var(--color-panel)] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="caption">
                  Step <span className="text-[color:var(--color-text)]">03</span>
                </span>
                <span className="flex items-center gap-[5px]" aria-hidden="true">
                  <span className="slide-mark-hollow w-[15px]" />
                  <span className="slide-mark-hollow w-[15px]" />
                  <span className="slide-mark w-[15px]" />
                </span>
              </div>
              <h3 className="display mt-12 text-[26px] leading-[1.1] sm:mt-14 sm:text-[28px]">
                Pay, wait, present
              </h3>
              <p className="mt-3 max-w-[36ch] pb-8 text-[14.5px] leading-[1.6] text-[color:var(--color-muted)]">
                Pay at checkout. HTML, PDF and PPTX arrive in 10–30 minutes. Ask for changes by slide number.
              </p>
              <div className="mt-auto rounded-xl bg-[color:var(--color-panel-hi)] px-4 py-3.5 text-[13px]">
                <div className="flex gap-2 leading-[1.5]">
                  <span className="shrink-0 font-mono text-[color:var(--color-accent-soft)]">agent</span>
                  <span className="text-[color:var(--color-text)]">Deck ready: deck.html, deck.pdf, deck.pptx</span>
                </div>
                <div className="mt-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[color:var(--color-mint)]">
                  ✓ HTML · PDF · PPTX
                </div>
              </div>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
