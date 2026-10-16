import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { stories } from "@/data/mentorship";

export function Stories() {
  return (
    <Section className="overflow-hidden">
      <SectionBackdrop tone="metal" flip opacity={0.16} />
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Learner <span className="text-gradient-brand">stories</span>
          </h2>
          <p className="mt-3 text-xs text-fg-subtle">
            Sample stories shown while the first cohorts are underway.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <RevealItem key={s.name}>
              <Tilt max={5} className="h-full rounded-3xl">
                <figure className="flex h-full flex-col rounded-3xl border border-border-strong bg-bg-elevated/80 p-8">
                  <span aria-hidden className="text-gradient-brand font-display text-6xl leading-none">
                    &ldquo;
                  </span>
                  <blockquote className="-mt-2 flex-1 text-lg leading-relaxed">{s.quote}</blockquote>
                  <figcaption className="mt-8 border-t border-border pt-5">
                    <span className="block font-semibold">{s.name}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-2 text-sm text-fg-muted">
                      {s.from}
                      <ArrowRight className="size-3.5 text-orange" aria-hidden />
                      {s.to}
                    </span>
                    <span className="mt-3 inline-block rounded-full bg-white/[0.06] px-3 py-1 text-xs text-fg-muted">
                      {s.track}
                    </span>
                  </figcaption>
                </figure>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
