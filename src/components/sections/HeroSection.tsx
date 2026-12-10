"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { heroData } from "@/data/portfolioData";
import { siteConfig } from "@/data/siteConfig";
import Image from "next/image";

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-line/70 pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-surface ring-1 ring-line">
              <Image
                src="/profile.jpg"
                alt={siteConfig.name}
                fill
                sizes="44px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-link/25 bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-link shadow-xs backdrop-blur-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cta opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cta" />
              </span>
              {heroData.badge}
            </div>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
            {heroData.headlinePrefix}{" "}
            <span className="text-cta">{heroData.headlineName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {heroData.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href={heroData.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-semibold text-on-cta shadow-sm shadow-cta/20 transition hover:-translate-y-0.5 hover:opacity-95"
            >
              {heroData.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href={heroData.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/70 px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-link/50 hover:text-link"
            >
              {heroData.secondaryCta.label}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line/80 pt-6">
            <span className="mr-2 font-mono text-[11px] font-medium tracking-wider uppercase text-muted">
              Connect
            </span>
            {siteConfig.socials.map((social) => {
              const Icon = socialIconMap[social.icon as keyof typeof socialIconMap] ?? Mail;
              let resolvedHref = social.href;
              if (!resolvedHref.startsWith("http") && !resolvedHref.startsWith("mailto:")) {
                resolvedHref = `mailto:${resolvedHref}`;
              }

              return (
                <a
                  key={social.name}
                  href={resolvedHref}
                  target={resolvedHref.startsWith("http") ? "_blank" : undefined}
                  rel={resolvedHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-line hover:bg-surface hover:text-ink"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-[#1B4438] bg-[#071D18] text-[#F4F1E6] shadow-2xl ring-1 ring-white/5">
            <div className="flex items-center justify-between border-b border-[#173A30] bg-[#0B2620] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF9A6B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F2C462]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#6FD3B8]" />
              </div>
              <span className="flex items-center gap-1.5 rounded-md bg-[#071D18]/80 px-2.5 py-0.5 font-mono text-[11px] text-[#A6C2B4]">
                <Terminal className="h-3 w-3 text-[#6FD3B8]" />
                {heroData.terminalCard.fileName}
              </span>
            </div>

            <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
              <div className="grid grid-cols-[1.5rem_1fr] gap-3">
                <span className="select-none text-right text-[#4E7568]">01</span>
                <p className="text-[#A6C2B4]">{"export const engineer = {"}</p>
              </div>

              {heroData.terminalCard.lines.map((line, index) => (
                <div key={line.key} className="grid grid-cols-[1.5rem_1fr] gap-3">
                  <span className="select-none text-right text-[#4E7568]">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <p className="pl-3">
                    <span className="text-[#FF9A6B]">{line.key}</span>
                    <span className="text-[#A6C2B4]">: </span>
                    <span className="text-[#F2C462]">{line.value}</span>
                    <span className="text-[#A6C2B4]">,</span>
                  </p>
                </div>
              ))}

              <div className="grid grid-cols-[1.5rem_1fr] gap-3">
                <span className="select-none text-right text-[#4E7568]">
                  {String(heroData.terminalCard.lines.length + 2).padStart(2, "0")}
                </span>
                <p className="text-[#A6C2B4]">{"} as const;"}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#173A30] bg-[#0B2620]/80 px-4 py-2 font-mono text-[11px] text-[#7DA192]">
              <span className="flex items-center gap-1.5 text-[#6FD3B8]">
                <CheckCircle2 className="h-3 w-3" />
                TypeScript Strict
              </span>
              <span>UTF-8 · LF</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}