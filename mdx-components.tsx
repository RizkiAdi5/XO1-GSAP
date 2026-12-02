import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { slugifyHeading } from "@/lib/slugify";

function headingId(children: ReactNode): string | undefined {
  return typeof children === "string" ? slugifyHeading(children) : undefined;
}

const components: MDXComponents = {
  // id matches the table of contents on the case study page (same
  // slugifyHeading call on the same heading text).
  h2: ({ children, ...props }) => (
    <h2 id={headingId(children)} className="mt-12 scroll-mt-28 text-3xl text-ink" {...props}>
      {children}
    </h2>
  ),
  h3: (props) => <h3 className="mt-8 text-2xl text-ink" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed text-ink" {...props} />,
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-ink" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink" {...props} />
  ),
  a: (props) => (
    <a className="text-accent underline underline-offset-2" {...props} />
  ),
  strong: (props) => <strong className="font-semibold" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
