"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SilkBackground } from "@/components/ui/silk-background";
import { easeOutExpo } from "@/lib/motion";

const code = [
  { t: "const learner = {", c: "text-white" },
  { t: '  track: "Web Development",', c: "text-[#a8b0ff]" },
  { t: "  mentor: true,", c: "text-orange" },
  { t: "  portfolio: ready,", c: "text-[#4ade80]" },
  { t: "};", c: "text-white" },
  { t: "", c: "" },
  { t: "learner.launch();", c: "text-ember" },
];
const full = code.map((l) => l.t).join("\n");
/** Where each line begins inside the full text, so the typing position can be mapped to a line. */
const starts = code.map((_, i) => code.slice(0, i).reduce((n, l) => n + l.t.length + 1, 0));

/** A window where code types itself out, looping slowly. Reduced-motion users see the finished text. */
function TypingWindow() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setN((v) => (v >= full.length + 30 ? 0 : v + 1)), 70);
    return () => clearInterval(id);
  }, [reduce]);
  const shown = reduce ? full.length : Math.min(n, full.length);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0c0e1d]/90 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-white/50">my-first-project.js</span>
      </div>
      <p className="sr-only">{full}</p>
      <pre aria-hidden className="min-h-[13rem] p-5 font-mono text-[0.8rem] leading-7 sm:text-sm">
        {code.map((l, i) => {
          const start = starts[i];
          const part = l.t.slice(0, Math.max(0, shown - start));
          const active = shown >= start && shown <= start + l.t.length && !reduce;
          return (
            <div key={i} aria-hidden className={l.c}>
              {part}
              {active && (
                <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-orange" />
              )}
              {!part && " "}
            </div>
          );
        })}
      </pre>
    </div>
  );
}

export function MentorshipHero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <SilkBackground className="-z-10" />
      <SectionBackdrop tone="amber" opacity={0.22} />
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="inline-flex hero-rise items-center gap-2.5 rounded-full border border-border-strong bg-white/[0.03] py-1.5 pr-4 pl-3 text-xs font-medium text-fg-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-orange" />
            </span>
            Applications open for 2027
          </p>
          <h1
            className="mt-7 hero-rise font-display text-[clamp(2.2rem,4.8vw,4.25rem)] leading-[1.05] font-semibold tracking-tight text-balance"
            style={{ ["--d" as string]: "0.08s" }}
          >
            Learn from people who <span className="text-gradient-brand">build for a living.</span>
          </h1>
          <p
            className="mt-6 max-w-xl hero-rise text-lg leading-relaxed text-fg-muted"
            style={{ ["--d" as string]: "0.18s" }}
          >
            A live, cohort-based mentorship programme in web, mobile, design and digital marketing. Small
            groups, real projects and a mentor who knows your name.
          </p>
          <div className="mt-10 flex hero-rise flex-wrap gap-4" style={{ ["--d" as string]: "0.28s" }}>
            <Button href="#apply" size="lg" arrow>
              Apply now
            </Button>
            <Button href="#cohorts" size="lg" variant="outline">
              <Calendar className="size-4" aria-hidden /> See start dates
            </Button>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: easeOutExpo, delay: 0.3 }}
          style={{ transformPerspective: 1200 }}
          className="relative"
        >
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_30%,transparent),transparent)]"
          />
          <div className="animate-float">
            <TypingWindow />
          </div>
          <div className="absolute -right-3 -bottom-8 animate-float rounded-2xl border border-white/15 bg-bg-elevated/90 px-5 py-3 text-sm shadow-2xl backdrop-blur-xl [animation-delay:1.5s] sm:-right-8">
            <span className="block font-semibold">Weekly 1-to-1 mentoring</span>
            <span className="block text-xs text-fg-muted">Reviews, advice and accountability</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
