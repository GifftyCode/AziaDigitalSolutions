import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { serviceGroups } from "@/data/services";
import { ServicesOrbit } from "./services-orbit";

export function Services() {
  return (
    <Section id="services" className="overflow-hidden">
      <SectionBackdrop tone="metal" opacity={0.22} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 -left-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_40%,transparent),transparent)]" />
        <div className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_10%,transparent),transparent)]" />
      </div>

      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
                One partner for <span className="text-gradient-brand">every digital need.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="max-w-md">
            <p className="text-lg leading-relaxed text-fg-muted">
              From the first line of code to your hundredth customer, our six practice areas cover the whole
              journey, so you never have to coordinate a crowd of vendors.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <ServicesOrbit groups={serviceGroups} />
        </Reveal>

        <Reveal className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="text-fg-muted">
            Not sure which one fits? Tell us the goal and we will point the way.
          </p>
          <Button href="/services" variant="outline" size="lg" arrow>
            See all 19 services
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
