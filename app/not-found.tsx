import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "./_lib/site";
import { WaitlistSection } from "./(marketing)/_components/WaitlistSection";
import MarketingLayout from "./(marketing)/layout";

export const metadata: Metadata = {
  title: `Not Found | ${SITE_NAME}`,
  description: "The page you are looking for doesn't exist or has been moved.",
};

/** Unmatched URLs only get the root layout, so the marketing layout is applied here. */
export default function NotFound() {
  return (
    <MarketingLayout>
      <section className="on-wash flex min-h-[calc(100svh-64px)] lg:min-h-[calc(100svh-68px)] flex-col items-center justify-center px-6 py-16 text-center">
        <p className="font-serif text-[56px] leading-none font-semibold tracking-[-0.03em] text-[color:var(--color-heading)]">
          404
        </p>
        <h1 className="mt-7 font-serif text-[34px] leading-[1.15] font-medium tracking-[-0.025em] text-[color:var(--color-heading)]">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-[340px] text-[17px] leading-[1.55] text-balance text-[color:var(--color-muted)]">
          The page you are looking for doesn&apos;t exist or has been moved
        </p>
        <Link
          href="/"
          className="btn-pill mt-5 inline-flex h-[46px] items-center justify-center whitespace-nowrap rounded-full px-5 text-[15px] font-medium"
        >
          Go back home
        </Link>
      </section>
      <WaitlistSection />
    </MarketingLayout>
  );
}
