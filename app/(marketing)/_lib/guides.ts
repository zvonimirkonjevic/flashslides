export interface Guide {
  path: string;
  /** Link text in the footer, breadcrumb and related links. */
  label: string;
  title: string;
  description: string;
  heading: string;
  /** ISO date of the last content change, used by the sitemap. */
  updated: string;
}

export const MCP_SERVER: Guide = {
  path: "/presentation-mcp-server",
  label: "Presentation MCP server",
  title: "Presentation MCP server for AI agents | Flashslides",
  description:
    "Connect Claude Code, Codex or Cursor to a remote MCP server that turns a document into a designed, on-brand presentation. See the tools, limits and flow.",
  heading: "A presentation MCP server for your AI agent",
  updated: "2026-12-23",
};

export const CLAUDE_CODE: Guide = {
  path: "/claude-code-presentations",
  label: "Presentations with Claude Code",
  title: "How to make a presentation with Claude Code | Flashslides",
  description:
    "Four ways to make slides with Claude, when each one fits, and the prompt that gets you a finished, on-brand deck from a document you already have.",
  heading: "How to make a presentation with Claude Code",
  updated: "2026-12-23",
};

export const DOCUMENTS: Guide = {
  path: "/document-to-presentation",
  label: "Document to presentation",
  title: "Turn a PDF or document into a presentation | Flashslides",
  description:
    "Hand your AI agent a PDF, Word file or notes and get a designed presentation back. How it differs from a converter, and how to prepare your document.",
  heading: "Turn a PDF or document into a presentation",
  updated: "2026-12-23",
};

export const BRAND: Guide = {
  path: "/on-brand-presentations",
  label: "On-brand presentations",
  title: "On-brand AI presentations from your website | Flashslides",
  description:
    "Give your AI agent a website or a short brand description and every slide follows it. What to write, an example to copy, and how your images are used.",
  heading: "On-brand presentations from your website",
  updated: "2026-12-23",
};

export const HTML_DECKS: Guide = {
  path: "/html-presentations",
  label: "HTML presentations",
  title: "HTML presentations with presenter view | Flashslides",
  description:
    "Present from one HTML file in your browser, with speaker notes, a timer and a separate audience window. Keyboard shortcuts, and when to send the PDF.",
  heading: "HTML presentations with presenter view",
  updated: "2026-12-23",
};

export const GUIDES = [MCP_SERVER, CLAUDE_CODE, DOCUMENTS, BRAND, HTML_DECKS];
