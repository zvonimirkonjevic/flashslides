import Link from "next/link";
import { GUIDES } from "../_lib/guides";
import { LEGAL_DOCS } from "../_lib/legal";
import { FooterWordmark } from "./FooterWordmark";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { path: "/#how-it-works", label: "How it works" },
      { path: "/#features", label: "Features" },
      { path: "/integrations", label: "Integrations" },
      { path: "/security", label: "Security" },
      { path: "/pricing", label: "Pricing" },
      { path: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { path: "/solutions#founders", label: "Founders & leadership" },
      { path: "/solutions#engineering", label: "Product & engineering" },
      { path: "/solutions#consulting", label: "Consulting & agencies" },
      { path: "/solutions#research", label: "Research & analysts" },
      { path: "/solutions", label: "All use cases" },
    ],
  },
  { title: "Guides", links: GUIDES },
];

const LINK =
  "inline-flex min-h-9 items-center text-[14px] leading-5 transition-colors duration-200 hover:text-[color:var(--color-text)] sm:min-h-7";

export function Footer() {
  return (
    // A full screen tall, plus the part tucked under the rounded section above and its hairline.
    <footer className="on-navy on-footer isolate -mt-7 flex min-h-[calc(100svh+29px)] flex-col px-4 pt-14 pb-6 sm:-mt-10 sm:min-h-[calc(100svh+41px)] sm:px-6 sm:pt-20 lg:pt-[100px]">
      <div className="my-auto">
        <FooterWordmark />
      </div>

      <div className="relative mx-auto w-full max-w-[var(--container-main)] pt-8 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-8 md:grid-cols-[1fr_auto_1fr]">
          {COLUMNS.map(({ title, links }) => (
            <nav
              key={title}
              aria-label={title}
              className="last:col-span-2 sm:last:col-span-1 md:last:justify-self-end"
            >
              <div className="text-[14px] leading-5 font-medium text-[color:var(--color-text)]">
                {title}
              </div>
              <ul className="mt-3">
                {links.map(({ path, label }) => (
                  <li key={path}>
                    <Link
                      href={path}
                      className={`${LINK} text-[color:var(--color-muted)]`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-x-6 gap-y-2 pb-2 text-[14px] text-[color:var(--color-muted)] sm:mt-16 lg:grid-cols-[1fr_auto_1fr]">
          <p>
            Crafted with 💙 for{" "}
            <span className="font-medium text-[color:var(--color-text)]">
              Flashslides
            </span>
            .
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            {LEGAL_DOCS.map(({ path, label }) => (
              <Link key={path} href={path} className={LINK}>
                {label}
              </Link>
            ))}
          </div>
          <p className="lg:text-right">© Flashslides. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
