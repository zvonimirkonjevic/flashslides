import { Reveal } from "../Reveal";
import { Section, SectionHeading } from "../Section";
import { StepCarousel, type Step } from "./StepCarousel";

const STEPS: Step[] = [
  {
    shortLabel: "Connect",
    title: "Add the server",
    lead: "Connect once, use from any repo",
    body: "One URL in Claude Code, Codex, Cursor or any other agent that can run shell commands. In claude.ai and Claude Cowork, install the Flashslides plugin. The server goes live at release.",
  },
  {
    shortLabel: "Prompt",
    title: "Ask for a deck",
    lead: "Keep your facts and brand in the loop",
    body: "Your agent asks for slide count, language and brand: a website, a description, or both. Then it turns your files into one source.md and sends that to Flashslides.",
  },
  {
    shortLabel: "Present",
    title: "Pay, wait, present",
    lead: "Three finished files in your folder",
    body: "Pay at checkout, no account or subscription. HTML, PDF and PPTX arrive in 10–30 minutes. Ask for changes by slide number whenever you need an edit.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" headingId="how-it-works-heading" className="on-paper">
      <SectionHeading
        id="how-it-works-heading"
        title="Three steps"
        titleMuted="to a finished presentation."
        align="left"
      >
        Flashslides is an MCP server: a tool your AI agent connects to. Add it
        once, then ask your agent for a deck.
      </SectionHeading>

      <Reveal y={20}>
        <StepCarousel steps={STEPS} />
      </Reveal>
    </Section>
  );
}
