"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ServiceGroup } from "@/data/services";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { SceneDefs, scenes } from "./service-scenes";

function ServiceLinks({ group }: { group: ServiceGroup }) {
  return (
    <>
      <p className="max-w-md leading-relaxed text-fg-muted">{group.summary}</p>
      <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
        {group.services.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="group/link flex items-center justify-between gap-3 border-b border-border py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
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
        href={`/services/${group.slug}`}
        className="group/cta mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange"
      >
        Explore {group.title}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
        />
      </Link>
    </>
  );
}

/**
 * Editorial service index: oversized titles on hairlines. On desktop the list never moves; hovering a
 * title swaps the illustration and details on the sticky stage at the right. On mobile the active
 * title opens inline instead.
 */
export function ServicesIndex({ groups }: { groups: ServiceGroup[] }) {
  const [active, setActive] = useState(0);
  const current = groups[active];
  const Scene = scenes[current.slug];

  return (
    <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <ul>
        {groups.map((group, i) => {
          const isActive = i === active;
          return (
            <li key={group.slug} className="border-t border-border last:border-b">
              <button
                type="button"
                id={`svc-${group.slug}`}
                aria-expanded={isActive}
                aria-controls={`svc-panel-${group.slug}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className="group flex w-full items-center gap-5 py-6 text-left md:gap-8 md:py-8"
              >
                <span
                  className={cn(
                    "w-8 shrink-0 font-display text-sm font-semibold tabular-nums transition-colors duration-500 md:w-10",
                    isActive ? "text-orange" : "text-fg-subtle",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight transition-all duration-500 ease-out-expo",
                    isActive
                      ? "translate-x-2 text-gradient-brand"
                      : "text-fg/35 group-hover:translate-x-2 group-hover:text-fg/70",
                  )}
                >
                  {group.title}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "ml-auto grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out-expo",
                    isActive
                      ? "rotate-45 border-transparent bg-gradient-brand text-white"
                      : "border-border-strong text-fg-muted group-hover:border-orange group-hover:text-orange",
                  )}
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </button>

              {/* Mobile and tablet: details open inline */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    id={`svc-panel-${group.slug}`}
                    role="region"
                    aria-labelledby={`svc-${group.slug}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: easeOutExpo }}
                    className="overflow-hidden lg:hidden"
                  >
                    <div className="pb-9 pl-13 md:pl-18">
                      <ServiceLinks group={group} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Desktop: sticky stage with illustration and details */}
      <div className="relative hidden lg:block">
        <div className="sticky top-28">
          <SceneDefs />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-border-strong bg-bg-elevated/60 p-6 backdrop-blur-xl">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 size-72 rounded-full bg-orange/20 blur-[90px]"
            />
            <div
              aria-hidden
              className="absolute -bottom-24 -left-24 size-72 rounded-full bg-navy/60 blur-[90px]"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative size-full"
              >
                <Scene />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 min-h-[17rem] px-1">
            <p className="mb-4 flex items-center gap-3 text-xs tracking-[0.18em] text-fg-subtle uppercase">
              <span aria-hidden className="h-px w-8 bg-gradient-brand" />
              {String(active + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ServiceLinks group={current} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
