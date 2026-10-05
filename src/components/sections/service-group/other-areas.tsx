import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { serviceGroups } from "@/data/services";

export function OtherAreasAndCta({ currentSlug }: { currentSlug: string }) {
  const others = serviceGroups.filter((g) => g.slug !== currentSlug).slice(0, 3);
  return (
    <Section className="overflow-hidden">
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Explore other <span className="text-gradient-brand">practice areas</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {others.map((g) => (
            <RevealItem key={g.slug}>
              <Link
                href={`/services/${g.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border-strong bg-bg-elevated/60 p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-orange/50"
              >
                <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-orange">
                  {g.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{g.summary}</p>
                <ArrowUpRight
                  aria-hidden
                  className="mt-auto ml-auto size-5 text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-[#141414] px-8 py-14 text-center md:py-16">
            <div
              aria-hidden
              className="absolute -top-20 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_25%,transparent),transparent)]"
            />
            <h2 className="relative font-display text-3xl font-bold tracking-tight md:text-4xl">
              Not sure where to start?
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-fg-muted">
              Tell us your goal and we will point you to the right service, with no obligation.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact#consultation" size="lg" arrow>
                Book a consultation
              </Button>
              <Button href="/services" size="lg" variant="outline">
                All services
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
