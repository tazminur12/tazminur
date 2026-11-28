"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export default function HomeTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/testimonials?status=published", { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => setTestimonials(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (!testimonials.length) return null;

  const [featured, ...rest] = testimonials;

  return (
    <section className="portfolio-frame portfolio-section" aria-labelledby="quotes-title" data-reveal>
      <div className="portfolio-section-head">
        <h2 id="quotes-title">
          Client <em>testimonials.</em>
        </h2>
        <Link href="/testimonials" className="portfolio-text-link">
          All testimonials ↗
        </Link>
      </div>

      <div className="portfolio-quotes-layout">
        <figure className="portfolio-quote-featured">
          <blockquote>“{featured.content}”</blockquote>
          <figcaption>
            {featured.name}
            {featured.role && <span> · {featured.role}</span>}
          </figcaption>
        </figure>

        {rest.length > 0 && (
          <div className="portfolio-quotes portfolio-quotes-side">
            {rest.map(({ _id, name, role, content }) => (
              <figure key={_id}>
                <blockquote>{content}</blockquote>
                <figcaption>
                  {name}
                  {role && <span> · {role}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
