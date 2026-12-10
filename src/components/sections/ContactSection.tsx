"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Send, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Section } from "@/components/ui/Section";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong.");
        return;
      }

      setStatus("success");
      setFeedback("Thanks for reaching out — I'll get back to you shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try emailing directly.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-line bg-tile/40 px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-cta focus:bg-surface focus:ring-2 focus:ring-cta/15";

  const labelClass = "mb-1.5 block text-xs font-medium text-muted";

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      subtitle="Open to full-time software engineering roles, freelance architecture, and technical collaborations."
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left column: Direct contact + expectations */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35 }}
          className="flex flex-col gap-4 lg:col-span-5"
        >
          <div className="rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:border-link/40 hover:shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-muted">
                  Direct Email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm font-semibold text-ink transition hover:text-cta"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-line/80 pt-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-cta" />
                <span>{siteConfig.location}</span>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-tile/60 px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-link/40 hover:bg-tile"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-success" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-muted" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex-1 rounded-2xl border border-line bg-tile/50 p-6">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-cta" />
              <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-muted">
                What happens next
              </p>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check className="h-3 w-3" />
                </span>
                <span>You get a reply within 24 hours.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check className="h-3 w-3" />
                </span>
                <span>I read every message personally.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check className="h-3 w-3" />
                </span>
                <span>No newsletter, no follow-up spam.</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Right column: Contact form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="flex flex-col justify-between space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-xs lg:col-span-7"
        >
          {/* Honeypot */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Your Name
                </label>
                <input
                  id="contact-name"
                  required
                  name="name"
                  placeholder="Jane Doe"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Your Email
                </label>
                <input
                  id="contact-email"
                  required
                  type="email"
                  name="email"
                  placeholder="jane@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className={labelClass}>
                Subject
              </label>
              <input
                id="contact-subject"
                required
                name="subject"
                placeholder="Role opportunity or project inquiry"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass}>
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                name="message"
                placeholder="Tell me about the role, timeline, or what you're building..."
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-4">
            <button
              type="submit"
              disabled={status === "loading"}
              className="group inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-2.5 text-sm font-semibold text-on-cta shadow-xs shadow-cta/20 transition hover:-translate-y-0.5 hover:opacity-95 disabled:translate-y-0 disabled:opacity-60"
            >
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>

            {feedback && (
              <p
                className={`text-xs font-medium ${
                  status === "success" ? "text-success" : "text-error"
                }`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </Section>
  );
}