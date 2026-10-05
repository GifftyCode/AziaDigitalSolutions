import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { getServiceContent } from "@/data/service-content";
import type { ServiceGroup } from "@/data/services";
import { iconMap } from "../service/icons";

/** One card per service: template card style, linking through to the service page. */
export function ServicesInArea({ group }: { group: ServiceGroup }) {
  return (
    <Section id="services-in-area" className="overflow-hidden">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Our services in <span className="text-gradient-brand">{group.shortTitle}</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">{group.summary}</p>
        </Reveal>
        <RevealGroup className="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-2">
          {group.services.map((s, i) => {
            const Icon = iconMap[getServiceContent(s.slug)?.icon ?? "code"];
            const tint = ["--azia-orange", "--azia-ember", "--azia-indigo", "--azia-rose"][i % 4];
            return (
              <RevealItem key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full min-h-[13rem] items-center overflow-hidden rounded-2xl border border-border bg-[#0b0b0f] p-7 pr-40 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-orange/50"
                >
                  <div className="relative">
                    <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-orange">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-muted">{s.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
                      Learn more{" "}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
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
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
