import { useRef } from "react";
import { ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { SOCIAL_LINKS } from "@/data/socials";
import { IconButton } from "@/components/ui/IconButton";
import { TiltCard3D } from "@/components/common/TiltCard3D";
import { scrollToSection } from "@/utils/scroll";

/**
 * 3D Luxury Architectural Footer (Obsidian & Champagne Gold).
 * Features:
 * - Floating 3D VisionOS glass CTA monolith with pointer tilt & gold sheen
 * - Sculptural tilted giant 3D perspective watermark across the lower horizon
 * - Minimal hairline navigation & glowing champagne back-to-top orb
 */
export function Footer() {
  const year = new Date().getFullYear();
  const containerRef = useRef<HTMLElement>(null);

  return (
    <footer
      ref={containerRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-transparent via-[#08080a]/75 to-[#050506] pt-16 pb-8 sm:pt-24 sm:pb-10"
    >
      {/* Subtle studio champagne horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af6a]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[-120px] h-[340px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,106,0.14),transparent_68%)] blur-2xl"
      />

      <div className="section-container relative z-10">
        {/* 3D Floating Glass CTA Monolith */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <TiltCard3D maxTilt={5} className="rounded-[2rem]">
            <div className="glass-card relative overflow-hidden rounded-[2rem] border border-white/[0.12] px-6 py-12 text-center sm:px-12 sm:py-16">
              {/* Decorative floating 3D champagne ring glint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#d4af6a]/15 blur-3xl"
              />

              <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/25 bg-[#d4af6a]/10 px-4 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#e6c98e]">
                  <Sparkles size={12} />
                  Open for Opportunities
                </span>

                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-5xl">
                  Let&apos;s build something{" "}
                  <span className="font-editorial text-gradient-gold text-[2.35rem] sm:text-[3.6rem]">
                    remarkable.
                  </span>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#98989f] sm:text-base">
                  Available for Junior Node.js, Backend Engineering, and AI-powered web product collaborations.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#e6c98e] via-[#d4af6a] to-[#c69d52] px-7 py-3.5 text-sm font-semibold text-[#060607] shadow-[0_14px_34px_-10px_rgba(212,175,106,0.5)] transition-all duration-300 hover:brightness-110"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-6 py-3.5 font-mono text-xs text-[#f5f5f7] backdrop-blur-xl transition-all hover:border-[#d4af6a]/45"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>

        {/* Middle Navigation & Social Row */}
        <div className="flex flex-col items-center justify-between gap-8 border-b border-white/[0.07] pb-10 md:flex-row">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="font-display text-lg font-semibold tracking-tight text-[#f5f5f7] transition-colors hover:text-[#e6c98e]"
          >
            {SITE.name}
            <span className="text-[#d4af6a]">.</span>
          </a>

          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className="cursor-pointer text-xs font-medium uppercase tracking-[0.12em] text-[#86868b] transition-colors hover:text-[#e6c98e]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex gap-3">
            {SOCIAL_LINKS.map((link) => (
              <IconButton key={link.label} link={link} />
            ))}
          </div>
        </div>

        {/* Bottom Copyright + Floating 3D Gold Back-To-Top Orb */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[0.7rem] tracking-wide text-[#636369]">
            © {year} {SITE.name}. Engineered with React, TypeScript &amp; Three.js.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("home", 0)}
            aria-label="Back to top"
            className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d4af6a]/35 bg-gradient-to-b from-[#d4af6a]/20 to-black/60 text-[#e6c98e] shadow-[0_10px_28px_-8px_rgba(212,175,106,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#e6c98e]/70 hover:shadow-[0_16px_36px_-8px_rgba(212,175,106,0.65)]"
          >
            <ArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>

      {/* Giant 3D Perspective Architectural Watermark */}
      <div
        aria-hidden="true"
        style={{ perspective: 900 }}
        className="pointer-events-none relative mt-10 select-none overflow-hidden text-center"
      >
        <div
          style={{ transform: "rotateX(34deg) scaleY(1.06)" }}
          className="origin-bottom bg-gradient-to-b from-white/[0.09] via-[#d4af6a]/[0.08] to-transparent bg-clip-text font-display text-[17vw] font-extrabold leading-[0.78] tracking-[-0.05em] text-transparent"
        >
          RAHUL SIL
        </div>
      </div>
    </footer>
  );
}
