import { CareerTimeline } from "@/components/career-timeline";
import { MetricGrid } from "@/components/metric-grid";
import { SectionHeading } from "@/components/section-heading";
import { getPortfolioBundle } from "@/lib/portfolio-data";

export default async function CareerPage() {
  const bundle = await getPortfolioBundle();

  return (
    <div className="mx-auto max-w-7xl space-y-18 px-6 py-16 md:px-10 md:py-20">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeading
          eyebrow="Career"
          title="커리어를 앞세우고, 프로젝트가 뒤에서 증명하게 만든 구조"
          description="HRD, 조직문화, Agile, AI를 따로 설명하지 않고, 같은 문제 해결 방식으로 이어지는 하나의 커리어 축으로 묶었습니다."
        />
        <div className="space-y-5 text-base leading-8 text-[var(--muted-ink)]">
          <p>
            이 페이지는 어떤 회사를 다녔는지보다, 각 환경에서 어떤 문제를 맡았고 어떻게 구조를 다시 설계했는지를 먼저 읽히게 구성했습니다.
          </p>
          <p>
            교육 담당자, 제도 운영자, 변화관리 리더, AI 확산 설계자라는 역할이 따로 존재한 것이 아니라 상황에 따라 한 문제를 푸는 다른 형태였다는 점을 강조합니다.
          </p>
        </div>
      </section>

      <MetricGrid metrics={bundle.profile.metrics} />

      <section className="space-y-10">
        <SectionHeading
          eyebrow="Timeline"
          title="경력 타임라인"
          description="조직의 문제를 재정의하고 운영체계로 바꾸는 흐름이 경력 전체를 관통합니다."
        />
        <CareerTimeline entries={bundle.careerEntries} />
      </section>

      <section className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <SectionHeading
          eyebrow="Skills"
          title="역량 지도"
          description="경력 설명과 프로젝트 상세에 반복 등장하는 핵심 역량을 정리했습니다."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {bundle.skills.map((skill) => (
            <article
              key={skill.id}
              className="rounded-[2rem] border border-black/10 bg-white/75 p-5 shadow-[0_20px_50px_rgba(18,34,29,0.08)]"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                {skill.category}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-none text-[var(--ink)]">
                {skill.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">
                {skill.emphasis}
              </p>
              <div className="mt-5 flex gap-2">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span
                    key={`${skill.id}-${index}`}
                    className={`h-2 flex-1 rounded-full ${
                      index < skill.level ? "bg-[var(--accent-strong)]" : "bg-black/10"
                    }`}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
