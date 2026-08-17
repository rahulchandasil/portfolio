import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TerminalWindow } from "@/components/common/TerminalWindow";
import { ABOUT_PARAGRAPHS, QUICK_FACTS } from "@/data/about";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      gsap.utils.toArray('.about-text-element'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-text-content",
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );

    gsap.fromTo(
      ".about-terminal-window",
      { opacity: 0, x: 40, scale: 0.95 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-terminal-window",
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="about" ref={containerRef} className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="01. about" title="About Me" />

        <div className="mt-14 grid gap-14 lg:grid-cols-5 lg:items-start lg:gap-10">
          
          {/* Left Block: Description & Facts */}
          <div className="about-text-content lg:col-span-3 space-y-6">
            <div className="space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <p key={i} className="about-text-element text-base leading-relaxed text-text-muted sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Development Philosophy & Career Direction */}
            <div className="about-text-element border-t border-white/10 pt-6 mt-6">
              <h3 className="font-display text-base font-bold text-text mb-2">My Philosophy & Direction</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                I believe in writing highly maintainable, performance-oriented TypeScript code, separating concerns cleanly between routes, database queries, and frontend states. My goal is to work on collaborative teams delivering production-grade full-stack systems that blend modern UX patterns with secure, resilient backends.
              </p>
            </div>

            <div className="about-text-element mt-8">
              <h3 className="eyebrow mb-4">quick facts</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {QUICK_FACTS.map((focus) => {
                  const Icon = focus.icon;
                  return (
                    <li
                      key={focus.label}
                      className="glass-card flex items-center gap-2 rounded-2xl px-4 py-3.5 text-sm text-text transition-colors hover:border-primary/40"
                    >
                      <Icon size={15} className="text-accent" aria-hidden />
                      <span>{focus.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Block: Interactive Terminal Window */}
          <div className="about-terminal-window flex justify-center lg:col-span-2 lg:justify-end">
            <TerminalWindow
              title="about.sh"
              lines={[
                { type: "prompt", text: "whoami" },
                { text: "rahul-chanda-sil", tone: "primary" },
                { type: "prompt", text: "cat education.txt" },
                { text: "MCA Graduate", tone: "muted" },
                { type: "prompt", text: "cat stack.json" },
                { text: "{ backend: [Node.js, Express.js, MongoDB],", tone: "accent" },
                { text: "  frontend: [React.js, Tailwind, Bootstrap] }", tone: "accent" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

