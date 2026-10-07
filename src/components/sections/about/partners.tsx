import { Tilt } from "@/components/motion/tilt";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { platforms } from "@/data/about";

export function PlatformsWeBuildOn() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Platforms We <span className="text-gradient-brand">Build On</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-fg/85">
            We choose proven, secure platforms and build on them with care. Awards, certifications and
            partnerships will join this wall as we earn them.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          {platforms.map((p) => (
            <RevealItem key={p.name}>
              <Tilt max={8} className="rounded-lg">
                <div className="flex h-20 items-center justify-center gap-3 rounded-lg bg-white px-4 shadow-lg md:h-24">
                  <svg viewBox="0 0 24 24" aria-hidden className="size-8" fill={p.color}>
                    <path d={p.path} />
                  </svg>
                  <span className="font-display text-lg font-bold text-[#14163a]">{p.name}</span>
                </div>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
