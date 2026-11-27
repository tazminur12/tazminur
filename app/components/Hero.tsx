import Image from "next/image";
import Link from "next/link";
import { resume } from "@/lib/portfolio-links";

export default function Hero() {
  return (
    <section className="portfolio-frame portfolio-hero" id="home" aria-labelledby="portfolio-name">
      <div className="portfolio-hero-copy">
        <p className="portfolio-kicker portfolio-availability" data-intro>Available for freelance & contracts</p>
        <h1 id="portfolio-name" data-intro>Tazminur<br /><em>Rahman</em><br />Tanim<span>.</span></h1>
        <div className="portfolio-hero-summary" data-intro>
          <p>Full-stack developer <span aria-hidden="true">/</span> Founder of Algowave</p>
          <p>I build scalable web applications and responsive interfaces with Next.js, TypeScript, and the MERN stack.</p>
        </div>
        <div className="portfolio-actions" data-intro>
          <Link className="portfolio-button" href="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
          <a className="portfolio-text-link" href={resume} target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <figure className="portfolio-portrait" data-intro>
        <div className="portfolio-portrait-stage">
          <div className="portfolio-portrait-plane" aria-hidden="true" />
          <div className="portfolio-portrait-image">
            <Image src="/tanim.jpeg" alt="Tazminur Rahman Tanim" fill preload sizes="(max-width: 680px) 85vw, (max-width: 1300px) 40vw, 490px" />
          </div>
        </div>
        <figcaption><span>Based in Bangladesh</span><Link href="/about">About me ↗</Link></figcaption>
      </figure>
    </section>
  );
}
