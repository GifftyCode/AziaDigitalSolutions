import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import type { ServiceContent } from "@/data/service-content";
import type { Service } from "@/data/services";
import { iconMap } from "./icons";

const tints = ["--azia-orange", "--azia-ember", "--azia-indigo", "--azia-rose"];

function Heading({ service }: { service: Service }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
        What you get with <span className="text-gradient-brand">{service.title}</span>
      </h2>
      <p className="mt-5 leading-relaxed text-fg/85">{service.summary}</p>
    </Reveal>
  );
}

/** Three capability layouts: glowing cards, an editorial numbered list, or a bento grid. */
export function Capabilities({
  service,
  content,
  variant,
}: {
  service: Service;
  content: ServiceContent;
  variant: 0 | 1 | 2;
}) {
  if (variant === 1) {
    return (
      <Section className="overflow-hidden">
        <div className="container-page">
          <Heading service={service} />
          <RevealGroup className="mx-auto mt-16 max-w-4xl">
            {content.capabilities.map((cap, i) => {
              const Icon = iconMap[cap.icon];
              return (
                <RevealItem key={cap.title}>
                  <div className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-5 border-t border-border-strong py-8 transition-all duration-500 ease-out-expo last:border-b hover:pl-4 md:grid-cols-[6rem_1fr_auto] md:gap-8">
                    <span className="text-gradient-brand font-display text-4xl font-bold tabular-nums md:text-6xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-orange md:text-2xl">
                        {cap.title}
                      </h3>
                      <p className="mt-2 max-w-xl leading-relaxed text-fg-muted">{cap.text}</p>
                    </div>
                    <span className="hidden size-14 place-items-center rounded-full border border-border-strong text-fg-muted transition-all duration-500 group-hover:rotate-12 group-hover:border-orange group-hover:text-orange sm:grid">
                      <Icon className="size-6" strokeWidth={1.4} aria-hidden />
                    </span>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Section>
    );
  }

  if (variant === 2) {
    return (
      <Section className="overflow-hidden">
        <div className="container-page">
          <Heading service={service} />
          <RevealGroup className="mx-auto mt-16 grid max-w-5xl gap-4 md:grid-cols-3 md:grid-rows-2">
            {content.capabilities.map((cap, i) => {
              const Icon = iconMap[cap.icon];
              const big = i === 0;
              return (
                <RevealItem key={cap.title} className={big ? "md:col-span-2 md:row-span-2" : ""}>
                  <Tilt max={4} className="h-full rounded-3xl">
                    <article
                      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border-strong p-7 md:p-9 ${big ? "min-h-[22rem] bg-gradient-to-br from-orange/20 via-bg-elevated to-bg-elevated" : "min-h-[10rem] bg-bg-elevated/70"}`}
                    >
                      <div
                        aria-hidden
                        className="absolute -top-16 -right-16 size-56 rounded-full"
                        style={{
                          background: `radial-gradient(closest-side, color-mix(in srgb, var(${tints[i % 4]}) 35%, transparent), transparent)`,
                        }}
                      />
                      <span
                        className={`relative grid place-items-center rounded-2xl bg-gradient-brand text-white shadow-[0_18px_40px_-18px_var(--azia-ember)] ${big ? "size-16" : "size-11"}`}
                      >
                        <Icon className={big ? "size-8" : "size-5"} strokeWidth={1.5} aria-hidden />
                      </span>
                      <div className="relative mt-8">
                        <h3
                          className={`font-display font-semibold ${big ? "text-2xl md:text-3xl" : "text-lg"}`}
                        >
                          {cap.title}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted md:text-base">
                          {cap.text}
                        </p>
                      </div>
                    </article>
                  </Tilt>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Section>
    );
  }

  return (
    <Section className="overflow-hidden">
      <div className="container-page">
        <Heading service={service} />
        <RevealGroup className="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-2">
          {content.capabilities.map((cap, i) => {
            const Icon = iconMap[cap.icon];
            return (
              <RevealItem key={cap.title}>
                <Tilt max={4} className="h-full rounded-2xl">
                  <article className="relative flex h-full min-h-[13rem] items-center overflow-hidden rounded-2xl border border-border bg-[#0b0b0f] p-7 pr-40">
                    <div className="relative">
                      <h3 className="font-display text-lg font-semibold">{cap.title}</h3>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-muted">{cap.text}</p>
                    </div>
                    <div
                      aria-hidden
                      className="absolute top-1/2 -right-16 size-52 -translate-y-1/2 rounded-full"
                      style={{
                        background: `radial-gradient(closest-side, color-mix(in srgb, var(${tints[i % 4]}) 55%, transparent), transparent)`,
                      }}
                    />
                    <span
                      aria-hidden
                      className="absolute top-1/2 right-6 grid size-20 -translate-y-1/2 place-items-center"
                    >
                      <Icon className="size-14 text-white" strokeWidth={1.2} />
                    </span>
                  </article>
                </Tilt>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}
