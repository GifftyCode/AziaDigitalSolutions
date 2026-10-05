"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const stem = "M52 84C52 44 82 22 106 22c32 0 52 22 52 52 0 30-22 42-40 56-14 11-18 22-18 44";

/**
 * Large decorative question mark: the stroke draws itself, then the whole mark floats gently
 * inside slowly turning orbit rings. Pure SVG, no images.
 */
export function QuestionMark({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative mx-auto aspect-square w-full max-w-md", className)}>
      <div className="absolute inset-[10%] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_30%,transparent),transparent)]" />

      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <g className="origin-center animate-orbit">
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="url(#qm-ring)"
            strokeWidth="0.25"
            strokeDasharray="0.8 2"
          />
          <circle cx="50" cy="2" r="1.3" fill="#f58a2e" />
        </g>
        <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
          <circle cx="50" cy="50" r="40" fill="none" stroke="url(#qm-ring)" strokeWidth="0.25" />
          <circle cx="10" cy="50" r="1" fill="#a8b0ff" />
        </g>
        <defs>
          <linearGradient id="qm-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f58a2e" stopOpacity="0.9" />
            <stop offset="1" stopColor="#463859" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute inset-0 grid animate-float place-items-center">
        <svg
          viewBox="0 0 210 280"
          className="h-[68%] w-auto overflow-visible drop-shadow-[0_0_28px_rgb(245_138_46/0.45)]"
        >
          <defs>
            <linearGradient id="qm-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffb25c" />
              <stop offset="0.55" stopColor="#f58a2e" />
              <stop offset="1" stopColor="#e8452a" />
            </linearGradient>
          </defs>
          <motion.path
            d={stem}
            fill="none"
            stroke="url(#qm-g)"
            strokeWidth="30"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: easeOutExpo }}
          />
          <motion.circle
            cx="100"
            cy="246"
            r="17"
            fill="url(#qm-g)"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 1.5, ease: easeOutExpo }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          {/* Highlight */}
          <motion.path
            d="M66 70C68 50 84 36 104 36"
            fill="none"
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.6 }}
          />
        </svg>
      </div>

      {[
        { c: "left-[8%] top-[24%] size-3 bg-orange", d: "0s" },
        { c: "right-[10%] top-[40%] size-2 bg-[#a8b0ff]", d: "1.4s" },
        { c: "left-[18%] bottom-[16%] size-2 bg-ember", d: "2.6s" },
        { c: "right-[18%] bottom-[10%] size-3 bg-orange/70", d: "0.8s" },
      ].map((b) => (
        <span
          key={b.c}
          className={cn("absolute animate-float rounded-full", b.c)}
          style={{ animationDelay: b.d }}
        />
      ))}
    </div>
  );
}
