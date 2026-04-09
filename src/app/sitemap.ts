import type { MetadataRoute } from "next";
import { getVisibleProjects } from "@/lib/portfolio-data";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getVisibleProjects();
  const base = getSiteUrl();

  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/career`, lastModified: new Date() },
    { url: `${base}/portfolio`, lastModified: new Date() },
    ...projects.map((project) => ({
      url: `${base}/portfolio/${project.slug}`,
      lastModified: new Date(),
    })),
  ];
}
