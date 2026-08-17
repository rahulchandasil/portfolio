import { Outlet } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/layouts/Navbar";
import { Footer } from "@/layouts/Footer";
import { CustomCursor } from "@/components/common/CustomCursor";

/**
 * Application shell: persistent navbar + routed page content + footer.
 */
export function MainLayout() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-bg text-text">
      <CustomCursor />
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-gradient-to-r from-primary via-secondary to-accent origin-left"
        style={{ scaleX }}
      />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
