"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { cohorts } from "@/data/mentorship";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tone: Record<string, string> = {
  "Filling fast": "bg-ember/15 text-[#ff8a6b]",
  Open: "bg-[#4ade80]/15 text-[#4ade80]",
  "Opening soon": "bg-white/10 text-fg-muted",
};

/** Upcoming cohorts with an animated seat meter and an enrolment status badge. */
export function Cohorts() {
  return (
    <Section id="cohorts">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Upcoming <span className="text-gradient-brand">cohorts</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            Small groups so every learner gets attention. Dates are sample dates until the 2027 calendar is
            confirmed.
          </p>
        </Reveal>
        <ul className="mx-auto mt-14 max-w-4xl space-y-4">
          {cohorts.map((c, i) => {
            const pct = Math.round((c.taken / c.seats) * 100);
            return (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: easeOutExpo }}
                className="grid items-center gap-5 rounded-3xl border border-border-strong bg-bg-elevated/70 p-6 transition-colors hover:border-orange/50 md:grid-cols-[1.2fr_1fr_auto] md:p-7"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] text-fg-subtle uppercase">Starts</p>
                  <p className="mt-1 font-display text-xl font-semibold">{c.start}</p>
                  <p className="mt-1 text-sm text-fg-muted">{c.track}</p>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className={cn("rounded-full px-3 py-1 font-semibold", tone[c.status])}>
                      {c.status}
                    </span>
                    <span className="text-fg-muted">
                      {c.seats - c.taken} of {c.seats} seats left
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${c.taken} of ${c.seats} seats taken`}
                    aria-valuemin={0}
                    aria-valuemax={c.seats}
                    aria-valuenow={c.taken}
                    className="h-2 overflow-hidden rounded-full bg-white/10"
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: easeOutExpo }}
                      className="h-full rounded-full bg-gradient-brand"
                    />
                  </div>
                </div>
                <Button href="#apply" size="sm" variant={c.status === "Filling fast" ? "primary" : "outline"}>
                  Apply
                </Button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
