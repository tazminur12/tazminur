"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation, resume } from "@/lib/portfolio-links";

export default function PortfolioHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.classList.add("portfolio-menu-open");
    window.dispatchEvent(new CustomEvent("portfolio-menu", { detail: { open: true } }));
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      html.classList.remove("portfolio-menu-open");
      window.dispatchEvent(new CustomEvent("portfolio-menu", { detail: { open: false } }));
      window.removeEventListener("keydown", onKey);
      openRef.current?.focus();
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const links = navigation.map(({ label, href }) => (
    <Link
      href={href}
      key={href}
      className="portfolio-nav-link"
      aria-current={isCurrent(href) ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  ));

  const overlay = (
    <div
      id={menuId}
      className={`portfolio-menu-overlay${open ? " is-open" : ""}`}
      hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="portfolio-frame portfolio-menu-overlay-bar">
        <Link href="/" className="portfolio-brand" onClick={() => setOpen(false)}>
          Tanim<span>.</span>dev
        </Link>
        <button
          ref={closeRef}
          type="button"
          className="portfolio-menu-close"
          onClick={() => setOpen(false)}
        >
          Close <span aria-hidden="true">×</span>
        </button>
      </div>

      <nav className="portfolio-frame portfolio-menu-overlay-nav" aria-label="Main">
        {navigation.map(({ label, href }, index) => (
          <Link
            href={href}
            key={href}
            className="portfolio-menu-overlay-link"
            aria-current={isCurrent(href) ? "page" : undefined}
            style={{ ["--i" as string]: index }}
            onClick={() => setOpen(false)}
          >
            <span className="portfolio-menu-overlay-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            {label}
          </Link>
        ))}
      </nav>

      <div className="portfolio-frame portfolio-menu-overlay-foot">
        <a className="portfolio-resume" href={resume} target="_blank" rel="noopener noreferrer">
          View résumé <span aria-hidden="true">↗</span>
        </a>
        <p className="portfolio-kicker">Available for freelance & contracts</p>
      </div>
    </div>
  );

  return (
    <>
      <header className={`portfolio-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="portfolio-frame portfolio-nav">
          <Link href="/" className="portfolio-brand" onClick={() => setOpen(false)}>
            Tanim<span>.</span>dev
          </Link>

          <nav className="portfolio-nav-links" aria-label="Main">
            {links}
          </nav>

          <a
            className="portfolio-resume"
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé <span aria-hidden="true">↗</span>
          </a>

          <button
            ref={openRef}
            type="button"
            className="portfolio-menu-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(true)}
          >
            <span className="portfolio-menu-toggle-bars" aria-hidden="true">
              <span />
              <span />
            </span>
            Menu
          </button>
        </div>
      </header>

      {mounted ? createPortal(overlay, document.body) : null}
    </>
  );
}
