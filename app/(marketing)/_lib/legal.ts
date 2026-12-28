export const COMPANY = {
  name: "Flashslides d.o.o.",
  address: "31000 Osijek, Croatia",
  email: "hello@flashslides.ai",
};

export interface LegalDoc {
  path: string;
  /** Link text in the footer, and the page heading. */
  label: string;
  title: string;
  description: string;
  /** ISO date of the last content change, shown on the page and used by the sitemap. */
  updated: string;
}

export const PRIVACY: LegalDoc = {
  path: "/privacy",
  label: "Privacy Policy",
  title: "Privacy Policy | Flashslides",
  description:
    "What personal data Flashslides uses, why, who processes it, how long it is kept, and how to use your rights under the GDPR.",
  updated: "2026-12-28",
};

export const TERMS: LegalDoc = {
  path: "/terms",
  label: "Terms of Service",
  title: "Terms of Service | Flashslides",
  description:
    "The terms for using the Flashslides website and deck service: orders, payment, failed builds, your content, cancellation and liability.",
  updated: "2026-12-28",
};

export const LEGAL_DOCS = [PRIVACY, TERMS];
