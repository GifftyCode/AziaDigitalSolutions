import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";

const cards = [
  {
    title: "Vision",
    numeral: "01",
    text: "To be the digital partner that African businesses choose first, and that the world respects for the quality of what we build.",
  },
  {
    title: "Mission",
    numeral: "02",
    text: "To turn ambitious ideas into reliable digital products, with honest advice, clear communication and support that lasts well beyond launch.",
  },
];

export function VisionMission() {
  return (
    <Section className="overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/[0.05] to-transparent"
      />
      <div className="container-page">
        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <RevealItem key={c.title}>
              <article className="relative h-full overflow-hidden rounded-xl border border-border bg-[#0b0b0f] p-8 md:p-10">
                <span
                  aria-hidden
                  className="text-gradient-ribbon pointer-events-none absolute -top-4 -right-2 font-display text-[9rem] leading-none font-bold opacity-80 select-none md:text-[11rem]"
                  style={{
                    backgroundImage: "linear-gradient(180deg,#f58a2e,#aa5843 45%,#2b2d63)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {c.numeral}
                </span>
                <h2 className="relative font-display text-lg font-bold tracking-wide uppercase">{c.title}</h2>
                <p className="relative mt-4 max-w-[18rem] text-sm leading-relaxed text-fg-muted md:max-w-xs">
                  {c.text}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
