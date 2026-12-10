import type { NavItem, SocialLink } from "@/types/portfolio";

export const siteConfig = {
  name: "Lovesh Bodhani",
  monogram: "LB",
  role: "Full-Stack Software Engineer",
  tagline: "I build practical web and mobile software from database schema to user interface.",
  description: "Full-stack and mobile software engineer building web apps, APIs, mobile builds, and AI workflows with TypeScript, React, Next.js, Node.js, NestJS, and PostgreSQL.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  email: "lovesh.m.bodhani@gmail.com",
  phone: "+91 7620433901",
  location: "Pune, India · Open to Remote & Relocation",
  availability: "Open to Software Engineering Roles",
  resumeUrl: "/resume.pdf",
  navItems: [
    { label: "About", href: "#about", inPrimaryNav: true },
    { label: "Skills", href: "#skills", inPrimaryNav: true },
    { label: "Projects", href: "#projects", inPrimaryNav: true },
    { label: "Experience", href: "#experience", inPrimaryNav: true },
    { label: "Education", href: "#credentials", inPrimaryNav: false },
    { label: "Achievements", href: "#achievements", inPrimaryNav: false },
    { label: "Profiles", href: "#profiles", inPrimaryNav: false },
    { label: "Workflow", href: "#workflow", inPrimaryNav: false },
    { label: "Learning", href: "#learning", inPrimaryNav: false },
    { label: "Contact", href: "#contact", inPrimaryNav: true },
  ] satisfies NavItem[],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/KL-Coders0103",
      icon: "github",
      handle: "@KL-Coders0103",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/lovesh-bodhani-7b69a6257/",
      icon: "linkedin",
      handle: "Lovesh Bodhani",
    },
    { 
      name: "Email", 
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=lovesh.m.bodhani@gmail.com", 
      icon: "mail", 
      handle: "lovesh.m.bodhani@gmail.com" 
    },
  ] satisfies SocialLink[],
};