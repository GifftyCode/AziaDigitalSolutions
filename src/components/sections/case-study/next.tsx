import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { projects, type Project } from "@/data/projects";

export function NextAndCta({ p }: { p: Project }) {
  const i = projects.findIndex((x) => x.slug === p.slug);
  const nxt = projects[(i + 1) % projects.length];
  return (
    <Section className="!pt-4">
      <div className="container-page">
        <Reveal>
          <Link
            href={`/portfolio/${nxt.slug}`}
            className="group relative block overflow-hidden rounded-[2rem] border border-border-strong"
          >
            <div className="relative aspect-[16/6] min-h-48">
              <Image
                src={nxt.image.src}
                alt=""
                fill
                sizes="(min-width: 1440px) 1360px, 94vw"
                className="object-cover object-top transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent"
              />
              <div className="absolute inset-0 flex items-center justify-between gap-6 p-8 md:p-12">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">Next project</p>
                  <p className="mt-3 max-w-xl font-display text-2xl font-semibold md:text-4xl">{nxt.title}</p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="size-10 shrink-0 text-orange transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </div>
          </Link>
        </Reveal>
        <Reveal className="mt-16 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Have something similar in mind?
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/quote" size="lg" arrow>
              Request a quote
            </Button>
            <Button href="/portfolio" size="lg" variant="outline">
              All projects
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
