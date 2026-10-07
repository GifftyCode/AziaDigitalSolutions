"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Tilt } from "@/components/motion/tilt";
import { PostCard } from "@/components/blog/post-card";
import type { Post } from "@/data/posts";
import { cn } from "@/lib/utils";

/**
 * Scroll-snap slider: three cards per view on desktop, two on tablet, one on phones.
 * Works for any number of posts; the dashes below always match the number of pages.
 */
export function BlogSlider({ posts }: { posts: Post[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    // A small tolerance stops the card gaps from creating a phantom extra page.
    const count = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.15));
    setPages(count);
    setPage(Math.min(Math.round(el.scrollLeft / el.clientWidth), count - 1));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, posts.length]);

  const goTo = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={track}
        onScroll={measure}
        className="-mx-1 flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto scroll-smooth px-1 pb-2 [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <li
            key={post.slug}
            className="shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
          >
            <Tilt max={4} className="rounded-3xl p-1">
              <PostCard post={post} />
            </Tilt>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div role="tablist" aria-label="Blog pages" className="mt-10 flex items-center justify-center gap-4">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={`Show page ${i + 1} of ${pages}`}
              onClick={() => goTo(i)}
              className="group py-3"
            >
              <span
                className={cn(
                  "block h-0.5 w-12 rounded transition-all duration-500 sm:w-16",
                  i === page ? "bg-white" : "bg-white/25 group-hover:bg-white/50",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
