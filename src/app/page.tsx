import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
// import { CodingProfilesSection } from "@/components/sections/CodingProfileSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { LearningSection } from "@/components/sections/LearningSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <CredentialsSection />
      {/* <CodingProfilesSection /> */}
      <WorkflowSection />
      <LearningSection />
      <ContactSection />
    </main>
  );
}