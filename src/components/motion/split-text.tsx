"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type LineRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Masked line reveal for headlines. Each line is its own block, so line breaks stay
 * deliberate and the whole line rises into view as one piece.
 */
export function LineReveal({ children, className, delay = 0 }: LineRevealProps) {
  return (
    <span className="block overflow-hidden pb-[0.14em]">
      <motion.span
        className={cn("block", className)}
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: easeOutExpo, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
