import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { ParallaxZoom } from "@/components/motion/parallax";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { allServices } from "@/data/services";
import type { Project } from "@/data/projects";

export function CaseHero({ p }: { p: Project }) {
  const services = p.services.map((s) => allServices.find((x) => x.slug === s)).filter(Boolean);
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-12 md:pt-40">
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="flex hero-rise items-center gap-1.5 text-sm text-fg-muted">
          <Link href="/portfolio" className="inline-block py-1.5 transition-colors hover:text-fg">
            Portfolio
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span aria-current="page">{p.client}</span>
        </nav>
        <p
          className="mt-6 hero-rise text-sm font-semibold tracking-[0.2em] text-orange uppercase"
          style={{ ["--d" as string]: "0.05s" }}
        >
          {p.industry} · {p.year}
        </p>
        <h1
          className="mt-4 max-w-4xl hero-rise font-display text-[clamp(2.1rem,4.8vw,4rem)] leading-[1.06] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.1s" }}
        >
          <span className="text-gradient-brand">{p.title}</span>
        </h1>
        <p
          className="mt-6 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.2s" }}
        >
          {p.summary}
        </p>
        {p.live && (
          <div className="mt-8 hero-rise" style={{ ["--d" as string]: "0.24s" }}>
            <a
              href={p.live.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-brand px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_var(--azia-ember)] transition-transform hover:-translate-y-0.5"
            >
              {p.live.label}
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}
        <dl
          className="mt-10 grid max-w-3xl hero-rise grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3"
          style={{ ["--d" as string]: "0.28s" }}
        >
          <div>
            <dt className="text-xs tracking-[0.15em] text-fg-subtle uppercase">Client</dt>
            <dd className="mt-1 font-medium">{p.client}</dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.15em] text-fg-subtle uppercase">Year</dt>
            <dd className="mt-1 font-medium">{p.year}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-xs tracking-[0.15em] text-fg-subtle uppercase">Services</dt>
            <dd className="mt-1 flex flex-wrap gap-x-3 font-medium">
              {services.map((s) => (
                <Link
                  key={s!.slug}
                  href={`/services/${s!.slug}`}
                  className="py-0.5 transition-colors hover:text-orange"
                >
                  {s!.title}
                </Link>
              ))}
            </dd>
          </div>
        </dl>
        <div
          className="relative mt-12 aspect-[16/10] hero-rise overflow-hidden rounded-[2rem] border border-border-strong"
          style={{ ["--d" as string]: "0.38s" }}
        >
          <ParallaxZoom className="absolute inset-0">
            <Image
              quality={85}
              src={p.image.src}
              alt={p.image.alt}
              fill
              priority
              sizes="(min-width: 1440px) 1360px, 94vw"
              className="object-cover object-top"
            />
          </ParallaxZoom>
        </div>
      </div>
    </section>
  );
}
