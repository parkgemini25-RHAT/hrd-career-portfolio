import type { Metric } from "@/lib/types";

type MetricGridProps = {
  metrics: Metric[];
};

export function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <article
          key={metric.label}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[color:rgba(250,244,234,0.12)] p-6 text-[var(--paper)] shadow-[0_30px_100px_rgba(0,0,0,0.24)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(209,146,92,0.32),transparent_55%)]" />
          <div className="relative space-y-4">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--paper-muted)]">
              {metric.label}
            </p>
            <p className="font-display text-5xl leading-none md:text-6xl">
              {metric.value}
            </p>
            <p className="max-w-xs text-sm leading-6 text-[var(--paper-muted)]">
              {metric.detail}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
