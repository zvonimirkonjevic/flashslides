import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  Italic,
  Paperclip,
  Redo2,
  Send,
  Underline,
  Undo2,
} from "lucide-react";
import { WindowDots } from "./AppWindow";
import { DrawnLines } from "./BuildStage";
import { Selection } from "./FeatureArt";
import { PresenterDemo } from "./PresenterDemo";
import { Reveal } from "../Reveal";
import { Section, SectionHeading } from "../Section";
import { SlideThumb } from "../SlideThumb";

export function FilesSection() {
  return (
    <Section
      headingId="files-heading"
      className="on-wash border-y border-[color:var(--color-rule-soft)]"
    >
      <SectionHeading
        id="files-heading"
        title="HTML, PDF or PowerPoint?"
        titleMuted="Every deck includes all three."
        align="left"
      >
        Your agent downloads all three finished files into your project folder
        as soon as the build completes.
      </SectionHeading>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        <Reveal y={20} className="min-w-0 lg:col-span-2">
          <article
            className="on-navy relative isolate overflow-clip rounded-[var(--radius-outer)] p-5 pt-7 sm:p-10"
            style={{
              background:
                "radial-gradient(70% 60% at 100% 0%, #4a70c4, transparent 75%), linear-gradient(180deg, #1c3877, #3f63b4 30%, #a9c0ec 78%)",
            }}
          >
            <div className="absolute inset-0 -z-10">
              <DrawnLines />
            </div>
            <div className="mb-7 md:mb-10 md:pr-40">
              <CardText title="Present it live">
                Open the HTML deck in your browser and press P. You see your
                notes, the next slide and a timer. Your audience sees only the
                slides.
              </CardText>
            </div>
            <PresenterDemo />
          </article>
        </Reveal>
        <WindowCard
          title="Send it to anyone"
          body="The PDF looks the same on every device and opens offline. Your speaker notes are left out."
          surface="on-mist"
        >
          <EmailArt />
        </WindowCard>
        <WindowCard
          title="Edit it in PowerPoint"
          body="Reword a headline or update a chart yourself. It costs nothing extra."
          surface="on-sky"
        >
          <PowerPointArt />
        </WindowCard>
      </div>
    </Section>
  );
}

function CardText({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h3 className="display text-[24px] leading-[1.2] text-[color:var(--color-text)] sm:text-[28px]">
        {title}
      </h3>
      <p className="mt-2 max-w-[46ch] text-pretty text-[16px] leading-[1.5] text-[color:var(--color-text-soft)]">
        {children}
      </p>
    </>
  );
}

interface WindowCardProps {
  title: string;
  body: string;
  surface: string;
  children: React.ReactNode;
}

/** What the file is good for, above the app it is used in. */
function WindowCard({ title, body, surface, children }: WindowCardProps) {
  return (
    <Reveal
      y={20}
      className={`min-w-0 overflow-clip rounded-[var(--radius-outer)] ${surface}`}
    >
      <article className="flex h-full flex-col gap-7 p-5 pt-7 sm:gap-9 sm:p-10">
        <div>
          <CardText title={title}>{body}</CardText>
        </div>
        <div
          aria-hidden="true"
          className="mt-auto flex flex-col overflow-clip rounded-xl bg-white text-[#0b1d3f] shadow-[0_0_0_1px_#0b1d3f14,0_28px_56px_-28px_rgba(11,29,63,0.6)] lg:h-[532px]"
        >
          {children}
        </div>
      </article>
    </Reveal>
  );
}

/** An email about to be sent, with the PDF attached. Mail apps show its first page. */
function EmailArt() {
  const field = "flex h-11 shrink-0 items-center gap-2.5 border-b border-[#e1e7f1] px-4 text-[14px] sm:px-5";

  return (
    <>
      <div className="flex h-12 shrink-0 items-center gap-5 border-b border-[#e1e7f1] bg-[#f3f4f7] px-4 text-[#46597f]">
        <WindowDots />
        <Paperclip className="ml-auto size-4" />
        <span className="flex h-8 items-center gap-2 rounded-full bg-[#0b1d3f] px-3.5 text-[13px] font-medium text-white">
          <Send className="size-3.5" />
          Send
        </span>
      </div>
      <p className={field}>
        <span className="text-[#586c94]">To:</span>
        {["Anna Lindberg", "Tom Meyer"].map((person) => (
          <span key={person} className="rounded-full bg-[#e3ebfb] px-2.5 py-0.5">
            {person}
          </span>
        ))}
      </p>
      <p className={field}>
        <span className="text-[#586c94]">Subject:</span>
        ES-36 deck for Thursday
      </p>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 text-[14px] leading-[1.5] sm:p-5">
        <p>Hi both, here&rsquo;s the deck for Thursday.</p>
        <div className="overflow-clip rounded-[10px] ring-1 ring-[#ccd5e4]">
          <SlideThumb
            name="heart-1"
            sizes="(min-width: 1024px) 490px, 92vw"
            className="rounded-none"
          />
          <div className="flex items-center gap-3 bg-[#f3f6fb] px-3 py-2.5">
            <span className="rounded-[4px] bg-[#d93a2b] px-1.5 py-1 text-[10px] leading-none font-bold text-white">
              PDF
            </span>
            <span className="flex-1 truncate text-[13.5px] font-medium">
              A New Regional Aircraft
            </span>
            <span className="text-[12.5px] text-[#586c94]">10 pages</span>
          </div>
        </div>
      </div>
    </>
  );
}

const RIBBON = ["Home", "Insert", "Design", "Transitions", "Animations", "Slide Show"];

/** A slide open for editing, with its chart selected. */
function PowerPointArt() {
  return (
    <>
      <div className="relative flex h-10 shrink-0 items-center gap-4 bg-[#f3f4f7] px-4 text-[#46597f]">
        <WindowDots />
        <Undo2 className="size-4" />
        <Redo2 className="size-4" />
        <span className="ml-auto truncate text-[13px] font-medium text-[#0b1d3f] sm:absolute sm:left-1/2 sm:-translate-x-1/2">
          Annual Results 2025
        </span>
      </div>
      <div className="flex h-8 shrink-0 gap-5 overflow-clip bg-[#f3f4f7] px-4 text-[12.5px] whitespace-nowrap text-[#46597f] sm:gap-6">
        {RIBBON.map((tab, i) => (
          <span
            key={tab}
            className={i === 0 ? "border-b-2 border-[#c43e1c] font-semibold text-[#0b1d3f]" : ""}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="flex h-12 shrink-0 items-center gap-3 overflow-clip border-y border-[#e1e7f1] px-4 text-[12.5px]">
        <span className="flex h-7 w-[104px] shrink-0 items-center justify-between rounded-[5px] border border-[#ccd5e4] px-2.5 sm:w-[138px]">
          Figtree
          <ChevronDown className="size-3.5" />
        </span>
        <span className="flex h-7 shrink-0 items-center gap-2 rounded-[5px] border border-[#ccd5e4] px-2.5">
          18
          <ChevronDown className="size-3.5" />
        </span>
        <span className="ml-1 flex items-center gap-3">
          <Bold className="size-4" />
          <Italic className="size-4" />
          <Underline className="size-4" />
        </span>
        <span className="flex items-center gap-1 border-l border-[#e1e7f1] pl-3 max-sm:hidden">
          <span className="grid size-7 place-items-center rounded-md bg-[#e8ebf1]">
            <AlignLeft className="size-4" />
          </span>
          <span className="grid size-7 place-items-center">
            <AlignCenter className="size-4" />
          </span>
          <span className="grid size-7 place-items-center">
            <AlignRight className="size-4" />
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 bg-[#e6e9ef] p-4 sm:px-5">
        <div className="relative">
          <SlideThumb
            name="orsted-8"
            sizes="(min-width: 1024px) 490px, 92vw"
            className="rounded-none shadow-[0_2px_8px_#0b1d3f33]"
          />
          <Selection handles className="top-[26%] left-[3.5%] h-[54%] w-[62%]" />
        </div>
        <div className="mx-auto flex w-full max-w-[400px] justify-center gap-3">
          {[7, 8, 9].map((page) => (
            <SlideThumb
              key={page}
              name={`orsted-${page}`}
              sizes="130px"
              className={`flex-1 rounded-[3px] ${
                page === 8 ? "ring-2 ring-[#c43e1c]" : "ring-1 ring-[#ccd5e4]"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
