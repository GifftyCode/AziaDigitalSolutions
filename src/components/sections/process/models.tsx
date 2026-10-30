import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { engagementModels } from "@/data/process-detail";

export function Models() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Three ways to <span className="text-gradient-brand">work with us</span>
          </h2>
          <p className="mt-5 text-lg text-fg-muted">Pick the shape that fits your stage. You can change later.</p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-6xl gap-5 lg:grid-cols-3">
          {engagementModels.map((m) => (
            <RevealItem key={m.title}>
              <div className="h-full rounded-3xl border border-border-strong bg-bg-elevated/70 p-8 transition-colors duration-300 hover:border-orange/50">
                <h3 className="font-display text-xl font-semibold">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{m.text}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <Check className="size-4 shrink-0 text-orange" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/quote" size="lg" arrow>
            Get a quote
          </Button>
          <Button href="/contact" size="lg" variant="outline">
            Talk to us first
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
