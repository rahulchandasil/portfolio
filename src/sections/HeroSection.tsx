import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, FileDown, ChevronDown, MessageSquare } from "lucide-react";
import { FloatingBlobs } from "@/components/common/FloatingBlobs";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";
import { scrollToSection } from "@/utils/scroll";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(".hero-bg-glow", { opacity: 0 }, { opacity: 1, duration: 1.2 })
      .fromTo(".hero-badge", { opacity: 0, y: -15 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.8")
      .fromTo(".hero-name", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
      .fromTo(".hero-title", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .fromTo(".hero-desc", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
      .fromTo(".hero-ctas", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
      .fromTo(".hero-socials", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.3")
      .fromTo(".hero-visual", { opacity: 0, x: 25, scale: 0.98 }, { opacity: 1, x: 0, scale: 1, duration: 0.8 }, "-=0.6");
  }, { scope: containerRef });

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <FloatingBlobs />
      
      {/* Background patterns */}
      <div
        aria-hidden
        className="hero-bg-glow pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(248,250,252,0.4) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="hero-bg-glow pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.12),transparent_34%)]" />

      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Text Content */}
          <div className="text-left flex flex-col items-start lg:col-span-7">
            {/* 1. Status Badge */}
            <div className="hero-badge premium-ring inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 backdrop-blur-xl mb-6">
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
            <h1 className="hero-title text-4xl font-black leading-[1.1] tracking-[-0.03em] text-text sm:text-5xl md:text-6xl mb-6">
              Full Stack MERN Developer Building Fast, Secure & Scalable Web Apps
            </h1>

            <div className="hero-title font-display text-lg sm:text-xl font-semibold tracking-tight text-primary mb-6">
              MERN Stack &bull; Next.js &bull; Node.js
            </div>

            {/* 3. Professional Description */}
            <p className="hero-desc text-base leading-relaxed text-text-muted sm:text-lg max-w-xl">
              MCA graduate and Full Stack Developer focused on building modern web applications, REST APIs, e-commerce platforms, and AI-powered solutions.
            </p>

            {/* 4, 5, 6. CTAs */}
            <div className="hero-ctas mt-8 flex flex-col items-center justify-start gap-4 sm:flex-row w-full sm:w-auto">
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
              <Button
                variant="outline"
                size="lg"
                icon={<MessageSquare size={18} />}
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto min-w-[180px]"
              >
                Let&apos;s Work Together
              </Button>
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
            </div>

            {/* 7. Social Links */}
            <div className="hero-socials mt-10 flex items-center gap-4">
              {SOCIAL_LINKS.filter((link) => ["GitHub", "LinkedIn"].includes(link.label)).map((link) => (
                <IconButton key={link.label} link={link} />
              ))}
            </div>
          </div>

          {/* Right Column: IDE Code Window Visual Element */}
          <div className="hero-visual lg:col-span-5 flex justify-center w-full">
            <div className="glass-card w-full max-w-md rounded-2xl border border-white/10 bg-bg-elevated/70 shadow-2xl p-5 font-mono text-xs select-none">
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-dim hover:text-text-muted transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-full"
      >
        <div className="animate-bounce">
          <ChevronDown size={22} />
        </div>
      </button>
    </section>
  );
}


