import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import { GuidePage, GuideTable } from "../_components/GuidePage";
import { BRAND, CLAUDE_CODE, DOCUMENTS, MCP_SERVER } from "../_lib/guides";

export const metadata = pageMetadata(MCP_SERVER);

export default function PresentationMcpServerPage() {
  return (
    <GuidePage
      guide={MCP_SERVER}
      related={[CLAUDE_CODE, DOCUMENTS, BRAND]}
      intro="Flashslides is a remote MCP server that builds slide decks. Connect it to Claude Code, Codex, Cursor or another agent that can run shell commands, give it a document, and it returns a designed, on-brand presentation. The server address will be published at release."
    >
      <h2>How a deck gets made</h2>
      <ol>
        <li>
          <strong>Upload.</strong> Your agent combines your material into one
          markdown file and uploads it with <code>create_upload</code>. Images
          go up the same way.
        </li>
        <li>
          <strong>Start.</strong> <code>create_deck</code> takes the number of
          slides, the language and the brand. If you left one out, your agent
          asks. You get back a price and a checkout link.
        </li>
        <li>
          <strong>Pay.</strong> You pay in the browser. The amount is held on
          your card and charged only once the deck is built.
        </li>
        <li>
          <strong>Wait.</strong> <code>get_status</code> tells your agent how
          far the deck has got. It takes 10–30 minutes.
        </li>
        <li>
          <strong>Download.</strong> <code>create_download</code> gives your
          agent a command that saves the finished files in your project,
          including the{" "}
          <Link href="/html-presentations">interactive HTML deck</Link>, a PDF
          and an{" "}
          <Link href="/powerpoint-presentations">editable PowerPoint file</Link>
          .
        </li>
      </ol>

      <h2>Limits</h2>
      <GuideTable
        head={["What", "Limit"]}
        rows={[
          ["Document", "One markdown file, up to 5 MB"],
          ["Images", "Up to 12, as JPEG, PNG or WebP, 10 MB each"],
          ["Slides", "A number or a range, such as 8 or 8–10"],
          ["Brand", "A website, a written description, or both"],
          ["Checkout link", "Works for one hour"],
          ["Upload and download links", "Work for 15 minutes; your agent can ask for new ones"],
        ]}
      />

      <h2>Why your agent needs a shell</h2>
      <p>
        Whatever an MCP tool returns goes into the agent&rsquo;s context. A PDF
        of a few megabytes would fill it, so files never travel through the
        tools. The server returns a short <code>curl</code> command instead,
        and your agent runs it to upload the document or download the deck.
      </p>
      <p>
        If that command fails with a connection or DNS error, your agent is
        probably running in a sandbox without network access. Allow the network
        for that one command and run it again.
      </p>

      <h2>Changing a finished deck</h2>
      <p>
        <code>edit_deck</code> takes a list of changes by slide number, such as
        &ldquo;Slide 3: shorten the headline&rdquo;. Each edit is a new job at a
        lower price than a deck, so review the whole deck and send every change
        at once. Your original deck stays as it was.
      </p>
      <p>
        An edit can use only what your document says. If a change needs a new
        figure, it is declined instead of made up, and your agent tells you
        which one and why.
      </p>
    </GuidePage>
  );
}
