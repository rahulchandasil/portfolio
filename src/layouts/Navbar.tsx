import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageSquare } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { scrollToSection } from "@/utils/scroll";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/common/MagneticButton";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sectionIds = NAV_ITEMS.map((item) => item.href);
  const activeSection = useActiveSection(sectionIds);

  useLockBodyScroll(isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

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
          ? "border-b border-border/40 bg-bg-elevated/70 backdrop-blur-xl shadow-lg shadow-black/10"
          : "border-b border-transparent bg-transparent"
      )}
    >

      <nav
        className={cn(
          "section-container flex h-20 items-center justify-between py-3 transition-all duration-300",
          isScrolled && "h-16"
        )}
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-display text-base font-semibold tracking-tight text-text shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
        >
          <span className="text-primary font-mono font-bold">&lt;</span>
          {SITE.name}
          <span className="text-primary font-mono font-bold">/&gt;</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-1.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
                    isActive
                      ? "text-text"
                      : "text-text-muted hover:text-text hover:bg-white/[0.03]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-[#d4af6a]/30 bg-[#d4af6a]/10 shadow-[0_0_16px_rgba(212,175,106,0.22)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Hire Me CTA - Desktop */}
        <div className="hidden lg:block">
          <MagneticButton>
            <Button
              variant="primary"
              size="md"
              icon={<MessageSquare size={16} />}
              onClick={() => handleNavClick("contact")}
            >
              Hire Me
            </Button>
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-text backdrop-blur-xl lg:hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-white/10 bg-[#060607]/95 backdrop-blur-2xl lg:hidden"
          >
            <ul className="section-container flex flex-col gap-1.5 py-5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "w-full rounded-xl px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer",
                      activeSection === item.href
                        ? "bg-[#d4af6a]/12 border border-[#d4af6a]/30 text-[#f7e7c4]"
                        : "text-text-muted hover:text-text hover:bg-white/[0.03]"
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-3 border-t border-white/5 mt-2">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<MessageSquare size={18} />}
                  onClick={() => handleNavClick("contact")}
                  className="w-full"
                >
                  Hire Me
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

