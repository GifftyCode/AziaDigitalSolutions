import { CountUp } from "@/components/motion/count-up";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ScrollWords } from "@/components/motion/scroll-words";
import { Section } from "@/components/ui/container";
import { outcomes } from "@/data/mentorship";

export function Intro() {
  return (
    <Section>
      <div className="container-page">
        <ScrollWords
          text="Courses teach theory. Careers are built on practice. Here you build real projects, get honest feedback every week and finish with work you are proud to show."
          className="mx-auto max-w-4xl text-center font-display text-2xl leading-[1.35] font-medium tracking-tight md:text-4xl"
        />
        <RevealGroup className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
          {outcomes.map((o) => (
            <RevealItem key={o.label} className="text-center">
              <CountUp
                value={o.value}
                className="text-gradient-brand font-display text-5xl font-bold tabular-nums"
              />
              <p className="mt-2 text-sm text-fg-muted">{o.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
