import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { Parallax } from "@/components/motion/parallax";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { journeySteps, type JourneyStep } from "@/data/journey";
import { cn } from "@/lib/utils";
import { TimelineLine } from "./timeline-line";
import { LaptopsVisual, PhoneVisual, ResultsVisual, SupportVisual } from "./journey-visuals";

const visuals = {
  analysis: PhoneVisual,
  design: LaptopsVisual,
  development: SupportVisual,
  results: ResultsVisual,
} as const;

function StepVisual({ step }: { step: JourneyStep }) {
  if (step.image) {
    return (
      <Image
        src={step.image.src}
        alt={step.image.alt}
        width={step.image.width}
        height={step.image.height}
        sizes="(min-width: 768px) 28rem, 90vw"
        className="mx-auto h-auto w-full max-w-[28rem]"
      />
    );
  }
  const Visual = visuals[step.id];
  return <Visual />;
}

/** Photographic backdrop (drifting slowly) plus two soft colour glows. */
function Backdrop() {
  return (
    <>
      <SectionBackdrop tone="amber" opacity={0.28} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-20 -right-40 size-[40rem] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_10%,transparent),transparent)]" />
        <div className="absolute -bottom-20 -left-40 size-[40rem] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_50%,transparent),transparent)] [animation-delay:2s]" />
      </div>
    </>
  );
}

export function Journey() {
  return (
    <Section id="process" className="overflow-hidden">
      <Backdrop />

      <div className="container-page">
        <Reveal>
          <Eyebrow>How we work</Eyebrow>
        </Reveal>

        {/* Heading with the looping bracket that feeds the timeline line */}
        <Reveal delay={0.08} className="mt-6">
          <div className="relative w-fit max-w-full pb-[1.5em] text-[clamp(1.9rem,4.4vw,3.4rem)] leading-[1.15]">
            <h2 className="font-display">
              <span className="block font-light">From idea to launch in</span>
              <span className="flex items-center font-bold">
                <span className="text-gradient-brand">digital solutions</span>
                <span aria-hidden className="mx-[0.3em] size-[0.3em] shrink-0 rounded-full bg-orange" />
                <span aria-hidden className="mr-[0.55em] h-1 min-w-[1.5em] flex-1 bg-orange" />
              </span>
            </h2>
            <span
              aria-hidden
              className="absolute top-[calc(1.725em-2px)] right-0 h-[calc(1.5em+4px)] w-[0.55em] rounded-r-[0.55em] border-y-4 border-r-4 border-orange"
            />
            <span
              aria-hidden
              className="absolute top-[calc(3.225em-2px)] right-[0.55em] left-0 h-[0.55em] rounded-tl-[0.55em] border-t-4 border-l-4 border-orange"
            />
          </div>
        </Reveal>

        <ol className="relative">
          <TimelineLine />
          {journeySteps.map((step, i) => {
            const textFirst = i % 2 === 0;
            return (
              <li
                key={step.id}
                className="relative grid items-center gap-10 py-14 pl-9 sm:pl-14 md:grid-cols-2 md:gap-14 md:py-20 md:pl-20 lg:pl-28"
              >
                <Reveal
                  variant="scale"
                  className="absolute top-1/2 left-0 z-10 -translate-x-[calc(50%-2px)] -translate-y-1/2"
                >
                  <span className="relative block size-7 rounded-full border-4 border-orange bg-bg">
                    <span
                      aria-hidden
                      className="absolute -inset-2 animate-ping rounded-full border border-orange/50 [animation-duration:3s]"
                    />
                  </span>
                </Reveal>

                <Reveal className={cn(textFirst ? "md:order-1" : "md:order-2")}>
                  <h3 className="font-display text-2xl font-bold tracking-tight md:text-[1.75rem]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-fg/85">{step.text}</p>
                </Reveal>

                <Reveal variant="scale" delay={0.1} className={cn(textFirst ? "md:order-2" : "md:order-1")}>
                  <Parallax speed={28}>
                    <StepVisual step={step} />
                  </Parallax>
                </Reveal>
              </li>
            );
          })}
          {/* Closing node */}
          <span
            aria-hidden
            className="absolute bottom-0 left-0 block size-7 -translate-x-[calc(50%-2px)] translate-y-1/2 rounded-full border-4 border-ember bg-bg"
          />
        </ol>
      </div>
    </Section>
  );
}
