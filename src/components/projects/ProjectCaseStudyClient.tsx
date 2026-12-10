"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { projectsData } from "@/data/projectData";
import { GithubIcon } from "@/components/ui/BrandIcons";

type Project = (typeof projectsData)[number];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export function ProjectCaseStudyClient({ project }: { project: Project }) {
  const previewSrc = project.coverImage ?? project.thumbnail;

  return (
    <main className="min-h-screen pb-24 text-ink">
      {/* Hero Section */}
      <div className="relative border-b border-line/70 pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2.5 text-sm font-medium text-muted transition hover:text-ink"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-surface transition group-hover:border-link/40 group-hover:text-ink">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
                Back to projects
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-link/20 bg-link/10 px-3 py-1 font-mono text-xs font-semibold text-link">
                <Code2 className="h-3.5 w-3.5" />
                {project.category}
              </span>
              <span className="rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-xs font-medium text-muted">
                {project.timeline}
              </span>
              <span className="text-muted/50">•</span>
              <span className="text-xs font-semibold text-ink">{project.role}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-5 max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl"
            >
              {project.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {project.tagline}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-semibold text-on-cta shadow-sm shadow-cta/20 transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  Visit live app
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/80 px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-link/50 hover:text-link"
                >
                  <GithubIcon className="h-4 w-4" />
                  View source
                </a>
              )}
            </motion.div>

            {/* Tech Stack Strip */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-2 border-t border-line/80 pt-6"
            >
              <span className="mr-2 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Stack
              </span>
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-tile/60 px-2.5 py-1 text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto mt-14 w-full max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {previewSrc && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            className="w-full overflow-hidden rounded-2xl border border-line bg-surface p-2.5 shadow-sm sm:p-4"
          >
            <img
              src={previewSrc}
              alt={`${project.title} preview`}
              className="mx-auto block h-auto max-h-[600px] w-full rounded-xl object-contain"
            />
          </motion.div>
        )}

        {/* Problem & Solution */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          className="grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-cta/20 bg-cta/10 px-3 py-1.5 text-cta">
              <Target className="h-4 w-4" />
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider">The Problem</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted sm:text-base">{project.problem}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-link/20 bg-link/10 px-3 py-1.5 text-link">
              <Layers className="h-4 w-4" />
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider">The Solution</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted sm:text-base">{project.solution}</p>
          </div>
        </motion.section>

        {/* Outcome Metrics */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cta/25 bg-cta/10 text-cta">
              <Zap className="h-4 w-4" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Outcomes at a glance</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Trophy className="h-5 w-5 text-cta" />
                  <span className="font-mono text-xs font-semibold text-muted/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-base font-bold leading-snug text-ink sm:text-lg">{m}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* System Architecture */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
        >
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-ink">System Architecture</h2>
          <div className="relative ml-3 space-y-5 border-l-2 border-line/80 pb-2 md:ml-4">
            {project.architecture.map((a, i) => (
              <div key={i} className="relative pl-8 md:pl-10">
                <span className="absolute -left-[17px] top-4 flex h-8 w-8 items-center justify-center rounded-full border-4 border-bg bg-link font-mono text-[10px] font-bold text-bg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                  <p className="text-sm leading-relaxed text-muted sm:text-base">{a}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Challenges & Resolutions */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
        >
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-ink">
            Challenges &amp; Resolutions
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.challenges.map((c, i) => (
              <div
                key={i}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="border-b border-line bg-tile/50 p-6">
                  <div className="mb-2.5 inline-flex items-center gap-2 rounded-md border border-cta/20 bg-cta/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-cta">
                    Challenge {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-ink">{c.challenge}</p>
                </div>
                <div className="flex-1 p-6">
                  <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-md border border-success/20 bg-success/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-success">
                    <CheckCircle2 className="h-3 w-3" /> Resolution
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{c.resolution}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* What Shipped */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
        >
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-ink">What Shipped</h2>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {project.outcomes.map((o, i) => (
              <div
                key={i}
                className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-ink">{o}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Bottom CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
        >
          <div className="relative overflow-hidden rounded-3xl border border-line bg-tile/40 p-8 text-center sm:p-12">
            <div className="relative z-10 mx-auto max-w-xl">
              <h3 className="text-2xl font-bold tracking-tight text-ink">
                Want to talk about this build?
              </h3>
              <p className="mt-2 mb-6 text-sm text-muted sm:text-base">
                I&apos;m always open to discussing architecture, product decisions, or new
                opportunities.
              </p>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-cta px-6 py-3 text-sm font-semibold text-on-cta shadow-sm shadow-cta/20 transition hover:-translate-y-0.5 hover:opacity-95"
              >
                Let&apos;s connect
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}