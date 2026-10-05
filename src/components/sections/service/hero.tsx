import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { socials } from "@/components/layout/socials";
import { Button } from "@/components/ui/button";
import { SilkBackground } from "@/components/ui/silk-background";
import type { ServiceContent } from "@/data/service-content";
import type { Service } from "@/data/services";
import { iconMap } from "./icons";

/** Service hero: headline, promise, two calls to action and an orbiting icon emblem for the service. */
export function ServiceHero({
  service,
  content,
  groupTitle,
  groupSlug,
}: {
  service: Service;
  content: ServiceContent;
  groupTitle: string;
  groupSlug: string;
}) {
  const Icon = iconMap[content.icon];
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <SilkBackground className="-z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_16%,transparent),transparent)]"
      />

      <div className="absolute top-1/2 left-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 2xl:flex">
        <span className="text-xs tracking-[0.3em] text-fg-subtle [writing-mode:vertical-rl]">Follow us</span>
        <span aria-hidden className="h-12 w-px bg-border-strong" />
        <ul className="flex flex-col gap-4">
          {socials.map(({ label, href, Icon: I }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="block text-fg transition-colors hover:text-orange"
              >
                <I className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex hero-rise flex-wrap items-center gap-1.5 text-sm text-fg-muted"
          >
            <Link href="/services" className="transition-colors hover:text-fg">
              Services
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <Link href={`/services#${groupSlug}`} className="transition-colors hover:text-fg">
              {groupTitle}
            </Link>
          </nav>
          <p
            className="mt-6 hero-rise text-sm font-semibold tracking-[0.2em] text-orange uppercase"
            style={{ ["--d" as string]: "0.05s" }}
          >
            {service.title}
          </p>
          <h1
            className="mt-4 hero-rise font-display text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.06] font-semibold tracking-tight text-balance"
            style={{ ["--d" as string]: "0.1s" }}
          >
            {content.headline[0]} <span className="text-gradient-brand">{content.headline[1]}</span>
          </h1>
          <p
            className="mt-6 max-w-xl hero-rise text-lg leading-relaxed text-fg-muted"
            style={{ ["--d" as string]: "0.2s" }}
          >
            {content.promise}
          </p>
          <div className="mt-10 flex hero-rise flex-wrap gap-4" style={{ ["--d" as string]: "0.3s" }}>
            <Button href="/contact#quote" size="lg" arrow>
              Free consultation
            </Button>
            <Button href="/portfolio" size="lg" variant="outline">
              See our work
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
                stroke="url(#sv-ring)"
                strokeWidth="0.25"
                strokeDasharray="0.8 2"
              />
              <circle cx="50" cy="2" r="1.2" fill="#f58a2e" />
            </g>
            <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
              <circle cx="50" cy="50" r="39" fill="none" stroke="url(#sv-ring)" strokeWidth="0.25" />
              <circle cx="11" cy="50" r="1" fill="#a8b0ff" />
            </g>
            <defs>
              <linearGradient id="sv-ring" x1="0" y1="0" x2="1" y2="1">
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
