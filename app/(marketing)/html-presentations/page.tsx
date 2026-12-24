import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import { GuidePage, GuideTable } from "../_components/GuidePage";
import { BRAND, DOCUMENTS, HTML_DECKS, POWERPOINT } from "../_lib/guides";

export const metadata = pageMetadata(HTML_DECKS);

export default function HtmlPresentationsPage() {
  return (
    <GuidePage
      guide={HTML_DECKS}
      related={[POWERPOINT, DOCUMENTS, BRAND]}
      intro="Every Flashslides deck comes as deck.html: one file that opens in your browser, with full-screen slides, speaker notes and a timer. There is no app to install."
    >
      <h2>Keyboard shortcuts</h2>
      <GuideTable
        head={["Key", "What it does"]}
        rows={[
          [<kbd key="f">F</kbd>, "Full screen"],
          [<kbd key="p">P</kbd>, "Presenter view, with an audience window"],
          [
            <span key="next">
              <kbd>→</kbd> <kbd>Space</kbd> <kbd>Page Down</kbd>
            </span>,
            "Next step or slide",
          ],
          [
            <span key="back">
              <kbd>←</kbd> <kbd>Page Up</kbd>
            </span>,
            "Back",
          ],
          [
            <span key="ends">
              <kbd>Home</kbd> <kbd>End</kbd>
            </span>,
            "First or last slide",
          ],
          [<kbd key="esc">Esc</kbd>, "Leave the presentation and see all slides"],
        ]}
      />

      <h2>Present with your notes on your own screen</h2>
      <p>
        Press <kbd>P</kbd>. Your screen shows the current slide, the next one,
        your notes and a timer. A second window opens with the slides alone.
        Drag that one to the projector, or share only that window in a video
        call. The two stay in step.
      </p>
      <p>
        If the second window doesn&rsquo;t open, your browser blocked it. Allow
        pop-ups for the file and press <kbd>P</kbd> again.
      </p>

      <h2>HTML, PDF or PowerPoint?</h2>
      <GuideTable
        head={["You want to", "Use"]}
        rows={[
          ["Present live", "The HTML deck, for its notes, timer and full screen"],
          ["Email it or print it", "The PDF, at 1920×1080"],
          [
            "Change the text or charts yourself",
            <Link key="pptx" href="/powerpoint-presentations">
              The PowerPoint file
            </Link>,
          ],
          [
            "Present without internet",
            "The PDF or PowerPoint file. The HTML deck needs a connection to open",
          ],
        ]}
      />

      <h2>Before you share the HTML file</h2>
      <p>
        Your speaker notes are inside it. Anyone who has the file can press{" "}
        <kbd>P</kbd> and read them. The PDF has no notes, so send that one to
        clients and investors.
      </p>

      <h2>Where the deck comes from</h2>
      <p>
        You don&rsquo;t write any HTML. Your AI agent{" "}
        <Link href="/document-to-presentation">sends your document</Link>, and
        Flashslides designs and builds the slides{" "}
        <Link href="/on-brand-presentations">in your brand</Link>.
      </p>
    </GuidePage>
  );
}
