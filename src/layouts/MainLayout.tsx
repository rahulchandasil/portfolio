import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "@/layouts/Navbar";
import { Footer } from "@/layouts/Footer";
import { CustomCursor } from "@/components/common/CustomCursor";

/**
 * Application shell: persistent navbar + routed page content + footer.
 */
export function MainLayout() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || 0;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (scrollTop / totalHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text">
      <CustomCursor />
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-gradient-to-r from-primary via-secondary to-accent"
        style={{ width: `${scrollProgress}%` }}
      />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
