import { Check } from "lucide-react";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";

const models = [
  {
    name: "Fixed project",
    note: "Best for a defined goal",
    points: ["Clear scope and timeline", "Itemised, fixed proposal", "Milestone-based delivery"],
    featured: false,
  },
  {
    name: "Ongoing partnership",
    note: "Best for continuous improvement",
    points: ["Monthly retainer", "Priority support and planning", "Flexible, changing scope"],
    featured: true,
  },
  {
    name: "Dedicated team",
    note: "Best for large or long programmes",
    points: [
      "Engineers and designers embedded with you",
      "Shared roadmap and reporting",
      "Scales up and down with demand",
    ],
    featured: false,
  },
];

export function Engagement() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Ways to <span className="text-gradient-brand">work with us</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            Every project is quoted to fit. Choose the model that suits you, and we will tailor it.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
          {models.map((m) => (
            <RevealItem key={m.name}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-8 ${m.featured ? "border-orange/60 bg-gradient-to-b from-orange/10 to-transparent shadow-[0_30px_80px_-40px_var(--azia-orange)]" : "border-border-strong bg-bg-elevated/60"}`}
              >
                <h3 className="font-display text-xl font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm text-orange">{m.note}</p>
                <ul className="mt-6 space-y-3">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-fg-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-sm font-semibold text-fg">Custom quote</p>
                <Button
                  href="/contact#quote"
                  variant={m.featured ? "primary" : "outline"}
                  size="sm"
                  className="mt-3 w-full"
                >
                  Request a quote
                </Button>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
