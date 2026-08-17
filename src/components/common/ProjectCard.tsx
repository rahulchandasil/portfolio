import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  delay?: number;
  onOpenCaseStudy: (project: Project) => void;
}

/** Strips the protocol from a URL for display in the mock address bar. */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "");
}

/**
 * Project card: a browser-chrome mockup with a polished preview panel that
 * illustrates the project visually without depending on multiple external assets.
 */
export function ProjectCard({ project, delay = 0, onOpenCaseStudy }: ProjectCardProps) {
  const Icon = project.icon;
  const previewItems = project.features?.slice(0, 3) ?? ["Core Flow", "Modern UI", "Secure Auth"];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-primary/30 hover:shadow-[0_24px_80px_-40px_rgba(99,102,241,0.8)]"
    >
      <div className="relative border-b border-white/10 bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/10 px-4 pb-8 pt-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/75" />
          {project.liveUrl && (
            <span className="ml-3 truncate rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[0.68rem] text-text-dim">
              {displayUrl(project.liveUrl)}
            </span>
          )}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-bg/70">
          <div className="grid gap-2 p-3 sm:grid-cols-3">
            {previewItems.map((item, index) => (
              <div
                key={`${project.id}-${item}`}
                className="rounded-xl border border-white/10 bg-gradient-to-br from-primary/10 to-secondary/10 p-3"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] text-text-dim">0{index + 1}</span>
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                </div>
                <div className="text-sm font-medium text-text">{item}</div>
                <div className="mt-3 h-16 rounded-lg bg-white/[0.03] p-2">
                  <div className="h-2 w-2/3 rounded-full bg-primary/50" />
                  <div className="mt-2 h-2 w-full rounded-full bg-white/[0.08]" />
                  <div className="mt-2 h-2 w-5/6 rounded-full bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center">
          {Icon && (
            <motion.div
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="premium-ring flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-text shadow-[0_20px_40px_-20px_rgba(139,92,246,0.9)]"
            >
              <Icon size={28} aria-hidden />
            </motion.div>
          )}
        </div>
        {project.featured && (
          <span className="absolute right-4 top-4 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[0.68rem] text-primary">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-text">{project.title}</h3>
          {project.featured && (
            <span className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[0.66rem] text-accent">
              Flagship
            </span>
          )}
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.7rem] text-text-muted transition-colors duration-200 group-hover:border-primary/30"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 rounded text-sm text-primary transition-colors duration-200 hover:text-primary/80 cursor-pointer font-bold"
          >
            Case Study
          </button>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded text-sm text-text-muted transition-colors duration-200 hover:text-text focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              <FiGithub size={16} aria-hidden />
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded text-sm text-text-muted transition-colors duration-200 hover:text-text focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              <ExternalLink size={16} aria-hidden />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
