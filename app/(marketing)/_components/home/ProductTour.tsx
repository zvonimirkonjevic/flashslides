"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { gsap, MM_QUERIES, useGSAP } from "../../_lib/gsap";
import { HeroBackdrop } from "./HeroBackdrop";
import { LogoMark } from "../Logo";

/** A silent film of the product in the hero. The button opens the full tour. */
export function ProductTour() {
  const frameRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const tourRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Gently enlarges the video from hero-column width to wide container as you scroll down,
  // while keeping the centered play pill at a constant size in the visual center of the frame.
  useGSAP(
    () => {
      const frame = frameRef.current;
      const cta = ctaRef.current;
      if (!frame) return;

      const mm = gsap.matchMedia();
      mm.add(`${MM_QUERIES.allowMotion} and (min-width: 768px)`, () => {
        const startScale = () => Math.min(0.88, 1224 / (frame.offsetWidth || 1392));

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: 0,
            end: () => {
              const top = frame.getBoundingClientRect().top + window.scrollY;
              return Math.max(220, top - 110);
            },
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(frame, { scale: startScale }, { scale: 1, ease: "none" }, 0);
        if (cta) {
          tl.fromTo(
            cta,
            { y: () => ((startScale() - 1) * frame.offsetHeight) / 2 },
            { y: 0, ease: "none" },
            0,
          );
        }
      });

      return () => mm.revert();
    },
    { scope: frameRef },
  );

  // Plays only while it can be seen, and never by itself with reduced motion.
  useEffect(() => {
    const video = loopRef.current;
    if (!video || open || !window.matchMedia(MM_QUERIES.allowMotion).matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      // A browser may refuse to play by itself. The still picture stays then.
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => {
      seen.disconnect();
      video.pause();
    };
  }, [open]);

  const watch = () => {
    setPlaying(true);
    setOpen(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      {/* Fills the whole hero, not this block. */}
      <HeroBackdrop paused={open} />

      <div data-enter className="group relative">
        <div
          ref={frameRef}
          className="relative aspect-video origin-top overflow-clip rounded-[12px] bg-[#cbdaf8] ring-1 ring-[#0b1d3f]/[0.08] will-change-transform sm:rounded-[16px]"
        >
          <Image
            src="/tour/poster.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 1440px) 1392px, 94vw"
            className="object-cover"
          />
          <video
            ref={loopRef}
            src="/tour/loop.mp4"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 size-full object-cover"
          />
          <button
            type="button"
            onClick={watch}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 cursor-pointer"
          />
        </div>

        <div
          ref={ctaRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
        >
          <button
            type="button"
            onClick={watch}
            className="pointer-events-auto flex cursor-pointer items-center gap-3.5 rounded-full bg-black/52 py-1.5 pr-1.5 pl-4 text-left text-white backdrop-blur-md transition-[background-color,transform] duration-300 group-hover:scale-[1.02] group-hover:bg-black/62 sm:gap-5 sm:py-2 sm:pr-2 sm:pl-5.5"
          >
            <span className="text-[13px] leading-[1.3] font-medium sm:text-[14.5px]">
              Watch product tour
              <span className="block text-[11.5px] font-normal text-white/65 sm:text-[12.5px]">
                42 seconds
              </span>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-neutral-500 transition-colors duration-300 group-hover:text-neutral-700 sm:size-9.5">
              <Play className="ml-0.5 size-3 fill-current sm:size-3.5" />
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Product tour"
        data-lenis-prevent
        onClose={() => setOpen(false)}
        onClick={({ target, currentTarget }) => {
          if (target === currentTarget) currentTarget.close();
        }}
        className="tour m-0 h-dvh max-h-none w-full max-w-none place-items-center bg-black/40 outline-none backdrop-blur-[10px] transition-opacity duration-300 backdrop:bg-transparent open:grid starting:open:opacity-0"
      >
        {open && (
          <>
            <button
              type="button"
              aria-label="Close tour"
              onClick={() => dialogRef.current?.close()}
              className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center text-white transition-opacity duration-200 hover:opacity-70 sm:top-5 sm:right-5"
            >
              <X className="size-6" strokeWidth={2.5} />
            </button>

            <div className="group relative aspect-video w-[min(92vw,calc((100dvh-160px)*16/9))] overflow-clip rounded-[6px] bg-black shadow-[0_30px_80px_-30px_#000000b3] lg:w-[min(66vw,calc((100dvh-160px)*16/9))]">
              <video
                ref={tourRef}
                src="/tour/tour.mp4"
                poster="/tour/poster.webp"
                controls
                autoPlay
                muted
                playsInline
                aria-label="Flashslides turning a PDF into a finished deck"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="size-full"
              >
                <track kind="captions" src="/tour/tour.vtt" srcLang="en" label="English" />
              </video>

              <div
                className={`pointer-events-none absolute inset-x-0 top-0 flex items-center gap-3 bg-linear-to-b from-black/75 to-transparent px-4 pt-3 pb-10 text-white transition-opacity duration-300 group-hover:opacity-100 sm:px-8 sm:pt-4 sm:pb-14 ${playing ? "opacity-0" : ""}`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#0b1d3f] sm:size-10">
                  <LogoMark className="h-4 w-auto sm:h-4.5" />
                </span>
                <span className="text-[13px] leading-[1.3]">
                  <span className="block text-[16px] font-medium sm:text-[20px]">
                    An introduction to Flashslides
                  </span>
                  Flashslides
                </span>
              </div>

              {!playing && (
                <button
                  type="button"
                  aria-label="Play tour"
                  onClick={() => tourRef.current?.play()}
                  className="absolute top-1/2 left-1/2 grid h-12 w-17 -translate-1/2 cursor-pointer place-items-center rounded-[14px] bg-[#2a6af2] text-white transition-colors duration-200 hover:bg-[#1d57d6] sm:h-13 sm:w-18"
                >
                  <Play className="size-6 fill-current" />
                </button>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
