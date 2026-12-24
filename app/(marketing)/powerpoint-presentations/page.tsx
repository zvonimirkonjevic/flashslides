import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import { GuidePage, GuideTable } from "../_components/GuidePage";
import { BRAND, DOCUMENTS, HTML_DECKS, POWERPOINT } from "../_lib/guides";

export const metadata = pageMetadata(POWERPOINT);

export default function PowerPointPresentationsPage() {
  return (
    <GuidePage
      guide={POWERPOINT}
      related={[HTML_DECKS, DOCUMENTS, BRAND]}
      intro="Every Flashslides deck comes as three files: PowerPoint, HTML and PDF. The PowerPoint file, deck.pptx, is the one to keep working on. You can edit its text and its charts."
    >
      <h2>What you can change</h2>
      <ul>
        <li>
          <strong>Text.</strong> Reword a headline, correct a name or cut a
          line.
        </li>
        <li>
          <strong>Charts.</strong> Update a chart when a figure changes, without
          drawing it again.
        </li>
      </ul>
      <p>
        There is nothing to convert and nothing extra to order. Your AI agent{" "}
        <Link href="/document-to-presentation">sends your document</Link>, and
        10–30 minutes after you pay it saves all three files in your project.
      </p>

      <h2>Change it yourself, or ask for an edit?</h2>
      <GuideTable
        head={["You want to", "Do this"]}
        rows={[
          [
            "Fix a typo, a name or one figure",
            "Change it in PowerPoint. It costs nothing",
          ],
          [
            "Rework several slides",
            "Ask your agent for an edit, with every change in one message",
          ],
          [
            "Have the HTML and PDF change too",
            "Ask for an edit. What you change in PowerPoint stays in that file",
          ],
        ]}
      />

      <h2>Before you open it in PowerPoint</h2>
      <ul>
        <li>
          <strong>Order edits first, make small fixes last.</strong> An edit
          starts from the deck Flashslides built. It does not include what you
          changed in PowerPoint.
        </li>
        <li>
          <strong>Look at every slide you change.</strong> Flashslides checks
          that the text fits on the slides it builds. A longer headline of your
          own may not.
        </li>
        <li>
          <strong>Try it on the computer you will present from.</strong>{" "}
          PowerPoint can swap a typeface that isn&rsquo;t installed there, and
          that moves the text.
        </li>
      </ul>

      <h2>If your company has a PowerPoint template</h2>
      <p>
        Flashslides doesn&rsquo;t read PowerPoint templates. It takes your
        colours and typefaces from{" "}
        <Link href="/on-brand-presentations">
          your website or a short description
        </Link>{" "}
        and designs the slides from those. If you have to use the template
        itself, a tool that works inside PowerPoint fits better. We compare them
        in{" "}
        <Link href="/claude-code-presentations">
          four ways to make slides with Claude
        </Link>
        .
      </p>

      <h2>When to use the other two files</h2>
      <p>
        Present from the <Link href="/html-presentations">HTML deck</Link>,
        which has your speaker notes, a timer and a separate audience window.
        Send the PDF to people who only need to read it.
      </p>
    </GuidePage>
  );
}
