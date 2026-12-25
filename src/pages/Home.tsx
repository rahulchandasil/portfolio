import { HeroSection } from "@/sections/HeroSection";
import { TechRibbon3DSection } from "@/sections/TechRibbon3DSection";
import { AboutSection } from "@/sections/AboutSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { WhyWorkWithMeSection } from "@/sections/WhyWorkWithMeSection";
import { HowIWorkSection } from "@/sections/HowIWorkSection";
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
      <TechRibbon3DSection />
      <AboutSection />
      <SkillsSection />
      <RecruiterHighlightsSection />
      <ServicesSection />
      <ProjectsSection />
      <WhyWorkWithMeSection />
      <HowIWorkSection />
      <GithubSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
