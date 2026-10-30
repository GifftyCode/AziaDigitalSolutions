import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { QuestionMark } from "@/components/ui/question-mark";
import { careersFaqs } from "@/data/careers";

export function CareersFaq() {
  return (
    <Section>
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Questions about joining us</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg">Location, hiring and what to expect.</p>
          <QuestionMark className="mt-8 max-w-xs" />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={careersFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
