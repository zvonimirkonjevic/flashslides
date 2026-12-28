import {
  BRAND,
  DOCUMENTS,
  HTML_DECKS,
  MCP_SERVER,
  POWERPOINT,
} from "./guides";

export interface FaqItem {
  q: string;
  a: string;
  more?: { path: string; text: string };
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What is Flashslides?",
    a: "An AI presentation maker that works inside your agent. It is an MCP server, also available as a Claude plugin, that turns a document into a designed, on-brand slide deck. Your AI agent sends the document and tells Flashslides the slide count, language and brand. Flashslides builds the deck on its servers, checks every slide, and returns an interactive HTML deck with presenter mode, plus PDF and PowerPoint (PPTX) files.",
  },
  {
    q: "How is Flashslides different from other presentation tools?",
    a: "Slide tools make you drag boxes; code frameworks let an AI drift off-brand or overflow the slide. Flashslides gives you a finished deck where every slide follows your brand, text fits, and chart numbers come from your document.",
  },
  {
    q: "Which AI agents work with Flashslides?",
    a: "Any agent that can connect to a remote MCP server and run shell commands, including Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Windsurf and Zed. In claude.ai and Claude Cowork, install the Flashslides plugin for Claude.",
    more: { path: MCP_SERVER.path, text: "How the MCP server works" },
  },
  {
    q: "How does Flashslides keep every slide on-brand?",
    a: "Give your agent a website to copy, a written description (colours, typefaces, rules), or both, e.g. “the site's colours and type, not its logo”. Every slide in the deck follows that brand.",
    more: { path: BRAND.path, text: "How to describe your brand" },
  },
  {
    q: "What do I get?",
    a: "An HTML deck, a single file that opens in your browser, with full screen (F) and a presenter view (P) with speaker notes, a timer and a separate audience window; a PDF at 1920×1080; and a PowerPoint file with editable text and charts. The HTML deck needs an internet connection to open.",
    more: { path: HTML_DECKS.path, text: "How to present the HTML deck" },
  },
  {
    q: "What does it cost, and when am I charged?",
    a: "One price per deck and a smaller one per edit. Your card is held at checkout and charged only once the deck is built. If the build fails, the hold is released and nothing is charged. No account or subscription.",
  },
  {
    q: "How long does a deck take?",
    a: "10–30 minutes after you pay. Your agent checks progress and downloads the deck when it's ready.",
  },
  {
    q: "Can I change a finished deck?",
    a: "Yes. Tell your agent what to change, slide by slide, e.g. “Slide 3: shorten the headline”. An edit is a new job at the edit price, takes 10–30 minutes, and your original deck is kept. Edits use only facts already in your document: a change that needs a new fact is declined rather than made up, and you're told which. To add new images, start a new deck. Small fixes to text or charts you can make yourself in the PowerPoint file.",
    more: { path: POWERPOINT.path, text: "When to edit the PowerPoint yourself" },
  },
  {
    q: "What can I send?",
    a: "One document (your agent turns PDFs, notes or several files into one markdown file of up to 5 MB) and up to 12 images, such as photos, product shots or cutouts, as JPEG, PNG or WebP of up to 10 MB each.",
    more: { path: DOCUMENTS.path, text: "How to prepare your document" },
  },
  {
    q: "Which languages?",
    a: "Any language you ask for.",
  },
  {
    q: "How do I get started?",
    a: "The public release is coming soon. Once it's live, you add the MCP server to your agent (or the Flashslides plugin in claude.ai or Claude Cowork) and ask it for a deck; it asks for anything missing, sends your files to Flashslides as one source.md and shows you the checkout link.",
  },
];
