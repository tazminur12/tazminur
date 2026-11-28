"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import { PiCertificateBold } from "react-icons/pi";

interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  issueMonth: string;
  issueYear: string;
  expirationMonth: string;
  expirationYear: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
  image: string;
  date: string;
}

function formatDate(cert: Certificate) {
  const issue = [cert.issueMonth, cert.issueYear].filter(Boolean).join(" ");
  const exp = [cert.expirationMonth, cert.expirationYear].filter(Boolean).join(" ");
  if (issue && exp) return `Issued ${issue} · Expires ${exp}`;
  if (issue) return `Issued ${issue}`;
  if (cert.date) return cert.date;
  return "Credential";
}

export default function CertificatesPage() {
  const [certs, setCerts] = useState<Certificate[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [issuer, setIssuer] = useState("");
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/certificates", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Failed to load certificates");
        const data = await response.json();
        setCerts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  const issuers = [
    ...new Set((certs ?? []).map((cert) => cert.issuer).filter(Boolean)),
  ];
  const visible = certs?.filter((cert) => !issuer || cert.issuer === issuer);

  return (
    <section id="certificates" className="portfolio-inner-page">
      <div className="portfolio-frame">
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Professional"
            accent="certificates."
            description="Courses and credentials that support the way I build — web development, tooling, and AI workflows."
          />

          {issuers.length > 1 && (
            <div className="portfolio-filters" role="group" aria-label="Filter by issuer">
              {["", ...issuers].map((filter) => (
                <button
                  key={filter || "all"}
                  type="button"
                  aria-pressed={issuer === filter}
                  onClick={() => setIssuer(filter)}
                >
                  {filter || "All"}
                </button>
              ))}
            </div>
          )}
        </div>

        {failed ? (
          <p role="status">Certificates are temporarily unavailable.</p>
        ) : certs === null ? (
          <p role="status">Loading certificates…</p>
        ) : !visible?.length ? (
          <div className="portfolio-certs-empty">
            <PiCertificateBold size={40} aria-hidden="true" />
            <p>No certificates to show yet.</p>
          </div>
        ) : (
          <div className="portfolio-certs">
            {visible.map((cert, index) => (
              <article
                key={cert._id}
                className="portfolio-cert"
                style={{ ["--i" as string]: index }}
              >
                <button
                  type="button"
                  className="portfolio-cert-media"
                  onClick={() => setSelected(cert)}
                  aria-label={`View details for ${cert.title}`}
                >
                  {cert.image ? (
                    <Image
                      src={cert.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 680px) 92vw, (max-width: 1100px) 44vw, 380px"
                    />
                  ) : (
                    <span className="portfolio-cert-fallback" aria-hidden="true">
                      <PiCertificateBold size={42} />
                    </span>
                  )}
                  <span className="portfolio-project-overlay" aria-hidden="true">
                    View details →
                  </span>
                </button>

                <p className="portfolio-kicker">
                  {cert.issuer || "Credential"}
                  {cert.issueYear ? ` · ${cert.issueYear}` : ""}
                </p>
                <h3>
                  <button type="button" onClick={() => setSelected(cert)}>
                    {cert.title}
                  </button>
                </h3>
                <p className="portfolio-cert-date">{formatDate(cert)}</p>

                {cert.skills?.length > 0 && (
                  <ul className="portfolio-tags portfolio-card-tags" aria-label="Topics">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                    {cert.skills.length > 3 && <li>+{cert.skills.length - 3}</li>}
                  </ul>
                )}

                <div className="portfolio-actions">
                  <button
                    type="button"
                    className="portfolio-text-link"
                    onClick={() => setSelected(cert)}
                  >
                    View details ↗
                  </button>
                  {cert.credentialUrl && (
                    <a
                      className="portfolio-text-link"
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <aside className="portfolio-skills-note portfolio-certs-note">
          <p className="portfolio-kicker">Learning</p>
          <p>
            Credentials are one signal — shipped products are the proof. Browse the
            work these skills helped build.
          </p>
          <div className="portfolio-actions">
            <Link className="portfolio-button" href="/projects">
              View projects <span aria-hidden="true">↗</span>
            </Link>
            <Link className="portfolio-text-link" href="/skills">
              Explore skills ↗
            </Link>
          </div>
        </aside>
      </div>

      <dialog
        className="portfolio-dialog portfolio-cert-dialog"
        ref={dialog}
        aria-labelledby="certificate-title"
        onClose={() => setSelected(null)}
        data-lenis-prevent
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < left ||
            event.clientX > right ||
            event.clientY < top ||
            event.clientY > bottom
          ) {
            event.currentTarget.close();
          }
        }}
      >
        {selected && (
          <>
            <form method="dialog">
              <button className="portfolio-text-link" type="submit">
                Close <span aria-hidden="true">×</span>
              </button>
            </form>

            <p className="portfolio-kicker">{selected.issuer || "Credential"}</p>
            <h2 id="certificate-title">{selected.title}</h2>
            <p className="portfolio-cert-date">{formatDate(selected)}</p>

            {selected.image && (
              <div className="portfolio-cert-dialog-media">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 720px) 90vw, 650px"
                />
              </div>
            )}

            {selected.credentialId && (
              <p className="portfolio-cert-id">
                <span>Credential ID</span>
                {selected.credentialId}
              </p>
            )}

            {selected.skills?.length > 0 && (
              <ul className="portfolio-tags" aria-label="Topics">
                {selected.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            )}

            <div className="portfolio-actions">
              {selected.credentialUrl && (
                <a
                  className="portfolio-button"
                  href={selected.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
