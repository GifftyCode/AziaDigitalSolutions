import { Reveal } from "@/components/motion/reveal";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { Section } from "@/components/ui/container";

export function Subscribe() {
  return (
    <Section className="!pt-4">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-gradient-to-br from-[#1a1d4a] via-[#12142e] to-[#0b0c1a] px-8 py-14 text-center md:py-16">
            <div
              aria-hidden
              className="absolute -top-24 left-1/2 size-96 -translate-x-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_30%,transparent),transparent)]"
            />
            <h2 className="relative font-display text-3xl font-bold tracking-tight md:text-4xl">
              One useful email a month
            </h2>
            <p className="relative mx-auto mt-4 max-w-md text-white/70">
              New articles and guides, with nothing you do not need. Unsubscribe whenever you like.
            </p>
            <div className="relative mx-auto mt-8 flex max-w-md justify-center">
              <NewsletterForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
