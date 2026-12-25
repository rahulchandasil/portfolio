import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

// framer-motion redefines these event handlers with its own signatures,
// so they must be excluded from the native HTML attribute types we spread.
type MotionConflicts =
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration";

interface SharedProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  /** Renders the icon after the label instead of before it. */
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
}

/** Props when Button renders as a native <button>. */
type ButtonAsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps | MotionConflicts> & {
    as?: "button";
  };

/** Props when Button renders as an <a>, e.g. for the resume download link. */
type ButtonAsAnchor = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps | MotionConflicts> & {
    as: "a";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_STYLES: Record<Variant, string> = {
  primary:
    "text-[#060607] font-semibold bg-gradient-to-r from-[#e6c98e] via-[#d4af6a] to-[#c69d52] shadow-[0_12px_30px_-10px_rgba(212,175,106,0.45)] hover:brightness-110",
  outline:
    "text-text bg-white/[0.02] border border-white/15 backdrop-blur-xl hover:border-primary/55 hover:bg-primary/8",
  ghost: "text-text-muted hover:text-text hover:bg-white/5",
};

const SIZE_STYLES: Record<Size, string> = {
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[0.95rem] gap-2.5",
};

/**
 * Primary call-to-action button used throughout the site. Supports being
 * rendered as either a <button> or an <a> (for the "Download Resume" link)
 * while keeping a single consistent visual language and hover/tap motion.
 */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      icon,
      iconPosition = "left",
      className,
      children,
      as = "button",
      ...rest
    },
    ref
  ) => {
    const classes = cn(
      "relative inline-flex items-center justify-center rounded-full font-medium",
      "transition-colors duration-200 cursor-pointer select-none",
      "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
      VARIANT_STYLES[variant],
      SIZE_STYLES[size],
      className
    );

    const content = (
      <>
        {icon && iconPosition === "left" && <span aria-hidden>{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === "right" && <span aria-hidden>{icon}</span>}
      </>
    );

    const motionProps = {
      whileHover: { scale: 1.03, y: -1 },
      whileTap: { scale: 0.97 },
      transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] as const },
    };

    if (as === "a") {
      const anchorProps = rest as Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        MotionConflicts
      >;
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...motionProps}
          {...anchorProps}
        >
          {content}
        </motion.a>
      );
    }

    const buttonProps = rest as Omit<
      ButtonHTMLAttributes<HTMLButtonElement>,
      MotionConflicts
    >;
    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...motionProps}
        {...buttonProps}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
