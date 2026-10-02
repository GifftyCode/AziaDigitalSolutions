"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import {
  Check,
  Code2,
  Compass,
  LifeBuoy,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { processSteps, type ProcessStep } from "@/data/process";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  discover: Search,
  strategise: Compass,
  design: PenTool,
  build: Code2,
  test: ShieldCheck,
  launch: Rocket,
  support: LifeBuoy,
  grow: TrendingUp,
};

/**
 * Vertical timeline. One gradient line fills as the section scrolls, and each step comes into
 * focus as the line reaches it. All driven by motion values, so scrolling never re-renders React.
 */
export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="relative">
      {/* Track + fill */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-6 w-px -translate-x-1/2 bg-border-strong md:left-1/2"
      >
        <motion.div
          style={{ scaleY: fill }}
          className="h-full w-full origin-top bg-gradient-ribbon shadow-[0_0_14px_rgb(245_138_46/0.55)]"
        />
      </div>

      <ol ref={ref} className="relative">
        {processSteps.map((step, i) => (
          <TimelineStep key={step.id} step={step} index={i} />
        ))}
      </ol>
    </div>
  );
}

function TimelineStep({ step, index }: { step: ProcessStep; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 72%", "start 48%"] });
  const p: MotionValue<number> = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  const opacity = useTransform(p, [0, 1], [0.32, 1]);
  const y = useTransform(p, [0, 1], [24, 0]);
  const nodeFill = useTransform(p, [0, 1], [0, 1]);
  const nodeScale = useTransform(p, [0, 0.6, 1], [0.9, 1.12, 1]);

  const Icon = icons[step.id] ?? Search;
  const left = index % 2 === 0;

  return (
    <li
      ref={ref}
      className="grid grid-cols-[3rem_1fr] gap-x-6 py-9 md:grid-cols-[1fr_3.5rem_1fr] md:gap-x-14 md:py-12"
    >
      {/* Node */}
      <div className="relative z-10 col-start-1 row-start-1 md:col-start-2">
        <motion.span
          style={{ scale: nodeScale }}
          className="relative grid size-12 place-items-center rounded-full border border-border-strong bg-bg md:size-14"
        >
          <motion.span
            aria-hidden
            style={{ opacity: nodeFill }}
            className="absolute inset-0 rounded-full bg-gradient-brand shadow-[0_0_30px_-4px_var(--azia-orange)]"
          />
          <Icon className="relative size-5 text-white md:size-6" strokeWidth={1.8} aria-hidden />
        </motion.span>
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className={cn(
          "col-start-2 row-start-1 pt-1",
          left ? "md:col-start-1 md:text-right" : "md:col-start-3",
        )}
      >
        <p className="font-display text-sm font-semibold tracking-[0.08em] text-orange tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">{step.title}</h3>
        <p className={cn("mt-4 max-w-md leading-relaxed text-fg-muted", left && "md:ml-auto")}>
          {step.summary}
        </p>
        <p
          className={cn(
            "mt-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-white/[0.03] py-1.5 pr-4 pl-2 text-xs text-fg-muted",
          )}
        >
          <span className="grid size-5 place-items-center rounded-full bg-gradient-brand text-white">
            <Check className="size-3" aria-hidden />
          </span>
          {step.deliverable}
        </p>
      </motion.div>
    </li>
  );
}
