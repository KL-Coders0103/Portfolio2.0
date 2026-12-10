import type { ProjectCaseStudy } from "@/types/portfolio";

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: "homelyhub",
    title: "HomelyHub",
    tagline: "Property listing and booking web app with separate user and host flows.",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    timeline: "2025",
    featured: true,
    thumbnail: "/images/projects/homelyhub-thumbnail.png",
    coverImage: "/images/projects/homelyhub-cover.png",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "JavaScript"],
    githubUrl: "https://github.com/KL-Coders0103/HomelyHub",
    metrics: [
      "User & Host Flows",
      "Listing CRUD",
      "Booking & Payment Flow",
    ],
    problem:
      "Property rental apps break down quickly when listing creation, search filtering, and booking state aren't clearly separated for guests and hosts.",
    solution:
      "Built a MERN booking app with dedicated user and host experiences for browsing listings, managing properties, and completing reservations.",
    architecture: [
      "React frontend with Redux state for listings, filters, and session flows.",
      "Express and Node.js REST API handling auth, listings, and bookings.",
      "MongoDB collections for users, properties, and reservation records.",
    ],
    challenges: [
      {
        challenge: "Keeping guest booking actions separate from host listing management.",
        resolution: "Split role responsibilities across distinct views and protected API routes.",
      },
      {
        challenge: "Handling multi-step booking and payment state cleanly.",
        resolution: "Centralized booking state transitions and validated inputs before persisting reservations.",
      },
    ],
    outcomes: [
      "Shipped an end-to-end MERN property booking app.",
      "Implemented listing management, auth, and reservation workflows.",
    ],
  },
  {
    slug: "store-rating",
    title: "Store Rating Management System",
    tagline: "Multi-role store rating platform for admins, customers, and store owners.",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    thumbnail: "/images/projects/store-rating-thumbnail.png",
    coverImage: "/images/projects/store-rating-cover.png",
    timeline: "2025",
    featured: true,
    techStack: ["React.js", "Node.js", "Express.js", "JWT", "REST APIs", "SQL / DB"],
    githubUrl: "https://github.com/KL-Coders0103/storeRatingApp",
    metrics: [
      "3 Distinct Roles",
      "1–5 Rating & Updates",
      "Search, Filter & Sort",
    ],
    problem:
      "Rating platforms need clear permission boundaries so shoppers can rate stores, owners can see their feedback, and admins can oversee accounts and stores.",
    solution:
      "Built a role-aware rating app where admins manage stores and users, customers submit or update 1–5 ratings, and store owners view ratings.",
    architecture: [
      "Role-gated React views tailored to admin, user, and store owner actions.",
      "JWT-protected Express APIs with validation and role checks.",
      "Relational/structured storage linking users, stores, and ratings.",
    ],
    challenges: [
      {
        challenge: "Preventing unauthorized actions across user roles.",
        resolution: "Enforced role checks on backend endpoints alongside UI route guards.",
      },
      {
        challenge: "Making store lists easy to scan as ratings grow.",
        resolution: "Added filtering, sorting, and rating summaries per store.",
      },
    ],
    outcomes: [
      "Delivered working admin, customer, and owner workflows.",
      "Implemented rating submission, editing, and list filtering/sorting.",
    ],
  },
  {
    slug: "prismora",
    title: "Prismora",
    tagline: "Final-year business analytics web app turning raw data into visual insights.",
    category: "AI & SaaS",
    role: "Project Lead & Full-Stack Developer",
    thumbnail: "/images/projects/prismora-thumbnail.png",
    coverImage: "/images/projects/prismora-cover.png",
    timeline: "2026",
    featured: true,
    techStack: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Recharts", "AI"],
    githubUrl: "https://github.com/KL-Coders0103/prismora",
    metrics: [
      "Final-Year Capstone",
      "Published Paper",
      "Interactive Charts & AI Summaries",
    ],
    problem:
      "Spreadsheets and raw tables make it hard for small teams and non-technical users to spot trends quickly.",
    solution:
      "Built Prismora to combine interactive charts and AI-assisted summaries so users can read business metrics at a glance.",
    architecture: [
      "TypeScript + React dashboard using Recharts for visual breakdowns.",
      "Node.js / Express backend processing uploaded/stored datasets and AI summary requests.",
      "MongoDB storage for user workspaces, datasets, and generated reports.",
    ],
    challenges: [
      {
        challenge: "Turning dense numbers into clear, scannable views without clutter.",
        resolution: "Grouped metrics into focused chart cards and progressive detail views.",
      },
      {
        challenge: "Keeping AI-generated insights grounded in actual user data.",
        resolution: "Structured prompts and payloads around computed metrics rather than raw dumps.",
      },
    ],
    outcomes: [
      "Completed as a final-year CSE capstone project.",
      "Published a research paper based on the Prismora system.",
    ],
  },
  {
    slug: "bookora",
    title: "Bookora",
    tagline: "Modular online bookstore backend and web app built with NestJS and PostgreSQL.",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    thumbnail: "/images/projects/bookora-thumbnail.png",
    coverImage: "/images/projects/bookora-cover.png",
    timeline: "2026",
    featured: true,
    techStack: ["React", "TypeScript", "NestJS", "Node.js", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/KL-Coders0103/01-Online-Bookstore",
    metrics: [
      "NestJS Modular API",
      "PostgreSQL + Prisma",
      "Catalog & Order Flows",
    ],
    problem:
      "E-commerce backends get messy fast when catalog queries, auth, and order logic are mixed into ad-hoc scripts.",
    solution:
      "Structured Bookora around modular NestJS services and a normalized PostgreSQL schema managed via Prisma.",
    architecture: [
      "React + TypeScript client talking to typed REST endpoints.",
      "NestJS modules separating catalog, auth, and order concerns.",
      "PostgreSQL tables and Prisma migrations for books, users, and orders.",
    ],
    challenges: [
      {
        challenge: "Keeping schema changes and API types in sync during active development.",
        resolution: "Used Prisma schema migrations and strict TypeScript DTOs/interfaces.",
      },
    ],
    outcomes: [
      "Built a clean, modular NestJS + PostgreSQL bookstore foundation.",
      "Practiced relational modeling and structured backend error handling.",
    ],
  },
  {
    slug: "placement-portal",
    title: "Placement Portal",
    tagline: "Centralized web app for tracking student placement drives and eligibility.",
    category: "Web Application",
    role: "Full-Stack Developer",
    thumbnail: "/images/projects/placement-portal-thumbnail.png",
    coverImage: "/images/projects/placement-portal-cover.png",
    timeline: "2026",
    featured: true,
    techStack: ["React", "JavaScript", "Node.js", "Express.js", "Database", "REST APIs"],
    githubUrl: "https://github.com/KL-Coders0103/placement-portal",
    metrics: [
      "Centralized Drive Info",
      "Student & Admin Views",
      "REST API Workflows",
    ],
    problem:
      "Placement notices, deadlines, and student records spread across chats and sheets are easy to miss.",
    solution:
      "Built a web portal to keep placement openings, student details, and application status in one place.",
    architecture: [
      "React frontend for browsing drives and managing profiles.",
      "Node.js / Express REST APIs handling records and status updates.",
      "Database layer storing students, drives, and application states.",
    ],
    challenges: [
      {
        challenge: "Structuring student and drive workflows so updates don't overwrite history.",
        resolution: "Separated drive listings from student application records in the data model.",
      },
    ],
    outcomes: [
      "Built a working placement tracking prototype for campus workflows.",
      "Validated end-to-end CRUD and API integration.",
    ],
  },
  // {
  //   slug: "worko",
  //   title: "Worko",
  //   tagline: "Mobile service marketplace pairing reel-style discovery with payment-gated job matching.",
  //   category: "Mobile & SaaS",
  //   role: "Product Architect & Full-Stack Developer",
  //   thumbnail: "/images/projects/worko-thumbnail.png",
  //   coverImage: "/images/projects/worko-cover.png",
  //   timeline: "2026",
  //   featured: true,
  //   techStack: ["React Native", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Socket.IO", "Redis"],
  //   githubUrl: "https://github.com/KL-Coders0103/Worko",
  //   metrics: [
  //     "Payment-Before-Match Gate",
  //     "Reel Discovery + Bookings",
  //     "Real-Time Socket Updates",
  //   ],
  //   problem:
  //     "Hiring local service workers often means chasing unverified leads, and matching workers to unpaid or fake requests wastes everyone's time.",
  //   solution:
  //     "Designed Worko so users can browse worker reels and post requests, while worker matching only triggers after payment verification.",
  //   architecture: [
  //     "React Native + TypeScript mobile app for clients and workers.",
  //     "NestJS backend with PostgreSQL + Prisma, Redis, and Socket.IO.",
  //     "Payment verification gate before dispatching match events.",
  //   ],
  //   challenges: [
  //     {
  //       challenge: "Preventing worker matching from running before payment succeeds.",
  //       resolution: "Gated match triggers behind verified payment state transitions.",
  //     },
  //     {
  //       challenge: "Keeping casual reel browsing separate from committed bookings.",
  //       resolution: "Isolated discovery feed state from explicit service request/booking flows.",
  //     },
  //   ],
  //   outcomes: [
  //     "Designed a modular mobile + NestJS architecture for on-demand work.",
  //     "Implemented payment-gated matching and real-time event flows.",
  //   ],
  // },
  // {
  //   slug: "cn-master",
  //   title: "CN Master",
  //   tagline: "Mobile Computer Networks learning app with quizzes, streaks, and AI study help.",
  //   category: "Mobile & EdTech",
  //   role: "Creator & Full-Stack Mobile Developer",
  //   thumbnail: "/images/projects/cn-master-thumbnail.png",
  //   coverImage: "/images/projects/cn-master-cover.png",
  //   timeline: "2026",
  //   featured: true,
  //   techStack: ["React Native", "TypeScript", "Expo Dev Client", "NestJS", "PostgreSQL", "Prisma", "Ollama"],
  //   githubUrl: "https://github.com/KL-Coders0103/CNMaster",
  //   metrics: [
  //     "Chapters & Quizzes",
  //     "OTP + Google Auth",
  //     "Expo Dev Client + Ollama",
  //   ],
  //   problem:
  //     "Reading long Computer Networks notes passively doesn't help much when preparing for exams or interviews.",
  //   solution:
  //     "Built CN Master as a mobile app with bite-sized chapters, quizzes, progress tracking, and an AI-assisted study flow.",
  //   architecture: [
  //     "React Native + TypeScript app running on Expo Development Builds with Zustand.",
  //     "NestJS + PostgreSQL + Prisma backend with OTP and Google Sign-In.",
  //     "Local Ollama integration for experimenting with AI study assistance.",
  //   ],
  //   challenges: [
  //     {
  //       challenge: "Testing native sign-in/auth modules on a real Android device.",
  //       resolution: "Switched to Expo Development Builds (`expo-dev-client`) instead of Expo Go.",
  //     },
  //     {
  //       challenge: "Supporting more than one subject later without rewriting the schema.",
  //       resolution: "Modeled content hierarchically (subject → chapter → quiz/progress) in PostgreSQL.",
  //     },
  //   ],
  //   outcomes: [
  //     "Shipped a mobile learning app tested on a physical Android device.",
  //     "Built a reusable chapter/quiz data model and local-LLM experiment path.",
  //   ],
  // },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectsData.find((project) => project.slug === slug);
}