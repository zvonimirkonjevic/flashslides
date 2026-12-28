import type { MetadataRoute } from "next";
import { GUIDE_INDEX, GUIDES } from "./(marketing)/_lib/guides";
import { LEGAL_DOCS } from "./(marketing)/_lib/legal";
import { SITE_URL } from "./_lib/site";

const MARKETING_PAGES = [
  { path: "/solutions", updated: "2026-12-27" },
  { path: "/integrations", updated: "2026-12-27" },
  { path: "/security", updated: "2026-12-27" },
  { path: "/pricing", updated: "2026-12-27" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: "2026-12-27" },
    ...MARKETING_PAGES.map(({ path, updated }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: updated,
    })),
    ...[GUIDE_INDEX, ...GUIDES, ...LEGAL_DOCS].map(({ path, updated }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: updated,
    })),
  ];
}
