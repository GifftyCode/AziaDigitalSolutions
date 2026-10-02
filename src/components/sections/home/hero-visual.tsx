"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Cloud, CreditCard, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Chip = {
  Icon: LucideIcon;
  title: string;
  detail: string;
  className: string;
  depth: number;
  delay: number;
};

const chips: Chip[] = [
  {
    Icon: Smartphone,
    title: "Web & Mobile Apps",
    detail: "iOS, Android, PWA",
    className: "left-0 top-[14%] sm:-left-6",
    depth: 26,
    delay: 0.9,
  },
  {
    Icon: Cloud,
    title: "Cloud & Hosting",
    detail: "Migration and 24/7 support",
    className: "right-0 top-[3%] sm:-right-4",
    depth: -22,
    delay: 1.05,
  },
  {
    Icon: CreditCard,
    title: "Payments",
    detail: "Paystack, Flutterwave, Stripe",
    className: "bottom-[14%] left-0 sm:-left-10",
    depth: 34,
    delay: 1.2,
  },
  {
    Icon: Workflow,
    title: "Process Automation",
    detail: "Workflows that save hours",
    className: "-bottom-2 right-2 sm:right-0",
    depth: -30,
    delay: 1.35,
  },
];

/**
 * Hero artwork built from the logo mark: orbit rings, a glowing core and floating capability chips.
 * Layers shift with the pointer at different depths for a subtle 3D feel.
 */
export function HeroVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  const markX = useTransform(sx, (v) => v * 18);
  const markY = useTransform(sy, (v) => v * 18);

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto aspect-square w-full max-w-[34rem]"
    >
      {/* Core glow */}
      <div
        aria-hidden
        className="absolute inset-[18%] animate-pulse-glow rounded-full bg-gradient-to-br from-orange/50 via-ember/25 to-navy/60 blur-[70px]"
      />

      {/* Orbit rings */}
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <g className="origin-center animate-orbit">
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="url(#ring)"
            strokeWidth="0.18"
            strokeDasharray="0.6 1.6"
          />
          <circle cx="50" cy="2" r="1.1" fill="#f58a2e" />
        </g>
        <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
          <circle cx="50" cy="50" r="39" fill="none" stroke="url(#ring)" strokeWidth="0.22" />
          <circle cx="11" cy="50" r="0.9" fill="#a8b0ff" />
        </g>
        <circle cx="50" cy="50" r="30" fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth="0.18" />
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f58a2e" stopOpacity="0.9" />
            <stop offset="1" stopColor="#463859" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Logo mark */}
      <motion.div
        style={{ x: markX, y: markY }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.3 }}
        className="absolute inset-0 grid place-items-center"
      >
        <div className="animate-float">
          <Image
            src="/brand/azia-mark-dark.png"
            alt="Azia Digital Solutions emblem"
            width={512}
            height={800}
            priority
            sizes="(min-width: 1024px) 18rem, 14rem"
            className="h-auto w-44 drop-shadow-[0_0_50px_rgb(245_138_46/0.35)] sm:w-56 lg:w-60"
          />
        </div>
      </motion.div>

      {/* Floating capability chips */}
      {chips.map((chip) => (
        <FloatingChip key={chip.title} chip={chip} sx={sx} sy={sy} />
      ))}
    </div>
  );
}

function FloatingChip({
  chip,
  sx,
  sy,
}: {
  chip: Chip;
  sx: ReturnType<typeof useSpring>;
  sy: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(sx, (v) => v * chip.depth);
  const y = useTransform(sy, (v) => v * chip.depth);
  const { Icon } = chip;

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: easeOutExpo, delay: chip.delay }}
      className={cn("absolute z-10", chip.className)}
    >
      <div
        className="flex animate-float items-center gap-3 rounded-2xl border border-border-strong bg-bg-elevated/70 py-3 pr-5 pl-3 shadow-2xl backdrop-blur-xl"
        style={{ animationDelay: `${chip.delay * 2}s` }}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-brand text-white">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-fg">{chip.title}</span>
          <span className="block text-xs text-fg-muted">{chip.detail}</span>
        </span>
      </div>
    </motion.div>
  );
}
