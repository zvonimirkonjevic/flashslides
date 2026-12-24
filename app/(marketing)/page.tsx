import { pageMetadata, SITE_NAME, SITE_URL } from "../_lib/site";
import { FaqSection } from "./_components/FaqSection";
import { FeaturesSection } from "./_components/FeaturesSection";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { JsonLd } from "./_components/JsonLd";
import { SupportSection } from "./_components/SupportSection";
import { WaitlistSection } from "./_components/WaitlistSection";
import { FAQ_ITEMS } from "./_lib/faq";

export const metadata = pageMetadata({
  path: "/",
  title: "Flashslides: AI presentation maker for Claude Code & Codex",
  description:
    "Turn any document into a designed, on-brand presentation from Claude Code, Codex or Cursor. Interactive HTML with presenter mode, plus PDF and PPTX.",
});

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };

const STRUCTURED_DATA = [
  {
    "@type": "Organization",
    ...ORGANIZATION,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/flashslides.svg`,
  },
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: ORGANIZATION,
  },
  {
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    description:
      "An MCP server and Claude plugin that turns documents into designed, on-brand presentations as interactive HTML with presenter mode, PDF and PPTX.",
    publisher: ORGANIZATION,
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
];

export default function Home() {
  return (
    <>
      <JsonLd graph={STRUCTURED_DATA} />
      <Hero />
      <HowItWorks />
      <FeaturesSection />
      <FaqSection />
      <WaitlistSection page="04" />
      <SupportSection />
    </>
  );
}
