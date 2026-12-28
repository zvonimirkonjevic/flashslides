"use client";

import { useEffect, useRef } from "react";

/**
 * Enhances subpage `.guide` prose `<pre>` blocks with a tactile one-click
 * Geist Mono copy button without requiring MDX or duplicating copy strings.
 */
export function GuideProseEnhancer({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const pres = Array.from(root.querySelectorAll<HTMLPreElement>("pre"));
    const cleanups: (() => void)[] = [];

    pres.forEach((pre) => {
      if (pre.dataset.copyEnhanced === "true") return;
      pre.dataset.copyEnhanced = "true";
      pre.style.position = "relative";
      pre.style.paddingRight = "5.5rem";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy snippet");
      btn.className =
        "pressable absolute top-3 right-3 inline-flex h-7 cursor-pointer items-center rounded-full border border-[color:var(--color-rule)] bg-[color:var(--color-panel)] px-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-[color:var(--color-text-soft)] hover:border-[color:var(--color-border-hover)] hover:text-[color:var(--color-text)]";

      let timer = 0;
      const onClick = () => {
        const text = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        void navigator.clipboard?.writeText(text.trim()).then(() => {
          btn.textContent = "Copied";
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            btn.textContent = "Copy";
          }, 1600);
        });
      };

      btn.addEventListener("click", onClick);
      pre.appendChild(btn);

      cleanups.push(() => {
        window.clearTimeout(timer);
        btn.removeEventListener("click", onClick);
        btn.remove();
        delete pre.dataset.copyEnhanced;
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={ref} className="guide">
      {children}
    </div>
  );
}
