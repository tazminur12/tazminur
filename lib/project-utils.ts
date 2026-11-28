export type PortfolioProject = {
  _id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  order?: number;
  createdAt?: string | Date;
};

export function slugifyProjectTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function projectHref(project: Pick<PortfolioProject, "title">): string {
  return `/projects/${slugifyProjectTitle(project.title)}`;
}

export function projectYear(project: Pick<PortfolioProject, "createdAt">): string | null {
  if (!project.createdAt) return null;
  const date = new Date(project.createdAt);
  if (Number.isNaN(date.getTime())) return null;
  return String(date.getFullYear());
}

export function projectSummary(description: string, max = 160): string {
  const clean = description.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).replace(/\s+\S*$/, "")}…`;
}
