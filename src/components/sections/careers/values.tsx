import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { perks, values } from "@/data/careers";

export function Values() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            What we <span className="text-gradient-brand">believe</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <RevealItem key={v.title}>
              <Tilt max={5} className="h-full rounded-3xl">
                <div className="h-full rounded-3xl border border-border-strong bg-bg-elevated/70 p-8">
                  <span className="font-display text-sm font-semibold text-orange">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-fg-muted">{v.text}</p>
                </div>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mx-auto mt-24 max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Looked <span className="text-gradient-brand">after</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-5xl gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((p) => (
            <RevealItem key={p.title} className="border-t border-white/10 pt-6">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
