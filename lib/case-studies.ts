export type CaseStudyMeta = {
  title: string;
  role: string;
  /** Card chips: project type, then client sector, e.g. ["WEB", "MANUFACTURING"]. */
  tags: string[];
  period: string;
  team?: string;
  stack: string[];
  liveUrl?: string;
  summary: string;
  results: string[];
  /**
   * The expanded template (3-4 stat cards + sticky table of contents).
   * Optional: older/shorter case studies (e.g. finance-system) fall back to
   * the plain results grid instead.
   */
  atGlance?: { value: string; label: string }[];
  /** Shown beside the header on desktop, below it on mobile. */
  heroImage?: { src: string; alt: string };
  /** Section heading labels, in order — must exactly match the mdx body's
   * h2 text (same locale), since the TOC and the heading ids are both
   * derived from this same string via slugifyHeading. */
  toc?: string[];
};

// Order here also drives "next case study" navigation on the case study page.
// finance-system stays here so /work/finance-system keeps working, but it's
// no longer in featuredWork — it's linked from the "More projects" archive.
export const caseStudySlugs = [
  "neta",
  "netiquette-cloud-erp",
  "dikita-laundry",
  "pufa-compsci",
  "finance-system",
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
