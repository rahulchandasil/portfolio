import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { ContactSection } from "@/sections/ContactSection";
import { GithubSection } from "@/sections/GithubSection";
import { RecruiterHighlightsSection } from "@/sections/RecruiterHighlightsSection";
import { SITE } from "@/data/site";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export function Home() {
  useDocumentMeta(`${SITE.name} | ${SITE.title}`, SITE.description);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <RecruiterHighlightsSection />
      <ProjectsSection />
      <GithubSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
