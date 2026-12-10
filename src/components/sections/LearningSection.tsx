"use client";

import { motion } from "framer-motion";
import { BookOpen, Compass, Sparkles } from "lucide-react";
import { learningData } from "@/data/portfolioData";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

const groups = [
  { name: "Deep-Diving", icon: Sparkles },
  { name: "Reading & Courses", icon: BookOpen },
  { name: "Up Next", icon: Compass },
] as const;

export function LearningSection() {
  return (
    <Section
      id="learning"
      eyebrow="Growth"
      title="Continuous Learning"
      subtitle="What I am actively studying and experimenting with right now."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {groups.map(({ name, icon: Icon }, groupIdx) => {
          const items = learningData.filter((item) => item.category === name);

          return (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: groupIdx * 0.06 }}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:border-link/40 hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link transition-colors group-hover:border-cta/30 group-hover:bg-cta/10 group-hover:text-cta">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {name}
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium text-muted/70">
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>

              {/* Inner scrollable area with a subtle max height to keep columns balanced */}
              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-line [&::-webkit-scrollbar-track]:bg-transparent">
                {items.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-xl border border-line/80 bg-tile/50 p-4 transition-colors hover:border-line hover:bg-tile/80"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold leading-snug text-ink">
                        {item.topic}
                      </h4>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium",
                          item.status === "Active" &&
                            "border-cta/25 bg-cta/10 text-cta",
                          item.status === "In Progress" &&
                            "border-chip/30 bg-chip/10 text-ink",
                          item.status === "Queued" &&
                            "border-line bg-surface text-muted"
                        )}
                      >
                        {item.status === "Active" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-cta" />
                        )}
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
                
                {items.length === 0 && (
                  <p className="text-xs text-muted italic py-4">No items currently queued.</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}