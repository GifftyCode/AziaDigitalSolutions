import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { ServiceFinder } from "./finder";

export function FinderSection() {
  return (
    <Section className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_7%,transparent),transparent)]" />
      </div>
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
