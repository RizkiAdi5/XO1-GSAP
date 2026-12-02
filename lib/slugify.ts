// Shared between the mdx h2 renderer (sets the anchor id) and the case
// study table of contents (links to it) — same input text always produces
// the same id, so TOC links and heading ids never drift apart.
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
