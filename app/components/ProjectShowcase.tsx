"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiCode } from "react-icons/hi";

import {
  projectHref,
  projectSummary,
  projectYear,
  type PortfolioProject,
} from "@/lib/project-utils";

const FEATURED_HOME_COUNT = 6;

function ProjectLinks({ project }: { project: PortfolioProject }) {
  return (
    <>
      {project.liveUrl && (
        <a
          className="portfolio-text-link"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live site ↗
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
    </>
  );
}

export default function ProjectShowcase({ archive = false }: { archive?: boolean }) {
  const [projects, setProjects] = useState<PortfolioProject[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [category, setCategory] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/projects?status=published", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Failed to load projects");
        const data = await response.json();
        setProjects(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const filtered = projects?.filter(
    (project) => !category || project.category === category
  );
  const visible = archive
    ? filtered
    : filtered?.slice(0, FEATURED_HOME_COUNT);
  const categories = [
    ...new Set(projects?.map((project) => project.category).filter(Boolean)),
  ];
  const Heading = archive ? "h1" : "h2";

  return (
    <section
      className={`portfolio-section portfolio-frame ${archive ? "portfolio-archive" : ""}`}
      aria-labelledby="work-title"
    >
      <div
        className="portfolio-section-head"
        data-intro={archive ? "" : undefined}
        data-reveal={archive ? undefined : ""}
      >
        <Heading id="work-title">
          {archive ? "Project" : "Selected"}{" "}
          <em>{archive ? "archive." : "work."}</em>
        </Heading>
        {!archive && (
          <Link className="portfolio-text-link" href="/projects">
            All projects ↗
          </Link>
        )}
      </div>

      {archive && categories.length > 0 && (
        <div className="portfolio-filters" role="group" aria-label="Filter projects">
          {["", ...categories].map((filter) => (
            <button
              type="button"
              key={filter || "all"}
              aria-pressed={category === filter}
              onClick={() => setCategory(filter)}
            >
              {filter || "All"}
            </button>
          ))}
        </div>
      )}

      {failed ? (
        <p role="status">Projects are temporarily unavailable.</p>
      ) : projects === null ? (
        <p role="status">Loading projects…</p>
      ) : !visible?.length ? (
        <p role="status">No published projects.</p>
      ) : (
        <div className={`portfolio-projects${!archive ? " is-home" : ""}`}>
          {visible.map((project, index) => {
            const href = projectHref(project);
            const year = projectYear(project);
            const featured =
              (project.order != null && project.order > 0 && project.order <= 3) ||
              (!archive && index < 3);
            const lead = !archive && index === 0;

            return (
              <article
                key={project._id}
                className={[featured ? "is-featured" : "", lead ? "is-lead" : ""]
                  .filter(Boolean)
                  .join(" ") || undefined}
                style={{ ["--i" as string]: index }}
              >
                <Link
                  className="portfolio-project-image"
                  href={href}
                  aria-label={`View case study for ${project.title}`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      fill
                      alt=""
                      sizes={
                        lead
                          ? "(max-width: 680px) 92vw, 1264px"
                          : "(max-width: 680px) 92vw, (max-width: 1300px) 44vw, 580px"
                      }
                    />
                  ) : (
                    <HiCode size={44} aria-hidden="true" />
                  )}
                  <span className="portfolio-project-overlay" aria-hidden="true">
                    View case study →
                  </span>
                </Link>

                <div className={lead ? "portfolio-project-lead-copy" : undefined}>
                  <div className="portfolio-project-meta">
                    <p className="portfolio-kicker">
                      {featured && <span className="portfolio-featured-mark">Featured · </span>}
                      {project.category || "Full stack"}
                      {year ? ` · ${year}` : ""}
                    </p>
                  </div>

                  <h3>
                    <Link href={href}>{project.title}</Link>
                  </h3>
                  <p className="portfolio-project-summary">
                    {projectSummary(project.description, lead ? 220 : 160)}
                  </p>
                  {project.tags?.length > 0 && (
                    <ul className="portfolio-tags portfolio-card-tags" aria-label="Technologies">
                      {project.tags.slice(0, lead ? 5 : 3).map((tag, tagIndex) => (
                        <li key={`${tag}-${tagIndex}`}>{tag}</li>
                      ))}
                      {project.tags.length > (lead ? 5 : 3) && (
                        <li>+{project.tags.length - (lead ? 5 : 3)}</li>
                      )}
                    </ul>
                  )}
                  <div className="portfolio-actions">
                    <Link className="portfolio-text-link" href={href}>
                      View case study ↗
                    </Link>
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!archive && projects && projects.length > FEATURED_HOME_COUNT && (
        <div className="portfolio-projects-more">
          <Link className="portfolio-button" href="/projects">
            Browse all {projects.length} projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      )}
    </section>
  );
}
