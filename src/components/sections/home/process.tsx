import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProcessTimeline } from "./process-timeline";

export function Process() {
  return (
    <Section id="process" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-40 -right-48 size-[36rem] rounded-full bg-orange/10 blur-[160px]" />
        <div className="absolute bottom-40 -left-48 size-[36rem] rounded-full bg-navy/50 blur-[160px]" />
      </div>

      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow>How we work</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
              From first idea to <span className="text-gradient-brand">lasting growth.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              A clear, proven way of working, so you always know what is happening, what comes next and what
              you will have in your hands at every stage.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 md:mt-28">
          <ProcessTimeline />
        </div>

        <Reveal className="mt-16 flex flex-col items-center gap-5 text-center">
          <p className="text-fg-muted">Have a project in mind? The first step is a conversation.</p>
          <Button href="/contact#consultation" size="lg" arrow>
            Book a free consultation
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
