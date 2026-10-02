"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/data/testimonials";

const AUTOPLAY_MS = 7000;

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      className={cn("absolute drop-shadow-[0_0_14px_rgb(255_214_170/0.9)]", className)}
    >
      <path
        d="M20 0c1.6 10.4 9.6 18.4 20 20-10.4 1.6-18.4 9.6-20 20-1.6-10.4-9.6-18.4-20-20C10.4 18.4 18.4 10.4 20 0Z"
        fill="#ffe2bd"
      />
    </svg>
  );
}

/** Stacked quote cards on a brand-gradient shape, with dot navigation and gentle autoplay. */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = items.length;

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reduce, n]);

  return (
    <div
      className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div>
        <p className="text-sm font-semibold tracking-[0.18em] uppercase">Testimonials</p>
        <h2 className="mt-4 font-display text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-5xl">
          <span className="text-gradient-brand">What People Say About Us.</span>
        </h2>

        <div role="tablist" aria-label="Choose a testimonial" className="mt-10 flex items-center gap-3">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Testimonial from ${t.name}`}
              onClick={() => setActive(i)}
              className={cn(
                "size-2.5 rounded-full transition-all duration-500 ease-out-expo",
                i === active ? "w-8 bg-gradient-brand" : "bg-white/35 hover:bg-white/60",
              )}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto h-[28rem] w-full max-w-[36rem]">
        {/* Brand shape */}
        <motion.svg
          aria-hidden
          viewBox="0 0 500 460"
          className="absolute inset-x-0 bottom-0 h-[82%] w-full sm:inset-0 sm:h-full"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: easeOutExpo }}
        >
          <defs>
            <linearGradient id="blob" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f58a2e" />
              <stop offset="1" stopColor="#d9421f" />
            </linearGradient>
          </defs>
          <path
            d="M118 76C198-12 382 16 442 120c70 120 28 262-100 312-112 44-250 12-300-98C-8 234 38 138 118 76Z"
            fill="url(#blob)"
            fillOpacity="0.92"
          />
        </motion.svg>
        <div aria-hidden className="absolute inset-[10%] -z-10 rounded-full bg-orange/25 blur-[80px]" />

        {/* Decoration */}
        <Sparkle className="top-[44%] left-[-1%] size-9 animate-float sm:left-[-4%]" />
        <Sparkle className="top-[62%] left-[3%] size-6 animate-float [animation-delay:1.6s] sm:left-[0%]" />
        <svg viewBox="0 0 40 40" aria-hidden className="absolute -top-2 right-[2%] size-12 text-white/70">
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M10 30 22 8" />
            <path d="M18 34 34 20" />
            <path d="M26 36 38 30" />
          </g>
        </svg>

        {/* Card stack */}
        <div
          className="absolute top-[4%] left-[2%] w-[84%] sm:top-[16%] sm:left-[9%] sm:w-[min(26rem,84%)]"
          aria-live="polite"
        >
          {items.map((t, i) => {
            const pos = (i - active + n) % n;
            const visible = pos <= 2;
            const leaving = pos === n - 1;
            return (
              <motion.figure
                key={t.name}
                aria-hidden={pos !== 0}
                initial={false}
                animate={{
                  x: pos === 0 ? 0 : pos === 1 ? 16 : pos === 2 ? 32 : leaving ? -70 : 32,
                  y: pos === 0 ? 0 : pos === 1 ? 16 : pos === 2 ? 32 : 0,
                  scale: pos === 0 ? 1 : pos === 1 ? 0.97 : 0.94,
                  opacity: visible ? 1 : 0,
                }}
                transition={{ duration: 0.8, ease: easeOutExpo }}
                style={{ zIndex: 30 - pos * 10 }}
                className={cn(
                  "min-h-[15rem] rounded-xl bg-white p-7 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)]",
                  pos === 0 ? "relative" : "absolute inset-x-0 top-0",
                )}
              >
                <motion.div animate={{ opacity: pos === 0 ? 1 : 0 }} transition={{ duration: 0.5 }}>
                  <blockquote className="text-[0.95rem] leading-relaxed text-[#4a4d5e]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6">
                    <span className="block font-display text-base font-semibold text-[#14163a]">
                      {t.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#6b6f8a]">
                      {t.role}, {t.company}
                    </span>
                    <span className="block text-xs text-[#6b6f8a]">{t.location}</span>
                  </figcaption>
                </motion.div>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </div>
  );
}
