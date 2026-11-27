"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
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
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { HiCheckCircle, HiLightningBolt } from "react-icons/hi";
import { IconType } from "react-icons";

interface SkillItem {
  name: string;
  icon: IconType;
  level: number;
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
    name: "Frontend Architecture",
    tagline: "Ultra-fast, interactive client architectures with zero layout shift",
    skills: [
      {
        name: "React 19",
        icon: SiReact,
        level: 96,
        highlight: "Server Components & Concurrent UI",
      },
      {
        name: "Next.js 16",
        icon: SiNextdotjs,
        level: 95,
        highlight: "App Router, Server Actions & ISR",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        level: 93,
        highlight: "Strict Typing & Shared Schemas",
      },
      {
        name: "Tailwind CSS v4",
        icon: SiTailwindcss,
        level: 98,
        highlight: "Design Systems, @theme & JIT",
      },
      {
        name: "JavaScript (ESNext)",
        icon: SiJavascript,
        level: 95,
        highlight: "Asynchronous Pipelines & Web APIs",
      },
      {
        name: "Redux Toolkit",
        icon: SiRedux,
        level: 85,
        highlight: "Global State & RTK Query Caching",
      },
    ],
  },
  {
    id: "backend",
    name: "Backend & Systems",
    tagline: "High-throughput server-side pipelines and fault-tolerant data nodes",
    skills: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        level: 92,
        highlight: "Microservices & Non-blocking I/O",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        level: 90,
        highlight: "REST API Gateways & Middleware",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        level: 88,
        highlight: "Atlas Clusters & Aggregation Pipelines",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        level: 84,
        highlight: "Relational Schemas, Joins & SQL",
      },
      {
        name: "Prisma ORM",
        icon: SiPrisma,
        level: 82,
        highlight: "Type-Safe Queries & Schema Migrations",
      },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Cloud Ecosystem",
    tagline: "Automated continuous delivery, containerization, and cloud hardening",
    skills: [
      {
        name: "Docker",
        icon: SiDocker,
        level: 86,
        highlight: "Container Clusters & Docker Compose",
      },
      {
        name: "Cloudinary",
        icon: SiCloudinary,
        level: 92,
        highlight: "CDN Media Optimization & Transformations",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        level: 95,
        highlight: "Edge Functions & Automated CI/CD",
      },
      {
        name: "AWS",
        icon: FaAws,
        level: 78,
        highlight: "S3 Buckets, EC2 & IAM Policies",
      },
      {
        name: "Firebase",
        icon: SiFirebase,
        level: 85,
        highlight: "Auth, Firestore & Real-Time Sync",
      },
      {
        name: "Figma",
        icon: SiFigma,
        level: 80,
        highlight: "UI Wireframing & Design Tokens",
      },
    ],
  },
];

const filterTabs = [
  { id: "all", label: "All Domains" },
  { id: "frontend", label: "Frontend Architecture" },
  { id: "backend", label: "Backend & Systems" },
  { id: "devops", label: "DevOps & Cloud Ecosystem" },
];

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const displayedCategories =
    activeTab === "all"
      ? domainCategories
      : domainCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="portfolio-inner-page">

      <div className="portfolio-frame">
        {/* ─── Header Section ─── */}
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Skills &"
            accent="tools."
            description="A structured breakdown of my full-stack engineering stack, runtime environments, and core architectural competencies."
          />

          {/* ─── Domain Filter Pills with Layout-ID Spring ─── */}
          <div className="portfolio-filters mt-8">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  type="button"
                  aria-pressed={isActive}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── Skill Categories Grid ─── */}
        <div className="space-y-16">
          <AnimatePresence mode="wait">
            {displayedCategories.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45 }}
                className="space-y-6"
              >
                {/* Domain Header Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-[var(--ink)] flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-none bg-[var(--accent)]" />
                      <span>{category.name}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
                      {category.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="rounded-none bg-[var(--wash)] border border-[var(--line)] px-3 py-1 text-[11px] font-mono text-[var(--accent)]">
                      {category.skills.length} VERIFIED NODES
                    </span>
                  </div>
                </div>

                {/* 3D Interactive Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                    >
                      <div className="portfolio-panel group p-5 sm:p-6 h-full flex flex-col justify-between">
                        <div>
                          {/* Top: Icon + Metric Header */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3.5">
                              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-[var(--wash)] border border-[var(--line)] group-hover:border-[var(--line)] text-[var(--accent)]">
                                <skill.icon
                                  size={24}
                                  className="transition-transform duration-300 group-hover:scale-110"
                                />
                              </div>

                              <div>
                                <h4 className="text-sm sm:text-base font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                                  {skill.name}
                                </h4>
                                <span className="text-[11px] font-mono text-[var(--muted)] line-clamp-1">
                                  {skill.highlight}
                                </span>
                              </div>
                            </div>

                            {/* Percentage Badge */}
                            <div className="text-right">
                              <span className="text-sm font-black font-mono text-[var(--accent)] tracking-tight">
                                {skill.level}%
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Bottom: Progress Bar with Animated Glow */}
                        <div className="mt-4 pt-3 border-t border-[var(--line)]">
                          <div className="flex items-center justify-between text-[10px] font-mono text-[var(--muted)] mb-1.5">
                            <span>PROFICIENCY LEVEL</span>
                            <span className="text-[var(--accent)] font-semibold flex items-center gap-1">
                              <HiCheckCircle size={11} /> PRODUCTION READY
                            </span>
                          </div>

                          <div className="h-2 w-full rounded-none bg-[var(--wash)] overflow-hidden p-0.5 border border-[var(--line)]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.1, ease: "easeOut" }}
                              className="h-full rounded-none bg-[var(--accent)]"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ─── Footer Architectural Note ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="portfolio-panel group p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-2 text-[var(--accent)] font-mono text-xs font-semibold">
              <HiLightningBolt size={15} />
              <span>DYNAMIC SYSTEM CAPABILITIES</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
              Every technology is evaluated for continuous delivery, automated linting, zero type drift,
              and low memory footprint in high-throughput cloud environments.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
