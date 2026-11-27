"use client";

import { useState } from "react";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import MagneticButton from "../../components/motion/MagneticButton";
import {
  HiMail,
  HiLocationMarker,
  HiPhone,
  } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import { LuSend, LuLoader, LuCircleCheck } from "react-icons/lu";
import Swal from "sweetalert2";

const contactInfo = [
  {
    icon: HiMail,
    label: "Direct Email",
    value: "tanimkhalifa55@gmail.com",
    href: "mailto:tanimkhalifa55@gmail.com",
  },
  {
    icon: HiPhone,
    label: "Voice / WhatsApp",
    value: "+880 1540288718",
    href: "tel:+8801540288718",
  },
  {
    icon: HiLocationMarker,
    label: "Base Coordinates",
    value: "Dhaka, Bangladesh [UTC+6]",
    href: "#",
  },
];

const socials = [
  { icon: FaGithub, href: "https://github.com/tazminur12", label: "GitHub" },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/tazminur-rahman-tanim-305315336",
    label: "LinkedIn",
  },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
  { icon: FaFacebook, href: "https://www.facebook.com/tan.im.921025", label: "Facebook" },
];

const inputClasses = "portfolio-input";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed");

      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 5000);

      Swal.fire({
        icon: "success",
        title: "Message sent",
        text: "Thank you for reaching out.",
        background: "#f3efe5",
        color: "#141411",
        confirmButtonColor: "#a73521",
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Message could not be sent",
        text: "Please try again or email tanimkhalifa55@gmail.com",
        background: "#f3efe5",
        color: "#141411",
        confirmButtonColor: "#a73521",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="portfolio-inner-page">
      <div className="portfolio-frame">
        <div className="portfolio-inner-header">
          <PortfolioPageHeading
            title="Let’s"
            accent="talk."
            description="Available for worldwide remote contracts, advisory, and high-impact web architectures."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Coordinates (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {contactInfo.map((info) => (
              <div key={info.label} className="portfolio-panel group p-5">
                <a
                  href={info.href}
                  className="flex items-center gap-4 group"
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center portfolio-icon"
                  >
                    <info.icon size={22} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[var(--muted)]">{info.label}</div>
                    <div className="text-sm sm:text-base break-words font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {info.value}
                    </div>
                  </div>
                </a>
              </div>
            ))}

            {/* Social Grid */}
            <div className="portfolio-panel group p-6">
              <div className="text-xs font-mono text-[var(--muted)] mb-4 uppercase tracking-wider">
                Digital Presence & Repositories
              </div>
              <div className="grid grid-cols-4 gap-3">
                {socials.map((social) => (
                  <MagneticButton key={social.label} intensity={0.3}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-12 w-full items-center justify-center rounded-none bg-[var(--wash)] border border-[var(--line)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--line)] hover:bg-[var(--wash)] transition-all"
                      aria-label={social.label}
                    >
                      <social.icon size={18} />
                    </a>
                  </MagneticButton>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Holographic Glass Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="portfolio-panel group p-7 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-[var(--muted)] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-[var(--muted)] mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-mono text-[var(--muted)] mb-2">
                    Subject / Objective *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="New Project Inquiry / Next.js Consultation"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-[var(--muted)] mb-2">
                    Project Specifications *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Describe your vision, timeline, and architectural requirements..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="text-[11px] font-mono text-[var(--muted)] hidden sm:block">
                    * ALL TRANSMISSIONS ARE ENCRYPTED
                  </div>

                  <MagneticButton intensity={0.25}>
                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex items-center gap-2.5 rounded-none portfolio-button px-8 py-3.5 text-xs font-bold disabled:opacity-60 transition-all cursor-pointer"
                    >
                      {sending ? (
                        <>
                          <LuLoader className="animate-spin" size={15} />
                          <span>Routing Signal...</span>
                        </>
                      ) : sent ? (
                        <>
                          <LuCircleCheck size={15} />
                          <span>Delivered</span>
                        </>
                      ) : (
                        <>
                          <LuSend size={15} className="transition-transform group-hover:translate-x-1" />
                          <span>Broadcast Message</span>
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
