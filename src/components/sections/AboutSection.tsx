"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Database, Layers, Shield, Smartphone, Users, Zap } from "lucide-react";
import { aboutData } from "@/data/portfolioData";
import { siteConfig } from "@/data/siteConfig";
import { Section } from "@/components/ui/Section";

const iconMap = {
  layers: Layers,
  zap: Zap,
  shield: Shield,
  smartphone: Smartphone,
  database: Database,
  users: Users,
};

export function AboutSection() {
  return (
    <Section id="about" eyebrow={aboutData.eyebrow} title={aboutData.title}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5"
        >
          <div className="mb-6 flex items-center gap-4 rounded-2xl border border-line bg-surface p-3.5 shadow-xs">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-tile">
              <Image
                src="/profile.jpg"
                alt={siteConfig.name}
                fill
                sizes="80px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-bold tracking-tight text-ink">
                {siteConfig.name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-cta">
                {siteConfig.role}
              </p>
              <p className="mt-1 truncate font-mono text-[11px] text-muted">
                {siteConfig.location}
              </p>
            </div>
          </div>

          <div className="space-y-4 border-l-2 border-cta/70 pl-5 text-sm leading-relaxed text-muted sm:text-base">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6">
            {aboutData.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-mono text-2xl font-bold tracking-tight text-ink">
                  {metric.value}
                </dt>
                <dd className="mt-1 text-xs font-medium text-muted">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {aboutData.focusAreas.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Layers;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link transition-colors group-hover:border-cta/30 group-hover:bg-cta/10 group-hover:text-cta">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {area.description}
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