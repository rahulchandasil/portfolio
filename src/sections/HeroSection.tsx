import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FileDown, ChevronDown, Sparkles } from "lucide-react";
import { FloatingBlobs } from "@/components/common/FloatingBlobs";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";
import { useRotatingIndex } from "@/hooks/useRotatingIndex";
import { scrollToSection } from "@/utils/scroll";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const techBadges = [
  "Node.js",
  "Express.js",
  "React.js",
  "MongoDB",
  "TypeScript",
  "JavaScript",
  "REST APIs",
  "JWT",
  "Bootstrap",
  "Tailwind CSS",
  "Git",
  "GitHub",
];

const highlightCards = [
  { value: "25+", label: "REST APIs Developed" },
  { value: "3+", label: "Production Projects" },
  { value: "AI", label: "Powered Applications" },
  { value: "MERN", label: "Full Stack Development" },
  { value: "MCA", label: "Graduate" },
  { value: "Open", label: "To Work" },
];

export function HeroSection() {
  const roleIndex = useRotatingIndex(SITE.roles.length);
  const activeRole = SITE.roles[roleIndex];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <FloatingBlobs />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(248,250,252,0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.15),transparent_34%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10">
        {[
          { left: "9%", top: "12%", delay: 0 },
          { left: "22%", top: "74%", delay: 0.8 },
          { left: "76%", top: "18%", delay: 0.6 },
          { left: "83%", top: "69%", delay: 1.4 },
          { left: "45%", top: "18%", delay: 1.2 },
        ].map((item, index) => (
          <motion.span
            key={`${item.left}-${item.top}`}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300/80 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
            style={{ left: item.left, top: item.top }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.8, 1] }}
            transition={{ duration: 3 + index * 0.5, repeat: Infinity, delay: item.delay }}
          />
        ))}
      </div>

      <div className="section-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-6xl"
        >
          <motion.div variants={itemVariants} className="text-center">
            <motion.div
              variants={itemVariants}
              className="premium-ring mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/[0.04] px-4 py-1.5 backdrop-blur-xl"
            >
              <span className="text-lg">👋</span>
              <span className="font-mono text-xs text-text-muted">Hello, I&apos;m</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl font-black leading-[0.95] tracking-[-0.04em] text-text sm:text-6xl md:text-7xl"
            >
              <span className="text-gradient">{SITE.name}</span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="mt-4 flex h-12 items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeRole}
                  initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gradient font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl md:text-4xl"
                >
                  {activeRole}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mx-auto mt-6 max-w-4xl text-balance text-base leading-relaxed text-text-muted sm:text-lg"
            >
              Building scalable REST APIs, secure backend systems, and AI-powered web applications using Node.js, Express.js, MongoDB, React.js, TypeScript, and modern web technologies.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open to Work
              </span>
              {techBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-text-muted"
                >
                  {badge}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                as="a"
                href={SITE.resumeUrl}
                download
                variant="primary"
                size="lg"
                icon={<FileDown size={18} />}
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<ArrowRight size={18} />}
                iconPosition="right"
                onClick={() => scrollToSection("projects")}
                className="w-full sm:w-auto"
              >
                View Projects
              </Button>
              <Button
                variant="ghost"
                size="lg"
                icon={<Sparkles size={18} />}
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto"
              >
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center justify-center gap-3"
            >
              {SOCIAL_LINKS.map((link) => (
                <IconButton key={link.label} link={link} />
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {highlightCards.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-5 backdrop-blur-xl"
                >
                  <div className="text-2xl font-bold text-text">{item.value}</div>
                  <div className="mt-1 text-sm text-text-muted">{item.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-dim hover:text-text-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-full"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.button>
    </section>
  );
}
