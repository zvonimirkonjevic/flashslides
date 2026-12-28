import Image from "next/image";
import { ArrowUp, Check, CreditCard, FileText } from "lucide-react";
import { AgentInlineStrip, ClaudeMark } from "../AgentIcons";
import { LogoMark } from "../Logo";

/*
 * Each step has two states inside the same white shape: a pill, then the panel it
 * grows into. StepCarousel animates the parts through their data attributes.
 */

const PILL =
  "absolute top-1/2 left-1/2 h-[60px] w-[min(460px,calc(100cqw-40px))] -translate-x-1/2 -translate-y-1/2 text-[15px] text-black sm:text-[17px]";
const FACE = "absolute inset-0 flex items-center gap-3 pr-2.5 pl-5 sm:pl-6";
const PANEL =
  "invisible absolute top-1/2 left-1/2 w-[min(500px,calc(100cqw-40px))] -translate-x-1/2 -translate-y-1/2 p-5 opacity-0 sm:p-7";

interface PromptPillProps {
  step: number;
  text: string;
}

function PromptPill({ step, text }: PromptPillProps) {
  return (
    <div data-pill={step} className={`${PILL} ${step > 0 ? "invisible opacity-0" : ""}`}>
      <div className={FACE}>
        <ClaudeMark className="size-5 shrink-0" />
        <span className="flex-1 overflow-hidden whitespace-nowrap">
          <span data-typed={text}>{text}</span>
          <span className="cursor-blink ml-px inline-block h-[1.15em] w-[1.5px] translate-y-[0.22em] bg-black" />
        </span>
        <span
          data-press
          className="grid size-10 shrink-0 place-items-center rounded-full bg-black text-white"
        >
          <ArrowUp className="size-4.5" />
        </span>
      </div>
    </div>
  );
}

const TOOLS = [
  "create_upload",
  "create_deck",
  "get_status",
  "create_download",
  "edit_deck",
];

function ServerScene() {
  return (
    <>
      <PromptPill step={0} text="Add the Flashslides server" />
      <div data-panel={0} className={PANEL}>
        <div data-item className="flex items-center gap-3.5">
          <LogoMark className="h-7 w-auto" />
          <span className="flex-1">
            <span className="block text-[17px] font-medium">flashslides</span>
            <span className="block text-[13px] text-[color:var(--color-muted)]">
              Remote MCP server
            </span>
          </span>
          <span className="relative h-6 w-11 overflow-clip rounded-full bg-[color:var(--color-rule)]">
            <span data-toggle-on className="absolute inset-0 rounded-full bg-[#2a6af2]" />
            <span
              data-toggle-knob
              className="absolute top-0.5 left-[22px] size-5 rounded-full bg-white"
            />
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[color:var(--color-rule-soft)] pt-5">
          {TOOLS.map((tool) => (
            <span
              key={tool}
              data-item
              className="rounded-md bg-[color:var(--color-wash)] px-2.5 py-1 font-mono text-[12px] text-[color:var(--color-text-soft)]"
            >
              {tool}
            </span>
          ))}
        </div>
        <div data-item className="mt-5 border-t border-[color:var(--color-rule-soft)] pt-5">
          <AgentInlineStrip />
        </div>
      </div>
    </>
  );
}

const ANSWERS = [
  ["How many slides?", "10"],
  ["Which language?", "English"],
  ["Which brand?", "polestar.com"],
];

function QuestionsScene() {
  return (
    <>
      <PromptPill step={1} text="A deck from Polestar-4.pdf" />
      <div data-panel={1} className={PANEL}>
        <p data-item className="flex items-center gap-3 pb-5 text-[17px] font-medium">
          <FileText className="size-5 shrink-0 text-black" />
          Polestar-4.pdf
        </p>
        <dl className="border-t border-[color:var(--color-rule-soft)]">
          {ANSWERS.map(([question, answer]) => (
            <div
              key={question}
              className="flex h-[54px] items-center justify-between border-b border-[color:var(--color-rule-soft)] text-[15px]"
            >
              <dt data-item className="text-[color:var(--color-muted)]">
                {question}
              </dt>
              <dd
                data-item
                className="rounded-full bg-[color:var(--color-wash)] px-3.5 py-1 font-medium"
              >
                {answer}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center gap-3 pt-5">
          <FileText data-item className="size-5 shrink-0 text-black" />
          <p data-item className="flex-1">
            <span className="block text-[17px] leading-[1.3] font-medium">source.md</span>
            <span className="block text-[13px] text-[color:var(--color-muted)]">
              Written by your agent
            </span>
          </p>
          <p data-item className="flex items-center gap-1.5 text-[14px]">
            <Check className="size-4 text-black" />
            <span>
              Sent<span className="max-sm:hidden"> to Flashslides</span>
            </span>
          </p>
        </div>
      </div>
    </>
  );
}

/** Slides from one real 10-slide deck, as Flashslides built them. */
const MORE_SLIDES = ["polestar-2", "polestar-3", "polestar-6"];

function DeckScene() {
  return (
    <>
      <div data-pill={2} className={`${PILL} invisible opacity-0`}>
        <div data-face="pay" className={FACE}>
          <CreditCard className="size-5 shrink-0" />
          <span className="flex-1 whitespace-nowrap">Charged once built</span>
          <span
            data-press
            className="grid h-10 shrink-0 place-items-center rounded-full bg-black px-5 text-[15px] font-medium text-white"
          >
            Pay
          </span>
        </div>
        <div data-face="build" className={`${FACE} invisible opacity-0`}>
          <LogoMark className="h-5 w-auto shrink-0" />
          <span className="whitespace-nowrap">Building your deck</span>
          <span className="mr-3 ml-1 h-1 flex-1 overflow-clip rounded-full bg-[color:var(--color-rule-soft)]">
            <span data-progress className="block h-full origin-left rounded-full bg-black" />
          </span>
        </div>
      </div>
      <div data-panel={2} className={PANEL}>
        {/* Eager: a lazy image in this hidden panel can still be loading when it opens. */}
        <div data-item className="relative aspect-video overflow-clip rounded-lg">
          <Image src="/features/polestar-10.webp" alt="" fill sizes="450px" loading="eager" />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {MORE_SLIDES.map((name) => (
            <div
              key={name}
              data-item
              className="relative aspect-video overflow-clip rounded-[5px] ring-1 ring-black/10"
            >
              <Image
                src={`/features/${name}.webp`}
                alt=""
                fill
                sizes="145px"
                loading="eager"
              />
            </div>
          ))}
        </div>
        <ul className="grid grid-cols-3 gap-2 pt-4 text-[13px] sm:pt-5 sm:text-[14.5px]">
          {["HTML", "PDF", "PowerPoint"].map((type) => (
            <li key={type} data-item className="flex items-center justify-center gap-1.5">
              <Check className="size-3.5 shrink-0 text-black sm:size-4" />
              {type}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function StepScenes() {
  return (
    <>
      <div
        data-shape
        className="on-paper absolute top-1/2 left-1/2 h-[60px] w-[min(460px,calc(100cqw-40px))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[30px] bg-white text-[color:var(--color-text)] shadow-[0_24px_60px_-24px_rgba(4,9,20,0.8)]"
      >
        <ServerScene />
        <QuestionsScene />
        <DeckScene />
      </div>
      <svg
        data-pointer
        viewBox="0 0 24 24"
        className="invisible absolute top-0 left-0 size-6 opacity-0"
      >
        <path
          d="M4 2.5l15.5 9.2-6.9 1.6-3.7 6.2z"
          fill="#000"
          stroke="#fff"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}
