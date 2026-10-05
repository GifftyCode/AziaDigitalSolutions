import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { WaveBackdrop } from "@/components/ui/wave-backdrop";
import type { ServiceContent } from "@/data/service-content";

export function Audience({ content }: { content: ServiceContent }) {
  return (
    <Section className="overflow-hidden">
      <WaveBackdrop variant="a" flip className="inset-y-0" />
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Who this is <span className="text-gradient-brand">for</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {content.audience.map((a) => (
            <RevealItem key={a}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border-strong bg-bg-elevated/70 p-6">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-gradient-brand text-white">
                  <Check className="size-4" aria-hidden />
                </span>
                <p className="leading-relaxed">{a}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
