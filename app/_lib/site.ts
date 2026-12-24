import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://flashslides.ai";
export const SITE_NAME = "Flashslides";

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
