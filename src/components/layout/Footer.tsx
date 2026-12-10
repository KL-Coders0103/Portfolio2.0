"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Safely resolve the correct URL whether it's a raw email, mailto:, or https://
  const getSocialHref = (href: string) => {
    if (href.startsWith("http") || href.startsWith("mailto:")) return href;
    if (href.includes("@")) return `mailto:${href}`;
    return href;
  };

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          
          {/* Left: Brand & Location */}
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-link font-mono text-sm font-bold text-bg">
              {siteConfig.monogram}
            </span>
            <div>
              <p className="text-sm font-bold text-ink">{siteConfig.name}</p>
              <p className="mt-0.5 text-xs text-muted">{siteConfig.location}</p>
            </div>
          </div>

          {/* Middle: Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {siteConfig.navItems.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                className="text-sm font-medium text-muted transition hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-2">
            {siteConfig.socials.map((social) => {
              const Icon = 
                social.icon === "github" ? GithubIcon : 
                social.icon === "linkedin" ? LinkedinIcon : Mail;

              const resolvedHref = getSocialHref(social.href);
              const isExternal = resolvedHref.startsWith("http");

              return (
                <a
                  key={social.name}
                  href={resolvedHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-muted transition hover:border-link hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line/60 pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js &amp; TypeScript.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-tile"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}