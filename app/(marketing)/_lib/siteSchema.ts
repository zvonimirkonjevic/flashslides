import { SITE_NAME, SITE_URL } from "../../_lib/site";

export const ORGANIZATION_REF = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
} as const;

export const WEBSITE_REF = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
} as const;

interface WebPageNodeOptions {
  path: string;
  name: string;
  description: string;
  updated?: string;
  breadcrumbId?: string;
}

/** Structured data node for a page linked to the site and organization. */
export function webPageNode({
  path,
  name,
  description,
  updated,
  breadcrumbId,
}: WebPageNodeOptions): object {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    "@type": "WebPage",
    "@id": path === "/" ? `${SITE_URL}/#webpage` : `${url}#webpage`,
    url,
    name,
    description,
    ...(updated ? { dateModified: updated } : {}),
    inLanguage: "en",
    isPartOf: WEBSITE_REF,
    publisher: ORGANIZATION_REF,
    ...(breadcrumbId ? { breadcrumb: { "@id": breadcrumbId } } : {}),
  };
}
