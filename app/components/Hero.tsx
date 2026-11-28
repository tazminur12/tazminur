"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { resume } from "@/lib/portfolio-links";

const clients = [
  "IELTS A to Z",
  "Flyoval",
  "PHACC",
  "Well Health",
  "Doi Bilash",
  "QuoteFlow",
  "AlgoWave Labs",
];

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    const onScroll = () => {
      const offset = Math.min(window.scrollY, 420);
      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(0, ${offset * 0.08}px, 0)`;
      }
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${offset * 0.03}px, 0)`;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <section className="portfolio-frame portfolio-hero" id="home" aria-labelledby="portfolio-name">
        <div className="portfolio-hero-copy" ref={copyRef}>
          <p className="portfolio-kicker portfolio-availability" data-intro>
            <span className="portfolio-availability-dot" aria-hidden="true" />
            Available for freelance & contracts
          </p>
          <h1 id="portfolio-name" data-intro>
            Tazminur
            <br />
            <em>Rahman</em>
            <br />
            Tanim<span>.</span>
          </h1>
          <div className="portfolio-hero-summary" data-intro>
            <p>
              Full-stack developer <span aria-hidden="true">/</span> Founder of Algowave
            </p>
            <p>
              I build scalable web applications and responsive interfaces with Next.js,
              TypeScript, and the MERN stack.
            </p>
          </div>
          <div className="portfolio-actions" data-intro>
            <Link className="portfolio-button" href="/projects">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <a
              className="portfolio-text-link"
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <figure className="portfolio-portrait" data-intro>
          <div className="portfolio-portrait-stage" ref={stageRef}>
            <div className="portfolio-portrait-plane" aria-hidden="true" />
            <div className="portfolio-portrait-image">
              <Image
                src="/tanim.jpeg"
                alt="Tazminur Rahman Tanim"
                fill
                preload
                sizes="(max-width: 680px) 85vw, (max-width: 1300px) 40vw, 490px"
              />
              <span className="portfolio-portrait-grain" aria-hidden="true" />
            </div>
          </div>
          <figcaption>
            <span>Based in Bangladesh</span>
            <Link href="/about">About me ↗</Link>
          </figcaption>
        </figure>
      </section>

      <div className="portfolio-frame portfolio-clients" data-intro aria-label="Selected clients and products">
        <p className="portfolio-kicker">Selected products</p>
        <ul>
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
