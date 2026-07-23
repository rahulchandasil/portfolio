import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { SkillBar } from "@/components/common/SkillBar";
import { SKILL_CATEGORIES } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="02. skills" title="Skills & Tools" />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <FadeIn key={category.title} delay={catIndex * 0.08}>
              <div className="glass-card h-full rounded-3xl p-6 transition-all duration-300 hover:border-primary/35 hover:shadow-[0_24px_90px_-48px_rgba(99,102,241,0.9)]">
                <h3 className="font-display text-lg font-semibold text-text">{category.title}</h3>
                <div className="mt-5 space-y-5">
                  {category.skills.map((skill, i) => (
                    <SkillBar key={skill.name} skill={skill} delay={0.1 + i * 0.08} />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
