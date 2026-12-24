import { Fragment } from "react";
import Link from "next/link";
import { SITE_URL } from "../../_lib/site";
import { GUIDE_INDEX, type Guide, type GuideMeta } from "../_lib/guides";
import { JsonLd } from "./JsonLd";
import { WaitlistSection } from "./WaitlistSection";

interface GuideShellProps {
  guide: GuideMeta;
  intro: React.ReactNode;
  children: React.ReactNode;
}

/** Breadcrumb, heading and waitlist shared by the list of guides and each guide. */
export function GuideShell({ guide, intro, children }: GuideShellProps) {
  const url = `${SITE_URL}${guide.path}`;
  const parents = [
    { path: "/", label: "Home" },
    ...(guide.path === GUIDE_INDEX.path ? [] : [GUIDE_INDEX]),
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

      <article className="mx-auto w-full max-w-[820px] px-6 pt-12 pb-8 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-[13.5px] text-[color:var(--color-muted)]">
            {parents.map(({ path, label }) => (
              <Fragment key={path}>
                <li>
                  <Link
                    href={path}
                    className="transition-colors hover:text-[color:var(--color-text)]"
                  >
                    {label}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
              </Fragment>
            ))}
            <li aria-current="page" className="text-[color:var(--color-text)]">
              {guide.label}
            </li>
          </ol>
        </nav>

        <h1 className="display mt-8 text-balance text-[40px] leading-[1.04] text-[color:var(--color-text)] sm:text-[60px]">
          {guide.heading}
        </h1>
        <p className="mt-6 text-pretty text-[17px] leading-[1.6] text-[color:var(--color-text-soft)] sm:text-[19px]">
          {intro}
        </p>

        {children}
      </article>

      <WaitlistSection />
    </>
  );
}

interface GuidePageProps extends GuideShellProps {
  guide: Guide;
  related: Guide[];
}

export function GuidePage({ guide, intro, related, children }: GuidePageProps) {
  return (
    <GuideShell guide={guide} intro={intro}>
      <div className="guide">
        {children}

        <h2>Read next</h2>
        <ul>
          {related.map(({ path, heading }) => (
            <li key={path}>
              <Link href={path}>{heading}</Link>
            </li>
          ))}
        </ul>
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
  );
}
