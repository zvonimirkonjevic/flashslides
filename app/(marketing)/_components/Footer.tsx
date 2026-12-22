import { FooterWordmark } from "./FooterWordmark";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="isolate border-t border-[color:var(--color-rule-soft)]">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 gap-x-6 gap-y-10 px-6 py-14 sm:px-8 sm:py-16">
        <div className="col-span-12 flex flex-col gap-4 lg:col-span-6">
          <Logo />
          <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[color:var(--color-muted)]">
            An MCP server that turns documents into on-brand HTML, PDF and
            PPTX slide decks.
          </p>
        </div>

        <nav
          aria-label="Product"
          className="col-span-6 flex flex-col gap-4 md:col-span-4 lg:col-span-3"
        >
          <div className="caption">Product</div>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="#how-it-works"
                className="text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]"
              >
                How it works
              </a>
            </li>
            <li>
              <a
                href="#features"
                className="text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]"
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        <nav
          aria-label="Formats and delivery"
          className="col-span-6 flex flex-col gap-4 md:col-span-4 lg:col-span-3"
        >
          <div className="caption">Delivery</div>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href="#waitlist"
                className="text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]"
              >
                MCP server &amp; Claude plugin
              </a>
            </li>
            <li>
              <a
                href="#support"
                className="text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]"
              >
                HTML · PDF · PPTX outputs
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="text-[14px] text-[color:var(--color-text-soft)] transition-colors hover:text-[color:var(--color-text)]"
              >
                Pricing &amp; timing
              </a>
            </li>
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
