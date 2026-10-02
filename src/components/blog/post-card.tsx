import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/data/posts";
import { dateBadge } from "@/lib/utils";

/** Article card: cover photo with a date badge, title, excerpt and an arrow. Reused on the Insights page. */
export function PostCard({ post }: { post: Post }) {
  const { day, weekday } = dateBadge(post.date);
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[10/7] overflow-hidden rounded-3xl bg-surface">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 85vw"
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
        />
        <time
          dateTime={post.date}
          className="absolute top-3 left-3 grid min-w-11 place-items-center rounded-lg bg-white px-2.5 py-1.5 text-center leading-none shadow-lg"
        >
          <span className="font-display text-base font-bold text-black">{day}</span>
          <span className="mt-0.5 text-[0.65rem] text-[#6b6f8a]">{weekday}</span>
        </time>
      </div>

      <h3 className="mt-5 text-lg leading-snug font-medium text-fg transition-colors group-hover:text-orange">
        <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-muted">{post.excerpt}</p>

      <span
        aria-hidden
        className="mt-auto ml-auto grid size-11 place-items-center rounded-full bg-gradient-brand text-white shadow-[0_6px_12px_-8px_var(--azia-ember)] transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
      >
        <ArrowRight className="size-5" />
      </span>
    </article>
  );
}
