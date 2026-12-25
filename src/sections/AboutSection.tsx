import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, ArrowUpRight, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { ABOUT_PARAGRAPHS, QUICK_FACTS } from "@/data/about";
import { scrollToSection } from "@/utils/scroll";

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
        <SectionHeading eyebrow="02. about" title="About Me" />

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

          {/* Right Block: Luxury 3D Engineer Dossier Card */}
          <div className="about-terminal-window flex justify-center lg:col-span-2 lg:justify-end">
            <TiltCard3D maxTilt={8} className="w-full max-w-md rounded-3xl">
              <div className="glass-card group relative overflow-hidden rounded-3xl border border-white/[0.11] bg-[#0a0a0d]/88 p-6 sm:p-7 backdrop-blur-2xl">
                {/* Top specular champagne hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#e6c98e]/70 to-transparent"
                />
                {/* Soft inner spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#d4af6a]/12 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
                />
                {/* Giant faint editorial monogram watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 right-4 select-none font-editorial text-8xl leading-none text-[#d4af6a]/[0.06]"
                >
                  RCS
                </span>

                {/* Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#d4af6a] shadow-[0_0_12px_rgba(212,175,106,0.95)]" />
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#e6c98e]">
                      Engineer Profile
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.62rem] text-[#98989f]">
                    <MapPin size={10} className="text-[#d4af6a]" />
                    Kolkata, IN
                  </span>
                </div>

                {/* Apple Pro-style Spec Rows */}
                <dl className="relative z-10 mt-5 space-y-4">
                  {[
                    { label: "Focus", value: "Junior Node.js & Backend Dev" },
                    { label: "Current", value: "Web Dev @ Digital Exposure" },
                    { label: "Education", value: "MCA (2026) • CGPA 7.54/10" },
                    { label: "Shipped", value: "25+ Live Websites on Vercel" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/[0.05] pb-3 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#7a7a82]">
                        {row.label}
                      </dt>
                      <dd className="text-right font-display text-sm font-medium text-[#f5f5f7]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Core Stack Pills */}
                <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.08]">
                  <span className="mb-2.5 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#7a7a82]">
                    Core Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Node.js",
                      "FastAPI",
                      "PostgreSQL",
                      "MongoDB",
                      "Redis",
                      "Agentic AI",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#d4af6a]/20 bg-[#d4af6a]/[0.07] px-2.5 py-1 font-mono text-[0.64rem] text-[#e6c98e]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Strip */}
                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="inline-flex items-center gap-1.5 font-editorial text-base text-[#c9ccd1]">
                    <Sparkles size={13} className="text-[#d4af6a]" />
                    Clean, reliable systems.
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#d4af6a] transition-colors hover:text-[#f7e7c4]"
                  >
                    Connect
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
}

