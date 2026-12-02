import { slugifyHeading } from "@/lib/slugify";

// Desktop-only, sticky under the fixed header. Ids match the h2 renderer in
// mdx-components.tsx (same slugifyHeading call on the same heading text).
export default function CaseStudyToc({ items }: { items: string[] }) {
  return (
    <nav aria-label="Table of contents" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
      <ul className="flex flex-col gap-2 border-l border-line pl-4 text-sm">
        {items.map((label) => (
          <li key={label}>
            <a href={`#${slugifyHeading(label)}`} className="text-muted hover:text-ink">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
