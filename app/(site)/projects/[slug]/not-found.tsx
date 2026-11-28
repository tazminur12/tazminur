import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="portfolio-inner-page portfolio-frame">
      <p className="portfolio-kicker">404</p>
      <h1>
        Project <em>not found.</em>
      </h1>
      <p style={{ marginTop: 16, color: "var(--muted)", maxWidth: "42ch", lineHeight: 1.6 }}>
        This case study is unavailable or the link may have changed.
      </p>
      <div className="portfolio-actions">
        <Link className="portfolio-button" href="/projects">
          Back to projects <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
