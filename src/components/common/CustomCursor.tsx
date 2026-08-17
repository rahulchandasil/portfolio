import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isProjectHovered, setIsProjectHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouchDevice(
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      );
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);

    return () => {
      window.removeEventListener("resize", checkTouch);
    };
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleHoverStart = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      if (target.classList.contains("project-card-cursor")) {
        setIsProjectHovered(true);
      } else {
        setIsHovered(true);
      }
    };
    
    const handleHoverEnd = () => {
      setIsHovered(false);
      setIsProjectHovered(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    // Dynamic listeners for interactive items
    const interactiveElements = document.querySelectorAll("a, button, [role='button'], .glass-card, .project-card-cursor");
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverStart);
      el.addEventListener("mouseleave", handleHoverEnd);
    });

    // We need a mutation observer to catch dynamically added elements (like projects)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          const newInteractiveElements = document.querySelectorAll("a, button, [role='button'], .glass-card, .project-card-cursor");
          newInteractiveElements.forEach((el) => {
            el.removeEventListener("mouseenter", handleHoverStart);
            el.removeEventListener("mouseleave", handleHoverEnd);
            el.addEventListener("mouseenter", handleHoverStart);
            el.addEventListener("mouseleave", handleHoverEnd);
          });
        }
      });
    });
    
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverStart);
        el.removeEventListener("mouseleave", handleHoverEnd);
      });
    };
  }, [isTouchDevice, isVisible, cursorX, cursorY]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary pointer-events-none z-[100]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isProjectHovered ? 0 : isHovered ? 1.5 : 1,
          opacity: isProjectHovered ? 0 : 1,
        }}
        transition={{ type: "tween", duration: 0.15 }}
      />
      {/* Outer Ring / View State */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[99] flex items-center justify-center overflow-hidden"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          border: isProjectHovered ? 'none' : '1px solid',
          borderColor: isHovered ? 'var(--color-secondary)' : 'var(--color-primary)',
          backgroundColor: isProjectHovered ? 'var(--color-secondary)' : 'transparent',
          color: 'white'
        }}
        animate={{
          width: isProjectHovered ? 80 : isHovered ? 56 : 40,
          height: isProjectHovered ? 80 : isHovered ? 56 : 40,
          opacity: isProjectHovered ? 0.9 : isHovered ? 0.8 : 0.4,
        }}
      >
        <motion.span 
          className="text-xs font-semibold tracking-widest uppercase"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: isProjectHovered ? 1 : 0, 
            scale: isProjectHovered ? 1 : 0.5 
          }}
          transition={{ duration: 0.2 }}
        >
          View
        </motion.span>
      </motion.div>
    </>
  );
}
