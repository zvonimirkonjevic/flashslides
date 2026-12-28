import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE_URL } from "../../_lib/site";
import { GUIDE_INDEX, GUIDES, type Guide, type GuideMeta } from "../_lib/guides";
import { GuideProseEnhancer } from "./GuideEnhancer";
import { JsonLd } from "./JsonLd";
import { Reveal } from "./Reveal";
import { WaitlistSection } from "./WaitlistSection";

interface GuideShellProps {
  guide: GuideMeta;
  intro: React.ReactNode;
  wide?: boolean;
  children: React.ReactNode;
}

/**
 * Shared subpage architecture holding the same spatial rhythm, hairline tokens,
 * and motion reveals as the homepage.
 */
export function GuideShell({
  guide,
  intro,
  wide = false,
  children,
}: GuideShellProps) {
  const url = `${SITE_URL}${guide.path}`;
  const isIndex = guide.path === GUIDE_INDEX.path;

  const parents = [
    { path: "/", label: "Home" },
    ...(isIndex ? [] : [GUIDE_INDEX]),
  ];

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "WebPage",
            "@id": url,
            url,
            name: guide.heading,
            description: guide.description,
            dateModified: guide.updated,
            inLanguage: "en",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            breadcrumb: { "@id": `${url}#breadcrumb` },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [...parents, guide].map(({ path, label }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: label,
              item: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
            })),
          },
        ]}
      />

      {/* Editorial Mineral-Wash Masthead */}
      <header
        style={{ paddingInline: "var(--gutter-x)" }}
        className="on-wash border-b border-[color:var(--color-rule-soft)] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
      >
        <div className="mx-auto w-full max-w-[var(--container-main)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 text-[13.5px] text-[color:var(--color-muted)]">
                {parents.map(({ path, label }) => (
                  <Fragment key={path}>
                    <li>
                      <Link
                        href={path}
                        className="transition-colors duration-200 hover:text-[color:var(--color-text)]"
                      >
                        {label}
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                  </Fragment>
                ))}
                <li
                  aria-current="page"
                  className="font-medium text-[color:var(--color-text)]"
                >
                  {guide.label}
                </li>
              </ol>
            </nav>
          </div>

          <Reveal y={20} className="mt-7 max-w-[880px] sm:mt-9">
            <h1 className="display text-balance text-[clamp(2.25rem,4.8vw,3.9rem)] leading-[1.03] text-[color:var(--color-heading)]">
              {guide.heading}
            </h1>
            <p className="mt-5 max-w-[660px] text-pretty text-[16.5px] leading-[1.62] text-[color:var(--color-text-soft)] sm:mt-6 sm:text-[19px]">
              {intro}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Main Subpage Content Container */}
      <div
        style={{
          paddingInline: "var(--gutter-x)",
          paddingBlock: "var(--space-section-sm)",
        }}
      >
        <div
          className={`mx-auto w-full ${
            wide ? "max-w-[var(--container-main)]" : "max-w-[var(--container-main)]"
          }`}
        >
          {children}
        </div>
      </div>

      <WaitlistSection />
    </>
  );
}

interface GuidePageProps {
  guide: Guide;
  intro: React.ReactNode;
  related: Guide[];
  children: React.ReactNode;
}

export function GuidePage({ guide, intro, related, children }: GuidePageProps) {
  return (
    <GuideShell guide={guide} intro={intro}>
      <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-x-16">
        {/* Langdock-style sticky guide switcher rail on desktop; horizontal quick-switcher on mobile */}
        <aside aria-label="All guides" className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-3.5 text-[15px] font-medium text-[color:var(--color-text)]">
            Guides
          </div>

          {/* Mobile / Tablet horizontal scroll pills */}
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:hidden">
            {GUIDES.map((item) => {
              const active = item.path === guide.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                    active
                      ? "border-[#0b1d3f] bg-[#0b1d3f] text-white"
                      : "border-[color:var(--color-rule)] bg-[color:var(--color-panel)] text-[color:var(--color-text-soft)] hover:border-[color:var(--color-border-hover)] hover:text-[color:var(--color-text)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop vertical architectural rail */}
          <ul className="hidden flex-col border-l border-[color:var(--color-rule-soft)] lg:flex">
            {GUIDES.map((item) => {
              const active = item.path === guide.path;
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    aria-current={active ? "page" : undefined}
                    className={`-ml-px block border-l-2 py-2 pl-4 text-[14.5px] leading-[1.4] transition-colors duration-200 ${
                      active
                        ? "border-[#2a6af2] font-medium text-[color:var(--color-text)]"
                        : "border-transparent text-[color:var(--color-muted)] hover:border-[color:var(--color-rule)] hover:text-[color:var(--color-text)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="on-mist mt-6 hidden rounded-[var(--radius-inner)] p-4 lg:block">
            <p className="text-[13.5px] leading-[1.5] text-[color:var(--color-text-soft)]">
              Get notified as soon as the MCP server address goes live.
            </p>
            <a
              href="#waitlist"
              className="group mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[color:var(--color-text)]"
            >
              Join waitlist
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </aside>

        {/* Primary Prose Column + Ramp-style Read Next Cards */}
        <article className="min-w-0 max-w-[var(--container-prose)]">
          <Reveal y={18}>
            <GuideProseEnhancer>{children}</GuideProseEnhancer>
          </Reveal>

          <section
            aria-labelledby="read-next-heading"
            className="mt-16 border-t border-[color:var(--color-rule-soft)] pt-12"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="read-next-heading"
                className="display text-[24px] leading-[1.2] text-[color:var(--color-heading)]"
              >
                Read next
              </h2>
              <Link
                href={GUIDE_INDEX.path}
                className="fs-link-editorial text-[14px] font-medium text-[color:var(--color-text-soft)] hover:text-[color:var(--color-text)]"
              >
                All guides
              </Link>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="fs-card fs-card-interactive group flex h-full flex-col justify-between gap-5 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="display text-[20px] leading-[1.2] text-[color:var(--color-heading)]">
                        {item.label}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-[color:var(--color-dim)] transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--color-title)]"
                      />
                    </div>
                    <p className="text-[14px] leading-[1.55] text-[color:var(--color-text-soft)]">
                      {item.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </GuideShell>
  );
}

interface GuideTableProps {
  head: [string, string];
  rows: [React.ReactNode, React.ReactNode][];
}

export function GuideTable({ head, rows }: GuideTableProps) {
  return (
    <div className="guide-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">{head[0]}</th>
            <th scope="col">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, value], i) => (
            <tr key={i}>
              <th scope="row">{name}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
