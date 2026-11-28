"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import { email } from "@/lib/portfolio-links";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiDocker,
  SiCloudinary,
  SiVercel,
  SiFirebase,
  SiFigma,
  SiNestjs,
  SiRedis,
  SiStripe,
  SiSupabase,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { IconType } from "react-icons";

type Proficiency = "Core" | "Strong" | "Working";

interface SkillItem {
  name: string;
  icon: IconType;
  level: Proficiency;
  highlight: string;
}

interface DomainCategory {
  id: string;
  name: string;
  tagline: string;
  skills: SkillItem[];
}

const domainCategories: DomainCategory[] = [
  {
    id: "frontend",
    name: "Frontend",
    tagline: "Interfaces that feel fast, clear, and intentional.",
    skills: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        level: "Core",
        highlight: "App Router, Server Components, production deploys",
      },
      {
        name: "React",
        icon: SiReact,
        level: "Core",
        highlight: "Component systems, forms, motion, accessible UI",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        level: "Core",
        highlight: "Strict typing across UI and shared contracts",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        level: "Core",
        highlight: "Design tokens, responsive layout, brand systems",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        level: "Core",
        highlight: "Modern ES, async flows, browser APIs",
      },
      {
        name: "Redux Toolkit",
        icon: SiRedux,
        level: "Strong",
        highlight: "Client state when the product needs it",
      },
    ],
  },
  {
    id: "backend",
    name: "Backend & data",
    tagline: "APIs, auth, data models, and the logic behind the product.",
    skills: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        level: "Core",
        highlight: "Services, workers, and reliable server runtimes",
      },
      {
        name: "NestJS",
        icon: SiNestjs,
        level: "Strong",
        highlight: "Modular APIs, auth, billing, and domain services",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        level: "Strong",
        highlight: "REST endpoints and middleware pipelines",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        level: "Strong",
        highlight: "Relational schemas for multi-tenant products",
      },
      {
        name: "Prisma",
        icon: SiPrisma,
        level: "Strong",
        highlight: "Type-safe queries and schema migrations",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        level: "Strong",
        highlight: "Document models for flexible product data",
      },
      {
        name: "Redis",
        icon: SiRedis,
        level: "Working",
        highlight: "Queues, caching, and background job support",
      },
    ],
  },
  {
    id: "platform",
    name: "Platform & delivery",
    tagline: "Payments, media, cloud, and the ops that keep products live.",
    skills: [
      {
        name: "Stripe",
        icon: SiStripe,
        level: "Strong",
        highlight: "Checkout, webhooks, and subscription access",
      },
      {
        name: "Supabase",
        icon: SiSupabase,
        level: "Strong",
        highlight: "Auth and Postgres-backed product backends",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        level: "Core",
        highlight: "Frontend deploys, previews, and edge delivery",
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        level: "Strong",
        highlight: "Image CDN, uploads, and media optimization",
      },
      {
        name: "Docker",
        icon: SiDocker,
        level: "Working",
        highlight: "Local parity and containerized services",
      },
      {
        name: "AWS",
        icon: FaAws,
        level: "Working",
        highlight: "Object storage and cloud infrastructure basics",
      },
      {
        name: "Firebase",
        icon: SiFirebase,
        level: "Working",
        highlight: "Auth and realtime when the product calls for it",
      },
      {
        name: "Figma",
        icon: SiFigma,
        level: "Strong",
        highlight: "Design handoff, spacing, and UI systems",
      },
    ],
  },
];

const filterTabs = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & data" },
  { id: "platform", label: "Platform" },
];

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const displayedCategories =
    activeTab === "all"
      ? domainCategories
      : domainCategories.filter((category) => category.id === activeTab);

  return (
    <section id="skills" className="portfolio-inner-page">
      <div className="portfolio-frame">
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Skills &"
            accent="tools."
            description="The stack I use to design, build, and ship production web products — grouped by how the work actually gets done."
          />

          <div className="portfolio-filters" role="group" aria-label="Filter skills">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-skills">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="portfolio-skills-groups"
            >
              {displayedCategories.map((category, categoryIndex) => (
                <section
                  key={category.id}
                  className="portfolio-skills-group"
                  aria-labelledby={`skills-${category.id}`}
                >
                  <header className="portfolio-skills-group-head">
                    <div>
                      <p className="portfolio-kicker">
                        {String(categoryIndex + 1).padStart(2, "0")}
                      </p>
                      <h2 id={`skills-${category.id}`}>{category.name}</h2>
                      <p>{category.tagline}</p>
                    </div>
                    <span className="portfolio-skills-count">
                      {category.skills.length} tools
                    </span>
                  </header>

                  <ul className="portfolio-skills-list">
                    {category.skills.map((skill) => (
                      <li key={skill.name}>
                        <div className="portfolio-skills-icon" aria-hidden="true">
                          <skill.icon size={20} />
                        </div>
                        <div className="portfolio-skills-copy">
                          <div className="portfolio-skills-title-row">
                            <h3>{skill.name}</h3>
                            <span className="portfolio-skills-level">{skill.level}</span>
                          </div>
                          <p>{skill.highlight}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside className="portfolio-skills-note" data-reveal>
          <p className="portfolio-kicker">Approach</p>
          <p>
            I pick tools for the product, not the trend — clear architecture, typed
            contracts, and deploys that stay maintainable after launch.
          </p>
          <div className="portfolio-actions">
            <Link className="portfolio-button" href="/projects">
              See it in projects <span aria-hidden="true">↗</span>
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
