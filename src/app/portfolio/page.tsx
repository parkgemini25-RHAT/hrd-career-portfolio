import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { getPortfolioBundle } from "@/lib/portfolio-data";

type PortfolioPageProps = {
  searchParams: Promise<{
    q?: string;
    type?: string;
  }>;
};

export default async function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const bundle = await getPortfolioBundle();
  const { q = "", type = "all" } = await searchParams;

  const lowered = q.trim().toLowerCase();
  const projects = bundle.projects.filter((project) => project.visibility !== "private");
  const filtered = projects.filter((project) => {
    const byType = type === "all" ? true : project.sourceType === type;
    const haystack = [
      project.title,
      project.organization,
      project.summary,
      ...project.outcomes,
    ]
      .join(" ")
      .toLowerCase();
    const byQuery = lowered ? haystack.includes(lowered) : true;
    return byType && byQuery;
  });

  const tabs = [
    { label: "전체", value: "all" },
    { label: "개인 작업", value: "personal" },
    { label: "회사 작업", value: "company" },
  ] as const;

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-16 md:px-10 md:py-20">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Portfolio"
          title="프로젝트와 산출물을 커리어 증거로 정리한 포트폴리오"
          description="회사 작업은 요약 중심으로, 개인 작업은 링크와 함께 보여주는 운영 규칙을 적용했습니다."
        />
        <div className="rounded-[2rem] border border-black/10 bg-white/70 p-6 shadow-[0_20px_50px_rgba(18,34,29,0.08)]">
          <form className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const active = type === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="submit"
                    name="type"
                    value={tab.value}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                      active
                        ? "bg-[var(--ink)] text-[var(--paper)]"
                        : "border border-black/10 text-[var(--muted-ink)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <label className="block space-y-2">
              <span className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                Search
              </span>
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="프로젝트명, 조직, 성과 키워드"
                className="w-full rounded-2xl border border-black/10 bg-[var(--surface)] px-4 py-3 text-sm outline-none ring-0 placeholder:text-[var(--muted-ink)]"
              />
            </label>
          </form>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} artifacts={bundle.artifacts} />
        ))}
      </section>
    </div>
  );
}
