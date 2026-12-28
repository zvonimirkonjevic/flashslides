"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Announcement } from "./Announcement";
import { DesktopMegaMenu, DesktopNav, MobileNav } from "./HeaderNav";
import { Logo } from "./Logo";

/**
 * Ramp × Langdock architectural header:
 * - Slim dark announcement bar above a full-width frosted-glass header.
 * - Left-aligned logo + inline nav links with Langdock-style full-width mega-menu
 *   drawer and blurred page backdrop when open.
 * - Right-aligned crisp rectangular action buttons (`rounded-[8px]`).
 */
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = (id: string | null) => {
    clearCloseTimer();
    setOpenMenuId(id);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 140);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;
    // The header and the page's rounded bottom corners together are 110px tall.
    const io = new IntersectionObserver(
      ([entry]) => setAtFooter(!entry.isIntersecting),
      { rootMargin: "-110px 0px 0px" },
    );
    io.observe(main);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!openMenuId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuId(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenuId]);

  useEffect(() => clearCloseTimer, []);

  const framed = scrolled || !isHome || openMenuId !== null;

  return (
    <>
      <Announcement />

      {/* Langdock-style soft blurred backdrop behind the open mega-menu; the announcement bar sits above it */}
      {openMenuId !== null && (
        <div
          aria-hidden="true"
          onClick={() => handleOpen(null)}
          className="fixed inset-0 z-30 hidden bg-[#0b1d3f]/10 backdrop-blur-[6px] transition-opacity duration-200 lg:block"
        />
      )}

      <header
        ref={headerRef}
        onMouseLeave={handleScheduleClose}
        style={{ paddingInline: "var(--gutter-x)" }}
        className={`on-paper sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter,translate] duration-250 motion-reduce:transition-none ${
          // The footer fills the screen. Keyboard focus brings the header back.
          atFooter && openMenuId === null
            ? "not-has-focus-visible:-translate-y-full"
            : ""
        } ${
          openMenuId !== null
            ? "border-b border-[#0b1d3f]/10 bg-[#fafbff]"
            : framed
              ? "border-b border-[#0b1d3f]/10 bg-[#fafbff]/72 backdrop-blur-xl backdrop-saturate-150"
              : "border-b border-[#0b1d3f]/[0.06] bg-[#fafbff]/92 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[var(--container-wide)] items-center justify-between gap-6 lg:h-[68px]">
          <div className="flex items-center gap-8 lg:gap-9">
            <Link
              href="/"
              onClick={() => handleOpen(null)}
              className="shrink-0 py-1"
            >
              <Logo className="h-[20px] w-auto sm:h-[22px]" />
            </Link>
            <DesktopNav
              openId={openMenuId}
              onOpen={handleOpen}
              onScheduleClose={handleScheduleClose}
            />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/guides"
              onClick={() => handleOpen(null)}
              className="hidden h-9 items-center justify-center rounded-[8px] border border-[#0b1d3f]/14 bg-white/65 px-3.5 text-[13.5px] font-medium text-[#0b1d3f] transition-colors hover:border-[#0b1d3f]/28 hover:bg-white sm:inline-flex"
            >
              Read guides
            </Link>
            <Link
              href="#waitlist"
              onClick={() => handleOpen(null)}
              className="hidden h-9 items-center justify-center rounded-[8px] bg-[#0b1d3f] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#1d3566] sm:inline-flex"
            >
              Join waitlist
            </Link>
            <MobileNav />
          </div>
        </div>

        <DesktopMegaMenu
          openId={openMenuId}
          onKeepOpen={clearCloseTimer}
          onClose={() => handleOpen(null)}
        />
      </header>
    </>
  );
}
