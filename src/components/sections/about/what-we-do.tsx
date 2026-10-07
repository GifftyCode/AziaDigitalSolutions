import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { Section } from "@/components/ui/container";

export function WhatWeDo() {
  return (
    <Section className="overflow-hidden">
      <SectionBackdrop tone="amber" flip opacity={0.16} />
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal
          variant="scale"
          className="relative order-2 mx-auto grid w-full max-w-md grid-cols-[1fr_1.05fr] gap-4 lg:order-1"
        >
          <svg aria-hidden viewBox="0 0 60 60" className="absolute -bottom-6 -left-6 size-14 text-white/40">
            <circle
              cx="30"
              cy="30"
              r="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="2 4"
            />
          </svg>
          <Parallax speed={34} className="mt-10">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
              <Image
                src="/placeholders/about/work-1.jpg"
                alt="Two colleagues working together in a modern office"
                fill
                sizes="(min-width: 768px) 14rem, 45vw"
                className="object-cover object-right"
              />
            </div>
          </Parallax>
          <Parallax speed={-24} className="grid gap-4">
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl">
              <Image
                src="/placeholders/about/work-2.jpg"
                alt="A team mapping ideas with sticky notes"
                fill
                sizes="(min-width: 768px) 15rem, 45vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[5/3] overflow-hidden rounded-xl">
              <Image
                src="/placeholders/about/work-3.jpg"
                alt="Two people reviewing work on a laptop"
                fill
                sizes="(min-width: 768px) 15rem, 45vw"
                className="object-cover"
              />
            </div>
          </Parallax>
        </Reveal>

        <Reveal delay={0.1} className="relative order-1 lg:order-2">
          <Image
            src="/template/deco-grid.png"
            alt=""
            width={836}
            height={954}
            aria-hidden
            className="pointer-events-none absolute -top-16 -right-4 hidden h-36 w-auto hue-rotate-[-30deg] sm:block"
          />
          <h2 className="text-gradient-brand font-display text-3xl font-bold tracking-tight md:text-4xl">
            What we do
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-fg/90">
            We design, build and run digital products. That means websites and web apps, mobile apps, payment
            integrations, cloud hosting, brand and interface design, and the marketing that gets them found.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-fg-muted">
            For larger organisations we add consulting, enterprise systems and process automation. Every
            engagement follows the same clear path from discovery to launch and ongoing support, so you always
            know what comes next and what you will receive.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
