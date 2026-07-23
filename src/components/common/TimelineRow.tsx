import { motion } from "framer-motion";
import type { ExperienceItem } from "@/types";

interface TimelineRowProps {
  item: ExperienceItem;
  delay?: number;
  isLast?: boolean;
}

/**
 * One entry in the vertical timeline: a connector line with a dot marker,
 * paired with a glass card describing the role/period.
 */
export function TimelineRow({ item, delay = 0, isLast = false }: TimelineRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-6 pb-10 last:pb-0"
    >
      {/* Rail: dot + connecting line */}
      <div className="flex flex-col items-center">
        <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-accent bg-bg" />
        {!isLast && <span className="mt-1 w-px flex-1 bg-border" />}
      </div>

      {/* Card */}
      <div className="glass-card flex-1 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-text sm:text-lg">
            {item.role}
          </h3>
          <span className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-xs text-text-dim">
            {item.period}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-primary">{item.organization}</p>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          {item.description}
        </p>
        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {item.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-text-muted"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
