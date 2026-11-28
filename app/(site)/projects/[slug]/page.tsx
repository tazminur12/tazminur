import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiCode } from "react-icons/hi";

import {
  getAdjacentProjects,
  getPublishedProjects,
} from "@/lib/projects";
import {
  projectHref,
  projectYear,
  slugifyProjectTitle,
} from "@/lib/project-utils";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://tazminur.me";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const projects = await getPublishedProjects();
    return projects.map((project) => ({
      slug: slugifyProjectTitle(project.title),
    }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getAdjacentProjects(slug)).current;
  if (!project) {
    return { title: "Project not found" };
  }

  const description = project.description.replace(/\s+/g, " ").trim().slice(0, 160);
  const url = `${SITE_URL}${projectHref(project)}`;

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} | Tazminur Rahman Tanim`,
      description,
      url,
      images: project.image
        ? [{ url: project.image, width: 1200, height: 630, alt: project.title }]
        : [{ url: "/api/og", width: 1200, height: 630, alt: project.title }],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const { current: project, previous, next } = await getAdjacentProjects(slug);
  if (!project) notFound();

  const year = projectYear(project);

  return (
    <article className="portfolio-inner-page portfolio-frame portfolio-case">
      <nav className="portfolio-case-nav" aria-label="Case study">
        <Link className="portfolio-text-link" href="/projects">
          ← All projects
        </Link>
        {year && <span className="portfolio-case-year">{year}</span>}
      </nav>

      <header className="portfolio-case-header">
        <p className="portfolio-kicker">
          {project.category || "Full stack"}
          {project.order != null && project.order > 0 && project.order <= 3 ? " · Featured" : ""}
        </p>
        <h1>{project.title}</h1>
        <div className="portfolio-actions">
          {project.liveUrl && (
            <a
              className="portfolio-button"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              className="portfolio-text-link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Repository ↗
            </a>
          )}
        </div>
      </header>

      <div className="portfolio-case-media">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            priority
            className="portfolio-case-media-image"
            sizes="(max-width: 1264px) 92vw, 1264px"
          />
        ) : (
          <div className="portfolio-case-media-fallback" aria-hidden="true">
            <HiCode size={56} />
          </div>
        )}
      </div>

      <div className="portfolio-case-body">
        <section aria-labelledby="case-overview-title">
          <h2 id="case-overview-title">Overview</h2>
          <p className="portfolio-case-description">{project.description}</p>
        </section>

        {project.tags.length > 0 && (
          <section aria-labelledby="case-stack-title">
            <h2 id="case-stack-title">Stack</h2>
            <ul className="portfolio-tags" aria-label="Technologies">
              {project.tags.map((tag, index) => (
                <li key={`${tag}-${index}`}>{tag}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <nav className="portfolio-case-adjacent" aria-label="More projects">
        {previous ? (
          <Link className="portfolio-case-adjacent-link" href={projectHref(previous)}>
            <span className="portfolio-kicker">Previous</span>
            <span>{previous.title}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link className="portfolio-case-adjacent-link is-next" href={projectHref(next)}>
            <span className="portfolio-kicker">Next</span>
            <span>{next.title}</span>
          </Link>
        ) : <span />}
      </nav>
    </article>
  );
}
