import { motion } from "framer-motion";
import type { Skill } from "@/types";

interface SkillBarProps {
  skill: Skill;
  /** Stagger delay in seconds so bars in a list animate in sequence. */
  delay?: number;
}

/**
 * A single skill row: icon, name, level%, and a bar that animates its
 * width from 0 to the skill's proficiency level when scrolled into view.
 */
export function SkillBar({ skill, delay = 0 }: SkillBarProps) {
  const Icon = skill.icon;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm text-text">
          <Icon size={16} className="text-accent" aria-hidden />
          {skill.name}
        </span>
        <span className="font-mono text-xs text-text-dim">{skill.level}%</span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
        role="progressbar"
        aria-label={skill.name}
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
