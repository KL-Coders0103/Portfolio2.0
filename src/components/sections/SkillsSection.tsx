"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Cloud, Code2, Database, Layout, Server, Smartphone, Wrench } from "lucide-react";
import { skillCategories } from "@/data/portfolioData";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const categoryIcons = {
  layout: Layout,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  wrench: Wrench,
  code: Code2,
  cloud: Cloud,
  brain: Brain,
};

const INITIAL_LIMIT = 6;

export function SkillsSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Section
      id="skills"
      eyebrow="Skills & Technology"
      title="Production stack & daily drivers"
      subtitle="Highlighted badges mark core technologies used across recent production builds."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = categoryIcons[category.icon] ?? Wrench;
          const isExpanded = expanded[category.id];
          const hasMore = category.skills.length > INITIAL_LIMIT;
          
          const visibleSkills = isExpanded 
            ? category.skills 
            : category.skills.slice(0, INITIAL_LIMIT);
            
          const remainingCount = category.skills.length - INITIAL_LIMIT;

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link transition-colors group-hover:border-cta/30 group-hover:bg-cta/10 group-hover:text-cta">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {category.title}
                    </h3>
                  </div>

                  <span className="font-mono text-xs font-medium text-muted/70">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {visibleSkills.map((skill) => (
                    <span
                      key={skill.name}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                        skill.primary
                          ? "border-cta/30 bg-cta/10 text-ink"
                          : "border-line bg-tile/60 text-muted hover:text-ink"
                      )}
                    >
                      {skill.primary && (
                        <span className="h-1.5 w-1.5 rounded-full bg-cta" />
                      )}
                      {skill.name}
                    </span>
                  ))}

                  {hasMore && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(category.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-line px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-link/50 hover:bg-tile hover:text-ink"
                    >
                      {isExpanded ? "Show less" : `+${remainingCount} more`}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}