import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import {
  slugifyProjectTitle,
  type PortfolioProject,
} from "@/lib/project-utils";

function serialize(project: {
  _id: { toString(): string };
  title: string;
  description?: string;
  category?: string;
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  order?: number;
  createdAt?: Date;
}): PortfolioProject {
  return {
    _id: project._id.toString(),
    title: project.title,
    description: project.description || "",
    category: project.category || "Full Stack",
    tags: project.tags || [],
    liveUrl: project.liveUrl || "",
    githubUrl: project.githubUrl || "",
    image: project.image || "",
    order: project.order ?? 0,
    createdAt: project.createdAt?.toISOString?.() ?? project.createdAt,
  };
}

export async function getPublishedProjects(): Promise<PortfolioProject[]> {
  await connectDB();
  const projects = await Project.find({ status: "published" })
    .sort({ order: 1, createdAt: -1 })
    .lean();
  return projects.map(serialize);
}

export async function getProjectBySlug(
  slug: string
): Promise<PortfolioProject | null> {
  const projects = await getPublishedProjects();
  return projects.find((project) => slugifyProjectTitle(project.title) === slug) ?? null;
}

export async function getAdjacentProjects(slug: string): Promise<{
  previous: PortfolioProject | null;
  next: PortfolioProject | null;
  current: PortfolioProject | null;
}> {
  const projects = await getPublishedProjects();
  const index = projects.findIndex(
    (project) => slugifyProjectTitle(project.title) === slug
  );
  if (index < 0) {
    return { previous: null, next: null, current: null };
  }
  return {
    current: projects[index],
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
