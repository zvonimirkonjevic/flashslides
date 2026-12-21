import Link from "next/link";
import { HeaderNav } from "./HeaderNav";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-rule-soft)] bg-[color:var(--color-ink)]/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-[60px] w-full max-w-[1200px] items-center justify-between px-6 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-full text-[14.5px] font-semibold tracking-[-0.02em]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/flashslides.svg"
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            className="block h-6 w-6"
          />
          <span className="text-[color:var(--color-text)]">
            flash
            <span className="text-[color:var(--color-accent)]">slides</span>
          </span>
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <a
            href="#install"
            className="btn-primary hidden h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[13.5px] font-medium sm:inline-flex"
          >
            Get started
          </a>
          <HeaderNav />
        </div>
      </div>
    </header>
  );
}
