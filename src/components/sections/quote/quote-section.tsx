import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { QuoteForm } from "./quote-form";

const next = [
  "We read your request carefully and reply within one working day.",
  "We suggest a short call to understand your goals properly.",
  "You receive a clear, itemised proposal with no surprises.",
];

export function QuoteSection() {
  return (
    <Section className="overflow-hidden !pt-8">
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <Reveal className="lg:pt-4">
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            What happens <span className="text-gradient-brand">next</span>
          </h2>
          <ol className="mt-8 space-y-6">
            {next.map((t, i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-orange/60 font-display text-sm font-semibold text-orange">
                  {i + 1}
                </span>
                <p className="pt-1.5 leading-relaxed text-fg-muted">{t}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-10 space-y-3 text-sm text-fg-muted">
            {[
              "Free, no-obligation advice",
              "Your details stay private",
              "Replies from a real person",
              "Fixed, itemised proposals",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-5 place-items-center rounded-full bg-gradient-brand text-white">
                  <Check className="size-3" aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <div
          id="quote-form"
          className="scroll-mt-28 rounded-3xl border border-border-strong bg-bg-elevated/80 p-5 shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-8 md:p-10"
        >
          <QuoteForm />
        </div>
      </div>
    </Section>
  );
}
