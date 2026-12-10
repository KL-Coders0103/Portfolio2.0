"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experienceData } from "@/data/portfolioData";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = experienceData[activeIndex] ?? experienceData[0];

  if (!activeExp) return null;

  return (
    <Section
      id="experience"
      eyebrow="Career"
      title="Work Experience"
      subtitle="Production engineering across full-stack web portals, SaaS platforms, and backend systems."
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left: Role selector 
            Mobile: Horizontal snap-scroll 
            Desktop: Vertical list with max-height scroll */}
        <div
          role="tablist"
          aria-label="Work experience roles"
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-4 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {/* Inner container for desktop scrolling */}
          <div className="flex gap-2 lg:flex-col lg:gap-1.5 lg:w-full lg:max-h-[600px] lg:overflow-y-auto lg:pr-2 lg:pb-2">
            {experienceData.map((exp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${exp.company}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group relative flex w-[260px] shrink-0 snap-start flex-col items-start rounded-xl border px-4 py-3 text-left transition-all lg:w-full",
                    isActive
                      ? "border-link/40 bg-surface shadow-xs"
                      : "border-transparent bg-transparent hover:border-line hover:bg-surface/60"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeExpIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-cta lg:inset-x-auto lg:inset-y-2.5 lg:left-0 lg:h-auto lg:w-1"
                    />
                  )}

                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "text-sm font-semibold transition-colors",
                        isActive ? "text-ink" : "text-muted group-hover:text-ink"
                      )}
                    >
                      {exp.company}
                    </span>
                    <span className="hidden font-mono text-[11px] text-muted/70 lg:inline">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="mt-0.5 line-clamp-1 text-xs text-muted">
                    {exp.role}
                  </span>
                  <span className="mt-1 font-mono text-[11px] text-muted/75">
                    {exp.duration}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active experience detail panel */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeExp.company}-${activeIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              role="tabpanel"
              className="rounded-2xl border border-line bg-surface p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line/80 pb-5">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                      {activeExp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-cta">
                      {activeExp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-tile/60 px-2.5 py-1">
                    <Calendar className="h-3.5 w-3.5 text-link" />
                    {activeExp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-tile/60 px-2.5 py-1">
                    <MapPin className="h-3.5 w-3.5 text-link" />
                    {activeExp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {activeExp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line/80 pt-5">
                {(activeExp.tech ?? activeExp.technologies ?? []).map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-line bg-tile/60 px-2.5 py-1 text-xs font-medium text-ink/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}