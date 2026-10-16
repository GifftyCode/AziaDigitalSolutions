import { CalendarCheck, Compass, Rocket, Users, type LucideIcon } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { formatPoints } from "@/data/mentorship";

const icons: LucideIcon[] = [Users, Compass, Rocket, CalendarCheck];

export function Format() {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            How the programme <span className="text-gradient-brand">works</span>
          </h2>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {formatPoints.map((f, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={f.title}>
                <Tilt max={6} className="h-full rounded-3xl">
                  <div className="h-full rounded-3xl border border-border-strong bg-bg-elevated/70 p-7">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-white shadow-[0_14px_30px_-14px_var(--azia-ember)]">
                      <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                    </span>
                    <h3 className="mt-6 font-display text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{f.text}</p>
                  </div>
                </Tilt>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
