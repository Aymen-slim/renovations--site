import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { BeforeAfterProjectCopy } from "../i18n/types";

interface BeforeAfterSliderProps {
  project: BeforeAfterProjectCopy;
  beforeLabel: string;
  afterLabel: string;
  dragHint: string;
  specLabels: { area: string; duration: string; budget: string };
}

export function BeforeAfterSlider({
  project,
  beforeLabel,
  afterLabel,
  dragHint,
  specLabels,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(54);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="min-w-0 lg:col-span-8">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] touch-pan-y select-none">
          <img
            src={project.afterImage}
            alt={project.afterAlt}
            className="h-full w-full object-cover"
            loading="lazy"
          />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={project.beforeImage}
              alt={project.beforeAlt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[var(--bg-elevated)] shadow-sm"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[var(--ink-primary)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-lg">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>

          <span className="font-mono-tech pointer-events-none absolute bottom-3 left-3 border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-elevated)_90%,transparent)] px-2.5 py-1 text-[11px] tracking-[0.1em] text-[var(--ink-primary)] uppercase">
            {beforeLabel}
          </span>
          <span className="font-mono-tech pointer-events-none absolute right-3 bottom-3 border border-[var(--accent-beige)] bg-[var(--accent-beige)] px-2.5 py-1 text-[11px] font-medium tracking-[0.1em] text-[var(--accent-beige-ink)] uppercase">
            {afterLabel}
          </span>

          <input
            type="range"
            min={5}
            max={95}
            value={position}
            aria-label={`${dragHint}: ${project.title}`}
            onChange={(e) => setPosition(Number(e.target.value))}
            className="absolute inset-0 h-full w-full touch-pan-y cursor-ew-resize opacity-0"
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between lg:col-span-4">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.12em] text-[var(--accent-beige-text)] uppercase">
            {project.location}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.scopeSummary}
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--border-hairline)] pt-5">
          <div>
            <dt className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
              {specLabels.area}
            </dt>
            <dd className="font-mono-tech mt-1 text-sm font-medium text-[var(--ink-primary)]">
              {project.areaLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
              {specLabels.duration}
            </dt>
            <dd className="font-mono-tech mt-1 text-sm font-medium text-[var(--ink-primary)]">
              {project.durationLabel}
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
              {specLabels.budget}
            </dt>
            <dd className="font-mono-tech mt-1 text-sm font-medium text-[var(--accent-beige-text)]">
              {project.budgetLabel}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
