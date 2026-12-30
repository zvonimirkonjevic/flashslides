import { COMPANY, type LegalDoc } from "../_lib/legal";
import { webPageNode } from "../_lib/siteSchema";
import { JsonLd } from "./JsonLd";
import { WaitlistSection } from "./WaitlistSection";

const DATE = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

interface LegalPageProps {
  doc: LegalDoc;
  intro: React.ReactNode;
  children: React.ReactNode;
}

export function LegalPage({ doc, intro, children }: LegalPageProps) {
  return (
    <>
      <JsonLd
        graph={[
          webPageNode({
            path: doc.path,
            name: doc.title,
            description: doc.description,
            updated: doc.updated,
          }),
        ]}
      />
      <header
        style={{ paddingInline: "var(--gutter-x)" }}
        className="on-wash border-b border-[color:var(--color-rule-soft)] pt-14 pb-12 sm:pt-20 sm:pb-16"
      >
        <div className="mx-auto w-full max-w-[var(--container-prose)] text-center">
          <h1 className="display text-balance text-[clamp(2.25rem,4.8vw,3.9rem)] leading-[1.03] text-[color:var(--color-heading)]">
            {doc.label}
          </h1>
          <p className="mx-auto mt-5 max-w-[600px] text-balance text-[16.5px] leading-[1.62] text-[color:var(--color-text-soft)] sm:text-[18px]">
            {intro}
          </p>
          <p className="mt-5 text-[14px] text-[color:var(--color-muted)]">
            Last updated{" "}
            <time dateTime={doc.updated}>
              {DATE.format(new Date(doc.updated))}
            </time>
          </p>
        </div>
      </header>

      <div
        style={{
          paddingInline: "var(--gutter-x)",
          paddingBlock: "var(--space-section-sm)",
        }}
      >
        <article className="guide mx-auto w-full max-w-[var(--container-prose)]">
          {children}
        </article>
      </div>

      <WaitlistSection />
    </>
  );
}

export function CompanyDetails() {
  return (
    <p>
      {COMPANY.name}
      <br />
      {COMPANY.address}
      <br />
      <ContactLink />
    </p>
  );
}

export function ContactLink() {
  return <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
}
