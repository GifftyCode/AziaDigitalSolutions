import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { QuestionMark } from "@/components/ui/question-mark";

export const contactFaqs = [
  {
    question: "How quickly will you reply?",
    answer:
      "We reply to every enquiry within one working day. Urgent matters are quicker on WhatsApp during business hours.",
  },
  {
    question: "Is the consultation really free?",
    answer:
      "Yes. The 30-minute call is free and carries no obligation. We use it to understand your goals and tell you honestly whether and how we can help.",
  },
  {
    question: "What should I prepare before we talk?",
    answer:
      "Nothing formal. A few sentences on your goal and any examples you like are plenty. If you have a brief, you can attach it to the quote form.",
  },
  {
    question: "Do you work with clients in other countries?",
    answer:
      "Yes. Pick your own time zone in the booking form and we will show every time in your local clock.",
  },
  {
    question: "How is my information used?",
    answer:
      "Only to respond to your request. We do not sell your data, and you can ask us to delete it at any time, in line with the Nigeria Data Protection Act.",
  },
];

export function ContactFaq() {
  return (
    <Section>
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Before you reach out</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg">
            A few things people often ask us first.
          </p>
          <QuestionMark className="mt-8 max-w-xs" />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={contactFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
