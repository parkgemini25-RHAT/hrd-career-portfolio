export type Metric = {
  label: string;
  value: string;
  detail: string;
};

export type ChannelTarget = {
  name: string;
  description: string;
};

export type Profile = {
  id: string;
  slug: string;
  nameKo: string;
  nameEn: string;
  headline: string;
  strapline: string;
  location: string;
  email: string;
  summary: string;
  intro: string[];
  metrics: Metric[];
  channelTargets: ChannelTarget[];
};

export type CareerEntry = {
  id: string;
  organization: string;
  team: string;
  roleTitle: string;
  periodLabel: string;
  intro: string;
  bullets: string[];
  metrics: string[];
  orderIndex: number;
};

export type Skill = {
  id: string;
  category: string;
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  emphasis: string;
  orderIndex: number;
};

export type SourceType = "personal" | "company";
export type Visibility = "public" | "summary_only" | "private";
export type ArtifactType = "webapp" | "case_study" | "article" | "demo";

export type Project = {
  id: string;
  slug: string;
  title: string;
  sourceType: SourceType;
  visibility: Visibility;
  featured: boolean;
  organization: string;
  periodLabel: string;
  contribution: string;
  role: string;
  summary: string;
  problem: string;
  approach: string[];
  outcomes: string[];
  insight: string;
  coverTint: string;
};

export type Artifact = {
  id: string;
  projectId: string;
  artifactType: ArtifactType;
  url: string;
  title: string;
  summary: string;
  ogImage: string | null;
  favicon: string | null;
  domain: string;
  isPublic: boolean;
  sourceMode: "auto" | "manual";
};

export type PortfolioBundle = {
  profile: Profile;
  careerEntries: CareerEntry[];
  skills: Skill[];
  projects: Project[];
  artifacts: Artifact[];
};
