import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { getPortfolioBundle } from "@/lib/portfolio-data";

export default async function AdminPage() {
  const bundle = await getPortfolioBundle();

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-6 py-16 md:px-10 md:py-20">
      <SectionHeading
        eyebrow="Manual Updates"
        title="이 사이트는 이제 코드로 직접 관리합니다."
        description="DB와 어드민 저장 흐름을 제거했습니다. 새 프로젝트나 웹앱은 코드에 추가하고, 배포할 때마다 반영하는 방식입니다."
      />

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_20px_50px_rgba(18,34,29,0.08)]">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--accent-strong)]">
            수정할 파일
          </p>
          <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted-ink)]">
            <p>
              기본 데이터는{" "}
              <code className="rounded bg-[var(--surface)] px-2 py-1 text-[var(--ink)]">
                src/lib/site-content.ts
              </code>
              에서 관리합니다.
            </p>
            <p>
              여기서 프로필, 경력, 스킬, 프로젝트, 외부 링크를 모두 수정할 수 있습니다.
            </p>
            <p>
              사이트 주소는{" "}
              <code className="rounded bg-[var(--surface)] px-2 py-1 text-[var(--ink)]">
                .env.local
              </code>
              의{" "}
              <code className="rounded bg-[var(--surface)] px-2 py-1 text-[var(--ink)]">
                NEXT_PUBLIC_SITE_URL
              </code>
              로만 관리합니다.
            </p>
          </div>
        </article>

        <article className="rounded-[2rem] border border-black/10 bg-[var(--ink)] p-6 text-[var(--paper)] shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--paper-muted)]">
            새 항목 추가 순서
          </p>
          <ol className="mt-5 space-y-4 text-sm leading-7 text-[var(--paper-muted)]">
            <li>1. `seedProjects`에 프로젝트 객체를 추가</li>
            <li>2. 공개 링크가 있으면 `seedArtifacts`에 연결</li>
            <li>3. 홈 강조가 필요하면 `featured: true`로 설정</li>
            <li>4. 회사 작업이면 <code className="rounded bg-white/10 px-2 py-1">visibility: &quot;summary_only&quot;</code> 유지</li>
            <li>5. `npm run build`로 확인 후 배포</li>
          </ol>
        </article>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Current Library"
          title="현재 코드에 들어있는 프로젝트"
          description="이 목록이 그대로 포트폴리오와 상세 페이지에 반영됩니다."
        />
        <div className="grid gap-4">
          {bundle.projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col gap-3 rounded-[1.75rem] border border-black/10 bg-white/75 p-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent-strong)]">
                  {project.organization} · {project.sourceType} · {project.visibility}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-none text-[var(--ink)]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">
                  {project.summary}
                </p>
              </div>
              <Link
                href={`/portfolio/${project.slug}`}
                className="w-fit rounded-full border border-black/10 px-4 py-2 text-sm hover:border-[var(--accent-strong)]"
              >
                View case
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
