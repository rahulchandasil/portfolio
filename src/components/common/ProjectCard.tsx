import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  delay?: number;
  onOpenCaseStudy: (project: Project) => void;
}

/** Strips the protocol and trailing slash from a URL for clean badge display. */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/**
 * Luxury 3D Obsidian & Champagne Gold Project Card.
 * Renders the real project screenshot when available, or a sleek
 * architectural fallback card for backend/in-development projects.
 */
export function ProjectCard({
  project,
  delay = 0,
  onOpenCaseStudy,
}: ProjectCardProps) {
  const Icon = project.icon;
  const visibleTags = project.tags.slice(0, 5);
  const extraCount = project.tags.length - visibleTags.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card project-card-cursor group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0b0b0e]/90 transition-all duration-300 hover:border-[#d4af6a]/40 hover:shadow-[0_28px_64px_-22px_rgba(0,0,0,0.95),0_0_32px_-14px_rgba(212,175,106,0.28)]"
    >
      {/* Top Visual Preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0f0f14]">
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Soft bottom fade for contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/10 to-transparent"
            />
            {/* Top specular sheen on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#e6c98e]/0 to-transparent transition-all duration-500 group-hover:via-[#e6c98e]/75"
            />
          </>
        ) : (
          /* Luxury architectural fallback when no screenshot is attached */
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_75%_65%_at_50%_40%,rgba(212,175,106,0.14),#0a0a0d_72%)] p-6 text-center">
            {Icon && (
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4af6a]/35 bg-[#d4af6a]/10 text-[#e6c98e] shadow-[0_12px_30px_-10px_rgba(212,175,106,0.4)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <Icon size={26} aria-hidden="true" />
              </div>
            )}
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#d4af6a]/90">
              Backend Architecture
            </p>
            <p className="mt-1 max-w-[220px] text-xs text-[#86868b]">
              {project.features?.[0] ?? "Production API & Database Layer"}
            </p>
          </div>
        )}

        {/* Clean floating live domain pill */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute left-3.5 top-3.5 z-20 inline-flex max-w-[78%] items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[0.62rem] text-[#f5f5f7] backdrop-blur-md transition-colors hover:border-[#d4af6a]/55 hover:text-[#e6c98e]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af6a]" />
            <span className="truncate">{displayUrl(project.liveUrl)}</span>
            <ArrowUpRight size={11} className="shrink-0" />
          </a>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight text-[#f5f5f7] transition-colors group-hover:text-[#f7e7c4]">
            {project.title}
          </h3>
          {Icon && project.image && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#d4af6a]">
              <Icon size={15} aria-hidden="true" />
            </div>
          )}
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#98989f] line-clamp-3">
          {project.description}
        </p>

        {/* Clean Tag Pills */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[0.65rem] text-[#c9ccd1] transition-colors group-hover:border-[#d4af6a]/25"
            >
              {tag}
            </li>
          ))}
          {extraCount > 0 && (
            <li className="rounded-full border border-[#d4af6a]/20 bg-[#d4af6a]/[0.07] px-2.5 py-1 font-mono text-[0.65rem] text-[#e6c98e]">
              +{extraCount}
            </li>
          )}
        </ul>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#d4af6a] transition-colors hover:text-[#f7e7c4]"
          >
            Case Study
            <ArrowUpRight size={13} />
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#98989f] transition-colors hover:text-[#f5f5f7]"
            >
              <FiGithub size={14} aria-hidden="true" />
              Code
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f5f7] transition-colors hover:text-[#e6c98e]"
            >
              <ExternalLink size={13} aria-hidden="true" />
              Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
