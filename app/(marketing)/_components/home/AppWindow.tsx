interface AppWindowProps {
  title: string;
  children: React.ReactNode;
}

/** Close, minimise and zoom, in grey. */
export function WindowDots({ className = "" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 gap-1.5 ${className}`}>
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="size-2.5 rounded-full bg-[#b9c4d8]" />
      ))}
    </span>
  );
}

/** A plain app window around a real screen. */
export function AppWindow({ title, children }: AppWindowProps) {
  return (
    <div className="overflow-clip rounded-xl bg-white shadow-[0_24px_48px_-28px_rgba(11,29,63,0.55)]">
      <div className="relative flex h-9 items-center justify-center text-[13px] text-[#46597f]">
        <WindowDots className="absolute left-3.5" />
        {title}
      </div>
      {children}
    </div>
  );
}
