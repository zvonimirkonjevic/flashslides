import Link from "next/link";
import { HeaderNav } from "./HeaderNav";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-rule-soft)] bg-[color:var(--color-ink)]/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-[60px] w-full max-w-[1200px] items-center justify-between px-6 sm:px-8">
        <Link href="/" className="rounded-full">
          <Logo />
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <a
            href="#waitlist"
            className="btn-primary hidden h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[13.5px] font-medium sm:inline-flex"
          >
            Join the waitlist
          </a>
          <HeaderNav />
        </div>
      </div>
    </header>
  );
}
