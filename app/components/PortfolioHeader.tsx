"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation, resume } from "@/lib/portfolio-links";

export default function PortfolioHeader() {
  const pathname = usePathname();
  const links = navigation.map(({ label, href }) => (
    <Link href={href} key={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
  ));

  return (
    <header className="portfolio-header">
      <div className="portfolio-frame portfolio-nav">
        <Link href="/" className="portfolio-brand">Tanim<span>.</span>dev</Link>
        <nav className="portfolio-nav-links" aria-label="Main">{links}</nav>
        <a className="portfolio-resume" href={resume} target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↗</span></a>
        <details className="portfolio-menu" key={pathname} onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary>Menu</summary>
          <nav aria-label="Main" onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              event.currentTarget.closest("details")?.removeAttribute("open");
            }
          }}>
            {links}
            <a href={resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
