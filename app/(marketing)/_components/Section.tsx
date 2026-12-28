import { Reveal } from "./Reveal";

interface SectionProps {
  id?: string;
  headingId: string;
  className?: string;
  compact?: boolean;
  children: React.ReactNode;
}

export function Section({
  id,
  headingId,
  className = "",
  compact = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      style={{
        paddingInline: "var(--gutter-x)",
        paddingBlock: compact ? "var(--space-section-sm)" : "var(--space-section)",
      }}
      className={`overflow-x-clip ${className}`}
    >
      <div className="mx-auto w-full max-w-[var(--container-main)]">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  id: string;
  title: string;
  /** Optional Ramp-inspired muted continuation clause in single-weight Literata 400. */
  titleMuted?: string;
  align?: "center" | "left";
  children?: React.ReactNode;
}

export function SectionHeading({
  id,
  title,
  titleMuted,
  align = "center",
  children,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`mb-10 flex max-w-[780px] flex-col gap-3 sm:mb-12 lg:mb-16 ${
        align === "center" ? "mx-auto items-center text-center" : ""
      }`}
    >
      <h2
        id={id}
        className="display max-w-[16.5em] text-balance text-[clamp(2.05rem,4vw,3.35rem)] leading-[1.07] text-[color:var(--color-heading)]"
      >
        {title}
        {titleMuted && (
          <>
            {" "}
            <span className="display-muted">{titleMuted}</span>
          </>
        )}
      </h2>
      {children && (
        <p className="mt-1.5 max-w-[600px] text-pretty text-[16px] leading-[1.6] text-[color:var(--color-text-soft)] sm:text-[18px]">
          {children}
        </p>
      )}
    </Reveal>
  );
}
