import { BadgeCheck, BrainCircuit, Database, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { SITE } from "@/data/site";

const WHY_HIRE_ME = [
  { title: "Backend Development", description: "Scalable server-side architecture and business logic delivery.", icon: Layers3 },
  { title: "REST APIs", description: "Reliable API contracts, clean endpoints, and production patterns.", icon: Sparkles },
  { title: "Authentication", description: "JWT, OAuth, and role-based protection for secure product access.", icon: ShieldCheck },
  { title: "Database Design", description: "Schema planning, relationships, and data flows for strong backends.", icon: Database },
  { title: "Problem Solving", description: "Debugging, process optimization, and feature delivery under pressure.", icon: BadgeCheck },
  { title: "AI Integration", description: "AI-assisted workflows, smart search, and assistant-driven UX.", icon: BrainCircuit },
];

const PROFESSIONAL_HIGHLIGHTS = SITE.highlights;
const CURRENTLY_LEARNING = SITE.learning;
const SERVICES = SITE.services;

export function RecruiterHighlightsSection() {
  const marqueeItems = [...SITE.techMarquee, ...SITE.techMarquee];

  return (
    <section id="why-hire-me" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="04. why hire me" title="Why Hire Me" />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {WHY_HIRE_ME.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={index * 0.06}>
                <TiltCard3D maxTilt={8} className="rounded-2xl">
                  <div className="glass-card h-full rounded-2xl p-5 transition-colors duration-300 hover:border-primary/30">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-accent">
                      <Icon size={18} aria-hidden />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.description}</p>
                  </div>
                </TiltCard3D>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <FadeIn delay={0.08}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">professional highlights</h3>
              <ul className="space-y-3">
                {PROFESSIONAL_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">currently learning</h3>
              <div className="flex flex-wrap gap-2">
                {CURRENTLY_LEARNING.map((item) => (
                  <span key={item} className="rounded-full border border-border bg-white/[0.03] px-3 py-1 font-mono text-[0.68rem] text-text-muted">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="glass-card rounded-2xl p-6">
              <h3 className="eyebrow mb-4">services i can provide</h3>
              <ul className="space-y-3">
                {SERVICES.map((service) => (
                  <li key={service} className="flex items-start gap-2 text-sm text-text-muted">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] py-4">
          <div className="marquee-track">
            {marqueeItems.map((item, index) => (
              <span key={`${item}-${index}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
