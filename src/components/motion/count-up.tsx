"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Counts from zero to a number when it scrolls into view. Keeps any suffix such as % or +. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);

  if (!match) return <span className={className}>{value}</span>;
  // Until the animation starts (and for reduced motion) show the real value, so nothing reads as zero.
  const shown = n === null || reduce ? target : n;
  return (
    <span ref={ref} className={className} aria-label={value}>
      {inView && !reduce && n === null ? 0 : shown}
      {suffix}
    </span>
  );
}
