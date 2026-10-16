"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { tracks } from "@/data/mentorship";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Track switcher with a sliding highlight, and a curriculum timeline that draws itself for each track. */
export function Tracks() {
  const [id, setId] = useState(tracks[0].id);
  const t = tracks.find((x) => x.id === id)!;
  return (
    <Section id="tracks" className="overflow-hidden">
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Choose your <span className="text-gradient-brand">track</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            Four tracks, one approach: learn it, build it, get it reviewed.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Learning tracks"
          className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-1 rounded-3xl border border-border-strong bg-white/[0.03] p-1.5 sm:rounded-full"
        >
          {tracks.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`trk-${x.id}`}
              aria-selected={x.id === id}
              aria-controls={`trk-panel-${x.id}`}
              onClick={() => setId(x.id)}
              className={cn(
                "relative rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                x.id === id ? "text-white" : "text-fg-muted hover:text-fg",
              )}
            >
              {x.id === id && (
                <motion.span
                  layoutId="track-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-brand shadow-[0_10px_30px_-12px_var(--azia-ember)]"
                />
              )}
              <span className="relative">{x.title}</span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`trk-panel-${t.id}`}
          aria-labelledby={`trk-${t.id}`}
          className="mx-auto mt-14 max-w-5xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: easeOutExpo }}
              className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
            >
              <div>
                <h3 className="font-display text-3xl font-semibold">{t.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-fg-muted">{t.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2">
                    <Clock className="size-4 text-orange" aria-hidden /> {t.weeks} weeks
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2">
                    <Gauge className="size-4 text-orange" aria-hidden /> {t.level}
                  </span>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {t.tools.map((tool, i) => (
                    <motion.span
                      key={tool}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.06, ease: easeOutExpo }}
                      className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-[#14163a]"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
                <p className="mt-8 rounded-2xl border border-orange/30 bg-orange/[0.07] p-5 text-sm leading-relaxed">
                  <span className="font-semibold text-orange">You finish with: </span>
                  {t.outcome}
                </p>
                <Button href="#apply" className="mt-8" arrow>
                  Apply for this track
                </Button>
              </div>

              <ol className="relative space-y-8 pl-10">
                <motion.span
                  aria-hidden
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 1.2, ease: easeOutExpo }}
                  className="absolute top-2 bottom-2 left-[0.9rem] w-px origin-top bg-gradient-to-b from-orange to-ember"
                />
                {t.modules.map((m, i) => (
                  <motion.li
                    key={m.title}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: easeOutExpo }}
                    className="relative"
                  >
                    <span className="absolute top-0.5 -left-10 grid size-7 place-items-center rounded-full border border-orange bg-bg text-xs font-semibold text-orange">
                      {i + 1}
                    </span>
                    <p className="text-xs font-semibold tracking-[0.15em] text-fg-subtle uppercase">
                      Module {i + 1}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-semibold">{m.title}</h4>
                    <p className="mt-1.5 leading-relaxed text-fg-muted">{m.text}</p>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
