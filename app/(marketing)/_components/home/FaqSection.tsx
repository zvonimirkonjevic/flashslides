"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../../_lib/faq";
import { Reveal } from "../Reveal";
import { Section } from "../Section";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" headingId="faq-heading" className="on-paper">
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 lg:grid-cols-2 lg:items-start">
        <Reveal className="lg:sticky lg:top-28">
          <h2
            id="faq-heading"
            className="display text-[clamp(2.05rem,4vw,3.35rem)] leading-[1.05] text-[color:var(--color-heading)]"
          >
            Questions? <span className="display-muted">Answered.</span>
          </h2>
        </Reveal>

        <Reveal>
          <dl className="divide-y divide-[color:var(--color-rule)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="group/item">
                  <dt>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-8 pt-6 text-left text-[16px] leading-6 text-[color:var(--color-text)] transition-[padding] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none lg:group-first/item:pt-3 ${
                        isOpen ? "pb-2" : "pb-6"
                      }`}
                    >
                      {item.q}
                      <ChevronDown
                        aria-hidden="true"
                        className={`faq-chevron size-4 shrink-0 text-[color:var(--color-muted)] transition-[transform,color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-[color:var(--color-text)] ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </dt>
                  <dd
                    id={`faq-panel-${idx}`}
                    inert={!isOpen}
                    className={`faq-panel grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen
                        ? "visible grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[544px] pb-6 text-[16px] leading-6 text-[color:var(--color-muted)]">
                        {item.a}
                        {item.more && (
                          <>
                            {" "}
                            <Link
                              href={item.more.path}
                              className="fs-link-editorial font-medium text-[color:var(--color-text)]"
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
    </Section>
  );
}
