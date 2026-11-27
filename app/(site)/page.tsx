import Link from "next/link";
import Hero from "../components/Hero";
import ProjectShowcase from "../components/ProjectShowcase";
import HomeTestimonials from "../components/HomeTestimonials";
import { email } from "@/lib/portfolio-links";

const services = [
  {
    title: "Full Stack Web Engineering",
    description:
      "Enterprise-grade React 19 & Next.js 16 architectures built with scalable serverless endpoints, atomic state, and edge caching.",
  },
  {
    title: "Fluid 3D UI & Ergonomics",
    description:
      "Awwwards-caliber interfaces featuring zero-gravity physical micro-interactions, Framer Motion springs, and responsive precision.",
  },
  {
    title: "Scalable Data & API Design",
    description:
      "High-throughput REST and GraphQL pipelines engineered with MongoDB Atlas, Mongoose schemas, and automated indexes.",
  },
  {
    title: "Cloud & DevSecOps",
    description:
      "Continuous CI/CD deployments on Vercel, Dockerized environments, SSL hardening, and automated performance optimization.",
  },
];

const stats = [
  { value: "50+", label: "Systems Deployed" },
  { value: "3+", label: "Years Experience" },
  { value: "30+", label: "Satisfied Clients" },
  { value: "10+", label: "Verified Licenses" },
];


export default function Home() {
  return (
    <>
      <Hero />
      <dl className="portfolio-frame portfolio-stats">
        {stats.map(({ value, label }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>

      <ProjectShowcase />

      <section className="portfolio-section portfolio-frame" aria-labelledby="expertise-title">
        <div className="portfolio-section-head" data-reveal>
          <h2 id="expertise-title">What I <em>do.</em></h2>
          <Link className="portfolio-text-link" href="/skills">Explore my stack ↗</Link>
        </div>
        <div className="portfolio-services">
          {services.map(({ title, description }) => (
            <article key={title}>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <HomeTestimonials />

      <section className="portfolio-contact">
        <div className="portfolio-frame" data-reveal>
          <h2>Let’s build <em>together.</em></h2>
          <div className="portfolio-actions">
            <Link className="portfolio-button" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
            <a className="portfolio-text-link" href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
