import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { QuestionMark } from "@/components/ui/question-mark";
import { mentorshipFaqs } from "@/data/mentorship";

export function MentorshipFaq() {
  return (
    <Section>
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Questions from learners</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg">
            Everything people ask before they apply.
          </p>
          <QuestionMark className="mt-8 max-w-xs" />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={mentorshipFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
