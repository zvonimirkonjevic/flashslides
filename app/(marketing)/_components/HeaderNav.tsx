"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { GUIDE_INDEX, GUIDES } from "../_lib/guides";

const SECTION_LINKS = [
  { href: "/#how-it-works", id: "how-it-works", label: "How it works" },
  { href: "/#features", id: "features", label: "Features" },
  { href: "/#faq", id: "faq", label: "FAQ" },
] as const;

export function HeaderNav() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const links = [
    ...SECTION_LINKS.map(({ href, id, label }) => ({
      href,
      label,
      current: activeId === id && ("location" as const),
    })),
    {
      href: GUIDE_INDEX.path,
      label: GUIDE_INDEX.label,
      current:
        pathname === GUIDE_INDEX.path
          ? ("page" as const)
          : GUIDES.some(({ path }) => path === pathname),
    },
  ];

  useEffect(() => {
    const sections = SECTION_LINKS.map((l) =>
      document.getElementById(l.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = "";
        let bestRatio = 0;
        for (const { id } of SECTION_LINKS) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        setActiveId(bestId);
      },
      {
        rootMargin: "-15% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const section of sections) io.observe(section);
    return () => {
      io.disconnect();
      setActiveId("");
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        aria-label="Primary"
        className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
      >
        {links.map(({ href, label, current }) => (
          <Link
            key={href}
            href={href}
            aria-current={current || undefined}
            className={`rounded-full px-3 py-1.5 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
              current
                ? "bg-[color:var(--color-panel-hi)] text-[color:var(--color-text)]"
                : "text-[color:var(--color-text-soft)] hover:bg-[color:var(--color-panel-hi)] hover:text-[color:var(--color-text)]"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>

      <div ref={menuRef} className="relative lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="pressable inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-[color:var(--color-panel-hi)] text-[color:var(--color-text-soft)] hover:text-[color:var(--color-text)] dark:bg-[color:var(--color-panel)] dark:ring-1 dark:ring-inset dark:ring-[color:var(--color-rule-soft)]"
        >
          {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="absolute right-0 top-[calc(100%+10px)] z-50 w-56 rounded-2xl border border-[color:var(--color-rule)] bg-[color:var(--color-panel)] p-2 shadow-[var(--shadow-window)]"
          >
            <ul className="flex flex-col gap-0.5">
              {links.map(({ href, label, current }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={current || undefined}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors ${
                      current
                        ? "bg-[color:var(--color-panel-hi)] text-[color:var(--color-text)]"
                        : "text-[color:var(--color-text-soft)] hover:bg-[color:var(--color-panel-hi)] hover:text-[color:var(--color-text)]"
                    }`}
                  >
                    <span>{label}</span>
                    {current && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[color:var(--color-accent)]"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-1.5 border-t border-[color:var(--color-rule-soft)] pt-1.5 sm:hidden">
              <a
                href="#waitlist"
                onClick={() => setMenuOpen(false)}
                className="btn-primary flex h-9 w-full items-center justify-center rounded-xl px-3 text-[13.5px] font-medium"
              >
                Join the waitlist
              </a>
            </div>
          </nav>
        )}
      </div>
    </>
  );
}
