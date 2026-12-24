import Link from "next/link";
import { SITE_URL } from "../../_lib/site";
import type { Guide } from "../_lib/guides";
import { JsonLd } from "./JsonLd";
import { WaitlistSection } from "./WaitlistSection";

interface GuidePageProps {
  guide: Guide;
  intro: React.ReactNode;
  related: Guide[];
  children: React.ReactNode;
}

export function GuidePage({ guide, intro, related, children }: GuidePageProps) {
  const url = `${SITE_URL}${guide.path}`;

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
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: guide.label, item: url },
            ],
          },
        ]}
      />

      <article className="mx-auto w-full max-w-[820px] px-6 pt-12 pb-8 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-[13.5px] text-[color:var(--color-muted)]">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[color:var(--color-text)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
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
      </article>

      <WaitlistSection />
    </>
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
