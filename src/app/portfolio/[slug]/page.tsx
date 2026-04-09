import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioBundle, getProjectBySlug, getPublicArtifactsForProject } from "@/lib/portfolio-data";

type ProjectDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project || project.visibility === "private") {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} | 박창윤 포트폴리오`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const bundle = await getPortfolioBundle();
  const project = bundle.projects.find((item) => item.slug === slug);

  if (!project || project.visibility === "private") {
    notFound();
  }

  const publicArtifacts = getPublicArtifactsForProject(project, bundle.artifacts);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-6 py-16 md:px-10 md:py-20">
      <section className="overflow-hidden rounded-[2.5rem] border border-black/10 bg-white shadow-[0_30px_100px_rgba(11,16,18,0.12)]">
        <div className={`h-72 bg-gradient-to-br ${project.coverTint}`} />
        <div className="grid gap-8 px-8 py-8 lg:grid-cols-[1fr_280px] lg:px-10 lg:py-10">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                {project.organization} · {project.sourceType === "personal" ? "Personal" : "Company"}
              </p>
              <h1 className="font-display text-5xl leading-none text-[var(--ink)] md:text-6xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-base leading-8 text-[var(--muted-ink)]">
                {project.summary}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] bg-[var(--surface)] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                  기간
                </p>
                <p className="mt-2 text-sm text-[var(--ink)]">{project.periodLabel}</p>
              </div>
              <div className="rounded-[1.5rem] bg-[var(--surface)] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                  기여
                </p>
                <p className="mt-2 text-sm text-[var(--ink)]">{project.contribution}</p>
              </div>
              <div className="rounded-[1.5rem] bg-[var(--surface)] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
                  공개 정책
                </p>
                <p className="mt-2 text-sm text-[var(--ink)]">
                  {project.visibility === "public" ? "링크 공개" : "요약 공개"}
                </p>
              </div>
            </div>
          </div>

          <aside className="rounded-[2rem] bg-[var(--ink)] p-6 text-[var(--paper)]">
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--paper-muted)]">
              Role
            </p>
            <p className="mt-4 text-base leading-8">{project.role}</p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--paper-muted)]">
                Insight
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--paper-muted)]">
                {project.insight}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-[2rem] border border-black/10 bg-white/75 p-7 shadow-[0_20px_50px_rgba(18,34,29,0.08)]">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-strong)]">
            Problem
          </p>
          <p className="mt-4 text-base leading-8 text-[var(--muted-ink)]">{project.problem}</p>
        </article>
        <article className="rounded-[2rem] border border-black/10 bg-white/75 p-7 shadow-[0_20px_50px_rgba(18,34,29,0.08)]">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-strong)]">
            Approach
          </p>
          <div className="mt-4 space-y-4">
            {project.approach.map((item) => (
              <p
                key={item}
                className="rounded-[1.5rem] bg-[var(--surface)] px-4 py-4 text-sm leading-7 text-[var(--ink)]"
              >
                {item}
              </p>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <article className="rounded-[2rem] border border-black/10 bg-white/75 p-7 shadow-[0_20px_50px_rgba(18,34,29,0.08)]">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-strong)]">
            Outcomes
          </p>
          <ul className="mt-5 space-y-4">
            {project.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="rounded-[1.5rem] bg-[var(--surface)] px-4 py-4 text-sm leading-7 text-[var(--ink)]"
              >
                {outcome}
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-[2rem] border border-black/10 bg-[var(--ink)] p-7 text-[var(--paper)] shadow-[0_20px_50px_rgba(18,34,29,0.12)]">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--paper-muted)]">
            Artifacts
          </p>
          {publicArtifacts.length > 0 ? (
            <div className="mt-5 space-y-4">
              {publicArtifacts.map((artifact) => (
                <div key={artifact.id} className="rounded-[1.5rem] border border-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--paper-muted)]">
                    {artifact.domain}
                  </p>
                  <h2 className="mt-2 font-display text-3xl leading-none">{artifact.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--paper-muted)]">
                    {artifact.summary}
                  </p>
                  <Link
                    href={artifact.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm"
                  >
                    링크 열기
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-sm leading-7 text-[var(--paper-muted)]">
              이 프로젝트는 회사 작업이거나 공개 가능한 외부 산출물이 없는 상태입니다. 현재 페이지는 문제, 역할, 접근, 결과 중심의 요약형 케이스 스터디로 운영됩니다.
            </p>
          )}
        </article>
      </section>
    </div>
  );
}
