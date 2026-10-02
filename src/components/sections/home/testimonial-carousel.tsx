"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/data/testimonials";

const AUTOPLAY_MS = 7000;
/** Up to this many testimonials get one dot each; beyond it the control becomes a counter. */
const MAX_DOTS = 7;

/** Thin four-point sparkle with long concave spikes, as in the reference design. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      className={cn(
        "absolute aspect-square w-[9.6%] drop-shadow-[0_0_12px_rgb(255_190_120/0.85)]",
        className,
      )}
    >
      <path d="M20 0Q21.2 18.8 40 20 21.2 21.2 20 40 18.8 21.2 0 20 18.8 18.8 20 0Z" fill="#ffd2a1" />
    </svg>
  );
}

/**
 * Stacked quote cards inside a brand-gradient shape.
 * - Click anywhere on the stack (or press Enter, Space or the arrow keys) to move through the testimonials.
 * - Works for any number of testimonials: only three cards are ever shown, all cards share the height of the
 *   tallest one, and the dots switch to a counter when there are many.
 */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = items.length;

  const go = useCallback((dir: 1 | -1) => setActive((a) => (a + dir + n) % n), [n]);

  useEffect(() => {
    if (paused || reduce || n < 2) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reduce, n]);

  const useDots = n <= MAX_DOTS;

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

        {useDots ? (
          <div role="tablist" aria-label="Choose a testimonial" className="mt-10 flex items-center gap-5">
            {items.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial from ${t.name}`}
                onClick={() => setActive(i)}
                className={cn(
                  "size-2.5 rounded-full transition-all duration-500",
                  i === active ? "scale-125 bg-orange" : "bg-white hover:bg-white/70",
                )}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex items-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-10 place-items-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-orange hover:text-orange"
            >
              <ArrowLeft className="size-4" />
            </button>
            <div className="w-28">
              <p className="font-display text-sm font-semibold tabular-nums">
                {String(active + 1).padStart(2, "0")}
                <span className="text-fg-subtle"> / {String(n).padStart(2, "0")}</span>
              </p>
              <div className="mt-2 h-0.5 w-full overflow-hidden rounded bg-white/15">
                <motion.div
                  className="h-full origin-left bg-gradient-brand"
                  animate={{ scaleX: (active + 1) / n }}
                  transition={{ duration: 0.6, ease: easeOutExpo }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-10 place-items-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-orange hover:text-orange"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* Shape + cards. The shape keeps the template's proportions; the cards sit fully inside it. */}
      <div className="relative mx-auto flex w-full max-w-[42rem] items-center py-14 sm:aspect-[684/510] sm:py-[7%]">
        <motion.svg
          aria-hidden
          viewBox="-6 -12 684 510"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
          initial={{ opacity: 0, scale: 0.92 }}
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
            d="M0 240C5 150 110 70 230 30 330 0 450-5 540 40 620 80 672 150 672 235 672 330 620 430 520 475 430 500 330 460 250 440 150 420 70 380 30 330 10 300-2 270 0 240Z"
            fill="url(#blob)"
            fillOpacity="0.94"
          />
        </motion.svg>
        <div aria-hidden className="absolute inset-[12%] -z-10 rounded-full bg-orange/25 blur-[80px]" />

        {/* Decoration */}
        <Sparkle className="top-[44%] left-[-9.3%] animate-float" />
        <Sparkle className="top-[62.5%] left-[1.1%] animate-float [animation-delay:1.6s]" />
        <svg viewBox="0 0 40 40" aria-hidden className="absolute -top-1 right-[1%] size-12 text-white/80">
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M10 30 22 8" />
            <path d="M18 34 34 20" />
            <path d="M26 36 38 30" />
          </g>
        </svg>

        {/* Card stack */}
        <div className="relative z-10 ml-[4%] w-[88%] pb-12 sm:ml-[14.4%] sm:w-[75%]">
          <div
            role="button"
            tabIndex={0}
            aria-label="Show next testimonial"
            onClick={() => go(1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
              }
            }}
            className="relative grid w-full cursor-pointer rounded-xl outline-offset-8 select-none"
            aria-live="polite"
          >
            {items.map((t, i) => {
              const pos = (i - active + n) % n;
              const shown = Math.min(pos, 2);
              const leaving = n > 3 && pos === n - 1;
              return (
                <motion.figure
                  key={t.name}
                  aria-hidden={pos !== 0}
                  initial={false}
                  animate={{
                    x: leaving ? "-14%" : `${shown * 6.7}%`,
                    y: shown * 22,
                    opacity: pos <= 2 ? 1 : 0,
                  }}
                  transition={{ duration: 0.8, ease: easeOutExpo }}
                  style={{ zIndex: 30 - Math.min(pos, 3) * 10, gridArea: "1 / 1" }}
                  className="rounded-xl bg-white p-6 shadow-[0_24px_50px_-18px_rgb(0_0_0/0.5)] sm:p-8"
                >
                  <motion.div animate={{ opacity: pos === 0 ? 1 : 0 }} transition={{ duration: 0.5 }}>
                    <blockquote className="text-[0.95rem] leading-[1.9] text-[#5a5d6e]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5">
                      <span className="block font-display text-base font-semibold text-black">{t.name}</span>
                      <span className="mt-1 block text-xs text-[#4a4d5e]">
                        {t.role}, {t.company}
                      </span>
                      <span className="block text-xs text-[#4a4d5e]">{t.location}</span>
                    </figcaption>
                  </motion.div>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
