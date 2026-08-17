import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, FileDown, ChevronDown, MessageSquare } from "lucide-react";
import { FloatingBlobs } from "@/components/common/FloatingBlobs";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";
import { scrollToSection } from "@/utils/scroll";
import { TextMaskReveal } from "@/components/common/TextMaskReveal";
import { MagneticButton } from "@/components/common/MagneticButton";

const TECH_ELEMENTS = [
  { name: "React", top: "10%", left: "-10%", delay: 0 },
  { name: "TypeScript", top: "80%", left: "-5%", delay: 0.2 },
  { name: "Node.js", top: "15%", right: "-10%", delay: 0.4 },
  { name: "MongoDB", top: "75%", right: "-5%", delay: 0.6 },
  { name: "GSAP", top: "45%", left: "-15%", delay: 0.8 },
  { name: "AI", top: "40%", right: "-12%", delay: 1.0 },
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgOrbRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const techElementsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Cinematic Entrance Timeline
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    tl.fromTo(".hero-bg-glow", { opacity: 0 }, { opacity: 1, duration: 1.5, ease: "power2.inOut" })
      .fromTo(".hero-badge", { opacity: 0, scale: 0.9, y: 10 }, { opacity: 1, scale: 1, y: 0, duration: 0.8 }, "-=1.0")
      .fromTo(".hero-name", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      // Title is handled by TextMaskReveal, so we just stagger the rest
      .fromTo(".hero-subtitle", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
      .fromTo(".hero-desc", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .fromTo(".hero-ctas", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .fromTo(".hero-socials", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.6")
      .fromTo(visualRef.current, { opacity: 0, scale: 0.95, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power3.out" }, "-=1.0");

    // Floating Tech Elements Animation
    techElementsRef.current.forEach((el, index) => {
      if (!el) return;
      
      // Entrance
      gsap.fromTo(el, 
        { opacity: 0, scale: 0, rotation: -15 }, 
        { opacity: 1, scale: 1, rotation: 0, duration: 1, delay: 1.2 + (index * 0.1), ease: "back.out(1.5)" }
      );

      // Continuous float
      gsap.to(el, {
        y: "random(-15, 15)",
        x: "random(-10, 10)",
        rotation: "random(-5, 5)",
        duration: "random(3, 5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2.5
      });
    });

    // Subtle Orb Animation
    gsap.to(bgOrbRef.current, {
      x: "10%",
      y: "10%",
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, { scope: containerRef });

  // Mouse Parallax
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const moveX = (clientX - centerX) / centerX;
      const moveY = (clientY - centerY) / centerY;

      // Background moves slightly
      gsap.to(".hero-bg-parallax", { x: moveX * -15, y: moveY * -15, duration: 1, ease: "power2.out" });
      
      // Middle layer (visual) moves slightly more
      gsap.to(visualRef.current, { x: moveX * -25, y: moveY * -25, duration: 1, ease: "power2.out", rotationY: moveX * 5, rotationX: moveY * -5 });
      
      // Foreground (tech elements) moves most
      techElementsRef.current.forEach(el => {
        if (el) {
          gsap.to(el, { x: moveX * -40, y: moveY * -40, duration: 1, ease: "power2.out" });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 perspective-[1000px]"
    >
      <FloatingBlobs />
      
      {/* Subtle Animated Background Orb */}
      <div 
        ref={bgOrbRef}
        className="hero-bg-parallax absolute top-1/4 left-1/4 w-[50vw] h-[50vw] rounded-full bg-primary/5 blur-[120px] -z-20 pointer-events-none"
      />
      
      <div
        aria-hidden
        className="hero-bg-glow hero-bg-parallax pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(248,250,252,0.4) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Text Content */}
          <div className="text-left flex flex-col items-start lg:col-span-7">
            {/* 1. Status Badge */}
            <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 backdrop-blur-xl mb-6 shadow-[0_0_15px_rgba(52,211,153,0.1)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[0.75rem] text-emerald-300 font-semibold tracking-wide uppercase">
                Available for Full-Time & Freelance
              </span>
            </div>

            {/* Name */}
            <div className="hero-name mb-3 text-lg sm:text-xl font-medium text-text-muted font-display">
              Hi, I&apos;m <span className="text-text font-bold">{SITE.name}</span>
            </div>

            {/* 2. Headline & Stack positioning */}
            <TextMaskReveal 
              text="Full Stack MERN Developer Building Fast, Secure & Scalable Web Apps" 
              className="text-4xl font-black leading-[1.1] tracking-[-0.03em] text-text sm:text-5xl md:text-6xl mb-6 font-display"
              delay={0.6}
            />

            <div className="hero-subtitle font-display text-lg sm:text-xl font-semibold tracking-tight text-primary mb-6">
              MERN Stack &bull; Next.js &bull; Node.js
            </div>

            {/* 3. Professional Description */}
            <p className="hero-desc text-base leading-relaxed text-text-muted sm:text-lg max-w-xl">
              MCA graduate and Full Stack Developer focused on building modern web applications, REST APIs, e-commerce platforms, and AI-powered solutions.
            </p>

            {/* 4, 5, 6. CTAs */}
            <div className="hero-ctas mt-8 flex flex-col items-center justify-start gap-4 sm:flex-row w-full sm:w-auto relative z-20">
              <MagneticButton strength={20}>
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={18} />}
                  iconPosition="right"
                  onClick={() => scrollToSection("projects")}
                  className="w-full sm:w-auto min-w-[180px]"
                >
                  View My Projects
                </Button>
              </MagneticButton>
              <MagneticButton strength={20}>
                <Button
                  variant="outline"
                  size="lg"
                  icon={<MessageSquare size={18} />}
                  onClick={() => scrollToSection("contact")}
                  className="w-full sm:w-auto min-w-[180px]"
                >
                  Let&apos;s Work Together
                </Button>
              </MagneticButton>
              <MagneticButton strength={30}>
                <Button
                  as="a"
                  href={SITE.resumeUrl}
                  download
                  variant="ghost"
                  size="md"
                  icon={<FileDown size={16} />}
                  className="text-text-muted hover:text-text w-full sm:w-auto py-2.5 justify-center"
                >
                  Resume
                </Button>
              </MagneticButton>
            </div>

            {/* 7. Social Links */}
            <div className="hero-socials mt-10 flex items-center gap-4 relative z-20">
              {SOCIAL_LINKS.filter((link) => ["GitHub", "LinkedIn"].includes(link.label)).map((link) => (
                <IconButton key={link.label} link={link} />
              ))}
            </div>
          </div>

          {/* Right Column: IDE Code Window Visual Element */}
          <div className="lg:col-span-5 flex justify-center w-full relative">
            
            {/* Floating Tech Elements */}
            {TECH_ELEMENTS.map((tech, index) => (
              <div 
                key={tech.name}
                ref={(el) => { techElementsRef.current[index] = el; }}
                className="absolute z-10 px-3 py-1.5 rounded-lg bg-bg-elevated/80 border border-white/10 backdrop-blur-md shadow-lg font-mono text-[10px] text-text-muted hidden sm:block pointer-events-none"
                style={{ top: tech.top, left: tech.left, right: tech.right }}
              >
                {tech.name}
              </div>
            ))}

            <div ref={visualRef} className="glass-card w-full max-w-md rounded-2xl border border-white/10 bg-bg-elevated/70 shadow-2xl p-5 font-mono text-xs select-none relative z-0 transform-gpu">
              {/* editor header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/5 mb-4 text-text-dim text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
                  <span className="ml-2 font-mono text-text-muted">server.ts</span>
                </div>
                <span className="text-primary font-semibold">TypeScript</span>
              </div>
              {/* code body */}
              <pre className="text-left text-[11px] leading-relaxed overflow-x-auto text-text-muted space-y-1 scrollbar-none">
                <code>
                  <span className="text-purple-400">import</span> express <span className="text-purple-400">from</span> <span className="text-emerald-400">&quot;express&quot;</span>;<br />
                  <span className="text-purple-400">import</span> &#123; openRouter &#125; <span className="text-purple-400">from</span> <span className="text-emerald-400">&quot;@/lib/ai&quot;</span>;<br />
                  <br />
                  <span className="text-purple-400">const</span> app = <span className="text-blue-400">express</span>();<br />
                  <br />
                  <span className="text-text-dim">// AI Shopping Assistant Endpoint</span><br />
                  app.<span className="text-blue-400">post</span>(<span className="text-emerald-400">&quot;/api/chat&quot;</span>, <span className="text-purple-400">async</span> (req, res) =&gt; &#123;<br />
                  &nbsp;&nbsp;<span className="text-purple-400">const</span> &#123; query, cartItems &#125; = req.body;<br />
                  &nbsp;&nbsp;<span className="text-purple-400">const</span> suggestion = <span className="text-purple-400">await</span> openRouter.<span className="text-blue-400">suggest</span>(&#123;<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;prompt: query,<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;context: cartItems<br />
                  &nbsp;&nbsp;&#125;);<br />
                  &nbsp;&nbsp;res.<span className="text-blue-400">json</span>(&#123; suggestion &#125;);<br />
                  &#125;);<br />
                  <br />
                  app.<span className="text-blue-400">listen</span>(<span className="text-amber-400">3000</span>, () =&gt; <span className="text-blue-400">console</span>.<span className="text-blue-400">log</span>(<span className="text-emerald-400">&quot;Server live!&quot;</span>));
                </code>
              </pre>
            </div>
          </div>

        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-dim hover:text-text-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-full z-20"
      >
        <div className="animate-bounce">
          <ChevronDown size={22} />
        </div>
      </button>
    </section>
  );
}
