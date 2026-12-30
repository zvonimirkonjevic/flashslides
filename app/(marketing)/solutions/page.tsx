import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FileText,
  Globe,
  Rocket,
  Sparkles,
} from "lucide-react";
import { pageMetadata } from "../../_lib/site";
import { JsonLd } from "../_components/JsonLd";
import { Reveal } from "../_components/Reveal";
import { WaitlistSection } from "../_components/WaitlistSection";
import { BRAND, DOCUMENTS, HTML_DECKS, POWERPOINT } from "../_lib/guides";
import { webPageNode } from "../_lib/siteSchema";

const PAGE = {
  path: "/solutions",
  title: "Solutions & Use Cases | Flashslides",
  description:
    "How founders, product & engineering teams, consultants, and analysts turn working documents into on-brand HTML, PDF and PPTX presentations.",
};

export const metadata = pageMetadata(PAGE);

const WORKFLOWS = [
  {
    id: "founders",
    team: "Founders & Leadership",
    Icon: Rocket,
    headline: "Board packs and investor updates straight from your memo.",
    summary:
      "Stop spending Sunday evening copying metrics from Notion and spreadsheets into slide templates. Point your agent at the Q4 board memo and your website URL — get an investor-ready deck grounded in your exact numbers.",
    inputs: ["q4-board-memo.md", "kpi-ledger.csv", "company.com"],
    prompt:
      "/flashslides Turn q4-board-memo.md and kpi-ledger.csv into a 14-slide board deck in our brand from company.com. Keep every ARR and burn figure exact.",
    outcomes: [
      "Every chart and table traced back to your source file",
      "HTML presenter view with speaker notes & rehearsal timer",
      "Clean PDF to email investors before the meeting",
    ],
  },
  {
    id: "engineering",
    team: "Product & Engineering",
    Icon: Code2,
    headline: "Architecture reviews, RFCs, and launch decks from your repo.",
    summary:
      "Your technical context already lives in Markdown RFCs, PRDs, and changelogs inside your workspace. Run Flashslides directly from Claude Code, Codex, or Cursor without ever leaving the terminal.",
    inputs: ["docs/rfc-042.md", "CHANGELOG.md", "brand/tokens.css"],
    prompt:
      "/flashslides Build a 10-slide architecture review from docs/rfc-042.md for engineering leadership. Highlight migration phases, latency targets, and rollback risks.",
    outcomes: [
      "Zero copy-paste from code editors into slide apps",
      "Clean diagrams, comparison matrices, and structured timelines",
      "Edit individual slides with a follow-up prompt in seconds",
    ],
  },
  {
    id: "consulting",
    team: "Consulting & Agencies",
    Icon: Briefcase,
    headline: "Client-branded proposals in any language, on the first draft.",
    summary:
      "Deliver pitches styled in your client's exact palette, typography, and logo — or your agency's house style. Switch languages between English, German, French, Japanese, or Arabic without rebuilding layouts.",
    inputs: ["client-brief.pdf", "scope-matrix.docx", "client-site.de"],
    prompt:
      "/flashslides Create a 16-slide proposal in German from client-brief.pdf styled to match client-site.de. Export editable PPTX so the partner team can fine-tune.",
    outcomes: [
      "Automatic brand extraction from any public website",
      "Editable .pptx delivered alongside HTML and PDF",
      "Layout overflow verification before the deck is returned",
    ],
  },
  {
    id: "research",
    team: "Research & Analysts",
    Icon: Globe,
    headline: "Dense reports distilled into crisp executive narratives.",
    summary:
      "Turn 60-page market studies, quarterly earnings notes, or user research transcripts into scannable slide decks where every claim stays anchored to the source document.",
    inputs: ["market-study.pdf", "interview-notes.md"],
    prompt:
      "/flashslides Summarize market-study.pdf into a 12-slide executive readout. Put key findings first, cite exact figures, and include an appendix table.",
    outcomes: [
      "No invented statistics or hallucinated citations",
      "A fixed-layout PDF that opens offline, ready to share",
      "Consistent typographic hierarchy across every slide",
    ],
  },
] as const;

const RELATED_GUIDES = [
  { ...DOCUMENTS, Icon: FileText },
  { ...BRAND, Icon: Sparkles },
  { ...HTML_DECKS, Icon: Globe },
  { ...POWERPOINT, Icon: Briefcase },
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageNode({
            path: PAGE.path,
            name: PAGE.title,
            description: PAGE.description,
          }),
        ]}
      />
      <section className="on-wash border-b border-[color:var(--color-rule-soft)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <Reveal>
            <h1 className="display max-w-[16ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.03] text-[color:var(--color-heading)]">
              Built for teams{" "}
              <span className="display-muted">that ship from documents.</span>
            </h1>
            <p className="mt-6 max-w-[54ch] text-pretty text-[16.5px] leading-[1.65] text-[color:var(--color-text-soft)] sm:text-[18px]">
              Whether your source of truth is a board memo, a technical RFC, or
              a client brief, Flashslides turns it into a designed, on-brand
              deck right inside your AI agent.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {WORKFLOWS.map((w) => (
                <a
                  key={w.id}
                  href={`#${w.id}`}
                  className="inline-flex h-9 items-center rounded-[8px] border border-[#0b1d3f]/12 bg-white px-3.5 text-[13.5px] font-medium text-[#0b1d3f] transition-colors hover:border-[#2a6af2]/40 hover:text-[#1b4fcc]"
                >
                  {w.team}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="on-paper py-16 sm:py-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto flex max-w-[var(--container-main-padded)] flex-col gap-10 sm:gap-14"
        >
          {WORKFLOWS.map((wf) => {
            const Icon = wf.Icon;
            return (
              <Reveal key={wf.id}>
                <article
                  id={wf.id}
                  className="fs-card scroll-mt-12 overflow-hidden bg-white p-6 sm:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    <div className="flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-8 items-center justify-center rounded-[8px] border border-[#0b1d3f]/10 bg-[#f1f5ff] text-black">
                            <Icon aria-hidden="true" className="size-4" />
                          </span>
                          <span className="text-[15px] font-medium text-[#0b1d3f]">
                            {wf.team}
                          </span>
                        </div>
                        <h2 className="display mt-4 text-[clamp(1.65rem,2.8vw,2.35rem)] leading-[1.12] text-[#0b1d3f]">
                          {wf.headline}
                        </h2>
                        <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#2a3f72]">
                          {wf.summary}
                        </p>
                      </div>

                      <ul className="flex flex-col gap-2.5 border-t border-[color:var(--color-rule-soft)] pt-5">
                        {wf.outcomes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14.5px] text-[#0b1d3f]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-[#2a6af2]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-4 on-sky rounded-[var(--radius-inner)] p-5 sm:p-6">
                      <div className="flex flex-wrap gap-1.5">
                        {wf.inputs.map((file) => (
                          <span
                            key={file}
                            className="rounded-[6px] border border-[#0b1d3f]/10 bg-white px-2.5 py-1 font-mono text-[12px] text-[#0b1d3f]"
                          >
                            {file}
                          </span>
                        ))}
                      </div>

                      <div className="rounded-[10px] border border-[#0b1d3f]/10 bg-[#0b1d3f] p-4 font-mono text-[12.5px] leading-[1.6] text-[#e8eefb]">
                        <span className="text-[#7aa6ff]">$ </span>
                        {wf.prompt}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[color:var(--color-rule-soft)] pt-4">
                        <span className="font-mono text-[11.5px] text-[color:var(--color-muted)]">
                          Outputs: HTML · PDF · PowerPoint
                        </span>
                        <a
                          href="#waitlist"
                          className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#1b4fcc] hover:text-[#0b1d3f]"
                        >
                          Try in early access
                          <ArrowRight aria-hidden="true" className="size-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="on-wash border-t border-[color:var(--color-rule-soft)] py-16 sm:py-20">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <h2 className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] text-[#0b1d3f]">
            Related playbooks
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_GUIDES.map(({ path, label, summary, Icon }) => (
              <Link
                key={path}
                href={path}
                className="fs-card fs-card-interactive flex flex-col justify-between gap-4 bg-white p-5"
              >
                <div>
                  <Icon
                    aria-hidden="true"
                    className="size-4.5 text-black"
                  />
                  <h3 className="mt-3 text-[15.5px] font-medium text-[#0b1d3f]">
                    {label}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#586c94]">
                    {summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1b4fcc]">
                  Read guide <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WaitlistSection />
    </>
  );
}
