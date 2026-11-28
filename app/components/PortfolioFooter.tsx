"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { email, navigation, socials } from "@/lib/portfolio-links";

const studioLinks = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Certificates", href: "/certificates" },
  { label: "Testimonials", href: "/testimonials" },
];

const workLinks = navigation.filter(({ href }) =>
  ["/", "/projects", "/contact"].includes(href)
);

export default function PortfolioFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-frame">
        <div className="portfolio-footer-cta" data-reveal>
          <p className="portfolio-kicker">Next step</p>
          <h2>
            Let’s build something <em>that lasts.</em>
          </h2>
          <div className="portfolio-actions">
            <Link className="portfolio-button portfolio-footer-button" href="/contact">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
            <a className="portfolio-text-link" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>

        <div className="portfolio-footer-grid">
          <div>
            <Link href="/" className="portfolio-brand">
              Tanim<span>.</span>dev
            </Link>
            <p>
              Full-stack developer & founder of Algowave Agency. Building
              production web products for teams in Bangladesh and Australia.
            </p>
            <p className="portfolio-footer-meta">
              Bangladesh · Remote-friendly · Available for freelance
            </p>
          </div>

          <div>
            <p className="portfolio-kicker">Work</p>
            <nav aria-label="Footer work">
              {workLinks.map(({ label, href }) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="portfolio-kicker">Studio</p>
            <nav aria-label="Footer studio">
              {studioLinks.map(({ label, href }) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="portfolio-kicker">Elsewhere</p>
            <nav aria-label="Social links">
              {socials.map(([label, href]) => (
                <a href={href} key={href} target="_blank" rel="noopener noreferrer">
                  {label} ↗
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="portfolio-footer-base">
          <p>© {new Date().getFullYear()} Tazminur Rahman Tanim</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>

      <a
        href="#top"
        className={`portfolio-back-top${showTop ? " is-visible" : ""}`}
        aria-label="Back to top"
      >
        ↑
      </a>
    </footer>
  );
}
