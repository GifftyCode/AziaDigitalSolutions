"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceGroup } from "@/data/services";

type ServiceCardProps = {
  group: ServiceGroup;
  index: number;
  icon: React.ReactNode;
};

/** Service group card with a cursor-following spotlight. Links to the group hub page. */
export function ServiceCard({ group, index, icon }: ServiceCardProps) {
  function onMove(e: React.PointerEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <Link
      href={`/services/${group.slug}`}
      onPointerMove={onMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/50 p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-[0_30px_60px_-30px_rgb(245_138_46/0.35)] md:p-9"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgb(245 138 46 / 0.16), transparent 65%)",
        }}
      />

      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-gradient-brand text-white shadow-[0_12px_30px_-10px_var(--azia-ember)] transition-transform duration-500 ease-out-expo group-hover:scale-110 group-hover:-rotate-3">
          {icon}
        </span>
        <span className="font-display text-sm font-semibold text-fg-subtle tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-8 font-display text-2xl leading-snug font-semibold text-fg">
        {group.title}
      </h3>
      <p className="relative mt-3 leading-relaxed text-fg-muted">{group.summary}</p>

      <ul className="relative mt-6 flex flex-wrap gap-2">
        {group.services.map((service) => (
          <li
            key={service.slug}
            className="rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs text-fg-muted"
          >
            {service.title}
          </li>
        ))}
      </ul>

      <span className="relative mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-orange">
        Explore {group.services.length > 1 ? "services" : "programme"}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </span>
    </Link>
  );
}
