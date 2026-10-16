"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  GraduationCap,
  Palette,
  Server,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { ServiceGroup } from "@/data/services";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "software-product-engineering": Code2,
  "design-creative": Palette,
  "digital-marketing-growth": TrendingUp,
  "infrastructure-hosting": Server,
  "consulting-enterprise": Briefcase,
  education: GraduationCap,
};

const RADIUS = 36; // orbit radius, in % of the map

function point(index: number, total: number) {
  const angle = (-90 + (360 / total) * index) * (Math.PI / 180);
  return { x: 50 + RADIUS * Math.cos(angle), y: 50 + RADIUS * Math.sin(angle) };
}

/**
 * Orbit map: the six practice areas sit on a single quiet orbit around the Azia core.
 * Hover, focus or tap a node to light its connection and read its details beside the map.
 */
export function ServicesOrbit({ groups }: { groups: ServiceGroup[] }) {
  const [active, setActive] = useState(0);
  const current = groups[active];

  return (
    <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      {/* Map */}
      <div className="relative mx-auto aspect-square w-full max-w-[40rem]">
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="orbit-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0" stopColor="#f58a2e" />
              <stop offset="1" stopColor="#e8452a" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="49" fill="none" stroke="rgb(255 255 255 / 0.04)" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="rgb(255 255 255 / 0.05)" strokeWidth="0.2" />
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="rgb(255 255 255 / 0.12)"
            strokeWidth="0.25"
            strokeDasharray="0.5 1.4"
          />
          {groups.map((group, i) => {
            const { x, y } = point(i, groups.length);
            const on = i === active;
            return (
              <g key={group.slug}>
                <line
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke="rgb(245 138 46)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  style={{ opacity: on ? 0.16 : 0, transition: "opacity 600ms ease" }}
                />
                <line
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke={on ? "url(#orbit-line)" : "rgb(255 255 255 / 0.08)"}
                  strokeWidth={on ? 0.5 : 0.25}
                  style={{ transition: "all 600ms cubic-bezier(0.16,1,0.3,1)" }}
                />
              </g>
            );
          })}
        </svg>

        {/* A single light travelling the orbit */}
        <div aria-hidden className="absolute inset-0 animate-orbit [animation-duration:40s]">
          <span className="absolute top-[14%] left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_14px_var(--azia-orange)]" />
        </div>

        {/* Core */}
        <div className="absolute top-1/2 left-1/2 grid size-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center">
          <div
            aria-hidden
            className="absolute inset-0 animate-pulse-glow rounded-full bg-gradient-to-br from-orange/60 via-ember/30 to-navy/70 blur-2xl"
          />
          <div className="relative grid size-full place-items-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_30%_25%,#2b2d63,#0d0f1c_70%)] text-center shadow-[inset_0_0_30px_rgb(245_138_46/0.18)]">
            <span className="font-display text-lg leading-none font-bold sm:text-2xl">
              Azia
              <span className="mt-1 hidden text-[0.5rem] font-medium tracking-[0.22em] text-fg-muted uppercase sm:block">
                Digital
              </span>
            </span>
          </div>
        </div>

        {/* Nodes */}
        {groups.map((group, i) => {
          const { x, y } = point(i, groups.length);
          const Icon = icons[group.slug] ?? Code2;
          const on = i === active;
          return (
            <motion.div
              key={group.slug}
              style={{ left: `${x}%`, top: `${y}%`, x: "-50%", y: "-50%" }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 + i * 0.09 }}
              className="absolute"
            >
              <button
                type="button"
                aria-pressed={on}
                aria-label={group.title}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={cn(
                  "flex items-center gap-2.5 rounded-full border p-1.5 transition-all duration-500 ease-out-expo sm:pr-5",
                  on
                    ? "scale-110 border-transparent bg-gradient-brand text-white shadow-[0_10px_40px_-8px_var(--azia-ember)]"
                    : "border-border-strong bg-bg-elevated/90 text-fg-muted backdrop-blur hover:border-orange/60 hover:text-fg",
                )}
              >
                <span
                  className={cn(
                    "grid size-10 place-items-center rounded-full transition-colors duration-500 sm:size-11",
                    on ? "bg-white/20" : "bg-white/[0.05]",
                  )}
                >
                  <Icon className="size-5" strokeWidth={1.8} aria-hidden />
                </span>
                <span className="hidden text-sm font-semibold whitespace-nowrap sm:block">
                  {group.shortTitle}
                </span>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Details */}
      <div aria-live="polite" className="min-h-[22rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
          >
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-fg-subtle uppercase">
              <span aria-hidden className="h-px w-8 bg-gradient-brand" />
              {String(active + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
            </p>
            <h3 className="mt-5 font-display text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl">
              {current.title}
            </h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-fg-muted">{current.summary}</p>

            <ul className="mt-8 max-w-md">
              {current.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group/link flex items-center justify-between gap-3 border-t border-border py-3.5 text-fg-muted transition-colors last:border-b hover:text-fg"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 -translate-x-1 text-orange opacity-0 transition-all duration-300 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={`/services/${current.slug}`}
              className="group/cta mt-5 inline-flex items-center gap-2 py-2 text-sm font-semibold text-orange"
            >
              Explore {current.shortTitle}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
