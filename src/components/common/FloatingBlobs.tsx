import { motion } from "framer-motion";

/**
 * Soft, slow-drifting gradient blobs used as ambient background atmosphere.
 * Purely decorative (aria-hidden) and pointer-events disabled so it never
 * interferes with interaction. Kept subtle on purpose - this is atmosphere,
 * not a focal point.
 */
export function FloatingBlobs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        className="absolute -top-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-primary/25 blur-[110px]"
        animate={{ x: [0, 30, -10, 0], y: [0, 20, -15, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-secondary/20 blur-[120px]"
        animate={{ x: [0, -25, 15, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[22rem] w-[22rem] rounded-full bg-accent/15 blur-[100px]"
        animate={{ x: [0, 20, -20, 0], y: [0, -15, 15, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
