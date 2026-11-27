"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiCode,
  HiBriefcase,
  HiAcademicCap,
  HiUsers,
  HiArrowRight,
  HiDownload,
  HiLightningBolt,
  HiShieldCheck,
  HiGlobe,
} from "react-icons/hi";
import {
  SiNextdotjs,
  SiTypescript,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import MagneticButton from "../../components/motion/MagneticButton";

const stats = [
  {
    icon: HiCode,
    label: "Projects Completed",
    value: "50+",
    detail: "High-impact web apps",
  },
  {
    icon: HiBriefcase,
    label: "Years Experience",
    value: "3+",
    detail: "Continuous production code",
  },
  {
    icon: HiAcademicCap,
    label: "Certifications",
    value: "10+",
    detail: "Verified credentials",
  },
  {
    icon: HiUsers,
    label: "Happy Clients",
    value: "30+",
    detail: "Worldwide collaborators",
  },
];

const experience = [
  {
    role: "Website & Backend Developer",
    company: "Serene Facility Group",
    period: "Present",
    tag: "Full-time · Remote",
    description:
      "Developing websites and backend systems as part of the Digital Services team at Serene Facility Group in Brisbane, Australia.",
  },
  {
    role: "Founder & CEO",
    company: "Algowave Agency",
    period: "2024 — Present",
    tag: "Leadership & Enterprise Architecture",
    description:
      "Directing Algowave Agency — a high-velocity digital agency delivering scalable full-stack web architectures, product design, and digital acceleration strategies for startups and enterprise clients worldwide.",
    achievements: [
      "Orchestrated 20+ bespoke client deployments with zero critical downtime.",
      "Architected enterprise Next.js systems with serverless backends and edge caching.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "Flyoval Limited",
    period: "Aug 2025 — Present",
    tag: "Core Engineering",
    description:
      "Engineering robust full-stack solutions using React, Next.js, Node.js, and MongoDB Atlas. Collaborating within agile cross-functional pods to deploy scalable features, RESTful microservices, and secure auth flows.",
    achievements: [
      "Optimized MongoDB aggregation pipelines, slashing database query latency by 35%.",
      "Built resilient modular UI design systems adhering to strict accessibility standards.",
    ],
  },
];

const coreCapabilities = [
  {
    title: "Next.js 16 & React 19 Ecosystems",
    desc: "Server Components (RSC), Streaming SSR, ISR, and modern React compiler ergonomics.",
    icon: SiNextdotjs,
  },
  {
    title: "Strict Full-Stack TypeScript",
    desc: "End-to-end type safety, shared Zod schemas, zero type drift, and predictive DX.",
    icon: SiTypescript,
  },
  {
    title: "Scalable Database & Pipeline Design",
    desc: "MongoDB Atlas aggregation, PostgreSQL relational models, indexing, and Prisma ORM.",
    icon: SiMongodb,
  },
  {
    title: "Fluid 3D UI & Micro-Interactions",
    desc: "Physics-based Framer Motion springs, GPU-accelerated transforms, and OLED glassmorphism.",
    icon: SiTailwindcss,
  },
  {
    title: "REST & GraphQL API Gateways",
    desc: "Stateless microservices, secure JWT/JOSE authentication, and webhook telemetry.",
    icon: HiLightningBolt,
  },
  {
    title: "DevSecOps & Cloud Hardening",
    desc: "Docker containerization, CI/CD automated test suites, Edge middleware, and AWS/Vercel pipelines.",
    icon: HiShieldCheck,
  },
];

export default function AboutPage() {

  return (
    <section id="about" className="portfolio-inner-page">

      <div className="portfolio-frame">
        {/* ─── Header Section ─── */}
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="About"
            accent="me."
            description="Bridging the gap between ambitious product visions, resilient full-stack architectures, and zero-gravity UI ergonomics."
          />
        </div>

        {/* ─── Profile Portal & Bio Split ─── */}
        <div className="mb-24 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="portfolio-portrait portfolio-about-portrait lg:col-span-5" data-reveal>
            <div className="portfolio-portrait-stage">
              <div className="portfolio-portrait-plane" aria-hidden="true" />
              <div className="portfolio-portrait-image">
                <Image src="/tanim.jpeg" alt="Tazminur Rahman Tanim" fill sizes="(max-width: 640px) 76vw, 380px" />
              </div>
            </div>
            <figcaption><span>Dhaka, Bangladesh</span><Link href="/contact">Get in touch ↗</Link></figcaption>
          </figure>

          {/* Right: Dynamic Narrative & Bio (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-[var(--accent)] uppercase">
              <span>01 // THE ARCHITECT</span>
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--ink)] tracking-tight leading-tight">
              Full Stack Web Developer &amp;{" "}
              <em className="portfolio-serif">Agency Founder</em>
            </h3>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
              <p>
                I&apos;m <span className="font-bold text-[var(--ink)]">Tazminur Rahman Tanim</span> — an engineer
                obsessed with building weightless, high-throughput digital systems. Currently, I serve as the{" "}
                <span className="font-semibold text-[var(--accent)]">Founder &amp; CEO of Algowave Agency</span> and engineer production web applications as a{" "}
                <span className="font-semibold text-[var(--accent)]">MERN Stack Developer at Flyoval Limited</span>.
              </p>
              <p>
                My engineering philosophy centers on <span className="text-[var(--ink)] font-medium">clean modular architecture, server-first data streams, and physics-driven micro-interactions</span>.
                I specialize in taking complex product requirements and distilling them into elegant, type-safe Next.js 16 platforms with sub-second page loads and zero layout shifts.
              </p>
              <p>
                Beyond code, I possess an entrepreneurial drive. At Algowave, I direct a distributed talent pod
                delivering end-to-end digital solutions, branding systems, and growth strategies for ambitious startups and organizations worldwide.
              </p>
            </div>

            {/* Magnetic CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <MagneticButton intensity={0.35}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-none portfolio-button px-7 py-3.5 text-xs sm:text-sm font-semibold transition-all hover:scale-102"
                >
                  <span>Let&apos;s Work Together</span>
                  <HiArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton intensity={0.25}>
                <a
                  href="https://drive.google.com/file/d/1tF52nFZzYk5XOIrwqXKpi2Mecr_mKVAB/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-none portfolio-control hover:bg-[var(--wash)] px-6 py-3.5 text-xs sm:text-sm font-medium text-[var(--muted)] border border-[var(--line)] transition-all hover:border-[var(--line)] hover:text-[var(--ink)]"
                >
                  <HiDownload size={15} className="text-[var(--accent)]" />
                  <span>Download Curriculum Vitae</span>
                </a>
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* ─── Bento Metrics Grid ─── */}
        <div className="mb-24">
          <h3 className="text-2xl font-bold tracking-tight mb-6">Experience in numbers</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
              >
                <div className="portfolio-panel group p-6 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="flex h-11 w-11 items-center justify-center portfolio-icon"
                    >
                      <stat.icon size={20} />
                    </div>
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-[var(--ink)] tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[var(--muted)] mt-1">
                      {stat.label}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--accent)] mt-1">
                      {stat.detail}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ─── Professional Journey & Experience Timeline ─── */}
        <div className="mb-24 grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Timeline Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <h4 className="text-2xl sm:text-3xl font-black text-[var(--ink)] mt-1">
                Professional Journey
              </h4>
            </div>

            <ol className="portfolio-timeline">
              {experience.map((entry) => (
                <li key={entry.role}>
                  <article data-reveal>
                    <p className="portfolio-kicker">{entry.period}</p>
                    <h5>{entry.role} · {entry.company}</h5>
                    <p className="portfolio-timeline-specialty">{entry.tag}</p>
                    <p>{entry.description}</p>
                    {entry.achievements?.length ? (
                      <ul>{entry.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                    ) : null}
                  </article>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Technical Competencies & Methodology Matrix (5 cols) */}
          <div className="lg:col-span-5">
            <div className="mb-8">
              <h4 className="text-2xl sm:text-3xl font-black text-[var(--ink)] mt-1">
                Core Architectural Pillars
              </h4>
            </div>

            <div className="space-y-4">
              {coreCapabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <div className="portfolio-panel group p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-none bg-[var(--wash)] border border-[var(--line)] shrink-0 mt-0.5">
                        <cap.icon size={20} className="text-[var(--accent)]" />
                      </div>
                      <div>
                        <h6 className="text-sm font-bold text-[var(--ink)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                          {cap.title}
                        </h6>
                        <p className="text-xs text-[var(--muted)] leading-relaxed">
                          {cap.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Philosophy Terminal Card */}
            <div className="mt-6">
              <div className="portfolio-panel group p-5">
                <div className="flex items-center gap-2 mb-2 text-[var(--accent)] text-xs font-mono">
                  <HiGlobe size={14} />
                  <span>FOUNDER COMMITMENT</span>
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed font-sans italic">
                  &ldquo;We don&apos;t just ship features — we architect enduring digital assets that scale seamlessly with your vision and user demands.&rdquo;
                </p>
                <div className="mt-2 text-[10px] font-mono text-[var(--muted)]">
                  TAZMINUR RAHMAN TANIM &bull; ALGOWAVE AGENCY
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
