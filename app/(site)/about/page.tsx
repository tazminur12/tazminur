"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import { resume } from "@/lib/portfolio-links";

const stats = [
  { value: "50+", label: "Projects shipped" },
  { value: "3+", label: "Years experience" },
  { value: "30+", label: "Clients served" },
  { value: "10+", label: "Certifications" },
];

const experience = [
  {
    role: "Website & Backend Developer",
    company: "Serene Facility Group",
    period: "Present",
    tag: "Full-time · Remote · Australia",
    description:
      "Building websites and backend systems for Serene Facility Group in Brisbane — cleaning-business products, marketing sites, and internal tooling.",
  },
  {
    role: "Founder & CEO",
    company: "Algowave Agency",
    period: "2024 — Present",
    tag: "Agency · Product delivery",
    description:
      "Running Algowave Agency — full-stack product work, conversion-focused websites, and digital systems for startups and growing businesses.",
    achievements: [
      "Delivered 20+ client launches across marketing sites, SaaS, and e-commerce.",
      "Led Next.js architectures with auth, billing, CMS, and reliable deploys.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Flyoval Limited",
    period: "Aug 2025 — Present",
    tag: "Product engineering",
    description:
      "Building production features for Flyoval’s travel platform with React, Next.js, Node.js, and MongoDB — auth, booking flows, and scalable APIs.",
    achievements: [
      "Improved MongoDB query paths and cut latency on key read flows by ~35%.",
      "Shipped modular UI systems with accessibility and responsive polish.",
    ],
  },
];

const focusAreas = [
  {
    title: "Full-stack product builds",
    desc: "Next.js frontends, Nest/Node APIs, auth, billing, and launch-ready infrastructure.",
  },
  {
    title: "Conversion & brand sites",
    desc: "Clear hierarchy, fast pages, and SEO/PPC landings that turn visitors into enquiries.",
  },
  {
    title: "Multi-tenant SaaS",
    desc: "Roles, workspaces, dashboards, and server-side entitlements for real business workflows.",
  },
  {
    title: "Data & integrations",
    desc: "Postgres/Mongo models, Stripe, email/SMS, media storage, and webhook-driven ops.",
  },
];

const domains = [
  "EdTech",
  "Travel / OTA",
  "E-commerce",
  "Health",
  "Cleaning SaaS",
  "Agency sites",
];

export default function AboutPage() {
  return (
    <section id="about" className="portfolio-inner-page">
      <div className="portfolio-frame">
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="About"
            accent="me."
            description="Full-stack developer and founder of Algowave Agency — shipping production web products for teams in Bangladesh and Australia."
          />
        </div>

        <div className="portfolio-about-intro">
          <figure className="portfolio-portrait portfolio-about-portrait" data-reveal>
            <div className="portfolio-portrait-stage">
              <div className="portfolio-portrait-plane" aria-hidden="true" />
              <div className="portfolio-portrait-image">
                <Image
                  src="/tanim.jpeg"
                  alt="Tazminur Rahman Tanim"
                  fill
                  sizes="(max-width: 640px) 76vw, 380px"
                />
                <span className="portfolio-portrait-grain" aria-hidden="true" />
              </div>
            </div>
            <figcaption>
              <span>Dhaka, Bangladesh</span>
              <Link href="/contact">Get in touch ↗</Link>
            </figcaption>
          </figure>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="portfolio-about-bio"
          >
            <p className="portfolio-kicker">Profile</p>
            <h2>
              Full-stack developer & <em>agency founder</em>
            </h2>

            <div className="portfolio-about-copy">
              <p>
                I’m <strong>Tazminur Rahman Tanim</strong> — I design and build production
                web applications with Next.js, TypeScript, and modern full-stack
                tooling. I’m the founder of <strong>Algowave Agency</strong>, and I
                also build product systems at <strong>Flyoval Limited</strong> and{" "}
                <strong>Serene Facility Group</strong>.
              </p>
              <p>
                My focus is practical product quality: clean architecture, clear UX,
                reliable APIs, and launches that stay maintainable after day one —
                whether that’s a marketing site, e-commerce store, or multi-tenant SaaS.
              </p>
              <p>
                Through Algowave I help founders and operators ship faster with a
                small, focused delivery process — from discovery through deploy.
              </p>
            </div>

            <div className="portfolio-actions">
              <Link className="portfolio-button" href="/contact">
                Let’s work together <span aria-hidden="true">↗</span>
              </Link>
              <a
                className="portfolio-text-link"
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                View résumé ↗
              </a>
            </div>
          </motion.div>
        </div>

        <dl className="portfolio-stats portfolio-about-stats" data-reveal>
          {stats.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="portfolio-about-split">
          <div>
            <div className="portfolio-about-block-head" data-reveal>
              <p className="portfolio-kicker">Experience</p>
              <h2>
                Professional <em>journey.</em>
              </h2>
            </div>

            <ol className="portfolio-timeline">
              {experience.map((entry) => (
                <li key={`${entry.company}-${entry.role}`}>
                  <article data-reveal>
                    <p className="portfolio-kicker">{entry.period}</p>
                    <h5>
                      {entry.role} · {entry.company}
                    </h5>
                    <p className="portfolio-timeline-specialty">{entry.tag}</p>
                    <p>{entry.description}</p>
                    {entry.achievements?.length ? (
                      <ul>
                        {entry.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="portfolio-about-block-head" data-reveal>
              <p className="portfolio-kicker">Focus</p>
              <h2>
                What I <em>bring.</em>
              </h2>
            </div>

            <div className="portfolio-about-focus">
              {focusAreas.map((item, index) => (
                <article key={item.title} data-reveal>
                  <p className="portfolio-kicker">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>

            <blockquote className="portfolio-about-quote" data-reveal>
              <p>
                “Ship products that feel clear on day one — and still hold up when
                the roadmap gets real.”
              </p>
              <footer>Tazminur Rahman Tanim · Algowave Agency</footer>
            </blockquote>
          </div>
        </div>

        <div className="portfolio-domains portfolio-about-domains" data-reveal>
          <p className="portfolio-kicker">Domains</p>
          <ul>
            {domains.map((domain) => (
              <li key={domain}>{domain}</li>
            ))}
          </ul>
        </div>

        <aside className="portfolio-skills-note portfolio-about-note" data-reveal>
          <p className="portfolio-kicker">Next</p>
          <p>
            Have a product, rebuild, or launch window coming up? Let’s talk scope,
            timeline, and the cleanest path to ship.
          </p>
          <div className="portfolio-actions">
            <Link className="portfolio-button" href="/contact">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
            <Link className="portfolio-text-link" href="/projects">
              Browse projects ↗
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
