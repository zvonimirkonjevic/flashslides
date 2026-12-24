import Link from "next/link";
import { GUIDES } from "../_lib/guides";
import { FooterWordmark } from "./FooterWordmark";
import { Logo } from "./Logo";

const PRODUCT_LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
];

const LINK =
  "text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]";

export function Footer() {
  return (
    <footer className="isolate border-t border-[color:var(--color-rule-soft)]">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 gap-x-6 gap-y-10 px-6 py-14 sm:px-8 sm:py-16">
        <div className="col-span-12 flex flex-col gap-4 lg:col-span-6">
          <Logo />
          <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[color:var(--color-muted)]">
            An MCP server that turns documents into on-brand presentations in
            HTML, PDF and PPTX.
          </p>
        </div>

        <nav
          aria-label="Product"
          className="col-span-6 flex flex-col gap-4 md:col-span-4 lg:col-span-3"
        >
          <div className="caption">Product</div>
          <ul className="flex flex-col gap-2.5">
            {PRODUCT_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav
          aria-label="Guides"
          className="col-span-6 flex flex-col gap-4 md:col-span-4 lg:col-span-3"
        >
          <div className="caption">Guides</div>
          <ul className="flex flex-col gap-2.5">
            {GUIDES.map(({ path, label }) => (
              <li key={path}>
                <Link href={path} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Giant Illuminated Display Wordmark Stage */}
      <FooterWordmark />

      {/* Bottom Copyright / Colophon Bar */}
      <div className="border-t border-[color:var(--color-rule-soft)]">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-end px-6 py-5 text-[13px] text-[color:var(--color-muted)] sm:px-8">
          <span>
            Crafted with{" "}
            <span className="text-[color:var(--color-accent)]">💙</span> for{" "}
            <span className="text-[color:var(--color-text)]">
              Flashslides
            </span>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
