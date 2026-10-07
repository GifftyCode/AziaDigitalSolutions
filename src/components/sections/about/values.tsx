import Image from "next/image";
import { Tilt } from "@/components/motion/tilt";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { WaveBackdrop } from "@/components/ui/wave-backdrop";
import { coreValues } from "@/data/about";

export function CoreValues() {
  return (
    <Section className="overflow-hidden">
      <WaveBackdrop className="inset-y-0" />
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Our Core <span className="text-gradient-brand">Values</span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-[2] text-fg/90">
            These six ideas shape how we work, who we hire and how we treat every client. They are not posters
            on a wall. They are the questions we ask before we make any decision.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((v) => (
            <RevealItem key={v.title}>
              <Tilt max={7} className="rounded-[0.6rem]">
                <div className="flex h-24 items-center gap-5 overflow-hidden rounded-[0.6rem] border-l-[14px] border-orange bg-white pr-4 pl-5 text-black shadow-lg transition-transform duration-500 ease-out-expo hover:-translate-y-1">
                  <Image src={v.icon} alt="" width={76} height={76} className="size-[3.1rem] shrink-0" />
                  <span className="text-[0.95rem] font-medium">{v.title}</span>
                </div>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
