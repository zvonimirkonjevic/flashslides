"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

function focusOnMount(el: HTMLParagraphElement | null) {
  el?.focus({ preventScroll: true });
}

/* Placeholder: confirms the signup in the browser only. The email is not sent
   or saved anywhere until `action` calls a real backend. */
export function WaitlistForm() {
  const [joined, setJoined] = useState(false);

  return (
    <div className="flex min-h-[108px] w-full max-w-[460px] items-center justify-center sm:min-h-12">
      {joined ? (
        <p
          ref={focusOnMount}
          tabIndex={-1}
          className="flex items-center gap-2.5 text-[16px] font-medium text-white outline-none sm:text-[18px]"
        >
          <Check aria-hidden="true" className="size-5 shrink-0" />
          You&rsquo;re on the list. Talk soon.
        </p>
      ) : (
        <form
          action={() => setJoined(true)}
          className="flex w-full flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            className="h-12 w-full min-w-0 rounded-full border border-white/60 bg-[#0b1d3f]/35 px-5 text-[16px] text-white placeholder:text-white/80 sm:flex-1"
          />
          <button
            type="submit"
            className="btn-paper inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[14.5px] font-medium"
          >
            Join the waitlist
            <ArrowRight aria-hidden="true" className="btn-arrow -mr-0.5 size-4 opacity-70" />
          </button>
        </form>
      )}
    </div>
  );
}
