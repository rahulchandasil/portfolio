import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectCard } from "@/components/common/ProjectCard";
import { FeaturedProjectCard } from "@/components/common/FeaturedProjectCard";
import { CaseStudyModal } from "@/components/common/CaseStudyModal";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { PROJECTS } from "@/data/projects";
import type { Project } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["All", "MERN", "Python", "React", "Next.js", "TypeScript", "AI"];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      ".projects-heading-wrapper",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".projects-heading-wrapper",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  const handleOpenCaseStudy = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const isProjectInFilter = (project: Project, filter: string): boolean => {
    if (filter === "All") return true;
    
    const tags = project.tags.map((t) => t.toLowerCase());
    
    if (filter === "MERN") {
      return tags.includes("react.js") && tags.includes("node.js") && tags.includes("mongodb");
    }
    if (filter === "Python") {
      return tags.some((t) => t.includes("python") || t.includes("fastapi"));
    }
    if (filter === "React") {
      return tags.some((t) => t.includes("react"));
    }
    if (filter === "Next.js") {
      return tags.some((t) => t.includes("next.js"));
    }
    if (filter === "TypeScript") {
      return tags.some((t) => t.includes("typescript"));
    }
    if (filter === "AI") {
      return tags.some((t) => t.includes("ai") || t.includes("openrouter"));
    }
    return false;
  };

  const filteredProjects = PROJECTS.filter((p) => isProjectInFilter(p, activeFilter));
  
  // Flagship project NextCart AI is featured. It's only displayed in featured mode if it matches filter.
  const isFeaturedVisible = filteredProjects.some((p) => p.featured);
  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  
  // Grid items are non-featured items that match filter.
  // If featured is NOT visible (filtered out), show ALL matching items in the grid.
  const gridProjects = filteredProjects.filter((p) => !p.featured || !isFeaturedVisible);

  return (
    <section id="projects" ref={containerRef} className="relative py-24 sm:py-32">
      <div className="section-container">
        
        {/* Header */}
        <div className="projects-heading-wrapper">
          <SectionHeading eyebrow="06. projects" title="Featured Projects" className="max-w-2xl" />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Real-world applications I&apos;ve designed and built using modern frontend, backend, database, payment, and AI technologies.
          </p>
        </div>

        {/* Dynamic Filters */}
        <div className="mt-10 flex flex-wrap gap-2 justify-start border-b border-white/5 pb-6">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-text bg-primary/10 border border-primary/20 shadow-sm"
                    : "text-text-muted border border-transparent hover:text-text hover:bg-white/[0.03]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project List / Grid */}
        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Featured Project Layout */}
              {isFeaturedVisible && (
                <TiltCard3D maxTilt={4} className="rounded-3xl">
                  <FeaturedProjectCard
                    project={featuredProject}
                    delay={0.05}
                    onOpenCaseStudy={handleOpenCaseStudy}
                  />
                </TiltCard3D>
              )}

              {/* Grid of Other Projects */}
              {gridProjects.length > 0 ? (
                <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {gridProjects.map((project, i) => (
                      <motion.div
                        layout
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.25 }}
                      >
                        <TiltCard3D maxTilt={6} className="rounded-2xl">
                          <ProjectCard
                            project={project}
                            delay={0.08 + i * 0.05}
                            onOpenCaseStudy={handleOpenCaseStudy}
                          />
                        </TiltCard3D>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                !isFeaturedVisible && (
                  <div className="text-center py-12 text-text-muted">
                    No matching projects found for filter: {activeFilter}
                  </div>
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Case Study Detailed Experience Modal */}
        <CaseStudyModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </section>
  );
}

