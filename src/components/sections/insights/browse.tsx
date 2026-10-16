"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";
import { PostCard } from "@/components/blog/post-card";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { posts } from "@/data/posts";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

const categories = Array.from(new Set(posts.map((p) => p.category)));

export function Browse({ minutes }: { minutes: Record<string, number> }) {
  const [cat, setCat] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const filtering = !!cat || !!query;
  const list = useMemo(
    () =>
      posts.filter(
        (p) =>
          (!cat || p.category === cat) &&
          (!query || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(query)),
      ),
    [cat, query],
  );
  // The newest article is featured only while browsing everything; filtered results show as a plain grid.
  const featured = filtering ? undefined : list[0];
  const rest = filtering ? list : list.slice(1);

  return (
    <Section className="!pt-4">
      <div className="container-page">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-all duration-300",
                  cat === c
                    ? "border-transparent bg-gradient-brand text-white shadow-[0_10px_30px_-12px_var(--azia-ember)]"
                    : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
                )}
              >
                {c ?? "All topics"}
              </button>
            ))}
          </div>
          <div className="relative w-full md:max-w-xs">
            <label htmlFor="insights-search" className="sr-only">
              Search articles
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-subtle"
              aria-hidden
            />
            <input
              id="insights-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles"
              autoComplete="off"
              className="h-12 w-full rounded-full border border-border-strong bg-white/[0.03] pr-11 pl-11 text-sm transition-colors outline-none placeholder:text-fg-subtle focus:border-orange"
            />
            {q && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQ("")}
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-fg-muted hover:text-fg"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
        <p aria-live="polite" className="mt-6 text-sm text-fg-muted">
          {list.length} {list.length === 1 ? "article" : "articles"}
          {cat ? ` in ${cat}` : ""}
          {query ? ` matching "${q.trim()}"` : ""}
        </p>

        <AnimatePresence mode="popLayout">
          {featured && (
            <motion.div
              key={featured.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: easeOutExpo }}
              className="mt-8"
            >
              <Tilt max={2} className="rounded-[2rem]">
                <Link
                  href={`/insights/${featured.slug}`}
                  className="group grid overflow-hidden rounded-[2rem] border border-border-strong bg-bg-elevated/80 md:grid-cols-2"
                >
                  <div className="relative aspect-[16/11] overflow-hidden md:aspect-auto md:min-h-[22rem]">
                    <Image
                      src={featured.image.src}
                      alt={featured.image.alt}
                      fill
                      priority
                      sizes="(min-width: 768px) 40rem, 94vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.15em] text-orange uppercase">
                      <span className="rounded-full bg-gradient-brand px-3 py-1 text-white">Featured</span>
                      {featured.category}
                    </p>
                    <h2 className="mt-5 font-display text-2xl leading-snug font-semibold transition-colors group-hover:text-orange md:text-4xl">
                      {featured.title}
                    </h2>
                    <p className="mt-4 leading-relaxed text-fg-muted">{featured.excerpt}</p>
                    <p className="mt-6 flex items-center gap-4 text-sm text-fg-subtle">
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-4" aria-hidden />
                        {minutes[featured.slug]} min read
                      </span>
                      <span className="ml-auto inline-flex items-center gap-1.5 font-semibold text-orange">
                        Read article{" "}
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden
                        />
                      </span>
                    </p>
                  </div>
                </Link>
              </Tilt>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.ul layout className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
              >
                <Tilt max={4} className="rounded-3xl p-1">
                  <PostCard post={p} />
                </Tilt>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && (
          <div className="mt-10 rounded-3xl border border-border-strong p-12 text-center">
            <p className="font-display text-xl font-semibold">No articles match yet.</p>
            <button
              type="button"
              onClick={() => {
                setCat(null);
                setQ("");
              }}
              className="mt-4 py-2 text-sm font-semibold text-orange"
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
