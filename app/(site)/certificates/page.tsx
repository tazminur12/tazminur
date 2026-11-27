"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import MagneticButton from "../../components/motion/MagneticButton";
import { HiExternalLink, HiX, HiCalendar, HiBadgeCheck, } from "react-icons/hi";
import { PiCertificateBold } from "react-icons/pi";
import { LuLoader } from "react-icons/lu";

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
  return "Verified Credential";
}

export default function CertificatesPage() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    fetch("/api/certificates")
      .then((res) => res.json())
      .then((data) => setCerts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to load certificates:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="certificates" className="portfolio-inner-page">
      <div className="portfolio-frame">
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Professional"
            accent="certificates."
            description="Verified credentials issued by accredited engineering platforms and global institutions."
          />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-28 text-[var(--accent)]">
            <LuLoader className="h-8 w-8 animate-spin mb-3" />
            <span className="font-mono text-xs tracking-wider uppercase text-[var(--muted)]">
              Querying Trust Ledger...
            </span>
          </div>
        ) : certs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-28 text-center"
          >
            <PiCertificateBold className="mb-4 h-14 w-14 text-[var(--muted)]" />
            <p className="text-sm font-mono text-[var(--muted)]">No active certificates found.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certs.map((cert, index) => (
              <motion.div
                key={cert._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
              >
                <div
                  onClick={() => setSelected(cert)}
                  className="portfolio-panel group p-5 h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Certificate Thumbnail */}
                    <div className="relative aspect-video w-full rounded-none overflow-hidden mb-4 border border-[var(--line)] bg-[var(--wash)]">
                      {cert.image ? (
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-106"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-[var(--wash)]">
                          <PiCertificateBold size={44} className="text-[var(--accent)]" />
                        </div>
                      )}


                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-none bg-[var(--wash)] border border-[var(--line)] px-2.5 py-0.5 text-[10px] font-mono font-medium text-[var(--accent)] backdrop-blur-md">
                        <HiBadgeCheck size={13} className="text-[var(--accent)]" />
                        <span>VERIFIED</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] mb-1.5 group-hover:text-[var(--accent)] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-mono text-[var(--accent)] mb-2">{cert.issuer}</p>

                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--muted)] mb-4 font-mono">
                      <HiCalendar size={13} className="text-[var(--muted)]" />
                      <span>{formatDate(cert)}</span>
                    </div>

                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-none bg-[var(--wash)] border border-[var(--line)] px-2 py-0.5 text-[10px] font-mono text-[var(--muted)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[var(--line)] text-xs font-mono">
                    <button type="button" className="portfolio-text-link" onClick={(event) => { event.stopPropagation(); setSelected(cert); }}>
                      Inspect Credential &rarr;
                    </button>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-none bg-[var(--wash)] hover:bg-[var(--wash)] text-[var(--accent)] border border-[var(--line)] transition-colors"
                        aria-label="Verify Certificate"
                      >
                        <HiExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Certificate Inspection Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgb(20_20_17_/_0.75)]"
            >
              <motion.div
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 20 }}
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto portfolio-panel p-6 sm:p-8" data-lenis-prevent
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-none bg-[var(--wash)] text-[var(--muted)] hover:text-[var(--ink)] border border-[var(--line)]"
                  aria-label="Close modal"
                >
                  <HiX size={16} />
                </button>

                {selected.image && (
                  <div className="relative aspect-video w-full rounded-none overflow-hidden mb-6 border border-[var(--line)]">
                    <Image
                      src={selected.image}
                      alt={selected.title}
                      fill
                      className="object-contain bg-[var(--wash)]"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 mb-2">
                  <span className="rounded-none bg-[var(--wash)] border border-[var(--line)] px-3 py-0.5 text-xs font-mono text-[var(--accent)] flex items-center gap-1.5">
                    <HiBadgeCheck size={14} />
                    Verified Accredited
                  </span>
                  <span className="text-xs font-mono text-[var(--accent)]">{selected.issuer}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-[var(--ink)] mb-2">
                  {selected.title}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--muted)] font-mono mb-4">
                  {formatDate(selected)}
                </p>

                {selected.credentialId && (
                  <div className="mb-4 p-3 rounded-none bg-[var(--wash)] border border-[var(--line)] font-mono text-xs text-[var(--muted)]">
                    <span className="text-[var(--muted)]">CREDENTIAL ID: </span>
                    <span className="text-[var(--accent)]">{selected.credentialId}</span>
                  </div>
                )}

                {selected.credentialUrl && (
                  <div className="pt-4 border-t border-[var(--line)] flex justify-end">
                    <MagneticButton intensity={0.25}>
                      <a
                        href={selected.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-none portfolio-button px-6 py-2.5 text-xs font-semibold"
                      >
                        <HiExternalLink size={14} />
                        <span>Verify Issuing Authority</span>
                      </a>
                    </MagneticButton>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
