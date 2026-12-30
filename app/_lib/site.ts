import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://flashslides.ai"
).replace(/\/+$/, "");
export const SITE_NAME = "Flashslides";
export const MCP_URL = "https://mcp.flashslides.ai/mcp";
export const AGENT_PROMPT = `Connect yourself to the Flashslides MCP server. It is a remote server over streamable HTTP, named "flashslides", at ${MCP_URL}. Add it so it works in every project, and tell me if I need to restart you.

Once you are connected, ask me which files the deck should be based on, how many slides I want, in which language, and which brand to follow. Then combine my files into one source.md and build the deck with Flashslides.`;

const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Flashslides — the slide engine built for agents",
};

interface PageMeta {
  path: string;
  title: string;
  description: string;
}

/** Next merges metadata shallowly, so every page sets the whole Open Graph block, image included. */
export function pageMetadata({ path, title, description }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: SHARE_IMAGE,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: SHARE_IMAGE,
    },
  };
}
