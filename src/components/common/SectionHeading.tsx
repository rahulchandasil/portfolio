import { FadeIn } from "@/components/common/FadeIn";
import { TextMaskReveal } from "@/components/common/TextMaskReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Short mono "code comment" label, e.g. "01. about". No need to add "//" - it's added automatically. */
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent section header used across the page: a monospace comment-style
 * eyebrow (the site's recurring developer-themed motif) above a display title.
 */
export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <FadeIn>
        <span className="eyebrow">{eyebrow}</span>
      </FadeIn>
      <TextMaskReveal 
        text={title}
        className="mt-3 text-3xl font-semibold text-text sm:text-4xl block"
        delay={0.1}
      />
    </div>
  );
}
