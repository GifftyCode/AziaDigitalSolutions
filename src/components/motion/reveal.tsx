"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { fadeIn, fadeUp, scaleIn, stagger } from "@/lib/motion";

const variants = { "fade-up": fadeUp, fade: fadeIn, scale: scaleIn } as const;

type RevealProps = HTMLMotionProps<"div"> & {
  variant?: keyof typeof variants;
  delay?: number;
  /** Re-trigger every time it enters the viewport. Default: once. */
  repeat?: boolean;
};

/** Scroll-triggered reveal. Wrap any block to animate it in. */
export function Reveal({ variant = "fade-up", delay = 0, repeat = false, ...props }: RevealProps) {
  return (
    <motion.div
      variants={variants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !repeat, margin: "0px 0px -12% 0px" }}
      transition={{ delay }}
      {...props}
    />
  );
}

type StaggerProps = HTMLMotionProps<"div"> & { gap?: number; delay?: number };

/** Parent that staggers any <RevealItem> children. */
export function RevealGroup({ gap = 0.08, delay = 0, ...props }: StaggerProps) {
  return (
    <motion.div
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      {...props}
    />
  );
}

export function RevealItem(props: HTMLMotionProps<"div">) {
  return <motion.div variants={fadeUp} {...props} />;
}
