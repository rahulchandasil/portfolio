import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Premium 3D Liquid-Gold & Frosted Glass Orb Cursor.
 * - Inner 3D specular champagne sphere (true spherical lighting via radial gradients)
 * - Outer frosted glass halo ring with velocity-driven 3D tilt & metallic rim
 * - Tactile click compression & smooth "VIEW" lens state on project cards
 * - Uses delegated pointer listeners (zero MutationObserver overhead)
 */
export function CustomCursor() {
  const [cursorMode, setCursorMode] = useState<"default" | "hover" | "project">("default");
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const lastPos = useRef({ x: 0, y: 0 });

  // Tight inner pearl spring
  const dotX = useSpring(mouseX, { stiffness: 750, damping: 38, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 38, mass: 0.25 });

  // Silky outer glass halo spring
  const ringX = useSpring(mouseX, { stiffness: 210, damping: 24, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 210, damping: 24, mass: 0.55 });

  // Soft 3D velocity tilt springs
  const ringRotateX = useSpring(tiltX, { stiffness: 180, damping: 20 });
  const ringRotateY = useSpring(tiltY, { stiffness: 180, damping: 20 });

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) {
      setIsEnabled(false);
      return;
    }
    setIsEnabled(true);
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const handleMove = (e: PointerEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      lastPos.current = { x: e.clientX, y: e.clientY };

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Subtle 3D tilt driven by pointer velocity
      tiltY.set(Math.max(-28, Math.min(28, dx * 1.6)));
      tiltX.set(Math.max(-28, Math.min(28, -dy * 1.6)));

      if (!isVisible) setIsVisible(true);
    };

    const handleOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(".project-card-cursor")) {
        setCursorMode("project");
      } else if (
        target.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setCursorMode("hover");
      } else {
        setCursorMode("default");
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isEnabled, isVisible, mouseX, mouseY, tiltX, tiltY]);

  if (!isEnabled || !isVisible) return null;

  const isHover = cursorMode === "hover";
  const isProject = cursorMode === "project";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      {/* Outer 3D Frosted Glass Lens Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          perspective: 400,
        }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <motion.div
          style={{
            rotateX: ringRotateX,
            rotateY: ringRotateY,
            transformStyle: "preserve-3d",
            backdropFilter: isProject ? "blur(8px) saturate(140%)" : "blur(1.5px)",
            WebkitBackdropFilter: isProject
              ? "blur(8px) saturate(140%)"
              : "blur(1.5px)",
            boxShadow: isProject
              ? "inset 0 1px 1px rgba(255,250,235,0.5), inset 0 -4px 10px rgba(0,0,0,0.45), 0 18px 36px -8px rgba(0,0,0,0.75), 0 0 28px rgba(212,175,106,0.35)"
              : isHover
              ? "inset 0 1px 1px rgba(255,245,220,0.55), inset 0 -2px 6px rgba(0,0,0,0.4), 0 10px 24px -6px rgba(0,0,0,0.65), 0 0 22px rgba(212,175,106,0.28)"
              : "inset 0 1px 1px rgba(255,245,220,0.35), inset 0 -2px 6px rgba(0,0,0,0.35), 0 6px 18px -6px rgba(0,0,0,0.55)",
            background: isProject
              ? "radial-gradient(circle at 30% 25%, rgba(230,201,142,0.32), rgba(14,14,18,0.62) 72%)"
              : isHover
              ? "radial-gradient(circle at 30% 25%, rgba(255,245,224,0.16), rgba(212,175,106,0.06) 65%, transparent 100%)"
              : "radial-gradient(circle at 28% 22%, rgba(255,255,255,0.11), transparent 58%)",
          }}
          animate={{
            width: isProject ? 84 : isHover ? 54 : 40,
            height: isProject ? 84 : isHover ? 54 : 40,
            scale: isPressed ? 0.84 : 1,
            borderColor: isProject
              ? "rgba(230, 201, 142, 0.75)"
              : isHover
              ? "rgba(212, 175, 106, 0.72)"
              : "rgba(212, 175, 106, 0.36)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="relative flex items-center justify-center rounded-full border"
        >
          {/* Curved specular rim glint (top-left glass reflection) */}
          <span
            className="pointer-events-none absolute top-[12%] left-[18%] h-[22%] w-[36%] -rotate-35 rounded-full bg-gradient-to-b from-white/55 to-transparent blur-[1px]"
          />

          {/* Orbiting micro champagne bead on the halo rim */}
          {!isProject && (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: isHover ? 2.6 : 5.5, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-0"
            >
              <span className="absolute -top-[2.5px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#f7e7c4] shadow-[0_0_8px_rgba(230,201,142,0.95)]" />
            </motion.span>
          )}

          {/* Project card "VIEW" glass lens label */}
          <motion.span
            animate={{
              opacity: isProject ? 1 : 0,
              scale: isProject ? 1 : 0.6,
            }}
            transition={{ duration: 0.18 }}
            className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#f7e7c4] uppercase"
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Inner 3D Metallic Champagne Gold Pearl */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle at 32% 28%, #fff8e6 0%, #e6c98e 32%, #b88e43 72%, #5e4417 100%)",
          boxShadow:
            "0 0 14px rgba(212,175,106,0.75), 0 4px 10px rgba(0,0,0,0.65)",
        }}
        animate={{
          width: isHover ? 8 : 11,
          height: isHover ? 8 : 11,
          scale: isProject ? 0 : isPressed ? 0.72 : 1,
          opacity: isProject ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
        className="fixed top-0 left-0 rounded-full will-change-transform"
      />
    </div>
  );
}
