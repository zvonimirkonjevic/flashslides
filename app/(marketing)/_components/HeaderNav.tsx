"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  BRAND,
  CLAUDE_CODE,
  DOCUMENTS,
  GUIDE_INDEX,
  HTML_DECKS,
  MCP_SERVER,
  POWERPOINT,
} from "../_lib/guides";

interface MegaItem {
  href: string;
  label: string;
  description: string;
  badge?: string;
}

interface MegaColumn {
  heading: string;
  items: MegaItem[];
}

interface NavGroup {
  id: string;
  label: string;
  matchPaths: string[];
  columns: [MegaColumn, MegaColumn];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "product",
    label: "Product",
    matchPaths: [
      MCP_SERVER.path,
      BRAND.path,
      HTML_DECKS.path,
      POWERPOINT.path,
    ],
    columns: [
      {
        heading: "Core engine",
        items: [
          {
            href: MCP_SERVER.path,
            label: "MCP Server",
            description: "Remote tool server for coding & desktop agents.",
            badge: "Waitlist open",
          },
          {
            href: BRAND.path,
            label: "On-Brand Engine",
            description: "Extract palette, typography & logo from any URL.",
          },
          {
            href: "/#how-it-works",
            label: "How it works",
            description: "Connect, prompt, and receive 3 files in one run.",
          },
          {
            href: "/#features",
            label: "Quality guarantees",
            description: "Grounded numbers, 0px overflow & layout verification.",
          },
        ],
      },
      {
        heading: "Deliverables",
        items: [
          {
            href: HTML_DECKS.path,
            label: "HTML & Presenter Mode",
            description: "Single-file deck with notes, timer & audience view.",
          },
          {
            href: POWERPOINT.path,
            label: "Editable PowerPoint",
            description: "Native .pptx alongside interactive HTML & PDF.",
          },
          {
            href: DOCUMENTS.path,
            label: "Document to Deck",
            description: "Turn PDFs, Markdown, Word files & notes into slides.",
          },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    matchPaths: ["/solutions", DOCUMENTS.path],
    columns: [
      {
        heading: "By team",
        items: [
          {
            href: "/solutions#founders",
            label: "Founders & Leadership",
            description: "Board packs, investor updates & QBRs from memos.",
          },
          {
            href: "/solutions#engineering",
            label: "Product & Engineering",
            description: "RFCs, architecture reviews & launch decks from repos.",
          },
          {
            href: "/solutions#consulting",
            label: "Consulting & Agencies",
            description: "Client-branded proposals in any language.",
          },
          {
            href: "/solutions#research",
            label: "Research & Analysts",
            description: "Dense studies distilled into executive narratives.",
          },
        ],
      },
      {
        heading: "Workflows",
        items: [
          {
            href: "/solutions",
            label: "All use cases",
            description: "Explore prompt patterns & real workspace inputs.",
          },
          {
            href: DOCUMENTS.path,
            label: "Document to presentation",
            description: "What files you can send and how to prepare them.",
          },
          {
            href: BRAND.path,
            label: "On-brand presentations",
            description: "Style every deck to match your company or client.",
          },
        ],
      },
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    matchPaths: ["/integrations", CLAUDE_CODE.path],
    columns: [
      {
        heading: "Coding agents",
        items: [
          {
            href: CLAUDE_CODE.path,
            label: "Claude Code",
            description: "Native /flashslides plugin & terminal workflow.",
          },
          {
            href: "/integrations",
            label: "Codex, Cursor & Windsurf",
            description: "Connect via Remote MCP with zero local installs.",
          },
          {
            href: "/integrations",
            label: "Cline, OpenCode & Zed",
            description: "Works anywhere standard MCP tools are supported.",
          },
        ],
      },
      {
        heading: "Connect & protocol",
        items: [
          {
            href: "/integrations",
            label: "All AI agents & clients",
            description: "Browse the full client compatibility matrix.",
          },
          {
            href: MCP_SERVER.path,
            label: "Remote MCP protocol",
            description: "Streamable HTTP endpoint, tool schema & limits.",
          },
          {
            href: "/security",
            label: "Security & data handling",
            description: "Explicit source.md briefs & local-first outputs.",
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    matchPaths: [GUIDE_INDEX.path, "/security"],
    columns: [
      {
        heading: "Learn",
        items: [
          {
            href: GUIDE_INDEX.path,
            label: "All Guides",
            description: "Six practical playbooks for AI presentations.",
          },
          {
            href: CLAUDE_CODE.path,
            label: "Presentations with Claude Code",
            description: "Four workflows and the prompt that gets it right.",
          },
          {
            href: "/#faq",
            label: "FAQ",
            description: "Answers on quality, languages, editing & limits.",
          },
        ],
      },
      {
        heading: "Trust",
        items: [
          {
            href: "/security",
            label: "Security & privacy",
            description: "How documents, briefs & files stay private.",
          },
          {
            href: "/pricing",
            label: "Fair billing",
            description: "Pay only for completed decks, never for retries.",
          },
        ],
      },
    ],
  },
];

interface DesktopNavProps {
  openId: string | null;
  onOpen: (id: string | null) => void;
  onScheduleClose: () => void;
}

export function DesktopNav({
  openId,
  onOpen,
  onScheduleClose,
}: DesktopNavProps) {
  const pathname = usePathname();
  const hasOpen = openId !== null;

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {NAV_GROUPS.map((group) => {
        const isOpen = openId === group.id;
        const isActive = group.matchPaths.includes(pathname);

        return (
          <button
            key={group.id}
            type="button"
            aria-expanded={isOpen}
            aria-haspopup="menu"
            onMouseEnter={() => onOpen(group.id)}
            onClick={() => onOpen(isOpen ? null : group.id)}
            className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[14px] tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
              isOpen
                ? "font-medium text-[#0b1d3f]"
                : hasOpen
                  ? "text-[#0b1d3f]/40 hover:text-[#0b1d3f]"
                  : isActive
                    ? "font-medium text-[#0b1d3f]"
                    : "text-[#0b1d3f]/80 hover:text-[#0b1d3f]"
            }`}
          >
            <span>{group.label}</span>
            <ChevronDown
              aria-hidden="true"
              className={`size-3.5 stroke-[1.75] transition-transform duration-200 ${
                isOpen
                  ? "rotate-180 text-[#0b1d3f]"
                  : hasOpen
                    ? "text-[#0b1d3f]/35 group-hover:text-[#0b1d3f]"
                    : "text-[#0b1d3f]/50 group-hover:text-[#0b1d3f]"
              }`}
            />
          </button>
        );
      })}

      <Link
        href="/pricing"
        onMouseEnter={onScheduleClose}
        onClick={() => onOpen(null)}
        aria-current={pathname === "/pricing" ? "page" : undefined}
        className={`rounded-[8px] px-3 py-1.5 text-[14px] tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
          hasOpen
            ? "text-[#0b1d3f]/40 hover:text-[#0b1d3f]"
            : pathname === "/pricing"
              ? "font-medium text-[#0b1d3f]"
              : "text-[#0b1d3f]/80 hover:text-[#0b1d3f]"
        }`}
      >
        Pricing
      </Link>
    </nav>
  );
}

interface DesktopMegaMenuProps {
  openId: string | null;
  onKeepOpen: () => void;
  onClose: () => void;
}

export function DesktopMegaMenu({
  openId,
  onKeepOpen,
  onClose,
}: DesktopMegaMenuProps) {
  const activeGroup = NAV_GROUPS.find((g) => g.id === openId);
  if (!activeGroup) return null;

  const { columns } = activeGroup;

  return (
    <div
      role="menu"
      aria-label={activeGroup.label}
      onMouseEnter={onKeepOpen}
      style={{ paddingInline: "var(--gutter-x)" }}
      className="absolute inset-x-0 top-full z-40 hidden border-b border-[#0b1d3f]/10 bg-[#fafbff] shadow-[0_32px_70px_-30px_rgba(11,29,63,0.18)] lg:block"
    >
      <div className="mx-auto max-w-[var(--container-wide)] py-10 xl:py-12">
        <div className="grid max-w-[760px] grid-cols-2 gap-12 xl:gap-16">
          {columns.map((col) => (
            <div key={col.heading}>
              <div className="text-[13px] font-medium text-[#586c94]">
                {col.heading}
              </div>
              <ul className="mt-5 flex flex-col gap-5">
                {col.items.map(({ href, label, description, badge }) => (
                  <li key={`${col.heading}-${label}`}>
                    <Link
                      href={href}
                      role="menuitem"
                      onClick={onClose}
                      className="group/item block"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[15px] font-medium leading-[1.3] text-[#0b1d3f] transition-colors group-hover/item:text-[#2a6af2]">
                          {label}
                        </span>
                        {badge && (
                          <span className="text-[13px] font-normal text-[#586c94]">
                            {badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[14px] leading-[1.45] text-[#586c94]">
                        {description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>("product");
  const menuRef = useRef<HTMLDivElement>(null);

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
    <div ref={menuRef} className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-menu"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="pressable inline-flex size-11 cursor-pointer items-center justify-center rounded-[8px] border border-[#0b1d3f]/14 bg-white/70 text-[#0b1d3f] transition-colors hover:border-[#0b1d3f]/28 hover:bg-white"
      >
        {menuOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
      </button>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="on-paper absolute right-0 top-[calc(100%+10px)] z-50 max-h-[80vh] w-[min(320px,calc(100vw-2rem))] overflow-y-auto rounded-[16px] border border-[color:var(--color-rule)] bg-[color:var(--color-panel)] p-2 shadow-[var(--shadow-window)]"
        >
          <div className="flex flex-col gap-0.5">
            {NAV_GROUPS.map((group) => {
              const expanded = openGroup === group.id;
              const flatItems = group.columns.flatMap((c) => c.items);
              return (
                <div
                  key={group.id}
                  className="border-b border-[color:var(--color-rule-soft)] pb-1 last:border-b-0"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setOpenGroup(expanded ? null : group.id)
                    }
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-[10px] px-3 text-[14.5px] font-medium text-[#0b1d3f] transition-colors hover:bg-[#f1f5ff]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 text-[#586c94] transition-transform duration-200 ${
                        expanded ? "rotate-180 text-[#0b1d3f]" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <ul className="mt-0.5 flex flex-col gap-0.5 pb-1 pl-1">
                      {flatItems.map(({ href, label }) => (
                        <li key={`${group.id}-${label}`}>
                          <Link
                            href={href}
                            onClick={() => setMenuOpen(false)}
                            className={`flex min-h-10 items-center rounded-[9px] px-3 py-2 text-[14px] transition-colors ${
                              pathname === href
                                ? "bg-[#e8eefb] font-medium text-[#0b1d3f]"
                                : "text-[#2a3f72] hover:bg-[#f1f5ff] hover:text-[#0b1d3f]"
                            }`}
                          >
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}

            <Link
              href="/pricing"
              onClick={() => setMenuOpen(false)}
              aria-current={pathname === "/pricing" ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-[10px] px-3 text-[14.5px] font-medium transition-colors ${
                pathname === "/pricing"
                  ? "bg-[#e8eefb] text-[#0b1d3f]"
                  : "text-[#0b1d3f] hover:bg-[#f1f5ff]"
              }`}
            >
              Pricing
            </Link>
          </div>

          <div className="mt-2 flex flex-col gap-1.5 border-t border-[color:var(--color-rule-soft)] pt-2.5 sm:hidden">
            <Link
              href="/guides"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-full items-center justify-center rounded-[8px] border border-[#0b1d3f]/14 bg-white px-4 text-[14px] font-medium text-[#0b1d3f]"
            >
              Read guides
            </Link>
            <a
              href="#waitlist"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-full items-center justify-center rounded-[8px] bg-[#0b1d3f] px-4 text-[14px] font-medium text-white"
            >
              Join waitlist
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
