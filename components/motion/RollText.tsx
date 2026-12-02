"use client";

import { useIsClient } from "@/lib/use-is-client";

type RollTextProps = {
  children: string;
  className?: string;
};

export default function RollText({ children, className = "" }: RollTextProps) {
  // The duplicate copy below is a pure visual roll-in effect with no
  // interaction before JS runs anyway — rendering it during SSR would put
  // the label twice into the raw HTML ("Let's talkLet's talk"), which a
  // naive text scrape (view-source, a crawler, an AI summarizer that
  // doesn't honor aria-hidden) reads literally. Gating on `mounted` keeps
  // the server output to a single copy of the label.
  const mounted = useIsClient();

  return (
    <span
      className={`group relative inline-block overflow-hidden align-top ${className}`}
    >
      <span
        className="block transition-transform motion-safe:duration-[var(--duration-fast)] motion-safe:ease-[var(--ease-in-out)] motion-safe:group-hover:-translate-y-full motion-safe:group-focus-visible:-translate-y-full motion-reduce:transition-colors motion-reduce:duration-[var(--duration-fast)] motion-reduce:group-hover:text-accent motion-reduce:group-focus-visible:text-accent"
      >
        {children}
      </span>
      {mounted && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 block translate-y-full select-none transition-transform motion-safe:duration-[var(--duration-fast)] motion-safe:ease-[var(--ease-in-out)] motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0 motion-reduce:hidden"
        >
          {children}
        </span>
      )}
    </span>
  );
}
