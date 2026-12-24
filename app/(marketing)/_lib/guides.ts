export interface GuideMeta {
  path: string;
  /** Link text in the menu, footer and breadcrumb. */
  label: string;
  title: string;
  description: string;
  heading: string;
  /** ISO date of the last content change, used by the sitemap. */
  updated: string;
}

export interface Guide extends GuideMeta {
  /** One line under the heading in the list of guides. */
  summary: string;
}

export const GUIDE_INDEX: GuideMeta = {
  path: "/guides",
  label: "Guides",
  title: "Guides to making presentations with AI | Flashslides",
  description:
    "Short guides to AI presentations: connect the MCP server, use Claude Code, prepare your document, set your brand, and work with HTML and PowerPoint.",
  heading: "Guides to making presentations with AI",
  updated: "2026-12-24",
};

export const MCP_SERVER: Guide = {
  path: "/presentation-mcp-server",
  label: "Presentation MCP server",
  title: "Presentation MCP server for AI agents | Flashslides",
  description:
    "Connect Claude Code, Codex or Cursor to a remote MCP server that turns a document into a designed, on-brand presentation. See the tools, limits and flow.",
  heading: "A presentation MCP server for your AI agent",
  summary: "How a deck gets made, step by step, and the limits to know.",
  updated: "2026-12-24",
};

export const CLAUDE_CODE: Guide = {
  path: "/claude-code-presentations",
  label: "Presentations with Claude Code",
  title: "How to make a presentation with Claude Code | Flashslides",
  description:
    "Four ways to make slides with Claude, when each one fits, and the prompt that gets you a finished, on-brand deck from a document you already have.",
  heading: "How to make a presentation with Claude Code",
  summary: "Four ways to do it, and what to write in your prompt.",
  updated: "2026-12-24",
};

export const DOCUMENTS: Guide = {
  path: "/document-to-presentation",
  label: "Document to presentation",
  title: "Turn a PDF or document into a presentation | Flashslides",
  description:
    "Hand your AI agent a PDF, Word file or notes and get a designed presentation back. How it differs from a converter, and how to prepare your document.",
  heading: "Turn a PDF or document into a presentation",
  summary: "What you can send, and how to prepare it.",
  updated: "2026-12-24",
};

export const BRAND: Guide = {
  path: "/on-brand-presentations",
  label: "On-brand presentations",
  title: "On-brand AI presentations from your website | Flashslides",
  description:
    "Give your AI agent a website or a short brand description and every slide follows it. What to write, an example to copy, and how your images are used.",
  heading: "On-brand presentations from your website",
  summary: "How to describe your brand, with an example to copy.",
  updated: "2026-12-23",
};

export const HTML_DECKS: Guide = {
  path: "/html-presentations",
  label: "HTML presentations",
  title: "HTML presentations with presenter view | Flashslides",
  description:
    "Present from one HTML file in your browser, with speaker notes, a timer and a separate audience window. Keyboard shortcuts, and when to send the PDF.",
  heading: "HTML presentations with presenter view",
  summary: "Keyboard shortcuts, speaker notes and the audience window.",
  updated: "2026-12-24",
};

export const POWERPOINT: Guide = {
  path: "/powerpoint-presentations",
  label: "PowerPoint presentations",
  title: "AI PowerPoint generator with editable slides | Flashslides",
  description:
    "Every deck comes as an editable PowerPoint file, plus HTML and PDF. What you can change yourself, and when to ask your AI agent for an edit instead.",
  heading: "An editable PowerPoint with every deck",
  summary: "What you can change yourself, and when to ask for an edit.",
  updated: "2026-12-24",
};

export const GUIDES = [
  MCP_SERVER,
  CLAUDE_CODE,
  DOCUMENTS,
  BRAND,
  HTML_DECKS,
  POWERPOINT,
];
