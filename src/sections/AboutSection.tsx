import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { TerminalWindow } from "@/components/common/TerminalWindow";
import { ABOUT_PARAGRAPHS, QUICK_FACTS } from "@/data/about";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="01. about" title="About Me" />

        <div className="mt-14 grid gap-14 lg:grid-cols-5 lg:items-center lg:gap-10">
          <div className="lg:col-span-3">
            <div className="space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  <p className="text-base leading-relaxed text-text-muted sm:text-lg">
                    {paragraph}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3} className="mt-10">
              <h3 className="eyebrow mb-4">quick facts</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {QUICK_FACTS.map((focus, i) => {
                  const Icon = focus.icon;
                  return (
                    <motion.li
                      key={focus.label}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.35 + i * 0.05 }}
                      whileHover={{ y: -3 }}
                      className="glass-card flex items-center gap-2 rounded-2xl px-4 py-3 text-sm text-text transition-colors hover:border-primary/40"
                    >
                      <Icon size={15} className="text-accent" aria-hidden />
                      {focus.label}
                    </motion.li>
                  );
                })}
              </ul>
            </FadeIn>
          </div>

          <div className="flex justify-center lg:col-span-2 lg:justify-end">
            <FadeIn delay={0.15} distance={32}>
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
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
