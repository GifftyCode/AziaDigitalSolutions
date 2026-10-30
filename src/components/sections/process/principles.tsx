import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { principles } from "@/data/process-detail";

export function Principles() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            How we keep projects <span className="text-gradient-brand">calm</span>
          </h2>
          <p className="mt-5 text-lg text-fg-muted">Four habits that stop surprises before they happen.</p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2">
          {principles.map((p, i) => (
            <RevealItem key={p.title}>
              <Tilt max={5} className="h-full rounded-3xl">
                <div className="h-full rounded-3xl border border-border-strong bg-bg-elevated/70 p-8">
                  <span className="font-display text-sm font-semibold text-orange">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-fg-muted">{p.text}</p>
                </div>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
