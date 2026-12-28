import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { WaitlistForm } from "./WaitlistForm";

/** Closing call to action: a centred form on blue that rises out of the page in a soft curve. */
export function WaitlistSection() {
  return (
    <Section
      id="waitlist"
      headingId="waitlist-heading"
      className="on-paper relative isolate"
    >
      <Backdrop />

      <Reveal className="mx-auto w-full max-w-[640px] py-28 sm:py-44">
        <h2
          id="waitlist-heading"
          className="display text-balance text-center text-[clamp(2.05rem,4vw,3.35rem)] leading-[1.07] text-[color:var(--color-heading)]"
        >
          Be first in line.{" "}
          <span className="display-muted sm:block">
            Join the Flashslides waitlist.
          </span>
        </h2>

        <div className="mt-9 sm:mt-11">
          <WaitlistForm />
        </div>
      </Reveal>
    </Section>
  );
}

/** A very large ellipse with a feathered edge, so only its curved top shows. */
const HORIZON =
  "radial-gradient(150% 2000px at 50% 2030px, #000 86%, #000000f5 87.5%, #000000de 89%, #000000bd 90.5%, #00000080 93%, #00000057 94.5%, #00000024 97.5%, transparent)";

const ARCS = [0, 1, 2, 3, 4, 5, 6];

function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #cfddf8 30%, #7aa6ff)",
        maskImage: HORIZON,
        WebkitMaskImage: HORIZON,
      }}
    >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
        className="absolute inset-0 size-full"
      >
        {ARCS.map((i) => (
          <path
            key={i}
            d={`M${640 + i * 130} 720C${660 + i * 130} ${520 - i * 6} ${800 + i * 120} ${360 - i * 4} ${1120 + i * 100} 180`}
            stroke="#fff"
            strokeOpacity={0.75}
            strokeWidth={1.5}
            strokeDasharray="5 6"
          />
        ))}
      </svg>
    </div>
  );
}
