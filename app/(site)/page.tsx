import Link from "next/link";
import Hero from "../components/Hero";
import HomeStats from "../components/HomeStats";
import ProjectShowcase from "../components/ProjectShowcase";
import HomeTestimonials from "../components/HomeTestimonials";
import StackMarquee from "../components/StackMarquee";
import { email } from "@/lib/portfolio-links";

const services = [
  {
    title: "Full-stack product engineering",
    description:
      "Ship production web apps end-to-end — Next.js interfaces, Nest/Node APIs, auth, billing, and reliable deploys.",
  },
  {
    title: "Conversion-focused interfaces",
    description:
      "Clear hierarchy, fast pages, and purposeful motion so visitors understand the offer and take the next step.",
  },
  {
    title: "Data models & API design",
    description:
      "Clean schemas, validated server actions, and APIs that stay maintainable as features and traffic grow.",
  },
  {
    title: "Launch & operations",
    description:
      "Hosting, monitoring, email/SMS integrations, and the small ops details that keep a live product stable.",
  },
];

const process = [
  {
    title: "Discover",
    description:
      "Clarify goals, users, constraints, and success metrics before a single screen is designed.",
  },
  {
    title: "Design",
    description:
      "Map flows and interface hierarchy so the product feels intentional on every breakpoint.",
  },
  {
    title: "Build",
    description:
      "Ship in focused milestones with production-ready architecture, not throwaway prototypes.",
  },
  {
    title: "Launch",
    description:
      "Deploy, wire integrations, and stay available for the polish that only shows up after go-live.",
  },
];

const engagements = [
  {
    title: "Project build",
    description:
      "A defined scope — marketing site, SaaS module, or full product — from kickoff to launch.",
  },
  {
    title: "Product retainer",
    description:
      "Ongoing engineering for roadmaps that move weekly: features, fixes, and performance.",
  },
  {
    title: "Studio partnership",
    description:
      "Through Algowave Agency — coordinated delivery when you need design + engineering together.",
  },
];

const domains = [
  "EdTech & exams",
  "Travel / OTA",
  "E-commerce",
  "Health & wellness",
  "Cleaning SaaS",
  "Agency & portfolio",
];

export default function Home() {
  return (
    <>
      <Hero />
      <HomeStats />
      <StackMarquee />

      <ProjectShowcase />

      <section className="portfolio-band" data-reveal>
        <div className="portfolio-frame portfolio-band-inner">
          <p className="portfolio-kicker">Currently</p>
          <p className="portfolio-band-copy">
            Building for Bangladesh & Australia · Open for new projects
          </p>
          <Link className="portfolio-text-link" href="/contact">
            Say hello ↗
          </Link>
        </div>
      </section>

      <section
        className="portfolio-section portfolio-frame"
        aria-labelledby="process-title"
      >
        <div className="portfolio-section-head" data-reveal>
          <h2 id="process-title">
            How I <em>work.</em>
          </h2>
          <p className="portfolio-section-note">
            A calm, transparent process — fewer surprises, clearer milestones.
          </p>
        </div>
        <ol className="portfolio-process">
          {process.map(({ title, description }, index) => (
            <li key={title} data-reveal>
              <span className="portfolio-kicker">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="portfolio-section portfolio-frame"
        aria-labelledby="engage-title"
      >
        <div className="portfolio-section-head" data-reveal>
          <h2 id="engage-title">
            Ways to <em>collaborate.</em>
          </h2>
          <Link className="portfolio-text-link" href="/contact">
            Start a conversation ↗
          </Link>
        </div>
        <div className="portfolio-engage">
          {engagements.map(({ title, description }, index) => (
            <article key={title} data-reveal>
              <p className="portfolio-kicker">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="portfolio-domains" data-reveal>
          <p className="portfolio-kicker">Domains shipped</p>
          <ul>
            {domains.map((domain) => (
              <li key={domain}>{domain}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="portfolio-section portfolio-frame"
        aria-labelledby="expertise-title"
      >
        <div className="portfolio-section-head" data-reveal>
          <h2 id="expertise-title">
            What I <em>do.</em>
          </h2>
          <Link className="portfolio-text-link" href="/skills">
            Explore my stack ↗
          </Link>
        </div>
        <div className="portfolio-services">
          {services.map(({ title, description }, index) => (
            <article key={title} data-reveal>
              <p className="portfolio-kicker">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <HomeTestimonials />

      <section className="portfolio-contact">
        <div className="portfolio-frame" data-reveal>
          <h2>
            Let’s build <em>together.</em>
          </h2>
          <div className="portfolio-actions">
            <Link className="portfolio-button" href="/contact">
              Start a project <span aria-hidden="true">↗</span>
            </Link>
            <a className="portfolio-text-link" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
