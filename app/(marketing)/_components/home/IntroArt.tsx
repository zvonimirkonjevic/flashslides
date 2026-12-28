import Image from "next/image";
import { ArrowUp, Check, Folder } from "lucide-react";
import { ClaudeMark, CodexMark, CursorMark } from "../AgentIcons";
import { FLOAT, Slide, Stage } from "./FeatureArt";
import { FileGlyph } from "./FileGlyph";

/** Each input file and the section it becomes in source.md. */
const MERGED = [
  { type: "PDF", section: "Vehicle" },
  { type: "DOCX", section: "Flights" },
  { type: "CSV", section: "Milestones" },
] as const;

/** Stretches to the scene's width while the stroke keeps its weight. */
function Lines({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      fill="none"
      stroke="#0b1d3f"
      strokeWidth="1.25"
      className={`block w-full ${className}`}
    >
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Holds an illustration to the card's width, up to its natural size. */
function Scene({ children }: { children: React.ReactNode }) {
  return (
    <Stage>
      <div className="absolute top-6 right-5 left-5 max-w-[314px]">{children}</div>
    </Stage>
  );
}

export function MergeArt() {
  return (
    <Scene>
      <ul className="grid grid-cols-3 gap-2 text-[12.5px]">
        {MERGED.map(({ type }) => (
          <li
            key={type}
            className={`flex h-10 items-center justify-center gap-2 rounded-lg ${FLOAT}`}
          >
            <FileGlyph type={type} />
            {type}
          </li>
        ))}
      </ul>
      <Lines
        d="M48 0C48 16 150 8 150 24M150 0V24M252 0C252 16 150 8 150 24"
        className="h-6"
      />
      <p className="mx-auto flex h-8 w-fit items-center gap-2 rounded-full bg-[#0b1d3f] px-3.5 text-[13px] font-medium text-white">
        <ClaudeMark className="size-3.5" />
        <CodexMark className="size-3.5" />
        <CursorMark className="size-3.5" />
        Your agent
      </p>
      <svg
        viewBox="0 0 12 22"
        fill="none"
        stroke="#0b1d3f"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto block h-[22px] w-3"
      >
        <path d="M6 0V18M1.5 13.5L6 18l4.5-4.5" />
      </svg>
      <div className={`overflow-clip rounded-lg text-[13px] ${FLOAT}`}>
        <p className="border-b border-[#e6ebf5] px-3.5 py-1.5 font-medium">
          source.md
        </p>
        <ul className="px-3.5 py-1.5">
          {MERGED.map(({ type, section }) => (
            <li key={type} className="flex h-6 items-center">
              <span className="mr-1.5 text-[#2a6af2]">#</span>
              {section}
              <span className="ml-auto text-[12px] text-[#586c94]">from {type}</span>
            </li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}

export function PromptArt() {
  return (
    <Scene>
      <div className={`rounded-xl p-4 text-[14.5px] leading-[1.5] ${FLOAT}`}>
        <p>
          <span className="font-medium text-[#2a6af2]">/flashslides</span> Make a
          10-slide deck, styled like isaraerospace.com
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-md bg-[#e8eefb] px-2.5 py-1.5 text-[12.5px]">
            <FileGlyph type="PDF" />
            Vehicle.pdf
          </span>
          <span className="grid size-8 place-items-center rounded-full bg-[#0b1d3f] text-white">
            <ArrowUp className="size-4" />
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[13.5px]">
        <p className={`rounded-2xl rounded-bl-[5px] px-3.5 py-2 ${FLOAT}`}>
          Which language?
        </p>
        <p className="rounded-2xl rounded-br-[5px] bg-[#cfddf8] px-3.5 py-2 text-[#0b1d3f]">
          English
        </p>
      </div>
      <div
        className={`mt-3 flex items-center gap-3 rounded-xl p-2 text-[13.5px] font-medium ${FLOAT}`}
      >
        <span className="relative aspect-video h-11 overflow-clip rounded-[5px]">
          <Image src="/features/spectrum-1.webp" alt="" fill sizes="80px" />
        </span>
        Deck ready
        <Check className="mr-1.5 ml-auto size-4 shrink-0 text-black" />
      </div>
    </Scene>
  );
}

const DELIVERED = [
  { type: "HTML", use: "Present" },
  { type: "PDF", use: "Share" },
  { type: "PowerPoint", use: "Edit" },
];

export function FolderArt() {
  return (
    <Scene>
      {/* The folder's back and tab, the slides standing in it, then its front. */}
      <div className="relative h-[128px]">
        <div className="absolute top-[44px] left-0 h-8 w-[34%] rounded-t-lg bg-[#9fb9ec]" />
        <div className="absolute inset-x-0 top-[58px] -bottom-6 rounded-t-lg bg-[#9fb9ec]" />
        <Slide
          name="spectrum-3"
          sizes="180px"
          className="absolute bottom-0 left-[3%] w-[54%] -rotate-6"
        />
        <Slide
          name="spectrum-5"
          sizes="180px"
          className="absolute right-[3%] bottom-0 w-[54%] rotate-6"
        />
        <Slide
          name="spectrum-7"
          sizes="226px"
          className="absolute -bottom-3 left-[14%] w-[72%]"
        />
      </div>
      <div className={`relative overflow-clip rounded-lg text-[13px] ${FLOAT}`}>
        <p className="flex items-center gap-2 border-b border-[#e6ebf5] px-3.5 py-1.5 font-medium">
          <Folder className="size-3.5 text-black" />
          your-project
        </p>
        <ul className="px-3.5 py-1.5">
          {DELIVERED.map(({ type, use }) => (
            <li key={type} className="flex h-6 items-center">
              {type}
              <span className="ml-auto text-[12px] text-[#586c94]">{use}</span>
            </li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}
