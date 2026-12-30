import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Check } from "lucide-react";
import { MCP_URL, pageMetadata } from "../../_lib/site";
import { AGENTS, ClaudeMark } from "../_components/AgentIcons";
import { JsonLd } from "../_components/JsonLd";
import { Reveal } from "../_components/Reveal";
import { WaitlistSection } from "../_components/WaitlistSection";
import { CLAUDE_CODE, MCP_SERVER } from "../_lib/guides";
import { webPageNode } from "../_lib/siteSchema";

const PAGE = {
  path: "/integrations",
  title: "Integrations & AI Agents | Flashslides",
  description:
    "Connect Flashslides via Remote MCP to Claude Code, OpenAI Codex, Cursor, Windsurf, Cline, OpenCode, Zed, claude.ai, Claude Cowork, or your own agent.",
};

export const metadata = pageMetadata(PAGE);

const CLIENT_LIST = [
  ...AGENTS.map((agent) => ({
    ...agent,
    note: "Reads local workspace files and writes the HTML, PDF & PowerPoint files back to your folder.",
    tinted: false,
    external: true,
  })),
  {
    name: "claude.ai",
    href: "https://claude.ai",
    Icon: ClaudeMark,
    note: "Uses the Claude plugin. Connect directly in Claude's web & desktop connector settings with zero CLI setup.",
    tinted: true,
    external: true,
  },
  {
    name: "Claude Cowork",
    href: CLAUDE_CODE.path,
    Icon: ClaudeMark,
    note: "Uses the Claude plugin. Run multi-step document-to-deck tasks right inside your Cowork workspace.",
    tinted: true,
    external: false,
  },
  {
    name: "Custom MCP Client",
    href: MCP_SERVER.path,
    Icon: Bot,
    note: "Any internal or custom agent speaking standard Model Context Protocol works out of the box.",
    tinted: true,
    external: false,
  },
];

const PROTOCOL_HIGHLIGHTS = [
  {
    title: "Zero local dependencies",
    body: "No headless Chrome, Python packages, or LibreOffice binaries to install or keep updated on your machine.",
  },
  {
    title: "Standard MCP tool schema",
    body: "Your agent discovers the Flashslides tool automatically, prepares source.md from local files, and downloads the finished bundle.",
  },
  {
    title: "Native file handoff",
    body: "Decks land directly inside your project directory as HTML, PDF and PowerPoint files — ready to commit, email, or present.",
  },
];

export default function IntegrationsPage() {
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
              One MCP server,{" "}
              <span className="display-muted">every coding agent.</span>
            </h1>
            <p className="mt-6 max-w-[54ch] text-pretty text-[16.5px] leading-[1.65] text-[color:var(--color-text-soft)] sm:text-[18px]">
              Flashslides runs as a standard Remote MCP server and Claude
              plugin. Connect once in the agent you already work in — no browser
              tabs, no manual uploads, no copy-pasting.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="on-paper py-16 sm:py-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.1] text-[#0b1d3f]">
              Connect where your documents already live
            </h2>
            <Link
              href={MCP_SERVER.path}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1b4fcc] hover:text-[#0b1d3f]"
            >
              Read the MCP server guide
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_LIST.map(({ name, href, Icon, note, tinted, external }) => (
              <li key={name}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className={`fs-card-interactive flex h-full flex-col justify-between gap-5 p-6 ${
                    tinted
                      ? "on-mist rounded-[var(--radius-card)] border border-transparent transition-[transform,border-color,box-shadow] duration-250"
                      : "fs-card"
                  }`}
                >
                  <div>
                    <span className="flex size-10 items-center justify-center rounded-[10px] border border-[#0b1d3f]/10 bg-[#f1f5ff] text-black">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 flex items-center gap-1.5 text-[17px] font-medium text-[#0b1d3f]">
                      {name}
                      {external && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 text-[color:var(--color-muted)]"
                        />
                      )}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[color:var(--color-muted)]">
                      {note}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <Reveal>
            <div className="on-sky mt-14 grid grid-cols-1 gap-6 rounded-[var(--radius-outer)] p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10">
              <div>
                <h2 className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] text-[#0b1d3f]">
                  One URL in your MCP config
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#2a3f72]">
                  Add Flashslides as a remote MCP server once early access
                  opens, then invoke <code className="font-mono text-[#0b1d3f]">/flashslides</code>{" "}
                  from any repository.
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {PROTOCOL_HIGHLIGHTS.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-2.5 text-[14px] text-[#0b1d3f]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-black"
                      />
                      <span>
                        <strong className="font-medium">{item.title}:</strong>{" "}
                        <span className="text-[color:var(--color-muted)]">{item.body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-[var(--radius-card)] border border-[#0b1d3f]/12 bg-[#0b1d3f] text-[#e8eefb]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11.5px] text-[#9db0d6]">
                  <span>.mcp.json</span>
                  <span>Streamable HTTP · Remote MCP</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-[#e8eefb]">
                  <code>{`{
  "mcpServers": {
    "flashslides": {
      "type": "http",
      "url": "${MCP_URL}"
    }
  }
}`}</code>
                </pre>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WaitlistSection />
    </>
  );
}
