import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ShieldCheck, Database, Layers, CheckCircle2 } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import type { Project } from "@/types";
import { CASE_STUDIES } from "@/data/caseStudies";

interface CaseStudyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CaseStudyModal({ project, isOpen, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  const caseStudy = CASE_STUDIES[project.id];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-bg-elevated shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <span className="font-mono text-xs text-primary uppercase tracking-wider">Project Case Study</span>
                <h3 className="font-display text-2xl font-bold text-text mt-0.5">{project.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text-muted hover:text-text hover:bg-white/[0.05] transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
              {caseStudy ? (
                <motion.div 
                  initial="hidden" 
                  animate="visible" 
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
                  }}
                  className="space-y-8"
                >
                  {/* Problem & Solution Grid */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="rounded-2xl border border-red-500/10 bg-red-500/[0.02] p-5">
                      <div className="flex items-center gap-2 text-red-400 font-semibold mb-3">
                        <ShieldCheck size={18} />
                        <span>The Problem</span>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted">{caseStudy.problem}</p>
                    </motion.div>

                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-5">
                      <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-3">
                        <CheckCircle2 size={18} />
                        <span>The Solution</span>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted">{caseStudy.solution}</p>
                    </motion.div>
                  </div>

                  {/* Architecture & Tech Stack */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="space-y-4">
                    <h4 className="flex items-center gap-2 font-display text-lg font-bold text-text">
                      <Database size={18} className="text-primary" />
                      Architecture & Stack
                    </h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {caseStudy.architecture.map((item, idx) => (
                        <li
                          key={idx}
                          className="glass-card flex items-start gap-2.5 rounded-xl p-4 text-xs text-text-muted"
                        >
                          <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Challenges & Technical Decisions */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-5">
                    <div className="flex items-center gap-2 text-amber-400 font-semibold mb-3">
                      <Layers size={18} />
                      <span>Challenges & Key Decisions</span>
                    </div>
                    <p className="text-sm leading-relaxed text-text-muted">{caseStudy.challenges}</p>
                  </motion.div>

                  {/* Development Implementation */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="space-y-4">
                    <h4 className="font-display text-lg font-bold text-text">Key Implementations</h4>
                    <ol className="space-y-3">
                      {caseStudy.implementation.map((item, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-text-muted">
                          <span className="font-mono text-xs text-primary font-bold">0{idx + 1}.</span>
                          <p>{item}</p>
                        </li>
                      ))}
                    </ol>
                  </motion.div>

                  {/* Results & Lessons */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className="grid gap-6 md:grid-cols-2 border-t border-white/10 pt-6">
                    <div>
                      <h4 className="font-display text-base font-bold text-text mb-2">The Result</h4>
                      <p className="text-sm leading-relaxed text-text-muted">{caseStudy.result}</p>
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-text mb-2">Lessons Learned</h4>
                      <p className="text-sm leading-relaxed text-text-muted">{caseStudy.lessonsLearned}</p>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {/* Default fallback for standard projects */}
                  <div>
                    <h4 className="font-display text-lg font-bold text-text mb-2">Description</h4>
                    <p className="text-sm leading-relaxed text-text-muted">{project.description}</p>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-bold text-text mb-2">Core Features</h4>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {project.features?.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-text-muted">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-bold text-text mb-2">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 border-t border-white/10 px-6 py-4 bg-bg/50">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text hover:bg-white/[0.05] transition-all"
                >
                  <FiGithub size={16} />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90 transition-all shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)]"
                >
                  <ExternalLink size={16} />
                  <span>Launch Live App</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
