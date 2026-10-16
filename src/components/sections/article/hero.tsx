import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { ParallaxZoom } from "@/components/motion/parallax";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import type { Author } from "@/data/articles";
import type { Post } from "@/data/posts";

export function ArticleHero({ post, author, minutes }: { post: Post; author: Author; minutes: number }) {
  const date = new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-10 md:pt-40">
      <SectionBackdrop tone="amber" opacity={0.16} />
      <div className="container-page max-w-5xl">
        <nav aria-label="Breadcrumb" className="flex hero-rise items-center gap-1.5 text-sm text-fg-muted">
          <Link href="/insights" className="inline-block py-1.5 transition-colors hover:text-fg">
            Insights
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span aria-current="page">{post.category}</span>
        </nav>
        <h1
          className="mt-6 max-w-4xl hero-rise font-display text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          {post.title}
        </h1>
        <p
          className="mt-6 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.16s" }}
        >
          {post.excerpt}
        </p>
        <div
          className="mt-8 flex hero-rise flex-wrap items-center gap-x-6 gap-y-3 text-sm"
          style={{ ["--d" as string]: "0.24s" }}
        >
          <span className="flex items-center gap-3">
            <span className="relative size-10 overflow-hidden rounded-full border border-border-strong">
              <Image src={author.image} alt="" fill sizes="2.5rem" className="object-cover" />
            </span>
            <span>
              <span className="block font-semibold">{author.name}</span>
              <span className="block text-xs text-fg-muted">{author.role}</span>
            </span>
          </span>
          <time dateTime={post.date} className="text-fg-muted">
            {date}
          </time>
          <span className="flex items-center gap-1.5 text-fg-muted">
            <Clock className="size-4 text-orange" aria-hidden />
            {minutes} min read
          </span>
        </div>
        <div
          className="relative mt-10 aspect-[16/8] hero-rise overflow-hidden rounded-[2rem] border border-border-strong"
          style={{ ["--d" as string]: "0.32s" }}
        >
          <ParallaxZoom className="absolute inset-0">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 64rem, 94vw"
              className="object-cover"
            />
          </ParallaxZoom>
        </div>
      </div>
    </section>
  );
}
