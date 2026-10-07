import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { homeFaqs } from "@/data/faqs";
import { FaqIllustration } from "./faq-illustration";

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <Section id="faq" className="overflow-hidden">
      <SectionBackdrop tone="metal" flip opacity={0.2} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 -left-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_10%,transparent),transparent)]" />
        <div className="absolute top-20 -right-40 size-[30rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_40%,transparent),transparent)]" />
      </div>

      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="flex flex-col">
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Do you have questions?</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-fg">
            Still not sure if we can really help you? Then simply{" "}
            <Link
              href="/contact#consultation"
              className="font-medium text-orange underline decoration-orange/40 underline-offset-4 transition-colors hover:decoration-orange"
            >
              book a free consultation
            </Link>{" "}
            with us or browse the answers here.
          </p>
          <FaqIllustration className="mt-10 w-full max-w-md self-start lg:mt-16" />
        </Reveal>

        <Reveal delay={0.1}>
          <FaqAccordion items={homeFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
