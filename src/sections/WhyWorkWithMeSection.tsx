import { motion } from "framer-motion";
import { CheckCircle, ShieldCheck, Zap, GitPullRequest, Code2, Users } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard3D } from "@/components/common/TiltCard3D";

interface Benefit {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const BENEFITS: Benefit[] = [
  {
    title: "Full-Stack Capabilities",
    description: "From schema optimization to fluid frontend state synchronization, I handle the complete lifecycle of a product feature.",
    icon: Code2
  },
  {
    title: "Secure Authentication Systems",
    description: "Expertise in securing endpoints with HTTPOnly cookies, token validation, Google OAuth workflows, and Role-Based Access Control.",
    icon: ShieldCheck
  },
  {
    title: "Modern payment & AI integrations",
    description: "Experienced in building Razorpay checkout flows, secure webhook validators, and feeding structured query data to OpenRouter LLMs.",
    icon: GitPullRequest
  },
  {
    title: "High Performance Web Apps",
    description: "Focused on frontend speed optimization, bundle size budgets, image compression, and elimination of rendering lag.",
    icon: Zap
  },
  {
    title: "Clean, Documented Code",
    description: "I write modular TypeScript components, separate route handlers, and configure clear ESLint/Oxlint validation paths for longevity.",
    icon: CheckCircle
  },
  {
    title: "Client-Centric Collaboration",
    description: "I focus on delivering commercial results—translating complex tech specifications into usable solutions that drive user retention.",
    icon: Users
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }
  }
};

export function WhyWorkWithMeSection() {
  return (
    <section id="why-me" className="relative py-24 sm:py-32 bg-white/[0.01]">
      <div className="section-container">
        <SectionHeading
          eyebrow="07. advantage"
          title="Why Work With Me?"
          className="max-w-2xl"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div key={index} variants={cardVariants} className="h-full">
                <TiltCard3D maxTilt={7} className="rounded-2xl">
                  <div className="glass-card flex h-full gap-4 rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.02]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-text">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-muted leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
