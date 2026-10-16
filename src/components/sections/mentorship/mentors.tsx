import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { mentors } from "@/data/mentorship";

export function Mentors() {
  return (
    <Section className="overflow-hidden">
      <SectionBackdrop tone="amber" flip opacity={0.14} />
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Meet your <span className="text-gradient-brand">mentors</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            Working professionals who still build, design and market every week.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mentors.map((m) => (
            <RevealItem key={m.name}>
              <Tilt max={7} className="h-full rounded-3xl">
                <article className="group h-full overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated/80">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={m.image}
                      alt={`${m.name}, ${m.role}`}
                      fill
                      sizes="(min-width: 1024px) 18rem, 90vw"
                      className="object-cover transition-transform duration-[1000ms] ease-out-expo group-hover:scale-110"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-bg-elevated via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-white">
                      {m.track}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold">{m.name}</h3>
                    <p className="text-sm font-medium text-orange">{m.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-fg-muted">{m.bio}</p>
                  </div>
                </article>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
