interface FeatureCardProps {
  title: string;
  body: string;
  Art: React.ComponentType;
  /** Surface and minimum height; the illustration fills what the text leaves. */
  className: string;
}

export function FeatureCard({ title, body, Art, className }: FeatureCardProps) {
  return (
    <article
      className={`flex min-w-0 flex-col overflow-clip rounded-[14px] ${className}`}
    >
      <div className="flex flex-col gap-1.5 px-6 pt-7 pb-7 sm:px-10 sm:pt-9 sm:pb-8">
        <h3 className="display text-balance text-[22px] leading-[1.2] text-[color:var(--color-text)] sm:text-[24px]">
          {title}
        </h3>
        <p className="text-pretty text-[16px] leading-[1.5] text-[color:var(--color-text-soft)]">
          {body}
        </p>
      </div>
      <div aria-hidden="true" className="relative grid flex-1 grid-cols-1">
        <Art />
      </div>
    </article>
  );
}
