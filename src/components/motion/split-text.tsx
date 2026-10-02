"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  className?: string;
  /** Classes applied to every word (used for gradient text). */
  wordClassName?: string;
  delay?: number;
  stagger?: number;
};

/**
 * Word-by-word masked reveal for headlines.
 * The full sentence stays available to screen readers through aria-label.
 */
export function SplitText({ text, className, wordClassName, delay = 0, stagger = 0.06 }: SplitTextProps) {
  const words = text.split(" ");
  return (
    <span className={cn("inline", className)} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.14em] align-bottom"
        >
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: delay + i * stagger }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
