"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Article reading progress bar, fixed under the header. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-jade to-glow"
      style={{ scaleX }}
    />
  );
}
