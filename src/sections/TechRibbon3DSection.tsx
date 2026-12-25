import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  SiNodedotjs,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiFastapi,
  SiCelery,
  SiRedis,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiSupabase,
  SiJsonwebtokens,
  SiGoogle,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiVite,
  SiFramer,
  SiThreedotjs,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
  SiHtml5,
  SiCss,
  SiRazorpay,
} from "react-icons/si";
import { BrainCircuit } from "lucide-react";
import type { IconType } from "react-icons";
import { SectionHeading } from "@/components/common/SectionHeading";

interface TechLogo {
  name: string;
  category: string;
  icon: IconType | React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  glow: string;
}

const ROW_ONE: TechLogo[] = [
  { name: "Node.js", category: "Runtime", icon: SiNodedotjs, glow: "#5fa04e" },
  { name: "Express.js", category: "Backend", icon: SiExpress, glow: "#e6c98e" },
  { name: "TypeScript", category: "Language", icon: SiTypescript, glow: "#3178c6" },
  { name: "JavaScript", category: "Language", icon: SiJavascript, glow: "#f7df1e" },
  { name: "Python", category: "Language", icon: SiPython, glow: "#3776ab" },
  { name: "FastAPI", category: "Backend", icon: SiFastapi, glow: "#009688" },
  { name: "Celery", category: "Queues", icon: SiCelery, glow: "#a9cc54" },
  { name: "Redis", category: "Cache", icon: SiRedis, glow: "#dc382d" },
  { name: "PostgreSQL", category: "Database", icon: SiPostgresql, glow: "#4169e1" },
  { name: "MongoDB", category: "Database", icon: SiMongodb, glow: "#47a248" },
  { name: "MySQL", category: "Database", icon: SiMysql, glow: "#4479a1" },
  { name: "Supabase", category: "BaaS", icon: SiSupabase, glow: "#3ecf8e" },
  { name: "OpenAI / LLM", category: "Agentic AI", icon: BrainCircuit, glow: "#d4af6a" },
  { name: "JWT", category: "Security", icon: SiJsonwebtokens, glow: "#e6c98e" },
  { name: "Google OAuth", category: "Auth", icon: SiGoogle, glow: "#4285f4" },
];

const ROW_TWO: TechLogo[] = [
  { name: "React.js", category: "Frontend", icon: SiReact, glow: "#61dafb" },
  { name: "Next.js", category: "Framework", icon: SiNextdotjs, glow: "#f5f5f7" },
  { name: "Redux Toolkit", category: "State", icon: SiRedux, glow: "#764abc" },
  { name: "Tailwind CSS", category: "Styling", icon: SiTailwindcss, glow: "#38bdf8" },
  { name: "Three.js", category: "3D WebGL", icon: SiThreedotjs, glow: "#d4af6a" },
  { name: "Framer Motion", category: "Motion", icon: SiFramer, glow: "#e6c98e" },
  { name: "Vite", category: "Build", icon: SiVite, glow: "#a78bfa" },
  { name: "Docker", category: "DevOps", icon: SiDocker, glow: "#2496ed" },
  { name: "Git", category: "Version Control", icon: SiGit, glow: "#f05032" },
  { name: "GitHub", category: "Platform", icon: SiGithub, glow: "#f5f5f7" },
  { name: "Postman", category: "API Testing", icon: SiPostman, glow: "#ff6c37" },
  { name: "Vercel", category: "Deploy", icon: SiVercel, glow: "#f5f5f7" },
  { name: "Render", category: "Cloud", icon: SiRender, glow: "#46e3b7" },
  { name: "Razorpay", category: "Payments", icon: SiRazorpay, glow: "#3395ff" },
  { name: "HTML5", category: "Markup", icon: SiHtml5, glow: "#e34f26" },
  { name: "CSS3", category: "Styles", icon: SiCss, glow: "#2965f1" },
];

function TechCard({ tech }: { tech: TechLogo }) {
  const Icon = tech.icon;
  return (
    <motion.div
      whileHover={{ y: -9, scale: 1.07 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
      className="group relative flex shrink-0 cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0c0c10]/92 px-5 py-3.5 shadow-[0_20px_44px_-20px_rgba(0,0,0,0.96),inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:border-[#d4af6a]/65 hover:bg-[#131318]/95 hover:shadow-[0_28px_56px_-16px_rgba(0,0,0,0.98),0_0_34px_-8px_rgba(212,175,106,0.42)]"
    >
      {/* Diagonal glass shimmer sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      {/* Top specular gold hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-[#e6c98e]/0 to-transparent transition-all duration-300 group-hover:via-[#e6c98e]/85"
      />

      {/* Subtle ambient glow dot matching brand color */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: tech.glow }}
        className="pointer-events-none absolute -left-4 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
      />

      {/* Icon well with 3D pop & tilt on hover */}
      <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-black/65 text-[#d4d6dc] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-[#d4af6a]/50 group-hover:bg-[#d4af6a]/15 group-hover:text-[#f7e7c4] group-hover:shadow-[0_0_20px_rgba(212,175,106,0.4)]">
        <Icon size={20} aria-hidden={true} />
      </div>

      <div className="relative z-10 flex flex-col pr-1 text-left">
        <span className="font-display text-sm font-semibold tracking-tight text-[#f5f5f7] whitespace-nowrap transition-colors group-hover:text-[#f7e7c4]">
          {tech.name}
        </span>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#86868b] whitespace-nowrap transition-colors group-hover:text-[#d4af6a]/90">
          {tech.category}
        </span>
      </div>
    </motion.div>
  );
}

/**
 * Infinite Auto-Scrolling 3D Tech & Tools Logo Showcase.
 * - Row 1 continuously glides LEFT -> RIGHT (pauses cleanly on hover).
 * - Row 2 continuously glides RIGHT -> LEFT (pauses cleanly on hover).
 * - Real 3D perspective stage reacts smoothly to page scroll.
 */
export function TechRibbon3DSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const stageRotateX = useTransform(smoothProgress, [0, 0.5, 1], [12, 4, -6]);

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/[0.07] py-16 sm:py-24 lg:py-28"
    >
      {/* Clean transparent champagne studio glow (zero section blur so 3D stays razor-sharp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_48%_at_50%_50%,rgba(212,175,106,0.08),transparent_70%)]"
      />

      <div className="section-container mb-14">
        <SectionHeading
          eyebrow="01. tech arsenal"
          title="Technologies & Tools"
          align="center"
        />
        <p className="mx-auto mt-3 max-w-lg text-center text-sm text-[#98989f] sm:text-base">
          Production backend engines, databases, AI frameworks, and developer tools I ship with. Hover any card to pause &amp; inspect.
        </p>
      </div>

      {/* 3D Perspective Infinite Auto-Scroll Stage */}
      <div style={{ perspective: 1300 }} className="relative w-full">
        {/* Seamless crisp obsidian edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 bg-gradient-to-r from-[#060607] via-[#060607]/70 to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 bg-gradient-to-l from-[#060607] via-[#060607]/70 to-transparent sm:w-28"
        />

        <motion.div
          style={{
            rotateX: stageRotateX,
            transformStyle: "preserve-3d",
          }}
          className="flex flex-col gap-6 will-change-transform py-4"
        >
          {/* Row 1: Auto-scrolls infinitely LEFT -> RIGHT, pauses on hover */}
          <div className="tech-row overflow-hidden py-2">
            <div className="tech-track-right gap-4 sm:gap-5 pr-4 sm:pr-5">
              {[...ROW_ONE, ...ROW_ONE].map((tech, idx) => (
                <TechCard key={`r1-${tech.name}-${idx}`} tech={tech} />
              ))}
            </div>
          </div>

          {/* Row 2: Auto-scrolls infinitely RIGHT -> LEFT, pauses on hover */}
          <div className="tech-row overflow-hidden py-2">
            <div className="tech-track-left gap-4 sm:gap-5 pr-4 sm:pr-5">
              {[...ROW_TWO, ...ROW_TWO].map((tech, idx) => (
                <TechCard key={`r2-${tech.name}-${idx}`} tech={tech} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
