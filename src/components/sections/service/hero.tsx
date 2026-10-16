import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { socials } from "@/components/layout/socials";
import { ParallaxZoom } from "@/components/motion/parallax";
import { Button } from "@/components/ui/button";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SilkBackground } from "@/components/ui/silk-background";
import type { ServiceContent } from "@/data/service-content";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";
import { iconMap } from "./icons";

type Props = {
  service: Service;
  content: ServiceContent;
  groupTitle: string;
  groupSlug: string;
  variant: 0 | 1 | 2;
  image: { src: string; alt: string };
};

function Rings({ id }: { id: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
      <g className="origin-center animate-orbit">
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="0.25"
          strokeDasharray="0.8 2"
        />
        <circle cx="50" cy="2" r="1.2" fill="#f58a2e" />
      </g>
      <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
        <circle cx="50" cy="50" r="39" fill="none" stroke={`url(#${id})`} strokeWidth="0.25" />
        <circle cx="11" cy="50" r="1" fill="#a8b0ff" />
      </g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f58a2e" stopOpacity="0.9" />
          <stop offset="1" stopColor="#463859" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Copy({
  service,
  content,
  groupTitle,
  groupSlug,
  center,
}: Omit<Props, "variant" | "image"> & { center?: boolean }) {
  return (
    <div className={cn(center && "mx-auto max-w-3xl text-center")}>
      <nav
        aria-label="Breadcrumb"
        className={cn(
          "flex hero-rise flex-wrap items-center gap-1.5 text-sm text-fg-muted",
          center && "justify-center",
        )}
      >
        <Link href="/services" className="inline-block py-1.5 transition-colors hover:text-fg">
          Services
        </Link>
        <ChevronRight className="size-3.5" aria-hidden />
        <Link href={`/services/${groupSlug}`} className="inline-block py-1.5 transition-colors hover:text-fg">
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
        className={cn(
          "mt-6 hero-rise text-lg leading-relaxed text-fg-muted",
          center ? "mx-auto max-w-2xl" : "max-w-xl",
        )}
        style={{ ["--d" as string]: "0.2s" }}
      >
        {content.promise}
      </p>
      <div
        className={cn("mt-10 flex hero-rise flex-wrap gap-4", center && "justify-center")}
        style={{ ["--d" as string]: "0.3s" }}
      >
        <Button href="/quote" size="lg" arrow>
          Free consultation
        </Button>
        <Button href="/portfolio" size="lg" variant="outline">
          See our work
        </Button>
      </div>
    </div>
  );
}

/** Three hero layouts, assigned across the 19 services so neighbouring pages feel different. */
export function ServiceHero(props: Props) {
  const { content, variant, image, service } = props;
  const Icon = iconMap[content.icon];
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <SilkBackground className="-z-10" />
      <SectionBackdrop tone={variant === 1 ? "amber" : "metal"} flip={variant === 2} opacity={0.2} />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_16%,transparent),transparent)]"
      />

      {variant !== 2 && (
        <div className="absolute top-1/2 left-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 2xl:flex">
          <span className="text-xs tracking-[0.3em] text-fg-subtle [writing-mode:vertical-rl]">
            Follow us
          </span>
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
      )}

      {variant === 0 && (
        <div className="container-page grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <Copy {...props} />
          <div aria-hidden className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-[12%] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_40%,transparent),transparent)]" />
            <Rings id="sv-ring-0" />
            <div className="absolute inset-0 grid animate-float place-items-center">
              <span className="grid size-[44%] place-items-center rounded-[28%] bg-gradient-brand shadow-[0_30px_80px_-20px_var(--azia-ember)]">
                <Icon className="size-1/2 text-white" strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </div>
      )}

      {variant === 1 && (
        <div className="container-page grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <Copy {...props} />
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute -inset-10">
              <Rings id="sv-ring-1" />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-border-strong shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent"
              />
            </div>
            <div className="absolute top-[18%] -left-6 flex animate-float items-center gap-3 rounded-2xl border border-white/15 bg-bg-elevated/85 p-3 pr-5 shadow-2xl backdrop-blur-xl sm:-left-12">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-brand text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="text-sm font-semibold">{service.title}</span>
            </div>
            <div className="absolute -right-4 bottom-[12%] animate-float rounded-2xl border border-white/15 bg-bg-elevated/85 px-5 py-3 text-sm shadow-2xl backdrop-blur-xl [animation-delay:1.5s] sm:-right-10">
              <span className="block font-semibold">Free consultation</span>
              <span className="block text-xs text-fg-muted">Reply within one working day</span>
            </div>
          </div>
        </div>
      )}

      {variant === 2 && (
        <div className="container-page">
          <Copy {...props} center />
          <div className="relative mx-auto mt-14 max-w-5xl">
            <div
              className="relative aspect-[16/8] hero-rise overflow-hidden rounded-[2rem] border border-border-strong"
              style={{ ["--d" as string]: "0.4s" }}
            >
              <ParallaxZoom className="absolute inset-0">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 64rem, 94vw"
                  className="object-cover"
                />
              </ParallaxZoom>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/10 to-transparent"
              />
            </div>
            <span className="absolute -top-9 left-1/2 grid size-[4.5rem] -translate-x-1/2 animate-float place-items-center rounded-3xl bg-gradient-brand shadow-[0_24px_60px_-18px_var(--azia-ember)]">
              <Icon className="size-8 text-white" strokeWidth={1.5} aria-hidden />
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
