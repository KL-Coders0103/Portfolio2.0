"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projectsData } from "@/data/projectData";
import type { ProjectCategory } from "@/types/portfolio";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const categories: ProjectCategory[] = ["All", "Full-Stack", "Mobile", "AI & SaaS"];
const INITIAL_LIMIT = 4;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_LIMIT);

  useEffect(() => {
    setVisibleCount(INITIAL_LIMIT);
  }, [activeCategory]);

  const filtered =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  const visibleProjects = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const getCount = (category: ProjectCategory) =>
    category === "All"
      ? projectsData.length
      : projectsData.filter((p) => p.category === category).length;

  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Projects & Case Studies"
      subtitle="Each project links to a dedicated case study covering architecture, challenges, and outcomes."
    >
      {/* Filter bar with animated active pill & counts */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
                isActive
                  ? "border-transparent text-on-cta"
                  : "border-line bg-surface/60 text-muted hover:border-link/40 hover:text-ink"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-cta shadow-xs"
                />
              )}
              <span>{category}</span>
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                  isActive ? "bg-white/20 text-on-cta" : "bg-tile text-muted"
                )}
              >
                {getCount(category)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Project cards grid */}
      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, delay: (index % INITIAL_LIMIT) * 0.04 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md"
            >
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative mb-4 flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-tile/40 p-2"
                >
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-cta/10 via-surface to-link/10 font-mono text-xs font-semibold text-muted">
                      {project.title}
                    </div>
                  )}
                </Link>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-link/20 bg-link/10 px-2.5 py-1 font-mono text-[11px] font-medium text-link transition-colors group-hover:border-cta/30 group-hover:bg-cta/10 group-hover:text-cta">
                    <FolderGit2 className="h-3 w-3" />
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-muted/80">
                    {project.timeline}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-cta">
                  <Link href={`/projects/${project.slug}`} className="focus:outline-none">
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-line bg-tile/60 px-2.5 py-1 text-[11px] font-medium text-muted transition-colors group-hover:text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-lg border border-line/70 px-2 py-1 font-mono text-[11px] text-muted/70">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line/80 pt-4">
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-line hover:bg-tile/60 hover:text-ink"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-line hover:bg-tile/60 hover:text-ink"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live
                    </a>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-link transition-colors hover:text-cta"
                >
                  Case Study
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Load More Button */}
      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + INITIAL_LIMIT)}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:border-link/40 hover:bg-tile"
          >
            Load more projects
          </button>
        </div>
      )}
    </Section>
  );
}