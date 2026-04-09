import Link from "next/link";
import { CareerTimeline } from "@/components/career-timeline";
import { MetricGrid } from "@/components/metric-grid";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { getPortfolioBundle } from "@/lib/portfolio-data";

export default async function HomePage() {
  const bundle = await getPortfolioBundle();
  const featuredProjects = bundle.projects.filter((project) => project.featured).slice(0, 3);
  const publicArtifacts = bundle.artifacts.filter((artifact) =>
    bundle.projects.some(
      (project) =>
        project.id === artifact.projectId &&
        project.visibility === "public" &&
        artifact.isPublic,
    ),
  );

  return (
    <div className="editorial-shell">
      <section className="relative overflow-hidden border-b border-black/8 px-6 pb-14 pt-10 md:px-10 md:pb-20 md:pt-14">
        <div className="absolute inset-y-0 right-0 hidden w-[42vw] bg-[linear-gradient(180deg,rgba(196,99,45,0.06),rgba(196,99,45,0.01))] lg:block" />
        <div className="absolute right-[8%] top-24 hidden h-[420px] w-[420px] rounded-full border border-[var(--accent)]/20 lg:block" />
        <div className="absolute right-[16%] top-40 hidden h-[220px] w-[220px] rounded-full bg-[var(--accent-soft)] lg:block" />
        <div className="relative mx-auto grid min-h-[calc(100svh-110px)] max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
          <div className="max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-[var(--accent-strong)]">
              Park Changyoon
            </p>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted-ink)] md:text-base">
              HRD Architect Portfolio
            </p>
            <h1 className="mt-6 max-w-5xl font-display text-[3.35rem] font-semibold leading-[0.88] text-[var(--ink)] md:text-[5.8rem] lg:text-[7.6rem]">
              교육과 변화관리를
              <br />
              <span className="text-[var(--accent-strong)]">사업 성과 구조</span>로
              <br />
              바꾸는 사람
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted-ink)] md:text-xl">
              {bundle.profile.summary}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/portfolio"
                className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--paper)] transition hover:-translate-y-0.5"
              >
                대표 프로젝트 보기
              </Link>
              <Link
                href="/career"
                className="rounded-full border border-black/10 bg-white/60 px-6 py-3 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--accent-strong)]"
              >
                커리어 타임라인
              </Link>
            </div>
          </div>

          <div className="relative space-y-5 border-l border-black/8 pl-0 pt-2 lg:pl-8">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                Positioning
              </p>
              <p className="text-2xl font-semibold leading-snug text-[var(--ink)]">
                {bundle.profile.strapline}
              </p>
            </div>
            <div className="space-y-3 border-t border-black/8 pt-5 text-sm leading-7 text-[var(--muted-ink)]">
              <p>교육, 조직문화, Agile, AI를 따로 설명하지 않고 하나의 운영체계로 묶어 보여줍니다.</p>
              <p>회사 작업은 요약만 공개하고, 개인 작업은 링크와 함께 계속 추가하는 구조입니다.</p>
            </div>
            <div className="space-y-3 border-t border-black/8 pt-5">
              {bundle.profile.channelTargets.map((channel) => (
                <div key={channel.name} className="grid gap-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--ink)]">
                    {channel.name}
                  </p>
                  <p className="text-sm leading-6 text-[var(--muted-ink)]">
                    {channel.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <MetricGrid metrics={bundle.profile.metrics} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 border-t border-black/8 px-6 py-14 md:px-10 md:py-18 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Identity"
          title="커리어를 먼저 읽히게 만드는 포트폴리오"
          description="첫 화면에서 정체성과 숫자가 읽히고, 아래 섹션에서 케이스가 그 서사를 증명하도록 구조를 단순화했습니다."
        />
        <div className="space-y-6 text-base leading-8 text-[var(--muted-ink)]">
          {bundle.profile.intro.slice(0, 2).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-t border-black/8 px-6 py-14 md:px-10 md:py-18">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Cases"
            title="대표 케이스"
            description="문제, 역할, 결과가 바로 스캔되도록 대표 사례만 먼저 압축해 배치했습니다."
          />
          <Link
            href="/portfolio"
            className="rounded-full border border-black/10 px-5 py-3 text-sm hover:border-[var(--accent-strong)] hover:bg-white/70"
          >
            전체 포트폴리오
          </Link>
        </div>
        <div className="space-y-10">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} artifacts={bundle.artifacts} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 border-t border-black/8 px-6 py-14 md:px-10 md:py-18 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          eyebrow="Public Artifacts"
          title="공개 가능한 링크"
          description="개인 작업이나 외부에서 열 수 있는 자료만 따로 모아, 링크드인과 채용 사이트에서 바로 활용할 수 있게 했습니다."
        />
        <div className="space-y-4">
          {publicArtifacts.length > 0 ? (
            publicArtifacts.map((artifact) => (
              <article key={artifact.id} className="border-t border-black/10 py-5 first:border-t-0 first:pt-0">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                  {artifact.domain}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug text-[var(--ink)]">
                  {artifact.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted-ink)]">
                  {artifact.summary}
                </p>
                <Link
                  href={artifact.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-full border border-black/10 px-4 py-2 text-sm hover:border-[var(--accent-strong)]"
                >
                  링크 열기
                </Link>
              </article>
            ))
          ) : (
            <article className="border-t border-black/10 pt-5 text-[var(--muted-ink)]">
              <h3 className="text-2xl font-semibold leading-snug text-[var(--ink)]">
                공개 가능한 개인 앱이 생기면 여기에 바로 추가됩니다.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7">
                지금은 코드 기반 운영으로 바뀌었기 때문에 새 웹앱이 생길 때마다 `src/lib/site-content.ts`에만 추가하면 됩니다.
              </p>
            </article>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-t border-black/8 px-6 py-14 md:px-10 md:py-18">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Career"
            title="산업을 넘나들며 검증한 문제 해결 방식"
            description="스타트업의 실험, 농협의 제도 안정화, kt cloud의 변화관리까지 같은 프레임으로 이어집니다."
          />
          <Link
            href="/career"
            className="rounded-full border border-black/10 px-5 py-3 text-sm hover:border-[var(--accent-strong)] hover:bg-white/70"
          >
            전체 경력 보기
          </Link>
        </div>
        <CareerTimeline entries={bundle.careerEntries.slice(0, 2)} />
      </section>

      <section className="mx-auto max-w-7xl border-t border-black/8 px-6 py-14 md:px-10 md:py-18">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-strong)]">
              Contact
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[0.95] text-[var(--ink)] md:text-6xl">
              채용 링크와 대표 케이스를 한 주소로 묶었습니다.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted-ink)]">
              링크드인, 원티드, 잡코리아, 사람인 어디에서든 이 한 페이지로 커리어와 사례를 같이 보여줄 수 있게 구성했습니다.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href={`mailto:${bundle.profile.email}`}
              className="rounded-full bg-[var(--ink)] px-6 py-3 text-center text-sm font-medium text-[var(--paper)]"
            >
              {bundle.profile.email}
            </Link>
            <Link
              href="/admin"
              className="rounded-full border border-black/10 px-6 py-3 text-center text-sm font-medium text-[var(--ink)]"
            >
              운영 가이드 보기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
