"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { AGENT_PROMPT, MCP_URL } from "../../../_lib/site";
import { MM_QUERIES } from "../../_lib/gsap";
import { useCopy } from "../../_lib/useCopy";
import { AGENTS, ClaudeMark } from "../AgentIcons";
import { GRAIN } from "./BuildStage";
import { FLOAT } from "./FeatureArt";
import { LogoTile } from "../Logo";
import { Reveal } from "../Reveal";
import { Section, SectionHeading } from "../Section";

interface Setup {
  /** Where the code goes: a terminal, or the agent's own settings file. */
  place: string;
  hint: string;
  code: string;
}

const inTerminal = (code: string): Setup => ({
  place: "Terminal",
  hint: "Run this command once. Flashslides is there in every project after that.",
  code,
});

const inFile = (place: string, hint: string, key: string, urlField: string): Setup => ({
  place,
  hint,
  code: `{
  "${key}": {
    "flashslides": { "${urlField}": "${MCP_URL}" }
  }
}`,
});

/** How each of AGENTS connects, under the same name. */
const SETUPS: Record<string, Setup> = {
  "Claude Code": inTerminal(
    `claude mcp add --scope user --transport http flashslides ${MCP_URL}`,
  ),
  Codex: inTerminal(`codex mcp add flashslides --url ${MCP_URL}`),
  Cursor: inFile(
    "~/.cursor/mcp.json",
    "Add this to Cursor’s MCP file. Flashslides is there in every project after that.",
    "mcpServers",
    "url",
  ),
  "Gemini CLI": inTerminal(
    `gemini mcp add --scope user --transport http flashslides ${MCP_URL}`,
  ),
  OpenCode: inTerminal(`opencode mcp add flashslides --global --url ${MCP_URL}`),
  Windsurf: inFile(
    "mcp_config.json",
    "Add this to Windsurf’s MCP file. Flashslides is there in every project after that.",
    "mcpServers",
    "serverUrl",
  ),
  Zed: inFile(
    "settings.json",
    "Add this to your Zed settings. Flashslides is there in every project after that.",
    "context_servers",
    "url",
  ),
};

const CARD = "flex min-w-0 flex-col overflow-clip rounded-[14px]";
const TITLE =
  "display text-balance text-[22px] leading-[1.2] text-[color:var(--color-text)] sm:text-[24px]";
const BODY =
  "mt-1.5 text-pretty text-[16px] leading-[1.5] text-[color:var(--color-text-soft)]";

export function AgentsSection() {
  return (
    <Section id="agents" headingId="agents-heading" className="on-paper">
      <SectionHeading
        id="agents-heading"
        title="Bring your own agent."
        titleMuted="Connect it once."
        align="left"
      >
        Flashslides works inside any agent that can run shell commands, so
        there is no new app to learn.
      </SectionHeading>

      <Reveal y={20}>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[7fr_5fr] lg:gap-5">
          <SetupCard />
          <div className="grid gap-4 sm:max-lg:grid-cols-2 lg:grid-rows-[1fr_auto] lg:gap-5">
            <PromptCard />
            <PluginCard />
          </div>
        </div>

        <p className="mt-6 text-[15px] text-[color:var(--color-muted)]">
          The server goes live at release.{" "}
          <a
            href="#waitlist"
            className="fs-link-editorial font-medium text-[color:var(--color-text)]"
          >
            Join the waitlist
          </a>{" "}
          to know when.
        </p>
      </Reveal>
    </Section>
  );
}

/** How long each agent's setup stays up before the next one, in milliseconds. */
const TURN = 3200;

/**
 * One window, set up for each agent in turn. It rotates on its own, waits while
 * pointed at or focused, and stops for good on a click.
 */
function SetupCard() {
  const [active, setActive] = useState(0);
  const [copied, copy] = useCopy();
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [chosen, setChosen] = useState(false);
  const { name: activeName, Icon: ActiveIcon } = AGENTS[active];
  const { place, code } = SETUPS[activeName];
  const rotating = inView && !held && !chosen;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!rotating || window.matchMedia(MM_QUERIES.reduceMotion).matches) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActive((i) => (i + 1) % AGENTS.length);
      }
    }, TURN);
    return () => window.clearInterval(id);
  }, [rotating]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onClick={() => setChosen(true)}
      className={`on-navy relative isolate ${CARD}`}
      style={{
        background:
          "radial-gradient(80% 75% at 100% 100%, #a9c0ec, transparent 72%), linear-gradient(155deg, #0b1d3f 38%, #274a94 78%, #4a70c4)",
      }}
    >
      <Lines />
      <div className="px-6 pt-7 sm:px-8">
        <h3 className={TITLE}>One step to set up</h3>
        {/* All hints share one cell, so the longest sets the height and nothing below moves. */}
        <div className={`grid max-w-[46ch] ${BODY}`}>
          {AGENTS.map(({ name }, i) => (
            <p
              key={name}
              className={`[grid-area:1/1] ${i === active ? "swap-in" : "invisible"}`}
            >
              {SETUPS[name].hint}
            </p>
          ))}
        </div>

        <div
          role="group"
          aria-label="Choose your agent"
          className="mt-5 flex w-fit rounded-full bg-white/10 p-1"
        >
          {AGENTS.map(({ name, Icon }, i) => {
            const isActive = i === active;
            return (
              <button
                key={name}
                type="button"
                aria-label={name}
                aria-pressed={isActive}
                onClick={() => setActive(i)}
                className={`flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-full px-2.5 transition-colors duration-300 sm:h-11 sm:min-w-11 sm:px-3 ${
                  isActive ? "bg-white text-[#0b1d3f]" : "text-white/75 hover:text-white"
                }`}
              >
                <Icon className="size-5 shrink-0" />
                <span
                  className={`hidden transition-[grid-template-columns] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:grid ${
                    isActive ? "grid-cols-[1fr]" : "grid-cols-[0fr]"
                  }`}
                >
                  <span className="overflow-hidden">
                    <span className="block pr-1 pl-2 text-[15px] font-medium whitespace-nowrap">
                      {name}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto px-4 pt-6 pb-4 sm:px-8 sm:pb-8">
        <div className={`overflow-clip rounded-xl ${FLOAT}`}>
          <div className="flex h-12 items-center gap-2.5 border-b border-[#e6ebf5] pr-1.5 pl-4 text-[14px] sm:pl-5">
            <ActiveIcon className="size-4 text-black" />
            <span className="font-medium">{activeName}</span>
            <span className="truncate text-[#586c94]">{place}</span>
            <button
              type="button"
              onClick={() => copy(code)}
              className="pressable ml-auto inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 font-medium transition-colors hover:bg-[#e8eefb]"
            >
              {copied ? (
                <Check aria-hidden="true" className="size-4 text-black" />
              ) : (
                <Copy aria-hidden="true" className="size-4 text-black" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="grid items-center px-4 py-4 font-mono text-[12.5px] leading-[1.7] sm:px-5 sm:text-[14px]">
            {AGENTS.map(({ name }, i) => (
              <div
                key={name}
                className={`flex min-w-0 gap-3 [grid-area:1/1] ${
                  i === active ? "type-in" : "invisible"
                }`}
              >
                {SETUPS[name].place === "Terminal" && (
                  <span aria-hidden="true" className="text-[#2a6af2] select-none">
                    $
                  </span>
                )}
                <code className="min-w-0 break-words whitespace-pre-wrap">
                  {SETUPS[name].code}
                </code>
              </div>
            ))}
          </div>
        </div>
      </div>

      <span role="status" className="sr-only">
        {copied && "Copied to clipboard"}
      </span>
    </div>
  );
}

/** Flat runs that rise in soft curves from one line to the next, repeating down the card. */
function Lines() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <svg fill="none" stroke="#fff" strokeOpacity="0.22" className="size-full">
        {[140, 380, 620].map((y) => (
          <path
            key={y}
            d={`M-10 ${y}H180C270 ${y} 330 ${y - 120} 420 ${y - 120}S570 ${y - 240} 660 ${y - 240}H1400M-130 ${y}C-40 ${y} 20 ${y - 120} 110 ${y - 120}H1400`}
          />
        ))}
      </svg>
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

/** For any agent, listed or not: a prompt that has it connect itself. */
function PromptCard() {
  const [copied, copy] = useCopy();

  return (
    <div className={`on-sky ${CARD}`}>
      <div className="px-6 pt-7 sm:px-8">
        <h3 className={TITLE}>Or let your agent do it</h3>
        <p className={BODY}>Paste this prompt and it connects itself.</p>
      </div>
      <div className="mt-auto px-4 pt-5 pb-4 sm:px-8 sm:pb-6">
        <div className={`flex flex-col gap-3 rounded-xl p-4 ${FLOAT}`}>
          <p className="line-clamp-2 text-[15px] leading-[1.55]">{AGENT_PROMPT}</p>
          <button
            type="button"
            onClick={() => copy(AGENT_PROMPT)}
            className="pressable inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0b1d3f] text-[15px] font-medium text-white transition-colors hover:bg-[#1d3566]"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            {copied ? "Copied" : "Copy prompt"}
          </button>
        </div>
      </div>
      <span role="status" className="sr-only">
        {copied && "Prompt copied to clipboard"}
      </span>
    </div>
  );
}

function PluginCard() {
  return (
    <div className={`on-mist ${CARD}`}>
      <div className="px-6 pt-7 sm:px-8">
        <h3 className={TITLE}>No terminal? Use the plugin</h3>
        <p className={BODY}>
          In claude.ai and Claude Cowork, install Flashslides as a plugin.
        </p>
      </div>
      <div
        aria-hidden="true"
        className="mt-auto px-4 pt-5 pb-4 sm:px-8 sm:pb-6"
      >
        <div className={`flex items-center gap-3.5 rounded-xl p-3.5 ${FLOAT}`}>
          <LogoTile className="size-11 shrink-0" />
          <span className="min-w-0 flex-1 leading-[1.35]">
            <span className="block text-[16px] font-medium">Flashslides</span>
            <span className="flex items-center gap-1.5 text-[14px] text-[#586c94]">
              <ClaudeMark className="size-3.5 text-black" />
              Plugin for Claude
            </span>
          </span>
          <span className="relative h-6 w-11 shrink-0 rounded-full bg-[#2a6af2]">
            <span className="absolute top-0.5 right-0.5 size-5 rounded-full bg-white" />
          </span>
        </div>
      </div>
    </div>
  );
}
