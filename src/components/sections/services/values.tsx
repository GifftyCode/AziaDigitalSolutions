import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { hubValues } from "@/data/services-hub";

/** Six principles with the template's own icons on glass tiles. */
export function HubValues() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            How we <span className="text-gradient-brand">work with you</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-16 grid max-w-5xl gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {hubValues.map((v) => (
            <RevealItem key={v.title} className="text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/[0.07] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)] backdrop-blur">
                <Image src={v.icon} alt="" width={32} height={32} className="size-8" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-orange">{v.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-fg-muted">{v.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
