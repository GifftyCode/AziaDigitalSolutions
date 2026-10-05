import Image from "next/image";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { WaveBackdrop } from "@/components/ui/wave-backdrop";
import { cn } from "@/lib/utils";

const cards = [
  {
    title: "Vision",
    text: "To be the digital partner that African businesses choose first, and that the world respects for the quality of what we build.",
    art: "",
  },
  {
    title: "Mission",
    text: "To turn ambitious ideas into reliable digital products, with honest advice, clear communication and support that lasts well beyond launch.",
    art: "hue-rotate-[110deg]",
  },
];

/** Two dark panels over the template's wave background, each with the colourful numeral artwork. */
export function VisionMission() {
  return (
    <Section className="overflow-hidden">
      <WaveBackdrop variant="b" flip className="inset-y-0" />
      <div className="container-page">
        <RevealGroup className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {cards.map((c) => (
            <RevealItem key={c.title}>
              <article className="relative h-full min-h-[22rem] overflow-hidden bg-black/90 p-8 md:p-10">
                <h2 className="relative font-display text-xl font-bold tracking-wide uppercase">{c.title}</h2>
                <p className="relative mt-6 max-w-[15.5rem] text-base leading-[1.95] text-fg/70">{c.text}</p>
                <Image
                  src="/template/numerals.png"
                  alt=""
                  width={460}
                  height={610}
                  aria-hidden
                  sizes="14rem"
                  className={cn(
                    "pointer-events-none absolute top-1/2 -right-3 h-[105%] w-auto -translate-y-1/2 [mask-image:linear-gradient(to_right,transparent,#000_30%)] object-contain mix-blend-screen select-none",
                    c.art,
                  )}
                />
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
