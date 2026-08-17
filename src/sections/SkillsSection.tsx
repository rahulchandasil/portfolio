import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/common/SectionHeading";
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
        <SectionHeading eyebrow="02. skills" title="Skills & Tech Stack" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="skill-category-card glass-card flex flex-col rounded-3xl p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-[0_20px_50px_-30px_rgba(99,102,241,0.5)]"
            >
              <h3 className="font-display text-lg font-bold text-text mb-5 border-b border-white/5 pb-2">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-3 flex-1">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-text-muted hover:text-text hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-default hover:scale-[1.03] select-none"
                    >
                      <Icon 
                        size={16} 
                        className="text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200 shrink-0" 
                        aria-hidden 
                      />
                      <span className="font-medium truncate">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

