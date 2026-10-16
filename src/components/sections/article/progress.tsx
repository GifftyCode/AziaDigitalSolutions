"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin brand-coloured bar across the top that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-orange to-ember shadow-[0_0_12px_var(--azia-orange)]"
    />
  );
}
