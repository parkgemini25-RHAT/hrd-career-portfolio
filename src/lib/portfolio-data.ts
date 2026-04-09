import { unstable_noStore as noStore } from "next/cache";
import { seedPortfolioBundle } from "@/lib/site-content";
import type { Artifact, PortfolioBundle, Project } from "@/lib/types";

export async function getPortfolioBundle(): Promise<PortfolioBundle> {
  noStore();
  return seedPortfolioBundle;
}

export async function getVisibleProjects() {
  const bundle = await getPortfolioBundle();
  return bundle.projects.filter((project) => project.visibility !== "private");
}

export async function getProjectBySlug(slug: string) {
  const bundle = await getPortfolioBundle();
  return bundle.projects.find((project) => project.slug === slug) ?? null;
}

export function getPublicArtifactsForProject(project: Project, artifacts: Artifact[]) {
  if (project.visibility !== "public") {
    return [];
  }

  return artifacts.filter(
    (artifact) => artifact.projectId === project.id && artifact.isPublic,
  );
}
