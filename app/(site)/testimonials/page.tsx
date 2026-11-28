"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import { email } from "@/lib/portfolio-links";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  order?: number;
}

function regionFromRole(role: string) {
  const value = role.toLowerCase();
  if (value.includes("australia") || value.includes("sydney") || value.includes("brisbane") || value.includes("gold coast")) {
    return "Australia";
  }
  if (value.includes("canada") || value.includes("toronto") || value.includes("lts")) {
    return "Canada";
  }
  return "Bangladesh";
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [region, setRegion] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/testimonials?status=published", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Failed to load testimonials");
        const data = await response.json();
        setTestimonials(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const visible = testimonials?.filter((item) => {
    if (!region) return true;
    return regionFromRole(item.role) === region;
  });

  const featured = visible?.[0];
  const rest = visible?.slice(1) ?? [];

  return (
    <section id="testimonials" className="portfolio-inner-page">
      <div className="portfolio-frame">
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Client"
            accent="testimonials."
            description="Feedback from founders and operators in Australia, Canada, and Bangladesh — written around products we actually shipped together."
          />

          <div className="portfolio-filters" role="group" aria-label="Filter by region">
            {["", "Australia", "Canada", "Bangladesh"].map((filter) => (
              <button
                key={filter || "all"}
                type="button"
                aria-pressed={region === filter}
                onClick={() => setRegion(filter)}
              >
                {filter || "All"}
              </button>
            ))}
          </div>
        </div>

        {failed ? (
          <p role="status">Testimonials are temporarily unavailable.</p>
        ) : testimonials === null ? (
          <p role="status">Loading testimonials…</p>
        ) : !visible?.length ? (
          <p role="status">No published testimonials in this filter.</p>
        ) : (
          <>
            {featured && (
              <figure className="portfolio-quote-featured portfolio-testimonial-featured" data-reveal>
                <p className="portfolio-kicker">
                  {regionFromRole(featured.role)} · Featured
                </p>
                <blockquote>“{featured.content}”</blockquote>
                <figcaption>
                  <span className="portfolio-testimonial-avatar" aria-hidden="true">
                    {featured.name.charAt(0)}
                  </span>
                  <span>
                    <strong>{featured.name}</strong>
                    <span>{featured.role}</span>
                  </span>
                </figcaption>
              </figure>
            )}

            {rest.length > 0 && (
              <div className="portfolio-testimonial-grid">
                {rest.map((item, index) => (
                  <figure
                    key={item._id}
                    className="portfolio-testimonial-card"
                    style={{ ["--i" as string]: index }}
                  >
                    <p className="portfolio-kicker">{regionFromRole(item.role)}</p>
                    <blockquote>“{item.content}”</blockquote>
                    <figcaption>
                      <span className="portfolio-testimonial-avatar" aria-hidden="true">
                        {item.name.charAt(0)}
                      </span>
                      <span>
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </>
        )}

        <aside className="portfolio-skills-note" data-reveal>
          <p className="portfolio-kicker">Work with me</p>
          <p>
            If you’re building a product or rebuilding a revenue-critical site, I’d
            love to hear what you’re shipping next.
          </p>
          <div className="portfolio-actions">
            <Link className="portfolio-button" href="/contact">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
            <a className="portfolio-text-link" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
