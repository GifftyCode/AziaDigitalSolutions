import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { QuestionMark } from "@/components/ui/question-mark";
import { processFaqs } from "@/data/process-detail";

export function ProcessFaq() {
  return (
    <Section>
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Questions about working together</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg">Timelines, payments and what we need from you.</p>
          <QuestionMark className="mt-8 max-w-xs" />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={processFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
