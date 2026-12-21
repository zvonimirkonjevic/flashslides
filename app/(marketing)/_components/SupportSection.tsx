import { Layers } from "lucide-react";
import { Reveal } from "./Reveal";

export function SupportSection() {
  return (
    <section id="support" aria-labelledby="support-heading">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-20 sm:px-8 sm:pb-24">
        <Reveal>
          <div className="bento-card rounded-[20px] border border-[color:var(--color-rule-soft)] bg-[color:var(--color-panel)] p-6 sm:px-8 sm:py-7">
            <div className="flex items-start gap-5 sm:items-center">
              <span
                aria-hidden="true"
                className="tile flex size-12 shrink-0 items-center justify-center rounded-[14px] text-[color:var(--color-accent)]"
              >
                <Layers className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h2
                  id="support-heading"
                  className="display text-[22px] leading-[1.15] text-[color:var(--color-text)] sm:text-[24px]"
                >
                  Your deck, in your folder.
                </h2>
                <p className="max-w-[58ch] text-pretty text-[14.5px] leading-[1.55] text-[color:var(--color-muted)]">
                  Decks are built on our servers; your agent then downloads
                  deck.html, deck.pdf and deck.pptx into your project. You pay
                  only for decks that get built.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
