"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import MagneticButton from "../../components/motion/MagneticButton";
import {
  HiChevronLeft,
  HiChevronRight,
  HiStar,
  HiBadgeCheck,
} from "react-icons/hi";
import { FaQuoteLeft } from "react-icons/fa";
import { LuLoader, LuUsers } from "react-icons/lu";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    fetch("/api/testimonials?status=published")
      .then((res) => res.json())
      .then((data) => setTestimonials(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to load testimonials:", err))
      .finally(() => setLoading(false));
  }, []);

  const paginate = useCallback(
    (dir: number) => {
      if (testimonials.length === 0) return;
      setDirection(dir);
      setCurrent(
        (prev) => (prev + dir + testimonials.length) % testimonials.length
      );
    },
    [testimonials.length]
  );

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => paginate(1), 7000);
    return () => clearInterval(timer);
  }, [paginate, testimonials.length]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 60 : -60,
      opacity: 0,
      scale: 0.96,
    }),
  };

  return (
    <section
      id="testimonials"
      className="portfolio-inner-page"
    >

      <div className="portfolio-frame">
        {/* Header Section */}
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Client"
            accent="testimonials."
            description="Verified reviews and impressions from engineering leaders, startup founders, and global collaborators."
          />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-[var(--accent)]">
            <LuLoader className="h-8 w-8 animate-spin mb-3" />
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              Loading Verified Reviews...
            </span>
          </div>
        ) : testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <LuUsers className="mb-4 h-14 w-14 text-[var(--muted)]" />
            <p className="text-sm font-mono text-[var(--muted)]">
              No published testimonials found in the ledger.
            </p>
          </motion.div>
        ) : (
          <div>
            {/* ─── Hero Spotlight Slider ─── */}
            <div className="relative mb-16">
              <div className="min-h-[340px] sm:min-h-[300px]">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={current}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="portfolio-panel group p-8 sm:p-12">
                      <div className="flex flex-col gap-6 sm:gap-8">
                        {/* Rating Stars + Holographic Quote */}
                        <div className="flex items-center justify-between">
                          <div className="flex gap-1.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <HiStar
                                key={i}
                                className={`h-5 w-5 ${
                                  i < testimonials[current].rating
                                    ? "text-[var(--accent)]"
                                    : "text-[var(--muted)]"
                                }`}
                              />
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-none bg-[var(--wash)] border border-[var(--line)] text-[11px] font-mono text-[var(--accent)]">
                              <HiBadgeCheck size={14} className="text-[var(--accent)]" />
                              VERIFIED PARTNER
                            </span>
                            <FaQuoteLeft className="h-8 w-8 text-[var(--accent)]" />
                          </div>
                        </div>

                        {/* Quote Content */}
                        <p className="portfolio-quote-copy text-lg sm:text-2xl leading-relaxed">
                          &ldquo;{testimonials[current].content}&rdquo;
                        </p>

                        {/* Author Profile */}
                        <div className="flex items-center gap-4 pt-6 border-t border-[var(--line)]">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none portfolio-icon text-base font-black text-[var(--ink)]">
                            {testimonials[current].name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-base font-bold text-[var(--ink)] flex items-center gap-2">
                              <span>{testimonials[current].name}</span>
                              <span className="sm:hidden text-[var(--accent)]">
                                <HiBadgeCheck size={14} />
                              </span>
                            </div>
                            <div className="text-xs font-mono text-[var(--accent)]">
                              {testimonials[current].role || "Client Collaborator"}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Controls */}
              {testimonials.length > 1 && (
                <div className="mt-8 flex items-center justify-between sm:justify-center gap-4">
                  <MagneticButton intensity={0.3}>
                    <button
                      onClick={() => paginate(-1)}
                      className="portfolio-control flex h-11 w-11 items-center justify-center rounded-none text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--line)] transition-all cursor-pointer"
                      aria-label="Previous testimonial"
                    >
                      <HiChevronLeft size={20} />
                    </button>
                  </MagneticButton>

                  {/* Dot Indicators */}
                  <div className="flex items-center gap-2">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setDirection(i > current ? 1 : -1);
                          setCurrent(i);
                        }}
                        className="relative flex h-6 items-center justify-center cursor-pointer"
                        aria-label={`Go to review ${i + 1}`}
                      >
                        <motion.div
                          className="h-1.5 rounded-none"
                          animate={{
                            width: i === current ? 32 : 8,
                            backgroundColor:
                              i === current ? "var(--accent)" : "var(--line)",
                          }}
                          transition={{ duration: 0.3 }}
                        />
                      </button>
                    ))}
                  </div>

                  <MagneticButton intensity={0.3}>
                    <button
                      onClick={() => paginate(1)}
                      className="portfolio-control flex h-11 w-11 items-center justify-center rounded-none text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--line)] transition-all cursor-pointer"
                      aria-label="Next testimonial"
                    >
                      <HiChevronRight size={20} />
                    </button>
                  </MagneticButton>
                </div>
              )}
            </div>

            {/* ─── Grid View for All Testimonials ─── */}
            {testimonials.length > 1 && (
              <div className="mt-20">
                <div className="text-center mb-8">
                  <span className="text-xs font-mono text-[var(--muted)] uppercase tracking-widest">
                    ARCHIVE // ALL REVIEWS
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {testimonials.map((item, idx) => (
                    <div key={item._id} className="portfolio-panel group p-6 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex gap-1">
                            {Array.from({ length: item.rating }).map((_, starIdx) => (
                              <HiStar
                                key={starIdx}
                                className="h-4 w-4 text-[var(--accent)]"
                              />
                            ))}
                          </div>
                          <span className="text-[10px] font-mono text-[var(--muted)]">
                            0{idx + 1} {"//"}
                          </span>
                        </div>

                        <p className="portfolio-quote-copy text-base leading-relaxed mb-5">
                          &ldquo;{item.content}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-3 border-t border-[var(--line)]">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-[var(--wash)] border border-[var(--line)] text-xs font-bold text-[var(--ink)]">
                          {item.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[var(--ink)]">
                            {item.name}
                          </div>
                          <div className="text-[10px] font-mono text-[var(--accent)]">
                            {item.role || "Client"}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
