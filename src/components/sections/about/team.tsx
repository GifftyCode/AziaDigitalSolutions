import Image from "next/image";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { teamMembers } from "@/data/about";

export function TeamOfExperts() {
  return (
    <Section>
      <div className="container-page">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-orange uppercase">
            Introduce yourself to
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">Our Team of Experts</h2>
        </div>
        <RevealGroup className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {teamMembers.map((m) => (
            <RevealItem key={m.name} className="group text-center">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[11rem] overflow-hidden rounded-[2.25rem_2.25rem_1.5rem_1.5rem]">
                <Image
                  src={m.image}
                  alt={`${m.name}, ${m.role}`}
                  fill
                  sizes="11rem"
                  className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-110"
                />
              </div>
              <h3 className="mt-5 font-display text-base font-semibold">{m.name}</h3>
              <p className="mt-1 text-xs font-medium text-orange">{m.role}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
