import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "../../_lib/site";
import { GuideShell } from "../_components/GuidePage";
import { GUIDE_INDEX, GUIDES } from "../_lib/guides";

export const metadata = pageMetadata(GUIDE_INDEX);

export default function GuidesPage() {
  return (
    <GuideShell
      guide={GUIDE_INDEX}
      intro="How to connect Flashslides, prepare your document and use the files you get back."
    >
      <ul className="mt-12 divide-y divide-[color:var(--color-rule-soft)] border-y border-[color:var(--color-rule-soft)]">
        {GUIDES.map(({ path, heading, summary }) => (
          <li key={path}>
            <Link
              href={path}
              className="group flex items-center gap-6 py-5 sm:py-6"
            >
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.01em] text-[color:var(--color-text)] sm:text-[17.5px]">
                  {heading}
                </span>
                <span className="text-[15px] leading-[1.6] text-[color:var(--color-text-soft)]">
                  {summary}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-[color:var(--color-muted)] transition-colors group-hover:text-[color:var(--color-text)]"
              />
            </Link>
          </li>
        ))}
      </ul>
    </GuideShell>
  );
}
