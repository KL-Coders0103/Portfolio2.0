"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Terminal, Trophy } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { codingProfilesData } from "@/data/portfolioData";
import { Section } from "@/components/ui/Section";

const profileIcons = {
  github: GithubIcon,
  code: Code2,
  terminal: Terminal,
  trophy: Trophy,
};

export function CodingProfilesSection() {
  return (
    <Section
      id="profiles"
      eyebrow="Problem Solving & Open Source"
      title="Coding Profiles"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {codingProfilesData.map((profile, idx) => {
          const Icon = profileIcons[profile.icon];
          return (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-link/40 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-link/20 bg-link/10 text-link transition-colors group-hover:border-cta/30 group-hover:bg-cta/10 group-hover:text-cta">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-ink transition-colors group-hover:text-cta">
                      {profile.platform}
                    </h3>
                    <p className="font-mono text-xs text-muted">{profile.username}</p>
                  </div>
                </div>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted/70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cta" />
              </div>

              <div className="mt-5 border-t border-line/80 pt-4">
                <p className="font-mono text-base font-bold tracking-tight text-ink">
                  {profile.statPrimary}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {profile.statSecondary}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
}