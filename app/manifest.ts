import type { MetadataRoute } from "next";
import { SITE_NAME } from "./_lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description:
      "Turn any document into a designed, on-brand presentation from Claude Code, Codex or Cursor.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafbff",
    theme_color: "#fafbff",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
