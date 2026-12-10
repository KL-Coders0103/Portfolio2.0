"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BookOpen, ChevronDown, ExternalLink, GraduationCap } from "lucide-react";
import { certificationsData, educationData } from "@/data/portfolioData";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const INITIAL_VISIBLE_CERTS = 6;

export function CredentialsSection() {
  const [activeType, setActiveType] = useState<string>("All");
  const [showAll, setShowAll] = useState(false);

  const certTypes = useMemo(() => {
    const unique = Array.from(new Set(certificationsData.map((c) => c.type)));
    return ["All", ...unique];
  }, []);

  const filteredCerts = useMemo(() => {
    if (activeType === "All") return certificationsData;
    return certificationsData.filter((cert) => cert.type === activeType);
  }, [activeType]);

  const visibleCerts = showAll
    ? filteredCerts
    : filteredCerts.slice(0, INITIAL_VISIBLE_CERTS);

  const hasMore = filteredCerts.length > INITIAL_VISIBLE_CERTS;

  const eduGridClass =
    educationData.length === 1
      ? "mx-auto max-w-2xl grid-cols-1"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <Section
      id="credentials"
      eyebrow="Background"
      title="Education & Certifications"
      subtitle="Academic foundation paired with verified credentials and capstone milestones."
    >
      <div className="space-y-12">
        {/* 1. Education */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-link/20 bg-link/10 text-link">
                <GraduationCap className="h-4 w-4" />
              </div>
              <span>Education</span>
            </div>
            <span className="font-mono text-xs text-muted">
              {String(educationData.length).padStart(2, "0")} Degrees
            </span>
          </div>

          <div className={cn("grid gap-4", eduGridClass)}>
            {educationData.map((edu, idx) => (
              <motion.div
                key={`${edu.degree}-${idx}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-cta">
                      {edu.duration}
                    </span>
                    {edu.grade && (
                      <span className="rounded-md border border-line bg-tile/70 px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-bold tracking-tight text-ink">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{edu.institution}</p>

                  {edu.description && (
                    <p className="mt-3 text-xs leading-relaxed text-muted/90">
                      {edu.description}
                    </p>
                  )}

                  {edu.thesis && (
                    <p className="mt-4 flex items-start gap-2 rounded-xl border border-line/80 bg-tile/50 p-3 text-xs leading-relaxed text-muted">
                      <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-link" />
                      <span>
                        <strong className="font-semibold text-ink">Thesis:</strong> {edu.thesis}
                      </span>
                    </p>
                  )}
                </div>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line/70 pt-4">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-line bg-tile/50 px-2 py-0.5 text-[11px] font-medium text-muted"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Certifications & Achievements */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-link/20 bg-link/10 text-link">
                <Award className="h-4 w-4" />
              </div>
              <span>Certifications &amp; Achievements</span>
              <span className="rounded-md bg-tile px-2 py-0.5 font-mono text-xs font-medium text-muted">
                {certificationsData.length}
              </span>
            </div>

            {certTypes.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {certTypes.map((type) => {
                  const isActive = activeType === type;
                  const count =
                    type === "All"
                      ? certificationsData.length
                      : certificationsData.filter((c) => c.type === type).length;

                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setActiveType(type);
                        setShowAll(false);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                        isActive
                          ? "border-transparent bg-cta text-on-cta"
                          : "border-line bg-surface/60 text-muted hover:border-link/40 hover:text-ink"
                      )}
                    >
                      <span>{type}</span>
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          isActive ? "text-on-cta/85" : "text-muted/70"
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <motion.div layout className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleCerts.map((cert, idx) => (
                <motion.div
                  key={`${cert.title}-${idx}`}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-sm"
                >
                  {cert.imageUrl && (
                    <div className="relative mb-3 aspect-16/10 w-full overflow-hidden rounded-xl border border-line bg-tile/40 p-2">
                      <Image
                        src={cert.imageUrl}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md border border-link/20 bg-link/10 px-2 py-0.5 font-mono text-[10px] font-medium text-link">
                          {cert.type}
                        </span>
                        <span className="font-mono text-[11px] text-muted/80">
                          {cert.date}
                        </span>
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-cta">
                        {cert.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-muted">{cert.issuer}</p>
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-tile/60 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink transition hover:border-link/40 hover:bg-tile"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3 text-cta" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {hasMore && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-link/40 hover:bg-tile/60"
              >
                <span>
                  {showAll
                    ? "Show fewer credentials"
                    : `Show all ${filteredCerts.length} credentials`}
                </span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    showAll && "rotate-180"
                  )}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}