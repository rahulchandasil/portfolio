import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { scrollToSection } from "@/utils/scroll";
import { cn } from "@/lib/utils";

/**
 * Sticky top navigation. Gains a blurred glass background once the page is
 * scrolled, tracks the active section, and collapses into a slide-in
 * overlay menu on small screens.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sectionIds = NAV_ITEMS.map((item) => item.href);
  const activeSection = useActiveSection(sectionIds);

  useLockBodyScroll(isMenuOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-border/60 bg-bg/55 backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        className={cn(
          "section-container flex h-20 items-center justify-between py-3 transition-all duration-300",
          isScrolled && "h-16"
        )}
        aria-label="Primary"
      >
        {/* Logo - monospace bracket treatment ties into the code-comment motif */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-display text-lg font-semibold tracking-tight text-text shadow-[0_8px_24px_-16px_rgba(99,102,241,0.8)] backdrop-blur-xl transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
        >
          <span className="text-primary font-mono">&lt;</span>
          {SITE.name}
          <span className="text-primary font-mono">/&gt;</span>
        </a>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
                    isActive
                      ? "text-text"
                      : "text-text-muted hover:text-text hover:bg-white/[0.03]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-primary/30 bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Resume CTA - desktop */}
        <div className="hidden md:block">
          <Button
            as="a"
            href={SITE.resumeUrl}
            download
            variant="primary"
            size="md"
            icon={<FileDown size={16} />}
          >
            Resume
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text backdrop-blur-xl md:hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-white/10 bg-bg/85 backdrop-blur-2xl md:hidden"
          >
            <ul className="section-container flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "w-full rounded-lg px-4 py-3 text-left text-base font-medium transition-colors cursor-pointer",
                      activeSection === item.href
                        ? "bg-white/[0.06] text-text"
                        : "text-text-muted hover:text-text hover:bg-white/[0.03]"
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  as="a"
                  href={SITE.resumeUrl}
                  download
                  variant="primary"
                  size="md"
                  icon={<FileDown size={16} />}
                  className="w-full"
                >
                  Download Resume
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
