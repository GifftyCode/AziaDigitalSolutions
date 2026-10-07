"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** The timeline's vertical line. A bright gradient fills it as you scroll, with a glowing head. */
export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return (
    <div ref={ref} aria-hidden className="absolute inset-y-0 left-0 w-1 bg-white/10">
      <motion.div
        style={{ scaleY: fill }}
        className="h-full w-full origin-top bg-gradient-to-b from-orange to-ember shadow-[0_0_16px_rgb(245_138_46/0.7)]"
      />
    </div>
  );
}
