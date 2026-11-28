import { DM_Sans, Newsreader, IBM_Plex_Mono } from "next/font/google";

import PortfolioHeader from "../components/PortfolioHeader";
import PortfolioFooter from "../components/PortfolioFooter";
import PortfolioMotion from "../components/PortfolioMotion";
import "./portfolio.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-portfolio-sans",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-portfolio-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-portfolio-mono",
  display: "swap",
});

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`portfolio ${sans.variable} ${serif.variable} ${mono.variable}`}
      id="top"
    >
      <PortfolioMotion>
        <a href="#main-content" className="portfolio-skip">
          Skip to content
        </a>
        <PortfolioHeader />
        <main className="min-h-screen" id="main-content" tabIndex={-1}>
          {children}
        </main>
        <PortfolioFooter />
      </PortfolioMotion>
    </div>
  );
}
