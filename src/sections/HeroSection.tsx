import { motion } from "framer-motion";
import { ArrowRight, FileDown, ChevronDown, MessageSquare } from "lucide-react";
import { FloatingBlobs } from "@/components/common/FloatingBlobs";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";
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

export function HeroSection() {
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
          className="mx-auto max-w-4xl"
        >
          <motion.div variants={itemVariants} className="text-center flex flex-col items-center">
            {/* 1. Status Badge */}
            <motion.div
              variants={itemVariants}
              className="premium-ring inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 backdrop-blur-xl mb-8"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[0.8rem] text-emerald-300 font-medium tracking-wide">
                Available for Full-Time & Freelance Opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.div
              variants={itemVariants}
              className="mb-4 text-xl sm:text-2xl font-medium text-text-muted font-display"
            >
              Hi, I&apos;m {SITE.name}
            </motion.div>

            {/* 2. Large Headline & Secondary Positioning */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl font-black leading-[1.1] tracking-[-0.04em] text-text sm:text-6xl md:text-7xl mb-6"
            >
              <span className="block mb-2">Full Stack Developer</span>
              <span className="text-gradient text-3xl sm:text-4xl md:text-5xl tracking-tight">
                MERN &bull; Next.js &bull; Node.js
              </span>
            </motion.h1>

            {/* 3. Professional Description */}
            <motion.p
              variants={itemVariants}
              className="mx-auto mt-4 max-w-2xl text-balance text-base leading-relaxed text-text-muted sm:text-lg"
            >
              MCA graduate and Full Stack Developer focused on building modern web applications, REST APIs, e-commerce platforms, and AI-powered solutions.
            </motion.p>

            {/* 4, 5, 6. CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row w-full sm:w-auto"
            >
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
                iconPosition="right"
                onClick={() => scrollToSection("projects")}
                className="w-full sm:w-auto min-w-[200px]"
              >
                View My Projects
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<MessageSquare size={18} />}
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto min-w-[200px]"
              >
                Let&apos;s Work Together
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-6">
               <Button
                as="a"
                href={SITE.resumeUrl}
                download
                variant="ghost"
                size="md"
                icon={<FileDown size={16} />}
                className="text-text-muted hover:text-text"
              >
                Download Resume
              </Button>
            </motion.div>

            {/* 7. GitHub & LinkedIn Links */}
            <motion.div
              variants={itemVariants}
              className="mt-12 flex flex-wrap items-center justify-center gap-4"
            >
              {SOCIAL_LINKS.filter(link => ["GitHub", "LinkedIn"].includes(link.label)).map((link) => (
                <IconButton key={link.label} link={link} />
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

