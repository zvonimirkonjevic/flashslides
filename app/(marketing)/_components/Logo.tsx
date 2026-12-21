export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-[14px] font-medium">
      <span className="tile flex size-6 shrink-0 items-center justify-center rounded-[7px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/flashslides.svg"
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          className="h-4 w-4"
        />
      </span>
      <span className="tracking-[-0.01em] text-[color:var(--color-text)]">
        flashslides
      </span>
    </span>
  );
}
