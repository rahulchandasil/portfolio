import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCard } from "@/components/common/ProjectCard";
import { FeaturedProjectCard } from "@/components/common/FeaturedProjectCard";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  const featuredProject = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];
  const otherProjects = PROJECTS.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading 
          eyebrow="03. projects" 
          title="Featured Projects" 
          className="max-w-2xl" 
        />
        
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          Real-world applications I&apos;ve designed and built using modern frontend, backend, database, payment, and AI technologies.
        </p>

        <div className="mt-14 space-y-12">
          {featuredProject && (
            <FeaturedProjectCard project={featuredProject} delay={0.08} />
          )}

          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={0.12 + i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
