"use client";

import { useState } from "react";
import { Check } from "lucide-react";

function focusOnMount(el: HTMLParagraphElement | null) {
  el?.focus({ preventScroll: true });
}

/* Placeholder: confirms the signup in the browser only. Nothing is sent or
   saved anywhere until `action` calls a real backend. */
export function WaitlistForm() {
  const [joined, setJoined] = useState(false);

  return (
    <div className="relative">
      {/* Stays in place once joined, so the page below doesn't jump. */}
      <form
        action={() => setJoined(true)}
        inert={joined}
        className={joined ? "invisible" : undefined}
      >
        <label className="block cursor-text rounded-xl border border-[color:var(--color-rule)] bg-white px-5 py-[5px] transition-colors duration-200 focus-within:border-[color:var(--color-text)] hover:border-[color:var(--color-border-hover)] focus-within:hover:border-[color:var(--color-text)] sm:px-6">
          <span className="block text-[12px] leading-4 text-[color:var(--color-muted)]">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="Enter your email"
            className="block h-6 w-full min-w-0 bg-transparent text-[16px] text-[color:var(--color-text)] outline-none placeholder:text-[color:var(--color-muted)]"
          />
        </label>

        <button
          type="submit"
          className="btn-pill mt-3 flex h-13 w-full cursor-pointer items-center justify-center rounded-xl text-[16px] font-medium"
        >
          Join the waitlist
        </button>

        <p className="mt-5 text-balance text-center text-[14px] leading-[1.5] text-[color:var(--color-text-soft)]">
          Flashslides is coming soon. We&rsquo;ll email you as soon as your agent
          can build its first deck.
        </p>
      </form>

      {joined && (
        <p
          ref={focusOnMount}
          tabIndex={-1}
          className="absolute inset-x-0 top-0 flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3 text-[16px] font-medium text-[color:var(--color-text)] outline-none"
        >
          <Check
            aria-hidden="true"
            className="size-5 shrink-0 text-black"
          />
          You&rsquo;re on the list. Talk soon.
        </p>
      )}
    </div>
  );
}
