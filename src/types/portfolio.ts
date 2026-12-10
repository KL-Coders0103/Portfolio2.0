export type NavItem = {
  label: string;
  href: string;
  inPrimaryNav?: boolean;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "twitter" | "globe";
  handle: string;
};

export type MetricItem = {
  label: string;
  value: string;
  description?: string;
};

export type FocusArea = {
  title: string;
  description: string;
  icon: "layers" | "zap" | "shield" | "smartphone" | "database" | "users";
};

export type SiteConfig = {
  name: string;
  fullName?: string;
  monogram?: string;
  role?: string;
  title?: string;
  email: string;
  phone?: string;
  location: string;
  tagline: string;
  description: string;
  url?: string;
  availability?: string;
  resumeUrl?: string;
  profileImage?: string;
  favicon?: string;
  socials?: SocialLink[];
  socialLinks?: SocialLink[];
  navItems?: NavItem[];
  navigation?: NavItem[];
};

export type HeroData = {
  eyebrow?: string;
  badge?: string;
  heading?: string;
  headlinePrefix?: string;
  headlineName?: string;
  highlightedText?: string;
  subheading?: string;
  subheadline?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  availability?: string;
  roles?: string[];
  metrics?: MetricItem[];
  backgroundImage?: string;
  terminalCard?: {
    fileName: string;
    lines: { key: string; value: string }[];
  };
};

export type AboutData = {
  eyebrow?: string;
  title?: string;
  heading?: string;
  description?: string;
  paragraphs: string[];
  profileImage?: string;
  imageAlt?: string;
  location?: string;
  metrics: MetricItem[];
  focusAreas: FocusArea[];
};

export type SkillCategory = {
  id: string;
  title: string;
  icon: "layout" | "server" | "database" | "smartphone" | "wrench" | "code" | "cloud" | "brain";
  description?: string;
  skills: {
    name: string;
    primary?: boolean;
    level?: "Beginner" | "Intermediate" | "Advanced";
  }[];
};

export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "Mobile"
  | "AI & SaaS"
  | "Web Application"
  | "Mobile & SaaS"
  | "Mobile & EdTech";

export type ProjectChallenge = {
  challenge: string;
  resolution: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  role: string;
  timeline: string;
  featured?: boolean;
  status?: "Completed" | "In Progress" | "Planned";
  thumbnail?: string;
  coverImage?: string;
  gallery?: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  metrics: string[];
  problem: string;
  solution: string;
  architecture: string[];
  challenges: ProjectChallenge[];
  outcomes: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  duration: string;
  current?: boolean;
  description?: string;
  highlights: string[];
  achievements?: string[];
  tech?: string[];
  technologies?: string[];
  companyUrl?: string;
  logo?: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  duration: string;
  grade?: string;
  thesis?: string;
  coursework?: string[];
  location?: string;
  description?: string;
};

export type CertificationType =
  | "Certification"
  | "Achievement"
  | "Hackathon"
  | "Internship"
  | "Letter of Recommendation"
  | "Research Publication"
  | "Training"
  | "Assessment";

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  type: CertificationType;
  credentialUrl?: string;
  description?: string;
  skills?: string[];
  imageUrl?: string;
};

export type AchievementCategory =
  | "Leadership"
  | "Hackathon"
  | "Hackathons"
  | "Mentorship"
  | "College Contribution"
  | "Event Management"
  | "Community Contribution"
  | "Collaboration"
  | "Academic Achievement"
  | "Research"
  | "Volunteering"
  | "Academic";

export type AchievementItem = {
  title: string;
  description: string;
  category: AchievementCategory;
  organization?: string;
  date?: string;
  highlights?: string[];
  imageUrl?: string;
  credentialUrl?: string;
  icon?: string;
};

export type CodingProfileItem = {
  platform: string;
  username: string;
  statPrimary: string;
  statSecondary: string;
  url: string;
  icon: "github" | "code" | "terminal" | "trophy";
  description?: string;
};

export type WorkflowStep = {
  step: string;
  title: string;
  description: string;
  icon: "compass" | "figma" | "git" | "check" | "rocket" | "layers" | "code" | "check-circle";
};

export type LearningItem = {
  topic: string;
  detail: string;
  status: "Active" | "In Progress" | "Queued";
  category: "Deep-Diving" | "Reading & Courses" | "Up Next";
  technologies?: string[];
};

export type ContactData = {
  heading: string;
  description: string;
  email: string;
  location?: string;
  responseTime?: string;
  socialLinks: SocialLink[];
};

export type FooterData = {
  copyright: string;
  message?: string;
  socialLinks: SocialLink[];
};

export type PortfolioData = {
  siteConfig: SiteConfig;
  heroData: HeroData;
  aboutData: AboutData;
  skillCategories: SkillCategory[];
  projectsData: ProjectCaseStudy[];
  experienceData: ExperienceItem[];
  educationData: EducationItem[];
  certificationsData: CertificationItem[];
  achievementsData: AchievementItem[];
  codingProfilesData: CodingProfileItem[];
  workflowData: WorkflowStep[];
  learningData: LearningItem[];
  contactData: ContactData;
  footerData: FooterData;
};