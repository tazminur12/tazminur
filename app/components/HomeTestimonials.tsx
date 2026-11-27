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

  return (
    <section className="portfolio-frame portfolio-section" aria-labelledby="quotes-title">
      <div className="portfolio-section-head">
        <h2 id="quotes-title">Client <em>testimonials.</em></h2>
        <Link href="/testimonials" className="portfolio-text-link">All testimonials ↗</Link>
      </div>
      <div className="portfolio-quotes">
        {testimonials.map(({ _id, name, role, content, rating }) => (
          <figure key={_id}>
            <span className="portfolio-rating" role="img" aria-label={`${rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => index < rating ? "★" : "☆").join("")}
            </span>
            <blockquote>{content}</blockquote>
            <figcaption>{name}{role && <span> · {role}</span>}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
