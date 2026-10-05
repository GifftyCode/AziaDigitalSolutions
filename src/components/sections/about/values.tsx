import { BookOpen, Cpu, Gem, Globe2, MessageSquareText, Users, type LucideIcon } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { coreValues } from "@/data/about";

const icons: Record<(typeof coreValues)[number]["icon"], LucideIcon> = {
  book: BookOpen,
  gem: Gem,
  users: Users,
  cpu: Cpu,
  globe: Globe2,
  message: MessageSquareText,
};

export function CoreValues() {
  return (
    <Section className="overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.05] to-transparent"
      />
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Our Core <span className="text-gradient-brand">Values</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-fg/85">
            These six ideas shape how we work, who we hire and how we treat every client. They are not posters
            on a wall. They are the questions we ask before we make any decision.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((v) => {
            const Icon = icons[v.icon];
            return (
              <RevealItem key={v.title}>
                <div className="flex h-full items-center gap-4 overflow-hidden rounded-md border-l-[5px] border-orange bg-white py-4 pr-4 pl-4 text-[#14163a] shadow-lg transition-transform duration-500 ease-out-expo hover:-translate-y-1">
                  <Icon className="size-8 shrink-0 text-[#2b2d63]" strokeWidth={1.4} aria-hidden />
                  <span className="text-sm font-semibold">{v.title}</span>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
