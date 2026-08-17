import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import type { Project } from "@/types";

interface FeaturedProjectCardProps {
  project: Project;
  delay?: number;
  onOpenCaseStudy: (project: Project) => void;
}

export function FeaturedProjectCard({ project, delay = 0, onOpenCaseStudy }: FeaturedProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isTouch = typeof window !== 'undefined' ? window.matchMedia("(pointer: coarse)").matches : true;
  
  // Parallax Scroll Effect
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  // Subtle parallax move for the image
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const yRotation = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const rotateX = useSpring(useTransform(yRotation, [-0.5, 0.5], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    yRotation.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    yRotation.set(0);
  };

  if (!project) return null;

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX: isTouch ? 0 : rotateX,
        rotateY: isTouch ? 0 : rotateY,
        transformPerspective: 1200,
      }}
      className="glass-card group flex flex-col overflow-hidden rounded-[2rem] lg:flex-row mb-12 border border-primary/20 shadow-[0_0_40px_-15px_rgba(139,92,246,0.3)] transition-colors duration-500 hover:border-primary/50 relative project-card-cursor"
    >
      {/* Dynamic Glow following cursor (optional nice touch for premium feel) */}
      
      {/* Left/Top: Image or Preview Mockup */}
      <div className="relative flex w-full flex-col bg-gradient-to-br from-primary/10 via-bg to-bg p-8 lg:w-1/2 lg:border-r lg:border-white/10 lg:p-12 items-center justify-center overflow-hidden">
        
        {/* Mask Reveal Overlay */}
        <motion.div 
          className="absolute inset-0 bg-bg z-20"
          initial={{ height: "100%" }}
          whileInView={{ height: "0%" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: delay + 0.2, ease: [0.77, 0, 0.175, 1] }}
        />

        {project.image ? (
          <motion.div style={{ y }} className="w-full h-full flex items-center justify-center">
            <motion.img
              src={project.image}
              alt={`${project.title} Preview`}
              className="w-full h-auto rounded-xl shadow-2xl border border-white/10 object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>
        ) : (
          <div className="w-full flex flex-col items-center text-center text-text-muted relative z-10">
            {project.icon && <project.icon size={64} className="text-primary mb-4" />}
            <p className="text-sm">Image screenshot pending.</p>
            <p className="text-xs opacity-60">(Place at src/assets/images/nextcart.png)</p>
          </div>
        )}
        
        {/* Decorative elements */}
        <div className="absolute top-4 left-4 flex gap-1.5 z-30">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/75" />
        </div>
      </div>

      {/* Right/Bottom: Content */}
      <div className="flex w-full flex-col justify-center p-8 lg:w-1/2 lg:p-12 z-10 bg-bg/50 backdrop-blur-sm relative">
        <div className="mb-4 inline-flex w-max items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
          Flagship Project
        </div>
        <h3 className="font-display text-3xl font-bold text-text sm:text-4xl group-hover:text-primary transition-colors duration-300">{project.title}</h3>
        
        <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
          {project.description}
        </p>

        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-dim mb-3">
            Core Technologies
          </h4>
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-text-muted transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-text cursor-default"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {project.features && project.features.length > 0 && (
          <div className="mt-6">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-dim mb-3">
              Key Features
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-text-muted">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_-5px_rgba(139,92,246,0.6)] cursor-pointer"
          >
            View Case Study
          </button>

          {project.frontendUrl && (
            <a
              href={project.frontendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-white/[0.1] hover:text-primary z-10 relative"
            >
              <FiGithub size={18} />
              Frontend
            </a>
          )}
          {project.backendUrl && (
            <a
              href={project.backendUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-white/[0.1] hover:text-primary z-10 relative"
            >
              <FiGithub size={18} />
              Backend
            </a>
          )}
          {project.githubUrl && !project.frontendUrl && !project.backendUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-white/[0.1] hover:text-primary z-10 relative"
            >
              <FiGithub size={18} />
              Source Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/10 px-4 py-2 text-sm font-medium text-text-muted hover:text-text hover:bg-white/[0.1] z-10 relative"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
