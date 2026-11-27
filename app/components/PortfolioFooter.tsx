import Link from "next/link";
import { email, navigation, socials } from "@/lib/portfolio-links";

export default function PortfolioFooter() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-frame">
        <div className="portfolio-footer-grid">
          <div>
            <Link href="/" className="portfolio-brand">Tanim<span>.</span>dev</Link>
            <p>Full-stack developer & founder of Algowave Agency.</p>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <nav aria-label="Footer">{navigation.map(({ label, href }) => <Link href={href} key={href}>{label}</Link>)}</nav>
          <nav aria-label="Social links">{socials.map(([label, href]) => (
            <a href={href} key={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
          ))}</nav>
        </div>
        <div className="portfolio-footer-base">
          <p>© {new Date().getFullYear()} Tazminur Rahman Tanim</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
