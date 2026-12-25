import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Monospace eyebrow label, e.g. "01. about". */
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Luxury 3D Word-by-Word Masked Section Heading.
 * - Every word rises cleanly from a clip mask with subtle 3D rotateX flip.
 * - Final word renders in Instrument Serif italic with liquid champagne shimmer.
 */
export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  className,
}: SectionHeadingProps) {
  const words = title.trim().split(/\s+/);
  const lastIndex = words.length - 1;

  return (
    <div
      style={{ perspective: 1000 }}
      className={cn(align === "center" && "text-center", className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="eyebrow inline-block">{eyebrow}</span>
      </motion.div>

      <h2
        className={cn(
          "mt-3 flex flex-wrap items-baseline gap-x-[0.28em] font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl md:text-[2.75rem]",
          align === "center" && "justify-center"
        )}
      >
        {words.map((word, index) => {
          const isAccent = words.length > 1 && index === lastIndex;
          return (
            <span
              key={`${word}-${index}`}
              className="inline-block overflow-hidden py-[0.06em]"
            >
              <motion.span
                initial={{
                  y: "105%",
                  opacity: 0,
                  rotateX: -62,
                }}
                whileInView={{
                  y: "0%",
                  opacity: 1,
                  rotateX: 0,
                }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.78,
                  delay: 0.08 + index * 0.065,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "bottom center" }}
                className={cn(
                  "inline-block pr-[0.06em] will-change-transform",
                  isAccent &&
                    "font-editorial text-gradient-gold text-[1.18em] leading-none"
                )}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </h2>
    </div>
  );
}
