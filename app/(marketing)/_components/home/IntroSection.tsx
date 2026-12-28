import { BuildStage } from "./BuildStage";
import { FeatureCard } from "./FeatureCard";
import { FolderArt, MergeArt, PromptArt } from "./IntroArt";
import { Reveal } from "../Reveal";
import { Section, SectionHeading } from "../Section";

const CARDS = [
  {
    surface: "on-mist",
    title: "Many files, one source",
    body: "Send PDFs, Word files, spreadsheets or notes. Your agent combines them.",
    Art: MergeArt,
  },
  {
    surface: "on-navy",
    title: "Prompt to presentation",
    body: "Type /flashslides and say what you need. Your agent asks for the rest.",
    Art: PromptArt,
  },
  {
    surface: "on-sky",
    title: "Your deck, in your folder",
    body: "Built on our servers, then saved straight into your project.",
    Art: FolderArt,
  },
];

export function IntroSection() {
  return (
    <Section
      headingId="intro-heading"
      className="on-wash border-b border-[color:var(--color-rule-soft)]"
    >
      <SectionHeading
        id="intro-heading"
        title="Your document in."
        titleMuted="A finished deck out."
        align="left"
      >
        Hand your agent your files and your brand. Get back an on-brand deck as
        HTML, PDF and PPTX — without manual slide pushing.
      </SectionHeading>

      <Reveal scale={0.99}>
        <BuildStage />
      </Reveal>

      <Reveal y={18} className="mt-4 lg:mt-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
          {CARDS.map(({ surface, ...card }) => (
            <FeatureCard
              key={card.title}
              {...card}
              className={`min-h-[442px] lg:min-h-[516px] xl:min-h-[442px] ${surface}`}
            />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
