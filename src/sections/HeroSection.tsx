import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  FileDown,
  Server,
  BrainCircuit,
  Layers3,
} from "lucide-react";
import { SITE } from "@/data/site";
import { scrollToSection } from "@/utils/scroll";
import { MagneticButton } from "@/components/common/MagneticButton";
import { HeroPortrait3D } from "@/components/three/HeroPortrait3D";

const SCROLL_BEATS = ["01", "02", "03"];

const ARCH_PILLARS = [
  {
    icon: Server,
    title: "35+ Modular REST APIs",
    desc: "MVC Express.js & FastAPI services secured with JWT, Google OAuth & RBAC.",
  },
  {
    icon: BrainCircuit,
    title: "22 Callable AI Tools",
    desc: "Agentic LLM shopping & health assistants built on OpenRouter tool calling.",
  },
  {
    icon: Layers3,
    title: "Async Data Pipelines",
    desc: "Celery, Redis, PostgreSQL (pgvector) & S3 document processing with zero lag.",
  },
];

const IMPACT_STATS = [
  { value: "25+", label: "Live Websites Shipped" },
  { value: "35+", label: "REST API Endpoints" },
  { value: "22", label: "AI Assistant Tools" },
  { value: "7.54", label: "MCA ’26 Final CGPA" },
];

/**
 * 3-Beat Hero Section powered by the REAL Three.js Exploded Titanium Gyroscope.
 * - Portrait stays completely calm, sharp, and untouched on Beat 01 (never spins,
 *   shrinks, or dims behind text!). It simply scrolls away upward cleanly.
 * - Beat 02: Exploded 3D gyroscope sits left while Architecture glass cards appear right.
 * - Beat 03: Gyroscope locks back together at center behind the 4 Production metrics.
 */
export function HeroSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.34) setActiveBeat(0);
    else if (latest < 0.69) setActiveBeat(1);
    else setActiveBeat(2);
  });

  // Beat 01 (Identity + untouched calm Portrait) simply glides upward out of view
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.22, 0.34], [1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.34], [0, -110]);

  // Beat 02 (Architecture cards alongside the exploded 3D gyroscope on the left)
  const beat2Opacity = useTransform(
    scrollYProgress,
    [0.29, 0.4, 0.58, 0.69],
    [0, 1, 1, 0]
  );
  const beat2Y = useTransform(
    scrollYProgress,
    [0.29, 0.42, 0.58, 0.69],
    [48, 0, 0, -48]
  );

  // Beat 03 (Impact finale over the re-assembled centered 3D titanium gyroscope)
  const beat3Opacity = useTransform(scrollYProgress, [0.65, 0.77, 1], [0, 1, 1]);
  const beat3Y = useTransform(scrollYProgress, [0.65, 0.79, 1], [48, 0, 0]);

  const progressBarScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      id="home"
      ref={wrapperRef}
      className="relative h-[285vh] w-full"
    >
      {/* Sticky 100svh stage (fixes iOS/Android address-bar height shift) */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center overflow-hidden">
        {/* Soft vignette + subtle dark studio floor horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_56%_at_65%_50%,rgba(212,175,106,0.09),transparent_65%),radial-gradient(ellipse_75%_24%_at_50%_96%,rgba(212,175,106,0.08),transparent_70%)]"
        />
        {/* Ultra-subtle architectural horizon hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[14%] -z-10 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
        />

        <div className="section-container relative flex h-full w-full items-center">
          {/* ================= BEAT 01: IDENTITY + UNTOUCHED PORTRAIT ================= */}
          <motion.div
            style={{ opacity: beat1Opacity, y: beat1Y }}
            className={`relative z-20 grid w-full items-center gap-5 pt-16 pb-12 sm:gap-8 lg:grid-cols-12 lg:gap-8 lg:py-0 ${
              activeBeat === 0 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Right on Desktop, Centered Top on Mobile: Calm, sharp, untouched 3D Spatial Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
            >
              {/* Mobile-only rotating fine champagne orbital ring framing the portrait */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute top-1/2 left-1/2 h-[256px] w-[256px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d4af6a]/25 sm:h-[325px] sm:w-[325px] lg:hidden"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#e6c98e] shadow-[0_0_16px_rgba(230,201,142,0.95)]" />
                <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/70" />
              </motion.div>

              <HeroPortrait3D />
            </motion.div>

            {/* Left on Desktop, Centered Below on Mobile: Editorial Copy */}
            <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-xl sm:mb-6 sm:px-4"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#d4af6a] shadow-[0_0_10px_rgba(212,175,106,0.95)]" />
                <span className="font-mono text-[0.6rem] tracking-[0.09em] text-[#c9ccd1] uppercase sm:text-[0.68rem]">
                  Available for Backend &amp; Node.js Roles
                </span>
              </motion.div>

              <h1
                style={{ perspective: 1100 }}
                className="font-display text-[2.15rem] font-semibold leading-[1.03] tracking-[-0.04em] text-[#f5f5f7] sm:text-5xl lg:text-6xl xl:text-[4.65rem]"
              >
                <span className="flex flex-wrap justify-center gap-x-[0.24em] lg:justify-start">
                  {`${SITE.name}.`.split(" ").map((word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block overflow-hidden py-[0.04em]"
                    >
                      <motion.span
                        initial={{ y: "110%", opacity: 0, rotateX: -72 }}
                        animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                        transition={{
                          duration: 0.88,
                          delay: 0.1 + idx * 0.085,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ transformOrigin: "bottom center" }}
                        className="inline-block will-change-transform"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>

                <span className="mt-1 flex flex-wrap justify-center gap-x-[0.2em] text-[2.5rem] leading-[1.08] sm:text-[3.6rem] lg:justify-start lg:text-[4.4rem] xl:text-[5.25rem]">
                  {["Backend", "&", "AI", "Engineer."].map((word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block overflow-hidden py-[0.04em] pr-[0.12em]"
                    >
                      <motion.span
                        initial={{ y: "112%", opacity: 0, rotateX: -78 }}
                        animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                        transition={{
                          duration: 0.92,
                          delay: 0.34 + idx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ transformOrigin: "bottom center" }}
                        className="font-editorial text-gradient-gold inline-block pr-[0.06em] will-change-transform"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.85,
                  delay: 0.62,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-3.5 max-w-md text-xs tracking-wide text-[#98989f] sm:mt-5 sm:text-base lg:text-lg"
              >
                Node.js &middot; FastAPI &middot; PostgreSQL &middot; Agentic AI
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.24,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-5 grid w-full max-w-[340px] grid-cols-2 gap-3 sm:mt-8 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:gap-4 lg:justify-start"
              >
                <MagneticButton strength={16} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects")}
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6c98e] via-[#d4af6a] to-[#c69d52] px-4 py-3 text-xs font-semibold tracking-tight text-[#060607] shadow-[0_14px_36px_-10px_rgba(212,175,106,0.55)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
                  >
                    <span>View Projects</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </MagneticButton>

                <MagneticButton strength={16} className="w-full sm:w-auto">
                  <a
                    href={SITE.resumeUrl}
                    download
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-3 text-xs font-medium text-[#f5f5f7] backdrop-blur-xl transition-all duration-300 hover:border-[#d4af6a]/45 hover:bg-white/[0.06] sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
                  >
                    <FileDown size={14} className="text-[#d4af6a]" />
                    <span>Resume</span>
                  </a>
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>

          {/* ================= BEAT 02: EXPLODED 3D GYROSCOPE + ARCHITECTURE ================= */}
          <motion.div
            style={{ opacity: beat2Opacity, y: beat2Y }}
            className={`absolute inset-x-0 z-20 mx-auto flex w-full max-w-2xl flex-col items-start px-5 lg:left-auto lg:right-8 lg:mx-0 lg:w-[50%] lg:px-0 ${
              activeBeat === 1 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span className="eyebrow mb-4">exploded architecture</span>
            <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#f5f5f7] sm:text-5xl">
              Engineered for{" "}
              <span className="font-editorial text-gradient-gold text-[2.85rem] sm:text-[3.7rem]">
                Speed &amp; Security.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#98989f] sm:text-base">
              Three decoupled backend layers orbiting together—APIs, AI tool-calling, and asynchronous data pipelines.
            </p>

            <div className="mt-5 grid w-full gap-2.5 sm:mt-7 sm:gap-3.5">
              {ARCH_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-card flex items-start gap-3.5 rounded-2xl p-3.5 sm:gap-4 sm:p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#d4af6a]/25 bg-[#d4af6a]/10 text-[#d4af6a] sm:h-10 sm:w-10">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#f5f5f7] sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#98989f] sm:mt-1 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ================= BEAT 03: RE-ASSEMBLED CORE + IMPACT FINALE ================= */}
          <motion.div
            style={{ opacity: beat3Opacity, y: beat3Y }}
            className={`absolute inset-x-0 z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center ${
              activeBeat === 2 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span className="eyebrow mb-4">precision delivered</span>
            <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#f5f5f7] sm:text-5xl md:text-6xl">
              Proven in{" "}
              <span className="font-editorial text-gradient-gold text-[2.95rem] sm:text-[4rem] md:text-[4.8rem]">
                Production.
              </span>
            </h2>

            <div className="mt-7 grid w-full grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-5">
              {IMPACT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card flex flex-col items-center justify-center rounded-2xl px-3 py-5 sm:rounded-3xl sm:px-4 sm:py-9"
                >
                  <div className="font-display text-3xl font-semibold tracking-tight text-gradient sm:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-[#98989f] sm:mt-2 sm:text-[0.65rem] sm:tracking-[0.12em]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton strength={16}>
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#e6c98e] via-[#d4af6a] to-[#c69d52] px-7 py-3.5 text-sm font-semibold text-[#060607] shadow-[0_14px_36px_-10px_rgba(212,175,106,0.5)] transition-all hover:brightness-110"
                >
                  <span>Explore My Work</span>
                  <ArrowRight size={16} />
                </button>
              </MagneticButton>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-[#f5f5f7] backdrop-blur-xl transition-all hover:border-[#d4af6a]/45"
              >
                Let&apos;s Talk
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right-edge Vertical Scroll Beat Indicator (01 / 02 / 03) */}
        <div
          aria-hidden="true"
          className="absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
        >
          <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              style={{ scaleY: progressBarScaleY, transformOrigin: "top" }}
              className="h-full w-full bg-gradient-to-b from-[#e6c98e] to-[#d4af6a]"
            />
          </div>
          <div className="flex flex-col items-center gap-1.5 font-mono text-[0.62rem] tracking-widest">
            {SCROLL_BEATS.map((label, idx) => (
              <span
                key={label}
                className={
                  activeBeat === idx
                    ? "text-[#d4af6a] font-semibold"
                    : "text-[#636369]"
                }
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Tappable Mobile Beat Indicator Dots */}
        <div className="absolute bottom-[4.15rem] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 backdrop-blur-xl md:hidden">
          {SCROLL_BEATS.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-label={`Go to Hero chapter ${label}`}
              onClick={() => {
                window.scrollTo({
                  top: window.innerHeight * idx * 0.92,
                  behavior: "smooth",
                });
              }}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                activeBeat === idx
                  ? "w-7 bg-[#d4af6a] shadow-[0_0_12px_rgba(212,175,106,0.95)]"
                  : "w-1.5 bg-white/30 hover:bg-white/55"
              }`}
            />
          ))}
        </div>

        {/* Sleek Animated Vertical Gold Hairline Scroll Cue */}
        <button
          type="button"
          onClick={() => {
            if (activeBeat === 0) {
              window.scrollTo({
                top: window.innerHeight * 0.95,
                behavior: "smooth",
              });
            } else if (activeBeat === 1) {
              window.scrollTo({
                top: window.innerHeight * 1.9,
                behavior: "smooth",
              });
            } else {
              scrollToSection("about");
            }
          }}
          aria-label="Scroll to next 3D chapter"
          className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 cursor-pointer flex-col items-center px-3 py-1 text-[#86868b] outline-none transition-colors hover:text-[#d4af6a] focus:outline-none focus-visible:outline-none"
        >
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <span
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#e6c98e] to-[#d4af6a]"
              style={{ animation: "scroll-line-pulse 1.9s ease-in-out infinite" }}
            />
          </span>
        </button>
      </div>
    </section>
  );
}
