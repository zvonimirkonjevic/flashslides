"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type ThemeMode = "auto" | "light" | "dark";

const STORAGE_KEY = "fs-theme";
const MODES: ThemeMode[] = ["auto", "light", "dark"];
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "auto") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "auto";
}

function getServerSnapshot(): ThemeMode {
  return "auto";
}

function AutoIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18" />
      <path d="M12 3a9 9 0 0 1 0 18" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LightIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m4.93 19.07 1.41-1.41" />
      <path d="m17.66 6.34 1.41-1.41" />
    </svg>
  );
}

function DarkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

const OPTIONS: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
  { id: "auto", label: "Auto", icon: <AutoIcon /> },
  { id: "light", label: "Light", icon: <LightIcon /> },
  { id: "dark", label: "Dark", icon: <DarkIcon /> },
];

export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [hasInteracted, setHasInteracted] = useState(false);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (nextMode: ThemeMode) => {
      const isDark =
        nextMode === "dark" || (nextMode === "auto" && mq.matches);
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    };
    apply(mode);

    const onChange = () => {
      if (mode === "auto") apply("auto");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode]);

  const selectMode = (next: ThemeMode) => {
    setHasInteracted(true);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    emitChange();
  };

  const activeIndex = Math.max(0, MODES.indexOf(mode));

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (activeIndex + 1) % MODES.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (activeIndex - 1 + MODES.length) % MODES.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = MODES.length - 1;
    }

    if (nextIndex !== -1) {
      e.preventDefault();
      selectMode(MODES[nextIndex]);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      onKeyDown={onKeyDown}
      className="relative inline-flex h-8 items-center gap-0.5 rounded-full bg-[color:var(--color-panel-hi)] p-0.5 dark:bg-[color:var(--color-panel)] dark:ring-1 dark:ring-inset dark:ring-[color:var(--color-rule-soft)]"
    >
      <span
        aria-hidden="true"
        className={`theme-pill pointer-events-none absolute left-0.5 top-0.5 h-7 w-7 rounded-full bg-[color:var(--color-panel)] shadow-[var(--shadow-edge)] dark:bg-[#1c2b4f] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_2px_rgba(0,0,0,0.45)] ${
          hasInteracted
            ? "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            : ""
        }`}
        style={{
          transform: `translateX(calc(${activeIndex * 100}% + ${activeIndex * 2}px))`,
        }}
      />
      {OPTIONS.map((opt, idx) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={opt.label}
            title={opt.label}
            tabIndex={active ? 0 : -1}
            onClick={() => selectMode(opt.id)}
            className={`pressable relative z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full ${
              active
                ? "text-[color:var(--color-text)]"
                : "text-[color:var(--color-muted)] hover:text-[color:var(--color-text)]"
            }`}
          >
            {opt.icon}
          </button>
        );
      })}
    </div>
  );
}
