import Link from "next/link";
import { pageMetadata } from "../../_lib/site";
import { GuidePage } from "../_components/GuidePage";
import { CLAUDE_CODE, DOCUMENTS, HTML_DECKS, MCP_SERVER } from "../_lib/guides";

export const metadata = pageMetadata(CLAUDE_CODE);

export default function ClaudeCodePresentationsPage() {
  return (
    <GuidePage
      guide={CLAUDE_CODE}
      related={[MCP_SERVER, DOCUMENTS, HTML_DECKS]}
      intro="Claude can write slides itself, work inside PowerPoint, or hand the job to a tool built for it. Here is when each one fits, and what to ask for."
    >
      <h2>Four ways to make slides with Claude</h2>

      <h3>Ask Claude for a PowerPoint file</h3>
      <p>
        In a chat on claude.ai, Claude can{" "}
        <a href="https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude">
          create a .pptx file
        </a>{" "}
        from a prompt or an uploaded document. Good for a quick draft that you
        plan to finish by hand.
      </p>

      <h3>Use the Claude add-in for PowerPoint</h3>
      <p>
        <a href="https://claude.com/docs/office-agents/powerpoint">
          Claude for PowerPoint
        </a>{" "}
        works inside the app and follows the template you have open. Good when
        your company already has a template and you want to stay in PowerPoint.
        It needs a paid Claude plan.
      </p>

      <h3>Let Claude Code write the slides as code</h3>
      <p>
        Claude Code can write a deck in a framework such as{" "}
        <a href="https://sli.dev">Slidev</a> or{" "}
        <a href="https://revealjs.com">reveal.js</a>. Good when you want the
        slides in your repository and don&rsquo;t mind adjusting them. Check
        each slide yourself, because text can run off the edge without a
        warning.
      </p>

      <h3>Connect Flashslides</h3>
      <p>
        Flashslides is an{" "}
        <Link href="/presentation-mcp-server">MCP server</Link> that Claude Code
        calls for you. It builds the whole deck from your document, in your
        brand, and checks every slide for readable contrast and text that fits.
        Good when you want a finished deck. You get it as HTML, PDF and an{" "}
        <Link href="/powerpoint-presentations">editable PowerPoint file</Link>.
        It takes 10–30 minutes and you pay per deck.
      </p>

      <h2>What to ask for</h2>
      <p>Four things decide what you get back. You can put them in one line:</p>
      <pre>
        <code>
          Make a 12-slide deck in English from Q3-strategy.pdf, styled like
          acme.com
        </code>
      </pre>
      <ul>
        <li>
          <strong>The document.</strong> It is the only source for what the
          slides say.{" "}
          <Link href="/document-to-presentation">
            How to prepare your document
          </Link>
          .
        </li>
        <li>
          <strong>The number of slides.</strong> A range such as 8–10 works too.
        </li>
        <li>
          <strong>The language.</strong> It can differ from the document&rsquo;s.
        </li>
        <li>
          <strong>The brand.</strong> A website, a description, or both.{" "}
          <Link href="/on-brand-presentations">
            How to describe your brand
          </Link>
          .
        </li>
      </ul>
      <p>If you leave one out, Claude asks before it starts.</p>

      <h2>Review it before you ask for changes</h2>
      <p>
        Open the deck, go through every slide, and write your changes down by
        slide number. Then give Claude the whole list. An edit is a paid job of
        its own, so one message with ten changes costs less than ten messages.
      </p>
    </GuidePage>
  );
}
