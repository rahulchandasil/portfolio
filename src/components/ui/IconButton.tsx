import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SocialLink } from "@/types";

interface IconButtonProps {
  link: SocialLink;
  className?: string;
}

/**
 * Circular icon-only link, used for the social row (GitHub / LinkedIn / Email).
 * Opens external links in a new tab; mailto: links stay in the current one.
 */
export function IconButton({ link, className }: IconButtonProps) {
  const isExternal = link.href.startsWith("http");
  const Icon = link.icon;

  return (
    <motion.a
      href={link.href}
      aria-label={link.label}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      whileHover={{ y: -3, scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full",
        "border border-border bg-white/[0.03] text-text-muted",
        "hover:text-text hover:border-primary/50 hover:bg-primary/10",
        "transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
        className
      )}
    >
      <Icon size={18} aria-hidden />
    </motion.a>
  );
}
