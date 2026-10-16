"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { allServices } from "@/data/services";
import { industries, projects, type Project } from "@/data/projects";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-all duration-300",
        on
          ? "border-transparent bg-gradient-brand text-white shadow-[0_10px_30px_-12px_var(--azia-ember)]"
          : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

function Card({ p, big }: { p: Project; big: boolean }) {
  return (
    <Tilt max={3} className="h-full rounded-3xl">
      <Link
        href={`/portfolio/${p.slug}`}
        className="group relative block h-full overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated"
      >
        <div className={cn("relative overflow-hidden", big ? "aspect-[16/10]" : "aspect-[4/3]")}>
          <Image
            src={p.image.src}
            alt={p.image.alt}
            fill
            sizes={big ? "(min-width: 1024px) 50rem, 92vw" : "(min-width: 1024px) 26rem, 92vw"}
            className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent"
          />
          <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium backdrop-blur">
            {p.industry}
          </span>
          <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[0.7rem] tracking-wide text-white/80 uppercase backdrop-blur">
            Sample project
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 p-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-orange uppercase">{p.client}</p>
            <h2 className="mt-2 font-display text-xl leading-snug font-semibold transition-colors group-hover:text-orange">
              {p.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.summary}</p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-brand text-white transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
      </Link>
    </Tilt>
  );
}

export function ProjectGrid() {
  const [industry, setIndustry] = useState<string | null>(null);
  const [service, setService] = useState<string | null>(null);
  const usedServices = allServices.filter((s) => projects.some((p) => p.services.includes(s.slug)));
  const list = projects.filter(
    (p) => (!industry || p.industry === industry) && (!service || p.services.includes(service)),
  );

  return (
    <Section className="!pt-4">
      <div className="container-page">
        <div className="space-y-4">
          <div role="group" aria-label="Filter by industry" className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold tracking-[0.18em] text-fg-subtle uppercase">
              Industry
            </span>
            <Chip on={industry === null} onClick={() => setIndustry(null)}>
              All
            </Chip>
            {industries.map((i) => (
              <Chip key={i} on={industry === i} onClick={() => setIndustry(industry === i ? null : i)}>
                {i}
              </Chip>
            ))}
          </div>
          <div role="group" aria-label="Filter by service" className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold tracking-[0.18em] text-fg-subtle uppercase">
              Service
            </span>
            <Chip on={service === null} onClick={() => setService(null)}>
              All
            </Chip>
            {usedServices.map((s) => (
              <Chip
                key={s.slug}
                on={service === s.slug}
                onClick={() => setService(service === s.slug ? null : s.slug)}
              >
                {s.title}
              </Chip>
            ))}
          </div>
        </div>

        <p aria-live="polite" className="mt-8 text-sm text-fg-muted">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </p>
        <motion.ul layout className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const big = list.length > 2 && i % 3 === 0;
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: easeOutExpo }}
                  className={cn(big ? "md:col-span-2 lg:col-span-6" : "lg:col-span-3")}
                >
                  <Card p={p} big={big} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && (
          <div className="mt-6 rounded-3xl border border-border-strong p-12 text-center">
            <p className="font-display text-xl font-semibold">No projects match those filters yet.</p>
            <button
              type="button"
              onClick={() => {
                setIndustry(null);
                setService(null);
              }}
              className="mt-4 text-sm font-semibold text-orange"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
