import type { Transition, Variants } from "motion/react";

/** Shared easing + variants so every animation on the site feels the same. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const transitions = {
  base: { duration: 0.8, ease: easeOutExpo } satisfies Transition,
  fast: { duration: 0.4, ease: easeOutExpo } satisfies Transition,
  spring: { type: "spring", stiffness: 260, damping: 26 } satisfies Transition,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.base },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: transitions.base },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});
