import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { WaveBackdrop } from "@/components/ui/wave-backdrop";
import { ServiceFinder } from "./finder";

export function FinderSection() {
  return (
    <Section className="overflow-hidden">
      <WaveBackdrop variant="a" className="inset-y-0" />
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Not sure what <span className="text-gradient-brand">you need?</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            Tell us what you are trying to achieve. We will suggest where to start, and you can always talk it
            through with us.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <ServiceFinder />
        </Reveal>
      </div>
    </Section>
  );
}
