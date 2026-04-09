import type { CareerEntry } from "@/lib/types";

type CareerTimelineProps = {
  entries: CareerEntry[];
};

export function CareerTimeline({ entries }: CareerTimelineProps) {
  return (
    <div className="space-y-10">
      {entries.map((entry, index) => (
        <article
          key={entry.id}
          className="grid gap-6 rounded-[2rem] border border-black/10 bg-white/75 p-6 shadow-[0_24px_80px_rgba(18,34,29,0.08)] backdrop-blur md:grid-cols-[140px_1fr]"
        >
          <div className="space-y-4">
            <p className="font-display text-5xl leading-none text-[var(--ink)]">
              0{index + 1}
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-ink)]">
              {entry.periodLabel}
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                {entry.organization}
              </p>
              <h3 className="font-display text-4xl leading-none text-[var(--ink)]">
                {entry.team}
              </h3>
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted-ink)]">
                {entry.roleTitle}
              </p>
            </div>
            <p className="max-w-3xl text-base leading-7 text-[var(--muted-ink)]">
              {entry.intro}
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {entry.bullets.map((bullet) => (
                <p
                  key={bullet}
                  className="rounded-2xl border border-black/8 bg-[var(--surface)] px-4 py-4 text-sm leading-6 text-[var(--ink)]"
                >
                  {bullet}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {entry.metrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-2 text-sm text-[var(--ink)]"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
