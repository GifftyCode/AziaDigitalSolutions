import Image from "next/image";
import { CountUp } from "@/components/motion/count-up";
import { Parallax } from "@/components/motion/parallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import type { Project } from "@/data/projects";

export function Story({ p }: { p: Project }) {
  return (
    <>
      <Section className="overflow-hidden">
        <SectionBackdrop tone="amber" opacity={0.14} />
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">The challenge</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
              What needed solving
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-fg/90">{p.challenge}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">Our approach</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
              How we solved it
            </h2>
            <ol className="mt-6 space-y-5">
              {p.solution.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-orange/60 text-sm font-semibold text-orange">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed text-fg-muted">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section className="!py-12">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {p.gallery.map((g, i) => (
            <Parallax key={g.src} speed={i ? -20 : 20}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-strong">
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 40rem, 92vw"
                  className="object-cover"
                />
              </div>
            </Parallax>
          ))}
        </div>
      </Section>

      <Section className="overflow-hidden">
        <div className="container-page">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              The <span className="text-gradient-brand">results</span>
            </h2>
            <p className="mt-3 text-xs text-fg-subtle">Illustrative figures for a sample project.</p>
          </Reveal>
          <RevealGroup className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
            {p.results.map((r) => (
              <RevealItem key={r.label}>
                <div className="rounded-3xl border border-border-strong bg-bg-elevated/70 p-8 text-center">
                  <CountUp
                    value={r.value}
                    className="text-gradient-brand font-display text-5xl font-bold tabular-nums"
                  />
                  <p className="mt-3 text-sm text-fg-muted">{r.label}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mx-auto mt-14 max-w-3xl text-center">
            <blockquote className="font-display text-2xl leading-snug font-medium tracking-tight md:text-3xl">
              &ldquo;{p.quote.text}&rdquo;
            </blockquote>
            <p className="mt-6 font-semibold">{p.quote.name}</p>
            <p className="text-sm text-fg-muted">{p.quote.role}</p>
          </Reveal>
          <Reveal className="mt-14 flex flex-wrap justify-center gap-2" delay={0.1}>
            {p.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border-strong px-4 py-2 text-sm text-fg-muted"
              >
                {t}
              </span>
            ))}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
