import type { AchievementItem, CertificationItem, CodingProfileItem, EducationItem, ExperienceItem, FocusArea, LearningItem, MetricItem, SkillCategory, WorkflowStep } from "@/types/portfolio";

export const heroData = {
  badge: "Open to Software Engineering Roles",
  headlinePrefix: "Hi, I'm",
  headlineName: "Lovesh Bodhani",
  subheadline: "Full-stack and mobile engineer building web apps, APIs, and AI-backed tools with clean schemas, predictable state, and fast UIs.",
  primaryCta: {
    label: "See My Projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Get in Touch",
    href: "#contact",
  },
  terminalCard: {
    fileName: "engineer.config.ts",
    lines: [
      { key: "role", value: '"Full-Stack Software Engineer"' },
      { key: "frontend", value: '["React", "Next.js", "TypeScript", "Tailwind CSS"]' },
      { key: "backend", value: '["Node.js", "NestJS", "Express", "REST APIs"]' },
      { key: "database", value: '["PostgreSQL", "MongoDB", "MySQL", "Prisma"]' },
      { key: "habit", value: '"Ship working code, fix real bugs, keep learning"' },
    ],
  },
};

export const aboutData = {
  eyebrow: "About Me",
  title: "I like taking ideas from rough notes and schemas to working software.",
  paragraphs: [
    "I'm Lovesh Bodhani, a 2026 Computer Science and Engineering graduate who spends most of his time building web apps, mobile apps, and backend APIs.",
    "Usually that means shaping database models, wiring up auth and APIs, building responsive screens, and debugging edge cases until the whole flow feels solid.",
    "Outside solo builds, I've worked in college hackathons, helped classmates debug their projects, volunteered during placement drives, and helped run technical club events.",
  ],
  metrics: [
    { value: "7+", label: "Shipped & Featured Builds" },
    { value: "2026", label: "CSE Graduate" },
    { value: "Web + Mobile", label: "Full-Stack Focus" },
    { value: "5", label: "Roles & Internships" },
  ] satisfies MetricItem[],
  focusAreas: [
    {
      title: "Full-Stack Web Apps",
      description: "Building frontend interfaces in React and Next.js paired with Node.js, Express, or NestJS backends.",
      icon: "layers",
    },
    {
      title: "APIs & Databases",
      description: "Working with PostgreSQL, MongoDB, MySQL, and Prisma—covering auth flows, role permissions, and clean CRUD.",
      icon: "database",
    },
    {
      title: "Mobile & AI Experiments",
      description: "Building React Native + Expo apps and testing LLM/AI workflows with APIs and local models.",
      icon: "smartphone",
    },
    {
      title: "Teamwork & Mentoring",
      description: "Coordinating hackathon teams, helping peers unblock bugs, and pitching in on college tech events.",
      icon: "users",
    },
  ] satisfies FocusArea[],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    skills: [
      { name: "React", primary: true },
      { name: "Next.js", primary: true },
      { name: "TypeScript", primary: true },
      { name: "JavaScript (ES6+)", primary: true },
      { name: "Tailwind CSS", primary: true },
      { name: "HTML5 & CSS3" },
      { name: "Vite" },
      { name: "Framer Motion" },
      { name: "Zustand" },
      { name: "React Hook Form" },
      { name: "Bootstrap" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: [
      { name: "Node.js", primary: true },
      { name: "NestJS", primary: true },
      { name: "Express.js", primary: true },
      { name: "REST APIs", primary: true },
      { name: "JWT & OAuth" },
      { name: "Role-Based Access" },
      { name: "Server-Sent Events" },
      { name: "Socket.IO" },
    ],
  },
  {
    id: "database",
    title: "Databases & Data",
    icon: "database",
    skills: [
      { name: "PostgreSQL", primary: true },
      { name: "MongoDB", primary: true },
      { name: "Prisma ORM", primary: true },
      { name: "MySQL" },
      { name: "Redis" },
      { name: "Schema Design & SQL" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: "smartphone",
    skills: [
      { name: "React Native", primary: true },
      { name: "Expo Dev Builds", primary: true },
      { name: "Firebase Auth" },
      { name: "Google Sign-In" },
      { name: "Android Testing" },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    skills: [
      { name: "TypeScript / JS", primary: true },
      { name: "Java & DSA", primary: true },
      { name: "C / C++" },
      { name: "Python" },
    ],
  },
  {
    id: "cloud",
    title: "Tools & Deployment",
    icon: "cloud",
    skills: [
      { name: "Git & GitHub", primary: true },
      { name: "Postman", primary: true },
      { name: "Vercel & Render" },
      { name: "Docker" },
      { name: "Figma & VS Code" },
    ],
  },
  {
    id: "ai",
    title: "AI & LLMs",
    icon: "brain",
    skills: [
      { name: "LLM API Integration" },
      { name: "Ollama (Local)" },
      { name: "OpenAI & Gemini APIs" },
      { name: "ML Basics" },
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Junior Developer",
    company: "KR Technologies",
    location: "Pune, India",
    duration: "Aug 2026 – Present",
    current: true,
    highlights: [
      "Building both the admin portal and user-facing web app for a client product.",
      "Writing backend services and UI features with NestJS, PostgreSQL, Firebase, and React.",
      "Working closely with senior engineers on PR reviews, bug fixes, and end-to-end feature delivery.",
    ],
    tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Firebase"],
  },
  {
    role: "Junior Java Developer",
    company: "Oakland Systems",
    location: "Nagpur, India",
    duration: "Feb 2026 – May 2026",
    description:
      "Worked on backend features for a product team while pitching in on frontend tasks and collaborating through GitHub pull requests.",
    highlights: [
      "Built backend functionality in Java for an active product codebase.",
      "Submitted regular GitHub pull requests, addressed review feedback, and helped with frontend updates.",
    ],
    technologies: ["Java", "Git", "GitHub", "Backend", "Frontend"],
  },
  {
    role: "MERN Stack Developer Intern",
    company: "Webstack Academy",
    location: "Bengaluru, India",
    duration: "Sep 2025 – Nov 2025",
    highlights: [
      "Built full-stack web features end to end with MongoDB, Express, React, and Node.js.",
      "Connected UI components to REST endpoints and managed version control with Git.",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Git"],
  },
  {
    role: "Web Developer Intern",
    company: "Plasmid",
    location: "Bengaluru, India",
    duration: "May 2025 – Jul 2025",
    highlights: [
      "Created responsive web pages and UI components across practice and client-style builds.",
      "Received a letter of recommendation for consistent effort and problem-solving.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    role: "Full Stack Web Developer",
    company: "TuteDude",
    location: "Delhi, India",
    duration: "Oct 2024 – Feb 2025",
    highlights: [
      "Developed frontend views and backend routes using React, Node.js, and MongoDB.",
      "Hooked up forms, APIs, and database operations across team features.",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "JavaScript"],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "P. R. Pote Patil College of Engineering & Management",
    location: "Amravati, Maharashtra",
    duration: "2022 – 2026",
    grade: "7.65 CGPA",
    coursework: ["DSA", "DBMS", "Computer Networks", "Operating Systems", "OOP"],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Government Vidarbha Institute of Science and Humanities",
    location: "Amravati, Maharashtra",
    duration: "2020 – 2022",
    grade: "71%",
    description: "Focused on physics, chemistry, and mathematics during the junior college years in Amravati.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Maharishi Public School",
    location: "Amravati, Maharashtra",
    duration: "2008 – 2020",
    grade: "74%",
    description: "Completed foundational schooling with a strong base in math, science, and computer fundamentals.",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Research Paper – Prismora",
    issuer: "Academic Publication",
    date: "2026",
    type: "Achievement",
    credentialUrl: "https://drive.google.com/file/d/1kR9RX1X3wghpUgcOK2MfN9Hv1oHAsPJt/view?usp=sharing",
    imageUrl: "/images/certs/Research Paper.jpg",
  },
  {
    title: "SQL Course",
    issuer: "Course Credential",
    date: "Aug 2025",
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1NMnyoYAivcE65NJ83d1ME6_u-asyTIqP/view?usp=sharing",
    imageUrl: "/images/certs/SQL.png",
  },
  {
    title: "Web Full Stack Internship",
    issuer: "Web Stack",
    date: "Nov 2025",
    type: "Internship",
    credentialUrl: "https://drive.google.com/file/d/1K9Q0J_aX_RhqriJP2aE_0XMZ5vZQgvTc/view?usp=sharing",
    imageUrl: "/images/certs/Web Stack.jpg",
  },
  {
    title: "Plasmid Web Development Internship",
    issuer: "Plasmid",
    date: "Jul 2024",
    type: "Internship",
    credentialUrl: "https://drive.google.com/file/d/1B4OIwU8OdLBuyklvHg7UCg8BJSFLqgHN/view?usp=sharing",
    imageUrl: "/images/certs/Plasmid internship certificate.png",
  },
  {
    title: "Letter of Recommendation",
    issuer: "Plasmid",
    date: "Jul 2024",
    type: "Achievement",
    credentialUrl: "https://drive.google.com/file/d/1pgf_DXvn7wFADgCxaAEanIxOqAHxehd9/view?usp=sharing",
    imageUrl: "/images/certs/LOR.jpg",
  },
  {
    title: "Web Development in React.js",
    issuer: "Course Credential",
    date: "Feb 2025",
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1c3m30ScsleWgS8YAiY9DBH1LgbJ7x4ON/view?usp=sharing",
    imageUrl: "/images/certs/React-js certificate.png",
  },
  {
    title: "Digital Productivity",
    issuer: "Course Credential",
    date: "Feb 2025",
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1hWRJ3P_Sc51PqohnAo5q8EQT2bVSA_hc/view?usp=sharing",
    imageUrl: "/images/certs/Digital Productivity certificate.png",
  },
  { 
    title: "Zscaler Training Course", 
    issuer: "Zscaler", 
    date: "Dec 2024", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/18-HmelnpRmvtSf1GR-n9wQNVdwBHUcVV/view?usp=sharing",
    imageUrl: "/images/certs/zalar certificate.png", 
  },
  { 
    title: "Web Full Stack Internship", 
    issuer: "Eduskills", 
    date: "Jun 2025", 
    type: "Internship",
    credentialUrl: "https://drive.google.com/file/d/1pgp3Qby7ZmU2uN1G-cxf3oB0H5mTvlBw/view?usp=sharing",
    imageUrl: "/images/certs/Web Eduskill.jpg", 
  },
  { 
    title: "AI & Machine Learning Internship", 
    issuer: "Eduskills", 
    date: "Sept 2024", 
    type: "Internship",
    credentialUrl: "https://drive.google.com/file/d/1Ya6FMY6bOlF4EhVDgQmJ2R_0VHYSghPg/view?usp=sharing",
    imageUrl: "/images/certs/AIML Eduskill.jpg", 
  },
  { 
    title: "InternPe Internship", 
    issuer: "InternPe", 
    date: "Sept 2024", 
    type: "Internship",
    credentialUrl: "https://drive.google.com/file/d/1v3n6CZh8XOsgsNxE2PKba8DCsFmR97h0/view?usp=sharing",
    imageUrl: "/images/certs/Internpe Certificate.jpg", 
  },
  { 
    title: "SQL Assessment", 
    issuer: "Assessment Credential", 
    date: "Aug 2025", 
    type: "Achievement",
    credentialUrl: "https://drive.google.com/file/d/17njrbLThRjPuyXzHepkUQNB9-qN5VrSG/view?usp=sharing",
    imageUrl: "/images/certs/SQL test.png", 
  },
  { 
    title: "HTML Certification", 
    issuer: "Course Credential", 
    date: "Dec 2024", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1i5qhpyZuhx8FkhGXddcV7PJaVN_nYoUd/view?usp=sharing",
    imageUrl: "/images/certs/HTML test certificate.png", 
  },
  { 
    title: "JavaScript Certification", 
    issuer: "Course Credential", 
    date: "Dec 2024", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/16NfZACX2lEOeKSnMwTkeX17W94UUEuHO/view?usp=sharing",
    imageUrl: "/images/certs/Javascript test certificate.png", 
  },
  { 
    title: "AWS Cloud for Startups", 
    issuer: "AWS", 
    date: "Aug 2025", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1E9vRT-YtLj5eLleOLi61H9axvwH8VUR7/view?usp=sharing",
    imageUrl: "/images/certs/AWS for Startups.png", 
  },
  { 
    title: "AWS Cloud for Healthcare", 
    issuer: "AWS", 
    date: "Aug 2025", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1tPwbMXgjO-wbWML-uun7aOv1OQ61-Qfs/view?usp=sharing",
    imageUrl: "/images/certs/AWS for Healthcare.png", 
  },
  { 
    title: "AWS Technical Essentials & Cost Optimization", 
    issuer: "AWS", 
    date: "Sept 2025", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1p-Ra0-pDTSzzuI6QfAj3cgbxTN_4zTn4/view?usp=sharing",
    imageUrl: "/images/certs/AWS Billing.png", 
  },
  { 
    title: "Salesforce on AWS", 
    issuer: "Course Credentials", 
    date: "Sept 2025", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1hbwt8ChO5GjzYdjTXsOplm0y9RdZw9Pw/view?usp=sharing",
    imageUrl: "/images/certs/Salesforce on AWS.png", 
  },
  { 
    title: "Gen AI", 
    issuer: "Course Credentials", 
    date: "Sept 2025", 
    type: "Certification",
    credentialUrl: "https://drive.google.com/file/d/1yaA6c5oZo603POzCOgRD-hSzEZPkKZJ1/view?usp=sharing",
    imageUrl: "/images/certs/Gen AI.png", 
  },
];

export const achievementsData: AchievementItem[] = [
  {
    title: "Technical Club Vice President",
    category: "Leadership",
    description: "Helped run technical club activities and coordinate student events on campus.",
    icon: "users",
  },
  {
    title: "Smart India Hackathon Team Lead",
    category: "Hackathons",
    description: "Led team coordination, scope breakdown, and building during SIH rounds.",
    icon: "trophy",
  },
  {
    title: "Peer & Placement Mentoring",
    category: "Mentorship",
    description: "Helped classmates debug projects, prepare for placements, and volunteer during campus drives.",
    icon: "graduation-cap",
  },
  {
    title: "Prismora Final-Year Project & Paper",
    category: "Research",
    description: "Built the Prismora analytics platform for final-year work and published an accompanying paper.",
    icon: "book-open",
  },
];

export const codingProfilesData: CodingProfileItem[] = [
  {
    platform: "GitHub",
    username: "@KL-Coders0103",
    statPrimary: "Active Repos",
    statSecondary: "Web, Mobile, AI & Java",
    url: "https://github.com/KL-Coders0103",
    icon: "github",
  },
  {
    platform: "LeetCode",
    username: "Laksh0103",
    statPrimary: "Java DSA",
    statSecondary: "Arrays, DP, Graphs & Sliding Window",
    url: "https://leetcode.com/u/Laksh0103/",
    icon: "code",
  },
  {
    platform: "HackerRank",
    username: "Lovesh Bodhani",
    statPrimary: "Verified Badges",
    statSecondary: "Java, SQL & Problem Solving",
    url: "https://www.hackerrank.com/profile/lovesh_m_bodhani",
    icon: "trophy",
  },
  {
    platform: "GeeksforGeeks",
    username: "Lovesh Bodhani",
    statPrimary: "Core CS & DSA",
    statSecondary: "Data Structures & Algorithms",
    url: "https://www.geeksforgeeks.org/profile/loveshmbw7v7",
    icon: "terminal",
  },
];

export const workflowData: WorkflowStep[] = [
  {
    step: "01",
    title: "Clarify Scope",
    description: "Pin down what the user actually needs, map edge cases, and avoid overbuilding.",
    icon: "compass",
  },
  {
    step: "02",
    title: "Shape Data & APIs",
    description: "Design database tables/collections and request/response payloads before writing UI.",
    icon: "layers",
  },
  {
    step: "03",
    title: "Build in Slices",
    description: "Ship working vertical slices across frontend, backend, and auth rather than big-bang code.",
    icon: "code",
  },
  {
    step: "04",
    title: "Test & Tighten",
    description: "Check error states, form validation, loading/empty views, and slow queries.",
    icon: "check-circle",
  },
  {
    step: "05",
    title: "Ship & Iterate",
    description: "Push clean commits, verify production builds, and adjust after real testing.",
    icon: "rocket",
  },
];

export const learningData: LearningItem[] = [
  {
    topic: "DSA in Java",
    detail: "Practicing arrays, strings, recursion, graphs, dynamic programming, and cache/window patterns.",
    status: "Active",
    category: "Deep-Diving",
  },
  {
    topic: "System Design & Caching",
    detail: "Working through API boundaries, background jobs, Redis caching, and failure handling.",
    status: "Active",
    category: "Deep-Diving",
  },
  {
    topic: "Practical LLM & Local AI",
    detail: "Testing structured outputs, streaming responses, and local models with Ollama.",
    status: "Active",
    category: "Deep-Diving",
  },
  {
    topic: "React Native & Expo Dev Builds",
    detail: "Refining mobile UX, auth flows, and native device builds on Android.",
    status: "In Progress",
    category: "Reading & Courses",
  },
  {
    topic: "AWS & Cloud Basics",
    detail: "Going deeper into hosting, IAM/billing basics, and cost-aware cloud setups.",
    status: "In Progress",
    category: "Reading & Courses",
  },
  {
    topic: "Docker & Observability",
    detail: "Standardizing local/prod containers and basic logging/monitoring.",
    status: "Queued",
    category: "Up Next",
  },
];