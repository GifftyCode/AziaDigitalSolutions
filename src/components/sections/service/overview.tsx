import Image from "next/image";
import { Check } from "lucide-react";
import { Parallax, ParallaxZoom } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import type { ServiceContent } from "@/data/service-content";
import type { Service } from "@/data/services";

type Props = {
  service: Service;
  content: ServiceContent;
  variant: 0 | 1 | 2;
  image: { src: string; alt: string };
};

function Heading({ service }: { service: Service }) {
  return (
    <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
      Why choose Azia for
      <span className="mt-1 block text-gradient-brand">{service.title}</span>
    </h2>
  );
}

/** Three overview layouts: photo right with rings, tilted photo left with a floating card, or a full-width band. */
export function ServiceOverview({ service, content, variant, image }: Props) {
  const copy = (
    <div className="mt-6 max-w-lg space-y-4 leading-relaxed text-fg/90">
      {content.overview.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );

  if (variant === 2) {
    return (
      <Section className="overflow-hidden">
        <SectionBackdrop tone="amber" opacity={0.14} />
        <div className="container-page">
          <Reveal variant="scale" className="relative">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] border border-border-strong md:aspect-[16/7]">
              <ParallaxZoom className="absolute inset-0">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 80rem, 94vw"
                  className="object-cover"
                />
              </ParallaxZoom>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-bg/80 via-bg/30 to-transparent"
              />
            </div>
            <div className="relative -mt-16 ml-auto max-w-xl rounded-3xl border border-white/15 bg-bg-elevated/90 p-8 shadow-2xl backdrop-blur-xl md:absolute md:bottom-8 md:left-8 md:mt-0 md:ml-0 md:max-w-lg">
              <Heading service={service} />
              {copy}
            </div>
          </Reveal>
        </div>
      </Section>
    );
  }

  const photo =
    variant === 1 ? (
      <Reveal variant="scale" className="relative mx-auto w-full max-w-lg lg:order-1">
        <Tilt max={5} className="rounded-3xl">
          <div className="relative aspect-[4/5] rotate-[-2deg] overflow-hidden rounded-3xl border border-border-strong shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 32rem, 90vw"
              className="object-cover"
            />
          </div>
        </Tilt>
        <div className="absolute -right-3 -bottom-6 max-w-[16rem] animate-float rounded-2xl border border-white/15 bg-bg-elevated/90 p-5 shadow-2xl backdrop-blur-xl sm:-right-8">
          <ul className="space-y-2.5 text-sm">
            {content.capabilities.slice(0, 3).map((c) => (
              <li key={c.title} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-brand text-white">
                  <Check className="size-3" aria-hidden />
                </span>
                {c.title}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    ) : (
      <Reveal variant="scale" delay={0.1} className="relative mx-auto w-full max-w-xl">
        <svg aria-hidden viewBox="0 0 120 120" className="absolute -bottom-10 -left-8 size-28 text-orange">
          {[14, 26, 38, 50].map((r) => (
            <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" />
          ))}
        </svg>
        <Parallax speed={20}>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 36rem, 90vw"
              className="object-cover"
            />
          </div>
        </Parallax>
      </Reveal>
    );

  return (
    <Section className="overflow-hidden">
      <SectionBackdrop tone={variant === 1 ? "metal" : "amber"} flip={variant === 1} opacity={0.16} />
      <div className="container-page grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal className={variant === 1 ? "lg:order-2" : ""}>
          <Heading service={service} />
          {copy}
        </Reveal>
        {photo}
      </div>
    </Section>
  );
}
