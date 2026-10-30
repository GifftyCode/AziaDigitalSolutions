import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { hiringSteps } from "@/data/careers";

export function Hiring() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            How hiring <span className="text-gradient-brand">works</span>
          </h2>
          <p className="mt-5 text-lg text-fg-muted">Four steps, no surprises, and an answer at every stage.</p>
        </Reveal>
        <RevealGroup className="relative mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute top-[1.1rem] right-[12%] left-[12%] hidden h-px bg-white/15 md:block" />
          {hiringSteps.map((s, i) => (
            <RevealItem key={s.title} className="relative md:text-center">
              <span className="relative grid size-9 place-items-center rounded-full border-2 border-orange bg-bg text-sm font-semibold text-orange md:mx-auto">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
