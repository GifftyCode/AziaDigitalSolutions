"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky "in this article" list that highlights the section being read. */
export function ArticleToc({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (v[0]) setActive(v[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);
  return (
    <nav aria-label="In this article">
      <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-fg-subtle uppercase">In this article</p>
      <ol className="space-y-1 border-l border-border-strong">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-all duration-300",
                active === s.id
                  ? "border-orange font-medium text-orange"
                  : "border-transparent text-fg-muted hover:text-fg",
              )}
            >
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
