import { AGENTS } from "./AgentIcons";
import { PromptRotator } from "./PromptRotator";
import { Reveal } from "./Reveal";
import { SourceFlow } from "./SourceFlow";

const SKILL_COMMAND = "/flashslides";

const CARD =
  "bento-card flex h-full flex-col overflow-hidden rounded-[20px] border border-[color:var(--color-rule-soft)] bg-[color:var(--color-panel)]";
const STAGE =
  "flex flex-1 items-center justify-center border-b border-[color:var(--color-rule-soft)] bg-[color:var(--color-panel-hi)] p-6 sm:p-8";
const CAPTION = "flex flex-col gap-2 px-6 py-6 sm:px-7 sm:pt-6 sm:pb-7";
const TITLE = "display text-[23px] leading-[1.15] text-[color:var(--color-text)]";
const BODY = "max-w-[56ch] text-pretty text-[14.5px] leading-[1.55] text-[color:var(--color-muted)]";

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-heading">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-24 sm:px-8 sm:pb-32">
        <Reveal className="mb-12 sm:mb-16">
          <div className="folio">
            <span className="flex items-center gap-2.5">
              <span className="slide-mark w-[13px]" aria-hidden="true" />
              <span>
                <span className="text-[color:var(--color-text)]">flashslides</span>
                <span className="mx-2 text-[color:var(--color-dim)]" aria-hidden="true">·</span>
                Features
              </span>
            </span>
            <span>
              <span className="text-[color:var(--color-text)]">02</span>
              <span className="mx-1.5 text-[color:var(--color-dim)]" aria-hidden="true">/</span>
              04
            </span>
          </div>

          <div className="mx-auto mt-16 flex max-w-[820px] flex-col items-center gap-5 text-center sm:mt-24">
            <h2
              id="features-heading"
              className="display text-balance text-[36px] leading-[1.04] text-[color:var(--color-text)] sm:text-[48px] lg:text-[60px]"
            >
              Your brand. Your numbers. Every slide.
            </h2>
            <p className="max-w-[52ch] text-pretty text-[16px] leading-[1.6] text-[color:var(--color-text-soft)] sm:text-[17.5px]">
              Every slide of your presentation follows one brand look, in any
              language. Each is checked for readable contrast and text that
              fits, then delivered as interactive HTML with presenter mode,
              plus PDF and PPTX.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Many files, one source */}
          <Reveal className="lg:col-span-2">
            <article className={CARD}>
              <div className={`${STAGE} sm:py-12`}>
                <SourceFlow />
              </div>
              <div className={CAPTION}>
                <h3 className={TITLE}>Many files. One source.</h3>
                <p className={BODY}>
                  Hand over PDFs, Word files, spreadsheets or notes. Your agent
                  combines them into one markdown file, and Flashslides builds
                  the whole deck from it, so every chart number comes from what
                  you sent.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Prompt to deck */}
          <Reveal>
            <article className={CARD}>
              <div className={STAGE}>
                <PromptRotator />
              </div>
              <div className={CAPTION}>
                <h3 className={TITLE}>Prompt to presentation.</h3>
                <p className={BODY}>
                  Type{" "}
                  <code className="font-mono text-[0.93em] text-[color:var(--color-text)]">
                    {SKILL_COMMAND}
                  </code>{" "}
                  and say what you need. Your agent asks for anything missing
                  (slide count, language, brand), uploads your document and sends
                  you the checkout link. Your deck arrives 10–30 minutes after you
                  pay.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Bring your own agent */}
          <Reveal delay={80}>
            <article className={CARD}>
              <div className={`${STAGE} px-4 sm:px-6`}>
                <ul className="flex w-full flex-wrap justify-center gap-x-1 gap-y-2">
                  {AGENTS.map(({ name, href, Icon }) => (
                    <li
                      key={name}
                      className="flex w-1/3 justify-center sm:w-1/4 xl:w-[calc((100%-24px)/7)]"
                    >
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/agent pressable flex w-full flex-col items-center gap-2.5 rounded-xl px-1.5 py-3 text-[color:var(--color-muted)] hover:bg-[color:var(--color-panel)] hover:text-[color:var(--color-text)] hover:shadow-[var(--shadow-edge)]"
                      >
                        <span className="flex h-7 items-center text-[color:var(--color-text)] transition-colors group-hover/agent:text-[color:var(--color-accent)]">
                          <Icon className="size-6" />
                        </span>
                        <span className="whitespace-nowrap text-[11.5px] font-medium tracking-[-0.01em] xl:text-[11px]">
                          {name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={CAPTION}>
                <h3 className={TITLE}>Bring your own agent.</h3>
                <p className={BODY}>
                  Flashslides is an MCP server, so it works with any agent that
                  can run shell commands: Claude Code, Codex, Cursor, Gemini CLI,
                  OpenCode, Windsurf, Zed and more. In claude.ai and Claude
                  Cowork, add the Flashslides plugin.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
