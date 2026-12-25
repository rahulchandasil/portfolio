import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { SKILL_CATEGORIES } from "@/data/skills";

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const cards = gsap.utils.toArray<HTMLElement>(".skill-category-card");
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section id="skills" ref={containerRef} className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="03. skills" title="Skills & Tech Stack" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <TiltCard3D key={category.title} maxTilt={7} className="rounded-3xl">
              <div
                className="skill-category-card glass-card flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:border-[#d4af6a]/30"
              >
                <h3 className="font-display text-lg font-bold text-text mb-5 border-b border-white/5 pb-2">
                  {category.title}
                </h3>
                
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {category.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="group relative flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-xs text-text-muted hover:text-text hover:border-[#d4af6a]/40 hover:shadow-[0_0_20px_rgba(212,175,106,0.12)] transition-colors duration-300 cursor-default select-none overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-[-100%] group-hover:translate-x-[100%] ease-in-out" />
                        
                        <motion.div
                          whileHover={{ x: 2, y: -2, rotate: -5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Icon 
                            size={16} 
                            className="text-primary relative z-10" 
                            aria-hidden 
                          />
                        </motion.div>
                        <span className="font-medium truncate relative z-10">{skill.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}

