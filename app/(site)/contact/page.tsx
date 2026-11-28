"use client";

import { useState } from "react";
import Link from "next/link";
import PortfolioPageHeading from "../../components/PortfolioPageHeading";
import { email, resume, socials } from "@/lib/portfolio-links";
import Swal from "sweetalert2";

const contactDetails = [
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
  },
  {
    label: "Phone / WhatsApp",
    value: "+880 1540-288718",
    href: "tel:+8801540288718",
  },
  {
    label: "Based in",
    value: "Dhaka, Bangladesh · Remote-friendly",
    href: "",
  },
];

const projectTypes = [
  "New product build",
  "Website rebuild",
  "SaaS / dashboard",
  "Ongoing retainer",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSending(true);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed");

      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 5000);

      Swal.fire({
        icon: "success",
        title: "Message sent",
        text: "Thanks for reaching out — I’ll get back to you soon.",
        background: "#f3efe5",
        color: "#141411",
        confirmButtonColor: "#a73521",
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Couldn’t send message",
        text: `Please try again or email ${email}`,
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
            description="Tell me about the product, timeline, and what success looks like. Available for freelance and remote collaboration."
          />
        </div>

        <div className="portfolio-contact-layout">
          <aside className="portfolio-contact-aside" data-reveal>
            <p className="portfolio-kicker">Direct</p>
            <h2>
              Start a <em>conversation.</em>
            </h2>
            <p className="portfolio-contact-lead">
              Prefer email or WhatsApp? Use the details below — or send the form
              and I’ll reply with next steps.
            </p>

            <ul className="portfolio-contact-details">
              {contactDetails.map((item) => (
                <li key={item.label}>
                  <span className="portfolio-kicker">{item.label}</span>
                  {item.href ? (
                    <a href={item.href}>{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </li>
              ))}
            </ul>

            <div className="portfolio-domains portfolio-contact-meta">
              <p className="portfolio-kicker">Usually good for</p>
              <ul>
                {projectTypes.map((type) => (
                  <li key={type}>{type}</li>
                ))}
              </ul>
            </div>

            <div className="portfolio-contact-social">
              <p className="portfolio-kicker">Elsewhere</p>
              <nav aria-label="Social links">
                {socials.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} ↗
                  </a>
                ))}
              </nav>
              <a
                className="portfolio-text-link"
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                View résumé ↗
              </a>
            </div>
          </aside>

          <div className="portfolio-contact-form-wrap" data-reveal>
            <form className="portfolio-contact-form" onSubmit={handleSubmit}>
              <p className="portfolio-kicker">Project enquiry</p>
              <h2>Send a message</h2>

              <div className="portfolio-contact-fields">
                <div className="portfolio-contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    className="portfolio-input"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(event) =>
                      setFormData({ ...formData, name: event.target.value })
                    }
                  />
                </div>

                <div className="portfolio-contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    className="portfolio-input"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(event) =>
                      setFormData({ ...formData, email: event.target.value })
                    }
                  />
                </div>

                <div className="portfolio-contact-field portfolio-contact-field-full">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    className="portfolio-input"
                    type="text"
                    required
                    placeholder="New project, rebuild, or retainer"
                    value={formData.subject}
                    onChange={(event) =>
                      setFormData({ ...formData, subject: event.target.value })
                    }
                  />
                </div>

                <div className="portfolio-contact-field portfolio-contact-field-full">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    className="portfolio-input"
                    required
                    rows={6}
                    placeholder="Share a short brief: goals, timeline, budget range if you have one, and any links."
                    value={formData.message}
                    onChange={(event) =>
                      setFormData({ ...formData, message: event.target.value })
                    }
                  />
                </div>
              </div>

              <div className="portfolio-contact-submit">
                <p>Usually replies within 1–2 business days.</p>
                <button
                  className="portfolio-button"
                  type="submit"
                  disabled={sending}
                >
                  {sending
                    ? "Sending…"
                    : sent
                      ? "Sent ✓"
                      : "Send message ↗"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <aside className="portfolio-skills-note portfolio-contact-note" data-reveal>
          <p className="portfolio-kicker">Before you write</p>
          <p>
            A short brief helps most — what you’re building, who it’s for, and when
            you want to launch. If you’re not sure yet, that’s fine too.
          </p>
          <div className="portfolio-actions">
            <Link className="portfolio-text-link" href="/projects">
              Browse recent work ↗
            </Link>
            <a className="portfolio-text-link" href={`mailto:${email}`}>
              Or email directly ↗
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
