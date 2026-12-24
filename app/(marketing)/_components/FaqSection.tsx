"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "../_lib/faq";
import { Reveal } from "./Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="faq-band">
      <div className="mx-auto w-full max-w-[1200px] px-6 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
        <Reveal>
          <div className="folio">
            <span className="flex items-center gap-2.5">
              <span className="slide-mark w-[13px]" aria-hidden="true" />
              <span>
                <span className="text-[color:var(--color-text)]">flashslides</span>
                <span className="mx-2 text-[color:var(--color-dim)]" aria-hidden="true">·</span>
                FAQ
              </span>
            </span>
            <span>
              <span className="text-[color:var(--color-text)]">03</span>
              <span className="mx-1.5 text-[color:var(--color-dim)]" aria-hidden="true">/</span>
              04
            </span>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-10 sm:mt-24 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <Reveal className="flex flex-col gap-5">
              <h2
                id="faq-heading"
                className="display text-balance text-[36px] leading-[1.04] text-[color:var(--color-text)] sm:text-[48px] lg:text-[56px]"
              >
                Questions, answered.
              </h2>
              <p className="max-w-[30ch] text-pretty text-[15.5px] leading-[1.6] text-[color:var(--color-text-soft)]">
                Something else on your mind?{" "}
                <a
                  href="#how-it-works"
                  className="font-medium text-[color:var(--color-text)] underline decoration-[color:var(--color-rule)] underline-offset-4 transition-colors hover:decoration-[color:var(--color-muted)]"
                >
                  See how it works
                </a>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={60} className="lg:col-span-8">
            <dl className="divide-y divide-[color:var(--color-rule-soft)] border-y border-[color:var(--color-rule-soft)]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <div key={item.q}>
                    <dt>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${idx}`}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="group flex w-full cursor-pointer items-center gap-5 py-5 text-left sm:py-6"
                      >
                        <span
                          className={`nums w-5 shrink-0 font-mono text-[10.5px] font-medium tracking-[0.14em] transition-colors duration-300 ${
                            isOpen
                              ? "text-[color:var(--color-accent-soft)]"
                              : "text-[color:var(--color-muted)] group-hover:text-[color:var(--color-accent-soft)]"
                          }`}
                        >
                          {num}
                        </span>
                        <span className="flex-1 text-[16px] font-medium leading-[1.4] tracking-[-0.01em] text-[color:var(--color-text)] sm:text-[17.5px]">
                          {item.q}
                        </span>
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center text-[color:var(--color-muted)] transition-colors duration-300 group-hover:text-[color:var(--color-text)]">
                          <Plus
                            aria-hidden="true"
                            className={`faq-plus size-4 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                              isOpen ? "rotate-45 text-[color:var(--color-accent)]" : ""
                            }`}
                          />
                        </span>
                      </button>
                    </dt>
                    <dd
                      id={`faq-panel-${idx}`}
                      aria-hidden={!isOpen}
                      inert={!isOpen || undefined}
                      className={`faq-panel grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isOpen
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-10 pr-4 text-[15px] leading-[1.65] text-[color:var(--color-text-soft)]">
                          {item.a}
                          {item.more && (
                            <>
                              {" "}
                              <Link
                                href={item.more.path}
                                className="font-medium text-[color:var(--color-text)] underline decoration-[color:var(--color-rule)] underline-offset-4 transition-colors hover:decoration-[color:var(--color-muted)]"
                              >
                                {item.more.text}
                              </Link>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
