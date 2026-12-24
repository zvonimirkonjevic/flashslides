import type { MetadataRoute } from "next";
import { GUIDE_INDEX, GUIDES } from "./(marketing)/_lib/guides";
import { SITE_URL } from "./_lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: "2026-12-24" },
    ...[GUIDE_INDEX, ...GUIDES].map(({ path, updated }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: updated,
    })),
  ];
}
