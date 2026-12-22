const FILES = [
  { name: "Q3-strategy.pdf", detail: "M6 11.5h8v4H6zM6 19h8" },
  { name: "Interviews.docx", detail: "M6 11.5h8M6 15h8M6 18.5h5" },
  { name: "Revenue.csv", detail: "M6 11h8v8H6zM6 15h8M10 11v8" },
  { name: "Notes.txt", detail: "M6 11.5h1M9 11.5h5M6 15h1M9 15h5M6 18.5h1M9 18.5h3" },
];

const MARKDOWN = [
  { mark: "#", text: "Q3 strategy" },
  { bars: ["88%"] },
  { mark: "##", text: "Interviews" },
  { mark: "-", bars: ["72%"] },
  { mark: "##", text: "Revenue" },
  { mark: "|", bars: ["30%", "22%"] },
  { mark: "##", text: "Notes" },
  { mark: "-", bars: ["54%"] },
];

const PANEL =
  "rounded-xl bg-[color:var(--color-panel)] shadow-[var(--shadow-window)]";

function FileGlyph({ detail }: { detail: string }) {
  return (
    <svg
      viewBox="0 0 20 24"
      fill="none"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[22px] w-auto shrink-0"
    >
      <path d="M3 1.75h9l5 5v15.5H3zM12 1.75v5h5" className="stroke-[color:var(--color-muted)]" />
      <path d={detail} className="stroke-[color:var(--color-accent)]" />
    </svg>
  );
}

interface ConnectorPaths {
  down: string;
  right: string;
}

/** Runs downwards when the flow is stacked, rightwards from `md`. */
function ConnectorLines({ down, right }: ConnectorPaths) {
  const line = {
    fill: "none",
    preserveAspectRatio: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
  } as const;

  return (
    <>
      <svg viewBox="0 0 100 44" {...line} className="size-full md:hidden">
        <path d={down} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="0 0 100 212" {...line} className="hidden size-full md:block">
        <path d={right} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg
        viewBox="0 0 7 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute bottom-0 left-1/2 h-3 w-[7px] -translate-x-1/2 translate-y-[2.5px] rotate-90 md:top-1/2 md:right-0 md:bottom-auto md:left-auto md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
      >
        <path d="M1 1l5 5-5 5" />
      </svg>
    </>
  );
}

function Connector({ delay, ...paths }: ConnectorPaths & { delay: number }) {
  return (
    <div className="relative h-11 w-full text-[color:var(--color-dim)] md:h-[212px]">
      <ConnectorLines {...paths} />
      <div
        className="flow-light absolute inset-0 text-[color:var(--color-accent)]"
        style={{ animationDelay: `${delay}ms` }}
      >
        <ConnectorLines {...paths} />
      </div>
    </div>
  );
}

export function SourceFlow() {
  return (
    <div
      aria-hidden="true"
      className="grid w-full max-w-[340px] grid-cols-1 items-center gap-y-3 font-mono text-[11.5px] text-[color:var(--color-text)] md:max-w-[1000px] md:grid-cols-[172px_1fr_180px_1fr_190px] md:gap-x-2.5 md:gap-y-0 lg:grid-cols-[196px_1fr_232px_1fr_288px]"
    >
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-1">
        {FILES.map(({ name, detail }) => (
          <li
            key={name}
            className={`${PANEL} flex flex-col items-center gap-2 px-2 py-3 md:h-11 md:flex-row md:gap-2.5 md:px-3.5 md:py-0`}
          >
            <FileGlyph detail={detail} />
            <span className="whitespace-nowrap">{name}</span>
          </li>
        ))}
      </ul>

      <Connector
        delay={600}
        down="M25 0C25 24 50 12 50 32V44M75 0C75 24 50 12 50 32V44"
        right="M0 22C48 22 38 106 80 106H100M0 78C48 78 38 106 80 106M0 134C48 134 38 106 80 106M0 190C48 190 38 106 80 106"
      />

      <div className={`${PANEL} overflow-hidden`}>
        <div className="border-b border-[color:var(--color-rule-soft)] px-4 py-2.5 font-medium">
          source.md
        </div>
        <div className="flex flex-col gap-1 px-4 py-3.5">
          {MARKDOWN.map(({ mark, text, bars }, i) => (
            <div key={i} className="flex h-[18px] items-center gap-2">
              {mark && <span className="text-[color:var(--color-accent-soft)]">{mark}</span>}
              {text}
              {bars?.map((width) => (
                <span
                  key={width}
                  className="h-1 rounded-full bg-[color:var(--color-rule)]"
                  style={{ width }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <Connector delay={1900} down="M50 0V44" right="M0 106H100" />

      <div className="relative mt-4 md:mt-0">
        <div className="relative">
          <div className={`${PANEL} absolute inset-x-6 -top-4 bottom-4 opacity-60`} />
          <div className={`${PANEL} absolute inset-x-3 -top-2 bottom-2`} />
          <div className="relative flex aspect-video flex-col justify-between rounded-xl bg-linear-to-b from-[var(--brand)] to-[var(--brand-lo)] p-4 text-white shadow-[var(--shadow-window)] lg:p-5">
            <span className="h-[9px] w-4 rounded-[2px] bg-white" />
            <div className="flex items-end justify-between gap-3">
              <span className="display text-[24px] leading-none lg:text-[32px]">Q3 strategy</span>
              <span className="text-[10px]">1/12</span>
            </div>
          </div>
        </div>
        <div className="mt-3 text-center text-[10.5px] font-medium uppercase tracking-[0.14em] text-[color:var(--color-muted)] md:absolute md:inset-x-0 md:top-full">
          HTML · PDF · PPTX
        </div>
      </div>
    </div>
  );
}
