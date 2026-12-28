import Image from "next/image";

/** Slides from three real decks Flashslides built, one per guide. */
export const DECK_SLIDES = [
  "spectrum-1",
  "polestar-3",
  "heart-1",
  "spectrum-3",
  "polestar-10",
  "heart-3",
] as const;

interface SlideThumbProps {
  /** A 16:9 image in public/features. */
  name: string;
  sizes: string;
  className?: string;
  /** For a slide visible as soon as the page opens. */
  preload?: boolean;
}

/** A finished slide, as decoration: the text beside it says what matters. */
export function SlideThumb({
  name,
  sizes,
  className = "rounded-xl",
  preload,
}: SlideThumbProps) {
  return (
    <div className={`relative aspect-video overflow-clip ${className}`}>
      <Image src={`/features/${name}.webp`} alt="" fill sizes={sizes} preload={preload} />
    </div>
  );
}
