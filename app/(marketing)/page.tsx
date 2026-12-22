import { FaqSection } from "./_components/FaqSection";
import { FeaturesSection } from "./_components/FeaturesSection";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { SupportSection } from "./_components/SupportSection";
import { WaitlistSection } from "./_components/WaitlistSection";
import { FAQ_ITEMS } from "./_lib/faq";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Flashslides",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      description:
        "An MCP server and Claude plugin that turns documents into designed, on-brand slide decks as interactive HTML with presenter mode, PDF and PPTX.",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <Hero />
      <HowItWorks />
      <FeaturesSection />
      <FaqSection />
      <WaitlistSection />
      <SupportSection />
    </>
  );
}
