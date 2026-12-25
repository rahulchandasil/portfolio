import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import {
  FileText,
  Map,
  Palette,
  Code,
  CheckSquare,
  Rocket,
  LifeBuoy,
} from "lucide-react";
import { TiltCard3D } from "@/components/common/TiltCard3D";

interface Step {
  num: string;
  phase: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const STEPS: Step[] = [
  {
    num: "01",
    phase: "Discovery",
    title: "Understand Requirements",
    description:
      "Align on core features, target users, business goals, and performance budgets before writing a single line of code.",
    icon: FileText,
  },
  {
    num: "02",
    phase: "Architecture",
    title: "Plan System Design",
    description:
      "Structure SQL/NoSQL schemas, isolate MVC route handlers, define REST API contracts, and map secure auth flows.",
    icon: Map,
  },
  {
    num: "03",
    phase: "Interface",
    title: "Design UI & UX",
    description:
      "Craft fluid layouts, tactile micro-interactions, and a modern responsive design system tailored to your brand.",
    icon: Palette,
  },
  {
    num: "04",
    phase: "Engineering",
    title: "Modular Development",
    description:
      "Ship clean, reusable TypeScript across frontend components, backend services, and AI/payment integrations.",
    icon: Code,
  },
  {
    num: "05",
    phase: "Quality",
    title: "Rigorous Testing",
    description:
      "Verify endpoints in Postman, guard edge-case inputs, audit security checks, and run static build verification.",
    icon: CheckSquare,
  },
  {
    num: "06",
    phase: "Launch",
    title: "Clean Deployment",
    description:
      "Deploy on Vercel or Render with optimized assets, secure environment variables, SEO metadata, and CDN caching.",
    icon: Rocket,
  },
  {
    num: "07",
    phase: "Evolution",
    title: "Continued Support",
    description:
      "Deliver clear documentation, clean handoff, performance monitoring, patches, and iterative feature growth.",
    icon: LifeBuoy,
  },
];

function WorkflowStepCard({
  step,
  index,
  isActive,
}: {
  step: Step;
  index: number;
  isActive: boolean;
}) {
  const Icon = step.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 42,
        rotateY: isEven ? -12 : 12,
        x: isEven ? 24 : -24,
      }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, x: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
      className="relative flex flex-col items-start pl-12 sm:flex-row sm:items-center sm:justify-between sm:pl-0"
    >
      {/* Center Node Orb with animated pulse halo */}
      <div className="absolute left-5 top-8 z-20 -translate-x-1/2 sm:left-1/2 sm:top-1/2 sm:-translate-y-1/2">
        <div
          className={`relative flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-500 ${
            isActive
              ? "border-[#e6c98e] bg-[#0b0b0e] scale-125 shadow-[0_0_24px_rgba(212,175,106,0.75)]"
              : "border-white/20 bg-[#0b0b0e] scale-100"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-500 ${
              isActive ? "bg-[#e6c98e]" : "bg-white/30"
            }`}
          />
          {isActive && (
            <motion.span
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 2.3, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#d4af6a]"
            />
          )}
        </div>
      </div>

      {/* Animated horizontal connector hairline linking center spine to card (desktop) */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-none absolute top-1/2 hidden h-px w-[6%] -translate-y-1/2 sm:block ${
          isEven
            ? "left-1/2 origin-left bg-gradient-to-r from-[#d4af6a]/70 to-white/10"
            : "right-1/2 origin-right bg-gradient-to-l from-[#d4af6a]/70 to-white/10"
        }`}
      />

      {/* Empty spacer for alternating sides */}
      <div
        className={`hidden sm:block sm:w-[44%] ${isEven ? "order-1" : "order-2"}`}
      />

      {/* 3D Glass Step Card */}
      <div className={`w-full sm:w-[44%] ${isEven ? "sm:order-2" : "sm:order-1"}`}>
        <TiltCard3D maxTilt={8} className="rounded-3xl">
          <div
            className={`glass-card group relative overflow-hidden rounded-3xl p-6 sm:p-7 transition-all duration-500 ${
              isActive
                ? "border-[#d4af6a]/35 shadow-[0_26px_60px_-24px_rgba(0,0,0,0.95),0_0_32px_-14px_rgba(212,175,106,0.28)]"
                : "border-white/[0.08]"
            }`}
          >
            {/* Subtle editorial giant watermark number */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 right-5 font-editorial text-7xl leading-none text-[#d4af6a]/[0.08] transition-all duration-500 group-hover:text-[#d4af6a]/[0.16]"
            >
              {step.num}
            </span>

            {/* Top hairline specular bar */}
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af6a]/70 to-transparent transition-opacity duration-500 ${
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-80"
              }`}
            />

            <div className="relative z-10">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-110 ${
                    isActive
                      ? "border-[#d4af6a]/45 bg-[#d4af6a]/15 text-[#e6c98e]"
                      : "border-white/10 bg-white/[0.03] text-[#d4af6a]"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#d4af6a]">
                    Step {step.num}
                  </span>
                  <span className="font-mono text-[0.65rem] text-[#86868b]">
                    {step.phase}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold tracking-tight text-[#f5f5f7] transition-colors group-hover:text-[#f7e7c4]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#98989f]">
                {step.description}
              </p>
            </div>
          </div>
        </TiltCard3D>
      </div>
    </motion.div>
  );
}

export function HowIWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const orbTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      STEPS.length - 1,
      Math.max(0, Math.floor(latest * STEPS.length))
    );
    setActiveIndex(idx);
  });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle studio champagne atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_40%_at_50%_50%,rgba(212,175,106,0.06),transparent_68%)]"
      />

      <div className="section-container">
        {/* Luxury Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow mb-4 inline-block">08. workflow</span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-5xl md:text-6xl">
            How I{" "}
            <span className="font-editorial text-gradient-gold text-[3rem] sm:text-[4rem] md:text-[4.6rem]">
              Work.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#98989f] sm:text-base">
            A disciplined, end-to-end engineering process engineered for clarity, speed, and production reliability.
          </p>
        </motion.div>

        {/* Animated Liquid-Gold Timeline Spine */}
        <div
          ref={timelineRef}
          className="relative mx-auto mt-20 max-w-5xl"
        >
          {/* Base dim vertical track */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 bottom-0 w-px -translate-x-1/2 bg-white/[0.1] sm:left-1/2"
          />

          {/* Scroll-drawn Liquid Champagne Gold beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: beamScaleY, transformOrigin: "top" }}
            className="absolute left-5 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#e6c98e] via-[#d4af6a] to-[#f7e7c4] shadow-[0_0_16px_rgba(212,175,106,0.65)] sm:left-1/2"
          />

          {/* Traveling bright light orb locked to the tip of the gold beam */}
          <motion.div
            aria-hidden="true"
            style={{ top: orbTop }}
            className="pointer-events-none absolute left-5 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff5e0] shadow-[0_0_18px_rgba(230,201,142,0.95),0_0_34px_rgba(212,175,106,0.65)] sm:left-1/2"
          />

          {/* Workflow Steps */}
          <div className="space-y-12 sm:space-y-16">
            {STEPS.map((step, idx) => (
              <WorkflowStepCard
                key={step.num}
                step={step}
                index={idx}
                isActive={idx <= activeIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
