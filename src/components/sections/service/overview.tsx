import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import type { ServiceContent } from "@/data/service-content";
import type { Service } from "@/data/services";

export function ServiceOverview({ service, content }: { service: Service; content: ServiceContent }) {
  return (
    <Section className="overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            Why choose Azia for
            <span className="mt-1 block text-gradient-brand">{service.title}</span>
          </h2>
          <div className="mt-6 max-w-lg space-y-4 leading-relaxed text-fg/90">
            {content.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal variant="scale" delay={0.1} className="relative mx-auto w-full max-w-xl">
          <svg aria-hidden viewBox="0 0 120 120" className="absolute -bottom-10 -left-8 size-28 text-orange">
            {[14, 26, 38, 50].map((r) => (
              <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" />
            ))}
          </svg>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src="/placeholders/about/team.jpg"
              alt="The Azia team smiling together"
              fill
              sizes="(min-width: 1024px) 36rem, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
