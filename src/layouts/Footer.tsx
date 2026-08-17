import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";
import { IconButton } from "@/components/ui/IconButton";
import { scrollToSection } from "@/utils/scroll";

export function Footer() {
  const year = new Date().getFullYear();
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set('.footer-item', { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      '.footer-item',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 90%',
        }
      }
    );
  }, { scope: container });

  return (
    <footer ref={container} className="relative border-t border-border">
      <div className="section-container flex flex-col items-center gap-8 py-12">
        <div className="footer-item">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="font-display text-lg font-semibold tracking-tight text-text focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded"
          >
            <span className="text-primary font-mono">&lt;</span>
            {SITE.name}
            <span className="text-primary font-mono">/&gt;</span>
          </a>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 footer-item">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <button
                type="button"
                onClick={() => scrollToSection(item.href)}
                className="text-sm text-text-muted transition-colors hover:text-text cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex gap-3 footer-item">
          {SOCIAL_LINKS.map((link) => (
            <IconButton key={link.label} link={link} />
          ))}
        </div>

        <div className="flex w-full flex-col items-center gap-4 border-t border-border pt-6 sm:flex-row sm:justify-between footer-item">
          <p className="font-mono text-xs text-text-dim">
            © {year} {SITE.name}. Made with ❤️ using React + TypeScript.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("home", 0)}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:text-text hover:border-primary/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
