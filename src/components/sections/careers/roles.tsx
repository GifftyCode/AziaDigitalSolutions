"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { roles } from "@/data/careers";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const ROLE_EVENT = "azia:role";

export function Roles() {
  const [open, setOpen] = useState<string | null>(roles[0].slug);
  const uid = useId();

  function apply(slug: string) {
    window.dispatchEvent(new CustomEvent(ROLE_EVENT, { detail: slug }));
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <Section id="roles">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Open <span className="text-gradient-brand">roles</span>
          </h2>
          <p className="mt-5 text-lg text-fg-muted">Choose a role to see what it involves.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mx-auto mt-14 max-w-4xl divide-y divide-white/10 border-y border-white/10">
            {roles.map((r) => {
              const isOpen = open === r.slug;
              return (
                <li key={r.slug}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-${r.slug}`}
                      onClick={() => setOpen(isOpen ? null : r.slug)}
                      className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <span>
                        <span className="block font-display text-xl font-semibold transition-colors group-hover:text-orange md:text-2xl">
                          {r.title}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fg-muted">
                          <span>{r.team}</span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5" aria-hidden />
                            {r.location}
                          </span>
                          <span>{r.type}</span>
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden
                        className={cn("size-5 shrink-0 text-orange transition-transform duration-300", isOpen && "rotate-180")}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${uid}-${r.slug}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: easeOutExpo }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8">
                          <p className="max-w-2xl leading-relaxed text-fg-muted">{r.summary}</p>
                          <div className="mt-6 grid gap-8 sm:grid-cols-2">
                            <div>
                              <h4 className="text-xs font-semibold tracking-[0.18em] text-orange uppercase">What you will do</h4>
                              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                                {r.doing.map((t) => (
                                  <li key={t} className="flex gap-3">
                                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-xs font-semibold tracking-[0.18em] text-orange uppercase">What you bring</h4>
                              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                                {r.bring.map((t) => (
                                  <li key={t} className="flex gap-3">
                                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-white/40" />
                                    {t}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <Button className="mt-8" arrow onClick={() => apply(r.slug)}>
                            Apply for this role
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
