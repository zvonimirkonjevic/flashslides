import { pageMetadata, SITE_NAME, SITE_URL } from "../_lib/site";
import { AgentsSection } from "./_components/home/AgentsSection";
import { BrandBanner } from "./_components/home/BrandBanner";
import { DeckGallery } from "./_components/home/DeckGallery";
import { FaqSection } from "./_components/home/FaqSection";
import { FeaturesSection } from "./_components/home/FeaturesSection";
import { FilesSection } from "./_components/home/FilesSection";
import { Hero } from "./_components/home/Hero";
import { HowItWorks } from "./_components/home/HowItWorks";
import { IntroSection } from "./_components/home/IntroSection";
import { JsonLd } from "./_components/JsonLd";
import { LayersSection } from "./_components/home/LayersSection";
import { WaitlistSection } from "./_components/WaitlistSection";
import { FAQ_ITEMS } from "./_lib/faq";
import { ORGANIZATION_REF, WEBSITE_REF, webPageNode } from "./_lib/siteSchema";

const HOME_TITLE =
  "Flashslides | AI presentation maker for Claude Code & Codex";
const HOME_DESCRIPTION =
  "Turn any document into a designed, on-brand presentation from Claude Code, Codex or Cursor. Interactive HTML with presenter mode, plus PDF and PPTX.";

export const metadata = pageMetadata({
  path: "/",
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
});

const ORGANIZATION = { "@id": ORGANIZATION_REF["@id"] };

const STRUCTURED_DATA = [
  {
    "@type": "Organization",
    ...ORGANIZATION,
    name: SITE_NAME,
    url: SITE_URL,
    description: HOME_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icons/icon-512.png`,
      width: 512,
      height: 512,
    },
  },
  {
    "@type": "WebSite",
    "@id": WEBSITE_REF["@id"],
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: ORGANIZATION,
  },
  {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    inLanguage: "en",
    description:
      "An MCP server and Claude plugin that turns documents into designed, on-brand presentations as interactive HTML with presenter mode, PDF and PPTX.",
    publisher: ORGANIZATION,
  },
  webPageNode({
    path: "/",
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
  }),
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
      <IntroSection />
      <HowItWorks />
      <LayersSection />
      <BrandBanner />
      <FeaturesSection />
      <DeckGallery />
      <FilesSection />
      <AgentsSection />
      <FaqSection />
      <WaitlistSection />
    </>
  );
}
