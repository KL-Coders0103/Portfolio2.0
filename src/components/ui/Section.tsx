"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  noBorder?: boolean;
};

export function Section({ id, eyebrow, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-16 py-14 sm:py-16 lg:py-20", className)}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35 }}
            className="mb-6 sm:mb-8"
          >
            {eyebrow && (
              <p className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-cta">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}