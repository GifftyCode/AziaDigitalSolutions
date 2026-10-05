import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { allServices } from "@/data/services";
import type { ServiceContent } from "@/data/service-content";

export function RelatedAndCta({ content }: { content: ServiceContent }) {
  const related = content.related.map((s) => allServices.find((x) => x.slug === s)!).filter(Boolean);
  return (
    <Section className="overflow-hidden">
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Works well <span className="text-gradient-brand">with</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {related.map((s) => (
            <RevealItem key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border-strong bg-bg-elevated/60 p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-orange/50"
              >
                <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-orange">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{s.summary}</p>
                <ArrowUpRight
                  aria-hidden
                  className="mt-auto ml-auto size-5 pt-0 text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
              Ready to talk it through?
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-fg-muted">
              Tell us what you have in mind. We will reply within one working day with honest next steps.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact#quote" size="lg" arrow>
                Request a quote
              </Button>
              <Button href="/contact#consultation" size="lg" variant="outline">
                Book a consultation
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
