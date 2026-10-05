import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import type { ServiceContent } from "@/data/service-content";
import type { Service } from "@/data/services";
import { iconMap } from "./icons";

/** "Our Services" cards from the template: dark panel, text left, glowing orb with an icon on the right. */
export function Capabilities({ service, content }: { service: Service; content: ServiceContent }) {
  return (
    <Section className="overflow-hidden">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            What you get with <span className="text-gradient-brand">{service.title}</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">{service.summary}</p>
        </Reveal>
        <RevealGroup className="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-2">
          {content.capabilities.map((cap, i) => {
            const Icon = iconMap[cap.icon];
            const tint = ["--azia-orange", "--azia-ember", "--azia-indigo", "--azia-rose"][i % 4];
            return (
              <RevealItem key={cap.title}>
                <article className="relative flex h-full min-h-[13rem] items-center overflow-hidden rounded-2xl border border-border bg-[#0b0b0f] p-7 pr-40 transition-transform duration-500 ease-out-expo hover:-translate-y-1">
                  <div className="relative">
                    <h3 className="font-display text-lg font-semibold">{cap.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-muted">{cap.text}</p>
                  </div>
                  <div
                    aria-hidden
                    className="absolute top-1/2 -right-16 size-52 -translate-y-1/2 rounded-full"
                    style={{
                      background: `radial-gradient(closest-side, color-mix(in srgb, var(${tint}) 55%, transparent), transparent)`,
                    }}
                  />
                  <span
                    aria-hidden
                    className="absolute top-1/2 right-6 grid size-20 -translate-y-1/2 place-items-center"
                  >
                    <Icon className="size-14 text-white" strokeWidth={1.2} />
                  </span>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
