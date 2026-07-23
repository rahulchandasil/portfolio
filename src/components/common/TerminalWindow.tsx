import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TerminalLine {
  /** "$ " prompt line vs plain output line. */
  type?: "prompt" | "output";
  text: string;
  /** Optional color override for the output line, e.g. accent highlight. */
  tone?: "default" | "primary" | "accent" | "muted";
}

interface TerminalWindowProps {
  title?: string;
  lines: TerminalLine[];
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<TerminalLine["tone"]>, string> = {
  default: "text-text",
  primary: "text-primary",
  accent: "text-accent",
  muted: "text-text-dim",
};

/**
 * A glassmorphic mock terminal window - this portfolio's recurring
 * "developer console" motif. Used in About to visually reinforce the
 * backend/systems focus without relying on stock imagery.
 */
export function TerminalWindow({ title = "about.sh", lines, className }: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "glass-card w-full max-w-md rounded-2xl p-5 shadow-2xl shadow-black/40",
        className
      )}
    >
      {/* Window chrome */}
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#FF5F56]/70" />
        <span className="h-3 w-3 rounded-full bg-[#FFBD2E]/70" />
        <span className="h-3 w-3 rounded-full bg-[#27C93F]/70" />
        <span className="ml-2 font-mono text-xs text-text-dim">{title}</span>
      </div>

      {/* Lines */}
      <div className="space-y-2 font-mono text-[0.8rem] leading-relaxed sm:text-sm">
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
            className={cn(
              line.type === "prompt" ? "text-text" : "pl-4",
              TONE_CLASSES[line.tone ?? "default"]
            )}
          >
            {line.type === "prompt" && <span className="text-accent">$ </span>}
            {line.text}
          </motion.p>
        ))}
        {/* Blinking cursor on the final line */}
        <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-primary/70" />
      </div>
    </div>
  );
}
