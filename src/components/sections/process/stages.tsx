"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { processSteps } from "@/data/process";
import { stageDetails } from "@/data/process-detail";
import { cn } from "@/lib/utils";

/** Sticky stage list on the left that follows the detailed stage cards scrolling on the right. */
export function Stages() {
  const [active, setActive] = useState(processSteps[0].id);

  useEffect(() => {
    const els = processSteps.map((s) => document.getElementById(`stage-${s.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.replace("stage-", ""));
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <Section id="stages">
      <div className="container-page grid gap-12 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
        <aside className="hidden lg:block">
          <nav aria-label="Process stages" className="sticky top-32">
            <p className="text-sm font-semibold tracking-[0.2em] text-orange uppercase">Eight stages</p>
            <ol className="mt-6 space-y-1 border-l border-white/10">
              {processSteps.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#stage-${s.id}`}
                    aria-current={active === s.id ? "step" : undefined}
                    className={cn(
                      "-ml-px flex items-center gap-4 border-l-2 py-2.5 pl-5 text-sm transition-all duration-300",
                      active === s.id
                        ? "border-orange font-semibold text-fg"
                        : "border-transparent text-fg-muted hover:text-fg",
                    )}
                  >
                    <span className="w-5 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <ol className="space-y-8">
          {processSteps.map((s, i) => {
            const d = stageDetails.find((x) => x.id === s.id)!;
            return (
              <li key={s.id} id={`stage-${s.id}`} className="scroll-mt-28">
                <Reveal>
                  <article
                    className={cn(
                      "rounded-3xl border bg-bg-elevated/70 p-7 transition-colors duration-500 md:p-10",
                      active === s.id ? "border-orange/50" : "border-border-strong",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-display text-5xl font-bold text-gradient-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-border-strong px-4 py-1.5 text-xs font-medium text-fg-muted">
                        {d.duration}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight md:text-3xl">{s.title}</h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-fg-muted">{s.summary}</p>
                    <div className="mt-8 grid gap-8 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold tracking-[0.18em] text-orange uppercase">What we do</h3>
                        <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                          {d.we.map((t) => (
                            <li key={t} className="flex gap-3">
                              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold tracking-[0.18em] text-orange uppercase">What we need from you</h3>
                        <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                          {d.you.map((t) => (
                            <li key={t} className="flex gap-3">
                              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-white/40" />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="mt-8 border-t border-white/10 pt-5 text-sm">
                      <span className="text-fg-muted">You receive: </span>
                      <span className="font-semibold">{s.deliverable}</span>
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
