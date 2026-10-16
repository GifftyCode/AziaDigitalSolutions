import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";

export function PortfolioCta() {
  return (
    <Section className="!pt-0">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-[#141414] px-8 py-14 text-center md:py-16">
            <div
              aria-hidden
              className="absolute -top-20 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_25%,transparent),transparent)]"
            />
            <h2 className="relative font-display text-3xl font-bold tracking-tight md:text-4xl">
              Want results like these?
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-fg-muted">
              Tell us about your project and we will show you how we would approach it.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/quote" size="lg" arrow>
                Request a quote
              </Button>
              <Button href="/quote#consultation" size="lg" variant="outline">
                Book a consultation
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
