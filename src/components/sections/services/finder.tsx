"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { allServices } from "@/data/services";
import { goals } from "@/data/services-hub";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** "Not sure what you need?" guide: pick a goal, see the services that fit (PRD 7.3). */
export function ServiceFinder() {
  const [active, setActive] = useState<string | null>(null);
  const goal = goals.find((g) => g.id === active);
  const picks = goal ? goal.picks.map((s) => allServices.find((x) => x.slug === s)!).filter(Boolean) : [];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div role="group" aria-label="Choose your goal" className="flex flex-wrap content-start gap-3">
        {goals.map((g) => {
          const on = g.id === active;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(on ? null : g.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300",
                on
                  ? "border-transparent bg-gradient-brand text-white shadow-[0_10px_30px_-10px_var(--azia-ember)]"
                  : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
              )}
            >
              {on && <Check className="size-4" aria-hidden />}
              {g.label}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="min-h-[16rem] rounded-3xl border border-border-strong bg-bg-elevated/60 p-7 md:p-9"
      >
        <AnimatePresence mode="wait">
          {goal ? (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">
                Recommended for you
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">{goal.label}</h3>
              <ul className="mt-6">
                {picks.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex items-center justify-between gap-4 border-t border-border py-4 last:border-b"
                    >
                      <span>
                        <span className="block font-medium transition-colors group-hover:text-orange">
                          {s.title}
                        </span>
                        <span className="block text-sm text-fg-muted">{s.summary}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-5 shrink-0 text-orange" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact#consultation"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange"
              >
                Talk it through with us <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-fg-muted"
            >
              Pick a goal on the left and we will point you to the services that fit best.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
