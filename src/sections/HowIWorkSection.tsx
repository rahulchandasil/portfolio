import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FileText, Map, Palette, Code, CheckSquare, Rocket, LifeBuoy } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface Step {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const STEPS: Step[] = [
  {
    title: "1. Understand Requirements",
    description: "Align with you on features, target audience, business goals, and performance budgets before writing any code.",
    icon: FileText
  },
  {
    title: "2. Plan Architecture",
    description: "Structure database schemas (SQL/NoSQL), isolate route handlers, design API endpoints, and map authentication state flows.",
    icon: Map
  },
  {
    title: "3. Design UI/UX",
    description: "Wireframe layout interactions, plan smooth transitions, and design a modern, responsive aesthetic matching your brand guidelines.",
    icon: Palette
  },
  {
    title: "4. Modular Development",
    description: "Write clean, reusable TypeScript code with separate components, isolated state management, and optimized backend execution.",
    icon: Code
  },
  {
    title: "5. Rigorous Testing",
    description: "Verify endpoints with Postman automation, examine edge-case inputs, and run build-time static validation.",
    icon: CheckSquare
  },
  {
    title: "6. Clean Deployment",
    description: "Deploy to production hosts (Vercel/Render) configuring optimized assets, HTTP headers, secure environment variables, and CDN caching.",
    icon: Rocket
  },
  {
    title: "7. Continued Support",
    description: "Provide thorough documentation, clean handoff, and monitor load performance, security patches, and future feature expansions.",
    icon: LifeBuoy
  }
];

export function HowIWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Media query to check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    // Line drawing animation
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 70%",
          scrub: true
        }
      }
    );

    // Timeline steps scroll reveal animation
    const steps = gsap.utils.toArray<HTMLElement>(".timeline-item");
    steps.forEach((step) => {
      gsap.fromTo(
        step,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section id="process" ref={containerRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="section-container">
        <SectionHeading
          eyebrow="06. workflow"
          title="How I Work"
          className="max-w-2xl"
        />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          My step-by-step product development workflow ensures transparent collaboration and robust software delivery.
        </p>

        {/* Timeline wrapper */}
        <div className="relative mt-20 max-w-4xl mx-auto pl-8 sm:pl-0">
          {/* Vertical progress line */}
          <div className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-[1px]" />
          
          {/* GSAP animated vertical filling line */}
          <div
            ref={lineRef}
            className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent -translate-x-[1px] origin-top scale-y-0"
          />

          <div className="space-y-16">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className="timeline-item relative flex flex-col sm:flex-row items-start sm:justify-between"
                >
                  {/* Bullet Node */}
                  <div className="absolute left-[-29px] sm:left-1/2 top-1.5 h-6 w-6 rounded-full border-2 border-primary bg-bg flex items-center justify-center -translate-x-1/2 z-10">
                    <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                  </div>

                  {/* Left spacing for desktop */}
                  <div className={`hidden sm:block w-[45%] ${isEven ? "order-1" : "order-2"}`} />

                  {/* Step Card */}
                  <div
                    className={`glass-card w-full sm:w-[45%] rounded-2xl p-6 ${
                      isEven ? "sm:order-2 sm:text-left" : "sm:order-1 sm:text-right"
                    }`}
                  >
                    <div className={`flex items-center gap-3 mb-3 ${isEven ? "justify-start" : "sm:justify-end justify-start"}`}>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon size={20} />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-text mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
