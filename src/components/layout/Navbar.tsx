"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/cn";

const MAX_INLINE = 5;
const getSectionId = (href: string) => href.replace(/^\/?#/, "");

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  // Dynamic overflow: primary items go inline (max MAX_INLINE),
  // overflow + all secondary items go into "More" dropdown.
  const primary = siteConfig.navItems.filter((item) => item.inPrimaryNav);
  const secondary = siteConfig.navItems.filter((item) => !item.inPrimaryNav);

  const inlineLinks = primary.slice(0, MAX_INLINE);
  const overflowLinks = [...primary.slice(MAX_INLINE), ...secondary];
  const hasMore = overflowLinks.length > 0;
  const allLinks = [...inlineLinks, ...overflowLinks];

  const isActive = (href: string) => activeSection === getSectionId(href);
  const isMoreActive = overflowLinks.some((item) => isActive(item.href));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 100) setActiveSection("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = allLinks.map((item) => getSectionId(item.href));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [allLinks]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setActiveSection("")}
          className="flex items-center gap-2 font-semibold tracking-tight text-ink"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-link font-mono text-xs font-bold text-bg">
            {siteConfig.monogram}
          </span>
          <span className="hidden text-sm sm:inline">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {inlineLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={`/${item.href}`}
                onClick={() => setActiveSection(getSectionId(item.href))}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  active ? "text-ink" : "text-muted hover:bg-tile/60 hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md bg-tile"
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-cta" />}
                  {item.label}
                </span>
              </Link>
            );
          })}

          {hasMore && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                onBlur={() => setTimeout(() => setMoreOpen(false), 150)}
                aria-expanded={moreOpen}
                className={cn(
                  "relative flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  isMoreActive
                    ? "text-ink"
                    : "text-muted hover:bg-tile/60 hover:text-ink"
                )}
              >
                {isMoreActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md bg-tile"
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  {isMoreActive && <span className="h-1.5 w-1.5 rounded-full bg-cta" />}
                  More
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      moreOpen && "rotate-180"
                    )}
                  />
                </span>
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-1.5 w-52 rounded-lg border border-line bg-surface p-1 shadow-lg"
                  >
                    {overflowLinks.map((item) => {
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={`/${item.href}`}
                          onClick={() => {
                            setActiveSection(getSectionId(item.href));
                            setMoreOpen(false);
                          }}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition",
                            active
                              ? "bg-tile text-ink"
                              : "text-muted hover:bg-tile/60 hover:text-ink"
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full transition-opacity",
                              active ? "bg-cta opacity-100" : "opacity-0"
                            )}
                          />
                          {item.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition hover:bg-tile hover:text-ink"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>

          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-cta px-3 py-1.5 text-xs font-semibold text-on-cta transition hover:opacity-90 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-line bg-bg/95 backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-2 gap-1 px-4 py-3">
              {allLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={() => {
                      setActiveSection(getSectionId(item.href));
                      setMobileOpen(false);
                    }}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
                      active
                        ? "bg-tile text-ink"
                        : "text-muted hover:bg-tile/60 hover:text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-opacity",
                        active ? "bg-cta opacity-100" : "opacity-0"
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}