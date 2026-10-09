"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { LegalSection } from "@/data/legal";

/** Sticky contents list. The section you are reading is highlighted and a progress line fills as you scroll. */
export function Toc({ sections }: { sections: LegalSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [sections]);

  return (
    <nav aria-label="Contents" className="relative">
      <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-fg-subtle uppercase">On this page</p>
      <div aria-hidden className="absolute top-10 bottom-0 left-0 w-px bg-border-strong">
        <div
          className="w-full origin-top bg-gradient-to-b from-orange to-ember"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <ol className="space-y-1 pl-5">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={cn(
                "flex gap-3 rounded-md py-1.5 text-sm transition-all duration-300",
                active === s.id ? "translate-x-1 font-medium text-orange" : "text-fg-muted hover:text-fg",
              )}
            >
              <span className="text-fg-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
