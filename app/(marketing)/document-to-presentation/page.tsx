import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import { GuidePage } from "../_components/GuidePage";
import { BRAND, CLAUDE_CODE, DOCUMENTS, POWERPOINT } from "../_lib/guides";

export const metadata = pageMetadata(DOCUMENTS);

export default function DocumentToPresentationPage() {
  return (
    <GuidePage
      guide={DOCUMENTS}
      related={[BRAND, CLAUDE_CODE, POWERPOINT]}
      intro="You already have the report, the strategy memo or the research notes. Your AI agent hands them to Flashslides, which builds a presentation where every number comes from what you sent."
    >
      <h2>This is not a file converter</h2>
      <p>
        A PDF converter copies each page onto a slide. Flashslides reads the
        document, works out what each slide should say, and designs it.
      </p>
      <p>
        Use a converter when you need the same pages in another format. Use
        Flashslides when you have to stand up and present what those pages say.
      </p>

      <h2>What you can hand over</h2>
      <p>
        PDFs, Word files, spreadsheets, notes, or several of them together. Your
        agent combines them into one markdown file of up to 5 MB, and the deck is
        built from that. You can add up to 12 images of your own.
      </p>

      <h2>How to prepare your document</h2>
      <p>The deck can only be as clear as the document. Before you send it:</p>
      <ul>
        <li>
          <strong>Write out every number you want to show.</strong> Flashslides
          does not calculate. If the document gives two years of revenue but not
          the growth rate, the growth rate will not be on a slide.
        </li>
        <li>
          <strong>Give each number a unit and a date.</strong> &ldquo;Revenue
          was 4.2&rdquo; says little. &ldquo;Revenue was €4.2M in Q3 2026, up
          from €3.1M in Q3 2025&rdquo; can become a chart.
        </li>
        <li>
          <strong>Say who was counted.</strong> &ldquo;62% of the people we
          surveyed&rdquo; and &ldquo;62% of companies&rdquo; are different
          claims. The slide repeats the one you wrote.
        </li>
        <li>
          <strong>Keep tables as tables.</strong> Pasted into a paragraph, the
          rows and columns are easy to misread.
        </li>
        <li>
          <strong>Take out what the audience shouldn&rsquo;t see.</strong>{" "}
          Anything in the document can end up on a slide.
        </li>
      </ul>

      <h2>What you get back</h2>
      <p>
        An <Link href="/html-presentations">interactive HTML deck</Link> with
        speaker notes, an{" "}
        <Link href="/powerpoint-presentations">editable PowerPoint file</Link>{" "}
        and a PDF to send around, 10–30 minutes after you pay. Every slide
        follows{" "}
        <Link href="/on-brand-presentations">your brand</Link>. If the build
        fails, you are not charged.
      </p>
    </GuidePage>
  );
}
