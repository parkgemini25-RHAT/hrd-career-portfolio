import Link from "next/link";
import type { Artifact, Project } from "@/lib/types";

type ProjectCardProps = {
  project: Project;
  artifacts: Artifact[];
};

const visibilityCopy = {
  public: "Public case with links",
  summary_only: "Summary only",
  private: "Private",
};

export function ProjectCard({ project, artifacts }: ProjectCardProps) {
  const publicArtifacts =
    project.visibility === "public"
      ? artifacts.filter((artifact) => artifact.projectId === project.id && artifact.isPublic)
      : [];

  return (
    <article className="group border-t border-black/12 pt-6 transition duration-300 first:border-t-0 first:pt-0">
      <div className="grid gap-5 lg:grid-cols-[240px_1fr] lg:items-start">
        <div className={`h-40 rounded-[1.75rem] bg-gradient-to-br ${project.coverTint} lg:h-full`} />
        <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--muted-ink)]">
          <span>{project.organization}</span>
          <span>·</span>
          <span>{project.sourceType === "personal" ? "Personal" : "Company"}</span>
          <span>·</span>
          <span>{visibilityCopy[project.visibility]}</span>
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-3xl font-semibold leading-[0.95] text-[var(--ink)] md:text-4xl">
            {project.title}
          </h3>
          <p className="text-sm uppercase tracking-[0.22em] text-[var(--accent-strong)]">
            {project.periodLabel} · {project.contribution}
          </p>
        </div>

        <div className="grid gap-3 text-sm leading-6 text-[var(--muted-ink)] md:grid-cols-3">
          <div className="bg-[var(--surface)] p-4">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              Problem
            </p>
            <p>{project.problem}</p>
          </div>
          <div className="bg-[var(--surface)] p-4">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              Role
            </p>
            <p>{project.role}</p>
          </div>
          <div className="bg-[var(--surface)] p-4">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              Outcomes
            </p>
            <ul className="space-y-1">
              {project.outcomes.slice(0, 2).map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {publicArtifacts.map((artifact) => (
              <span
                key={artifact.id}
                className="rounded-full border border-black/10 px-3 py-1 text-xs text-[var(--muted-ink)]"
              >
                {artifact.domain}
              </span>
            ))}
          </div>
          <Link
            href={`/portfolio/${project.slug}`}
            className="inline-flex items-center rounded-full border border-black/10 px-4 py-2 text-sm text-[var(--ink)] transition duration-300 hover:border-[var(--accent-strong)] hover:bg-white"
          >
            View case
          </Link>
        </div>
      </div>
      </div>
    </article>
  );
}
