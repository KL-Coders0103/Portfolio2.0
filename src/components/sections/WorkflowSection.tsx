"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, Compass, GitBranch, Layers, Rocket } from "lucide-react";
import { FigmaIcon } from "@/components/ui/BrandIcons";
import { workflowData } from "@/data/portfolioData";
import { Section } from "@/components/ui/Section";

const workflowIcons = {
  compass: Compass,
  figma: FigmaIcon,
  git: GitBranch,
  check: CheckCircle2,
  rocket: Rocket,
  layers: Layers,
  code: Code2,
  "check-circle": CheckCircle2,
};

export function WorkflowSection() {
  return (
    <Section
      id="workflow"
      eyebrow="Process"
      title="How I Build Software"
      subtitle="A predictable, step-by-step engineering loop from schema design to production deployment."
    >
      {/* Mobile/Tablet: Horizontal snap scroll. Desktop: Grid */}
      <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 sm:pb-0 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {workflowData.map((item, idx) => {
            const Icon = workflowIcons[item.icon] ?? Compass;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative flex w-[280px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md lg:w-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link transition-colors group-hover:border-cta/30 group-hover:bg-cta/10 group-hover:text-cta">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="rounded-md border border-line bg-tile/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-cta">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}