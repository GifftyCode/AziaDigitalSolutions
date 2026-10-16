import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SilkBackground } from "@/components/ui/silk-background";
import type { IconKey } from "@/data/service-content";
import type { ServiceGroup } from "@/data/services";
import { iconMap } from "../service/icons";

export function GroupHero({
  group,
  icon,
  headline,
  intro,
}: {
  group: ServiceGroup;
  icon: IconKey;
  headline: [string, string];
  intro: string[];
}) {
  const Icon = iconMap[icon];
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24">
      <SilkBackground className="-z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_14%,transparent),transparent)]"
      />
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <nav aria-label="Breadcrumb" className="flex hero-rise items-center gap-1.5 text-sm text-fg-muted">
            <Link href="/services" className="inline-block py-1.5 transition-colors hover:text-fg">
              Services
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page">{group.title}</span>
          </nav>
          <p
            className="mt-6 hero-rise text-sm font-semibold tracking-[0.2em] text-orange uppercase"
            style={{ ["--d" as string]: "0.05s" }}
          >
            {group.services.length} {group.services.length === 1 ? "service" : "services"}
          </p>
          <h1
            className="mt-4 hero-rise font-display text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.06] font-semibold tracking-tight text-balance"
            style={{ ["--d" as string]: "0.1s" }}
          >
            {headline[0]} <span className="text-gradient-brand">{headline[1]}</span>
          </h1>
          <div
            className="mt-6 max-w-xl hero-rise space-y-3 text-lg leading-relaxed text-fg-muted"
            style={{ ["--d" as string]: "0.2s" }}
          >
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex hero-rise flex-wrap gap-4" style={{ ["--d" as string]: "0.3s" }}>
            <Button href="/quote" size="lg" arrow>
              Free consultation
            </Button>
            <Button href="#services-in-area" size="lg" variant="outline">
              See the services
            </Button>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-[12%] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_40%,transparent),transparent)]" />
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
            <g className="origin-center animate-orbit">
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="url(#gp-ring)"
                strokeWidth="0.25"
                strokeDasharray="0.8 2"
              />
              <circle cx="50" cy="2" r="1.2" fill="#f58a2e" />
            </g>
            <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
              <circle cx="50" cy="50" r="39" fill="none" stroke="url(#gp-ring)" strokeWidth="0.25" />
              <circle cx="11" cy="50" r="1" fill="#a8b0ff" />
            </g>
            <defs>
              <linearGradient id="gp-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f58a2e" stopOpacity="0.9" />
                <stop offset="1" stopColor="#463859" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid animate-float place-items-center">
            <span className="grid size-[44%] place-items-center rounded-[28%] bg-gradient-brand shadow-[0_30px_80px_-20px_var(--azia-ember)]">
              <Icon className="size-1/2 text-white" strokeWidth={1.5} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
