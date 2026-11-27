"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiCode } from "react-icons/hi";

interface Project {
  _id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.liveUrl && <a className="portfolio-text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
      {project.githubUrl && <a className="portfolio-text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">Repository ↗</a>}
    </>
  );
}

export default function ProjectShowcase({ archive = false }: { archive?: boolean }) {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/projects?status=published", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Failed to load projects");
        const data = await response.json();
        setProjects(Array.isArray(data) ? data : []);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  const visible = projects?.filter((project) => !category || project.category === category);
  const categories = [...new Set(projects?.map((project) => project.category).filter(Boolean))];
  const Heading = archive ? "h1" : "h2";

  return (
    <section className={`portfolio-section portfolio-frame ${archive ? "portfolio-archive" : ""}`} aria-labelledby="work-title">
      <div className="portfolio-section-head" data-intro={archive ? "" : undefined} data-reveal={archive ? undefined : ""}>
        <Heading id="work-title">{archive ? "Project" : "Selected"} <em>{archive ? "archive." : "work."}</em></Heading>
        {!archive && <Link className="portfolio-text-link" href="/projects">All projects ↗</Link>}
      </div>

      {archive && categories.length > 0 && (
        <div className="portfolio-filters" role="group" aria-label="Filter projects">
          {["", ...categories].map((filter) => (
            <button type="button" key={filter} aria-pressed={category === filter} onClick={() => setCategory(filter)}>{filter || "All"}</button>
          ))}
        </div>
      )}

      {failed ? <p role="status">Projects are temporarily unavailable.</p>
        : projects === null ? <p role="status">Loading projects…</p>
        : !visible?.length ? <p role="status">No published projects.</p>
        : (
          <div className="portfolio-projects">
            {visible.map((project) => (
              <article key={project._id}>
                <button className="portfolio-project-image" type="button" onClick={() => setSelected(project)} aria-label={`View case study for ${project.title}`}>
                  {project.image
                    ? <Image src={project.image} fill alt="" sizes="(max-width: 680px) 92vw, (max-width: 1300px) 44vw, 580px" />
                    : <HiCode size={44} aria-hidden="true" />}
                </button>
                <p className="portfolio-kicker">{project.category || "Full stack"}</p>
                <h3>{project.title}</h3>
                <p className="portfolio-project-summary">{project.description}</p>
                {project.tags?.length > 0 && (
                  <ul className="portfolio-tags portfolio-card-tags" aria-label="Technologies">
                    {project.tags.slice(0, 3).map((tag, index) => <li key={`${tag}-${index}`}>{tag}</li>)}
                    {project.tags.length > 3 && <li>+{project.tags.length - 3}</li>}
                  </ul>
                )}
                <div className="portfolio-actions">
                  <button className="portfolio-text-link" type="button" onClick={() => setSelected(project)}>View case study ↗</button>
                  <ProjectLinks project={project} />
                </div>
              </article>
            ))}
          </div>
        )}

      <dialog className="portfolio-dialog" ref={dialog} aria-labelledby="case-study-title" onClose={() => setSelected(null)} data-lenis-prevent onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          event.currentTarget.close();
        }
      }}>
        {selected && (
          <>
            <form method="dialog"><button className="portfolio-text-link" type="submit">Close <span aria-hidden="true">×</span></button></form>
            <p className="portfolio-kicker">{selected.category || "Full stack"}</p>
            <h2 id="case-study-title">{selected.title}</h2>
            {selected.image && (
              <div className="portfolio-project-image"><Image src={selected.image} fill alt={selected.title} loading="eager" sizes="(max-width: 720px) 90vw, 650px" /></div>
            )}
            <p className="portfolio-case-description">{selected.description}</p>
            {selected.tags?.length > 0 && <ul className="portfolio-tags" aria-label="Technologies">{selected.tags.map((tag, index) => <li key={`${tag}-${index}`}>{tag}</li>)}</ul>}
            <div className="portfolio-actions"><ProjectLinks project={selected} /></div>
          </>
        )}
      </dialog>
    </section>
  );
}
