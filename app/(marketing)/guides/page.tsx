import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "../../_lib/site";
import { GuideShell } from "../_components/GuidePage";
import { Reveal } from "../_components/Reveal";
import { DECK_SLIDES, SlideThumb } from "../_components/SlideThumb";
import { GUIDE_INDEX, GUIDES } from "../_lib/guides";

export const metadata = pageMetadata(GUIDE_INDEX);

export default function GuidesPage() {
  return (
    <GuideShell
      guide={GUIDE_INDEX}
      wide
      intro="How to connect Flashslides, prepare your document and use the files you get back."
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {GUIDES.map(({ path, heading, summary }, idx) => (
          <li key={path}>
            <Reveal delay={idx * 55} y={20} className="h-full">
              <Link
                href={path}
                className="fs-card fs-card-interactive group flex h-full flex-col justify-between gap-6 p-6 sm:p-8"
              >
                <div className="w-24 overflow-hidden rounded-lg ring-1 ring-[color:var(--color-rule-soft)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:w-28">
                  <SlideThumb
                    name={DECK_SLIDES[idx % DECK_SLIDES.length]}
                    sizes="112px"
                    className="rounded-lg"
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  <h2 className="display text-[24px] leading-[1.16] text-[color:var(--color-heading)] sm:text-[28px]">
                    {heading}
                  </h2>
                  <p className="max-w-[50ch] text-[15.5px] leading-[1.6] text-[color:var(--color-text-soft)]">
                    {summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[color:var(--color-rule-soft)] pt-4 text-[14px] font-medium text-[color:var(--color-muted)] transition-colors duration-200 group-hover:text-[color:var(--color-title)]">
                  <span>Read guide</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </GuideShell>
  );
}
