import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";

const cards = [
  {
    title: "Vision",
    text: "To be the digital partner that African businesses choose first, and that the world respects for the quality of what we build.",
  },
  {
    title: "Mission",
    text: "To turn ambitious ideas into reliable digital products, with honest advice, clear communication and support that lasts well beyond launch.",
  },
];

/** Two calm panels with a brand-gradient edge. Typography does the work, with no artwork. */
export function VisionMission() {
  return (
    <Section>
      <div className="container-page">
        <RevealGroup className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <RevealItem key={c.title}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-border-strong bg-bg-elevated/70 p-8 md:p-12">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />
                <span
                  aria-hidden
                  className="absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_10%,transparent),transparent)]"
                />
                <h2 className="relative font-display text-2xl font-bold tracking-wide uppercase">
                  <span className="text-gradient-brand">{c.title}</span>
                </h2>
                <p className="relative mt-6 max-w-md text-lg leading-[1.8] text-fg/80">{c.text}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
