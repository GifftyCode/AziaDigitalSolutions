import Image from "next/image";
import { Tilt } from "@/components/motion/tilt";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { PersonSocials } from "@/components/ui/person-socials";
import { teamMembers, type TeamTone } from "@/data/team";

/** Frame shape from the template: a large curve top left, tighter curves elsewhere. */
const frame = "rounded-[40%_14%_15%_15%/29%_10%_11%_11%]";

/** Brand-ribbon gradients behind each cut-out portrait. */
const tones: Record<TeamTone, string> = {
  indigo: "from-[#463859] to-[#71464f]",
  ember: "from-[#aa5843] to-[#f58a2e]",
  navy: "from-[#2b2d63] to-[#463859]",
  plum: "from-[#71464f] to-[#e8452a]",
};

export function TeamOfExperts() {
  return (
    <Section>
      <div className="container-page">
        <div className="text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-orange uppercase">Introduce yourself to</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Our Team of Experts
          </h2>
        </div>
        <RevealGroup className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-4">
          {teamMembers.map((m) => (
            <RevealItem key={m.name} className="group text-center">
              <Tilt max={8} className="mx-auto w-full max-w-[12.5rem]">
                <div
                  className={`relative mx-auto aspect-[5/7] w-full max-w-[12.5rem] overflow-hidden bg-gradient-to-b ${tones[m.tone]} ${frame}`}
                >
                  <Image
                    src={m.image}
                    alt={`${m.name}, ${m.role}`}
                    fill
                    sizes="12.5rem"
                    className="origin-bottom object-cover object-bottom transition-transform duration-[900ms] ease-out-expo group-hover:scale-105"
                  />
                </div>
              </Tilt>
              <h3 className="mt-6 font-display text-xl font-semibold">{m.name}</h3>
              <p className="mt-2 text-sm font-semibold text-orange">{m.role}</p>
              <PersonSocials
                name={m.name}
                socials={m.socials}
                className="mt-3 justify-center"
                linkClassName="text-fg-muted hover:bg-white/10 hover:text-orange"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
