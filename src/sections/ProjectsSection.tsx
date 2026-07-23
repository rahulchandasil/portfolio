import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCard } from "@/components/common/ProjectCard";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  const featuredProject = PROJECTS.find((project) => project.featured) ?? PROJECTS[0];
  const otherProjects = PROJECTS.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="03. projects" title="Featured Work" className="max-w-2xl" />

        <div className="mt-14 space-y-6">
          <ProjectCard project={featuredProject} delay={0.08} />

          <div className="grid gap-6 lg:grid-cols-2">
            {otherProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={0.12 + i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
