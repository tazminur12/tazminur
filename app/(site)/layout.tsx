import PortfolioHeader from "../components/PortfolioHeader";
import PortfolioFooter from "../components/PortfolioFooter";
import PortfolioMotion from "../components/PortfolioMotion";
import "lenis/dist/lenis.css";
import "./portfolio.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio" id="top">
      <PortfolioMotion>
        <a href="#main-content" className="portfolio-skip">Skip to content</a>
        <PortfolioHeader />
        <main className="min-h-screen" id="main-content" tabIndex={-1}>{children}</main>
        <PortfolioFooter />
      </PortfolioMotion>
    </div>
  );
}
