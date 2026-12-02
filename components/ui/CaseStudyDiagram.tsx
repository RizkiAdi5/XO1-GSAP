// Lightweight HTML/CSS diagrams for case studies — no images, no diagram
// library. Steps stack vertically under 640px (plain flex-col → md:flex-row),
// matching the rest of the site's breakpoints.
import { Fragment } from "react";

function Node({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <div className="flex-1 rounded-card border border-line bg-surface p-4">
      {index && <span className="text-sm text-accent">{index}</span>}
      <p className={`text-sm text-ink ${index ? "mt-2" : ""}`}>{children}</p>
    </div>
  );
}

function Arrow({ vertical }: { vertical?: boolean }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center text-muted ${vertical ? "py-1" : "px-1"}`}>
      {vertical ? "↓" : "→"}
    </div>
  );
}

// afterIndex isn't read by the component — `steps` is already truncated to
// end where the branch/split happens, so the prop name alone documents
// where it attaches at the call site.
type Branch = { afterIndex: number; label: string; to?: string };
type Split = { afterIndex: number; branches: string[]; rejoinLabel?: string };

export function FlowDiagram({
  steps,
  orientation = "horizontal",
  branch,
  split,
  caption,
  ariaLabel,
}: {
  steps: string[];
  orientation?: "horizontal" | "vertical";
  branch?: Branch;
  split?: Split;
  caption: string;
  ariaLabel: string;
}) {
  const vertical = orientation === "vertical";

  return (
    <figure className="mt-6">
      <p className="sr-only">{ariaLabel}</p>

      <div aria-hidden="true">
        <div className={`flex flex-col gap-1 ${vertical ? "" : "md:flex-row md:items-stretch md:gap-2"}`}>
          {steps.map((step, i) => (
            <Fragment key={step}>
              <Node index={String(i + 1).padStart(2, "0")}>{step}</Node>
              {i < steps.length - 1 && <Arrow vertical={vertical} />}
            </Fragment>
          ))}
        </div>

        {split && (
          <>
            <Arrow vertical />
            <div className="flex flex-col gap-3 sm:flex-row">
              {split.branches.map((b) => (
                <Node key={b}>{b}</Node>
              ))}
            </div>
            {split.rejoinLabel && (
              <>
                <Arrow vertical />
                <Node>{split.rejoinLabel}</Node>
              </>
            )}
          </>
        )}

        {branch && (
          <div className="mt-3 ml-0 flex items-start gap-2 border-l-2 border-dashed border-line pl-4 md:ml-8">
            <div className="flex-1 rounded-card border border-dashed border-line p-3">
              <p className="text-xs text-muted">{branch.label}</p>
              {branch.to && <p className="mt-1 text-sm text-ink">→ {branch.to}</p>}
            </div>
          </div>
        )}
      </div>

      <figcaption className="mt-3 text-sm italic text-muted">{caption}</figcaption>
    </figure>
  );
}

export function LayerDiagram({
  layers,
  caption,
  ariaLabel,
}: {
  layers: string[];
  caption: string;
  ariaLabel: string;
}) {
  return (
    <figure className="mt-6" aria-label={ariaLabel}>
      <div className="flex flex-col gap-2">
        {layers.map((layer, i) => (
          <div
            key={layer}
            className="rounded-card border border-line bg-surface p-4"
            style={{ marginLeft: `${i * 12}px`, marginRight: `${i * 12}px` }}
          >
            <span className="text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-1 text-sm text-ink">{layer}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm italic text-muted">{caption}</figcaption>
    </figure>
  );
}

export function CapabilityGrid({
  groups,
}: {
  groups: { title: string; items: string }[];
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group) => (
        <div key={group.title} className="rounded-card border border-line p-4">
          <h3 className="mt-0 text-sm text-ink">{group.title}</h3>
          <p className="mt-2 text-sm text-muted">{group.items}</p>
        </div>
      ))}
    </div>
  );
}
