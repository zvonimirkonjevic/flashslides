import Link from "next/link";
import {
  ArrowRight,
  Eye,
  FileCheck2,
  FolderLock,
  Lock,
  ServerOff,
  ShieldCheck,
} from "lucide-react";
import { pageMetadata } from "../../_lib/site";
import { JsonLd } from "../_components/JsonLd";
import { Reveal } from "../_components/Reveal";
import { WaitlistSection } from "../_components/WaitlistSection";
import { MCP_SERVER } from "../_lib/guides";
import { webPageNode } from "../_lib/siteSchema";

const PAGE = {
  path: "/security",
  title: "Security & Data Handling | Flashslides",
  description:
    "How Flashslides handles working documents, structured source.md briefs, encrypted MCP transport, and local deck files.",
};

export const metadata = pageMetadata(PAGE);

const PILLARS = [
  {
    Icon: Eye,
    title: "Explicit brief, not blind repo access",
    body: "Your local AI agent reads files on your machine and assembles a structured source.md brief. Flashslides only sees the exact content and brand instructions sent in that MCP tool call — never your full repository or filesystem.",
  },
  {
    Icon: FolderLock,
    title: "Files return straight to your workspace",
    body: "Generated decks are delivered directly to your local directory as HTML, PDF and PowerPoint files. There is no cloud slide portal required to view, share, or archive your presentations.",
  },
  {
    Icon: ServerOff,
    title: "Zero model training on customer decks",
    body: "Documents, briefs, brand assets, and rendered presentations submitted through Flashslides are used strictly to build your requested deck and are never used to train foundation models.",
  },
  {
    Icon: Lock,
    title: "Encrypted in transit, links that expire",
    body: "Your agent talks to the Flashslides MCP endpoint over HTTPS/TLS. Upload and download links are signed for one deck and stop working after 15 minutes. There is no API key to paste into your chat history.",
  },
  {
    Icon: FileCheck2,
    title: "Grounded outputs, verifiable sources",
    body: "Every figure, table, and claim in your deck is grounded in the source brief your agent sends. You can inspect source.md before or after rendering to audit exactly what went into the presentation.",
  },
  {
    Icon: ShieldCheck,
    title: "Single-file HTML without trackers",
    body: "The HTML deck has no analytics pixels or tracking scripts. It loads its fonts and display code from public CDNs, so it needs an internet connection. In a room without one, present the PDF.",
  },
] as const;

const LIFECYCLE = [
  {
    label: "Local workspace",
    detail: "Your agent reads PDFs, Markdown, CSVs, or notes locally on your machine.",
  },
  {
    label: "Approved source.md",
    detail: "Only the distilled brief & brand URL are sent over TLS to the MCP server.",
  },
  {
    label: "Design & verification",
    detail: "Slides are composed, overflow-checked, and exported to HTML, PDF & PPTX.",
  },
  {
    label: "Local deliverables",
    detail: "Files are saved in your workspace. No account to open them, and the PDF works offline.",
  },
] as const;

export default function SecurityPage() {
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
              Built for private{" "}
              <span className="display-muted">working documents.</span>
            </h1>
            <p className="mt-6 max-w-[56ch] text-pretty text-[16.5px] leading-[1.65] text-[color:var(--color-text-soft)] sm:text-[18px]">
              Board memos, client proposals, and technical RFCs shouldn&rsquo;t
              have to live in a third-party cloud editor. Flashslides is
              architected around minimal data transfer, explicit briefs, and
              local-first deliverables.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="on-paper py-16 sm:py-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(({ Icon, title, body }) => (
              <Reveal key={title}>
                <article className="fs-card h-full bg-white p-6">
                  <span className="flex size-9 items-center justify-center rounded-[8px] border border-[#0b1d3f]/10 bg-[#f1f5ff] text-black">
                    <Icon aria-hidden="true" className="size-4.5" />
                  </span>
                  <h2 className="mt-5 text-[17.5px] font-medium leading-[1.3] text-[#0b1d3f]">
                    {title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#2a3f72]">
                    {body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="on-mist mt-14 rounded-[var(--radius-outer)] p-6 sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] text-[#0b1d3f]">
                  What leaves your machine — and what stays
                </h2>
                <Link
                  href={MCP_SERVER.path}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1b4fcc] hover:text-[#0b1d3f]"
                >
                  Inspect the MCP tool flow
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {LIFECYCLE.map(({ label, detail }) => (
                  <li
                    key={label}
                    className="rounded-[var(--radius-card)] border border-[color:var(--color-rule-soft)] bg-white p-5"
                  >
                    <h3 className="text-[15.5px] font-medium text-[#0b1d3f]">
                      {label}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#586c94]">
                      {detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <WaitlistSection />
    </>
  );
}
