import type { MetadataRoute } from "next";
import { GUIDES } from "./(marketing)/_lib/guides";
import { SITE_URL } from "./_lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: "2026-12-23" },
    ...GUIDES.map(({ path, updated }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: updated,
    })),
  ];
}
