import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { serviceGroups } from "@/data/services";
import { groupImages } from "@/data/services-hub";
import { cn } from "@/lib/utils";

export function PracticeAreas() {
  return (
    <Section id="practice-areas" className="overflow-hidden">
      <div className="container-page space-y-24 md:space-y-36">
        {serviceGroups.map((g, i) => {
          const img = groupImages[g.slug];
          const flip = i % 2 === 1;
          return (
            <article key={g.slug} id={g.slug} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
              <Reveal variant="scale" className={cn("relative", flip && "lg:order-2")}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-strong">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 40rem, 92vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-6 text-gradient-brand font-display text-7xl font-bold md:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span
                  aria-hidden
                  className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_12%,transparent),transparent)]"
                />
              </Reveal>

              <Reveal delay={0.1} className={cn(flip && "lg:order-1")}>
                <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
                  {g.title}
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-fg-muted">{g.summary}</p>
                <ul className="mt-8 max-w-lg">
                  {g.services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="group/link flex items-start justify-between gap-4 border-t border-border py-4 transition-colors last:border-b hover:border-orange/50"
                      >
                        <span>
                          <span className="block font-medium text-fg transition-colors group-hover/link:text-orange">
                            {s.title}
                          </span>
                          <span className="mt-1 block text-sm text-fg-muted">{s.summary}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="mt-1 size-5 shrink-0 text-fg-subtle transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-orange"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${g.slug}`}
                  className="group/cta mt-8 inline-flex items-center gap-2 font-semibold text-orange"
                >
                  Explore {g.shortTitle}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  />
                </Link>
              </Reveal>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
