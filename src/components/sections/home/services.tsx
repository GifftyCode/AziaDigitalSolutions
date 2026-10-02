import { Briefcase, Code2, GraduationCap, Palette, Server, TrendingUp, type LucideIcon } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/container";
import { serviceGroups } from "@/data/services";
import { ServiceCard } from "./service-card";

const icons: Record<string, LucideIcon> = {
  "software-product-engineering": Code2,
  "design-creative": Palette,
  "digital-marketing-growth": TrendingUp,
  "infrastructure-hosting": Server,
  "consulting-enterprise": Briefcase,
  education: GraduationCap,
};

export function Services() {
  return (
    <Section id="services" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 -left-40 size-[34rem] rounded-full bg-navy/40 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-orange/10 blur-[150px]" />
      </div>

      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl">
                One partner for <span className="text-gradient-brand">every digital need.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="max-w-md">
            <p className="text-lg leading-relaxed text-fg-muted">
              From the first line of code to your hundredth customer, our six practice areas cover the whole
              journey, so you never have to coordinate a crowd of vendors.
            </p>
          </Reveal>
        </div>

        <RevealGroup gap={0.09} className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceGroups.map((group, i) => {
            const Icon = icons[group.slug] ?? Code2;
            return (
              <RevealItem key={group.slug} className="h-full">
                <ServiceCard
                  group={group}
                  index={i}
                  icon={<Icon className="size-6" aria-hidden strokeWidth={1.8} />}
                />
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="text-fg-muted">
            Not sure which one fits? Tell us the goal and we will point the way.
          </p>
          <Button href="/services" variant="outline" size="lg" arrow>
            See all 19 services
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
