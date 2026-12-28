import type { Metadata } from "next";
import Link from "next/link";
import { WaitlistSection } from "./(marketing)/_components/WaitlistSection";
import MarketingLayout from "./(marketing)/layout";

export const metadata: Metadata = {
  title: "Page not found | Flashslides",
  description: "This page doesn't exist or has moved.",
};

const LINK_CLASS =
  "font-medium text-[color:var(--color-title)] underline underline-offset-4";

/** Unmatched URLs only get the root layout, so the marketing layout is applied here. */
export default function NotFound() {
  return (
    <MarketingLayout>
      <section className="on-wash border-b border-[color:var(--color-rule-soft)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <h1 className="display max-w-[16ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.03] text-[color:var(--color-heading)]">
            Page not found
          </h1>
          <p className="mt-6 max-w-[54ch] text-pretty text-[16.5px] leading-[1.65] text-[color:var(--color-text-soft)] sm:text-[18px]">
            This page doesn&apos;t exist or has moved. Go to the{" "}
            <Link href="/" className={LINK_CLASS}>
              homepage
            </Link>{" "}
            or{" "}
            <Link href="/guides" className={LINK_CLASS}>
              browse the guides
            </Link>
            .
          </p>
        </div>
      </section>
      <WaitlistSection />
    </MarketingLayout>
  );
}
