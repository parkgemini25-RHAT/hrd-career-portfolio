type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-strong)]">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-semibold leading-[0.95] text-[var(--ink)] md:text-6xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-[var(--muted-ink)] md:text-lg">
        {description}
      </p>
    </div>
  );
}
