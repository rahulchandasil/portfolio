import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SITE } from "@/data/site";

/**
 * Apple VisionOS-inspired Spatial 3D Portrait Slab.
 * Zero cluttered badges covering the frame — pure studio depth,
 * brushed champagne rim lighting, specular sweep, and real Z-axis parallax.
 */
export function HeroPortrait3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const spring = { stiffness: 150, damping: 22, mass: 0.9 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [11, -11]), spring);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-12, 12]), spring);

  // Subtle internal image shift for authentic Apple spatial photo depth
  const imgX = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), spring);
  const imgY = useSpring(useTransform(mouseY, [0, 1], [-6, 6]), spring);

  const sheenX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(mouseY, [0, 1], ["0%", "100%"]);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle 280px at ${x} ${y}, rgba(255, 245, 224, 0.2), rgba(212, 175, 106, 0.08) 38%, transparent 72%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ perspective: 1400 }}
      className="relative mx-auto flex w-full max-w-[205px] items-center justify-center sm:max-w-[270px] lg:max-w-[375px]"
    >
      {/* Soft warm champagne ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 sm:-inset-8 rounded-[2.5rem] sm:rounded-[3rem] bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,106,0.22),rgba(255,255,255,0.04)_45%,transparent_72%)] blur-2xl"
      />

      {/* Tilting spatial glass stage */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full will-change-transform"
      >
        {/* Subtle depth backplate */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(-28px) scale(0.96)" }}
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#d4af6a]/25 bg-black/50 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.95)]"
        />

        {/* Primary titanium frosted frame */}
        <div className="relative rounded-[1.65rem] sm:rounded-[2.1rem] border border-white/15 bg-gradient-to-b from-white/[0.11] via-white/[0.03] to-white/[0.06] p-[1.5px] shadow-[0_38px_90px_-24px_rgba(0,0,0,0.96),0_0_50px_-20px_rgba(212,175,106,0.25)]">
          <div className="relative overflow-hidden rounded-[1.55rem] sm:rounded-[2rem] bg-[#0a0a0d] p-1.5 sm:p-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] sm:rounded-[1.55rem] bg-[#141418]">
              <motion.img
                src={SITE.profileImage}
                alt={`${SITE.name} — ${SITE.role}`}
                style={{ x: imgX, y: imgY, scale: hovered ? 1.07 : 1.04 }}
                transition={{ duration: 0.4 }}
                className="h-full w-full object-cover object-top will-change-transform"
              />

              {/* Subtle cinematic vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-transparent to-[#060607]/15"
              />

              {/* Inner razor hairline rim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.25rem] sm:rounded-[1.55rem] ring-1 ring-inset ring-white/15"
              />

              {/* Pointer-tracked studio light sweep */}
              <motion.div
                aria-hidden="true"
                style={{ background: sheenBg, opacity: hovered ? 1 : 0.25 }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              />

              {/* Minimal luxury glass nameplate */}
              <div
                style={{ transform: "translateZ(24px)" }}
                className="absolute inset-x-2 bottom-2 sm:inset-x-3.5 sm:bottom-3.5 flex items-center justify-between rounded-xl sm:rounded-2xl border border-white/12 bg-black/60 px-2.5 py-2 sm:px-4 sm:py-3 backdrop-blur-xl"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-[0.72rem] sm:text-sm font-semibold tracking-tight text-[#f5f5f7]">
                    {SITE.name}
                  </p>
                  <p className="truncate font-mono text-[0.55rem] sm:text-[0.66rem] tracking-wide text-[#d4af6a]">
                    Backend &amp; AI Engineer
                  </p>
                </div>
                <span className="ml-1.5 h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-[#d4af6a] shadow-[0_0_12px_rgba(212,175,106,0.9)]" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
