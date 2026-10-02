import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { journeySteps, type JourneyStep } from "@/data/journey";
import { cn } from "@/lib/utils";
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

/** Concentric rings (top right) and satin waves, as in the reference design. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg viewBox="0 0 400 400" className="absolute -top-40 -right-56 w-[44rem] text-white/[0.09]">
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx="200"
            cy="200"
            r={44 + i * 19}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg
        viewBox="0 0 1440 1400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-x-0 top-[22%] h-[78%] w-full opacity-90"
      >
        <defs>
          <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.45" stopColor="#c9ccd9" stopOpacity="0.16" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <g filter="url(#soft)">
          <path
            d="M-100 300 C 300 120, 700 520, 1100 360 S 1500 420, 1600 380 L1600 560 C 1300 640, 900 700, 500 560 S -100 520, -100 560Z"
            fill="url(#satin)"
          />
          <path
            d="M-100 620 C 260 440, 760 880, 1180 660 S 1500 640, 1600 640 L1600 860 C 1240 960, 860 1000, 420 860 S -100 820, -100 860Z"
            fill="url(#satin)"
          />
          <path
            d="M-100 980 C 300 800, 700 1200, 1100 1000 S 1500 980, 1600 960 L1600 1200 C 1200 1300, 800 1320, 380 1180 S -100 1180, -100 1200Z"
            fill="url(#satin)"
          />
        </g>
        <g fill="none" stroke="#fff" strokeOpacity="0.08">
          <path d="M-100 300 C 300 120, 700 520, 1100 360 S 1500 420, 1600 380" />
          <path d="M-100 620 C 260 440, 760 880, 1180 660 S 1500 640, 1600 640" />
          <path d="M-100 980 C 300 800, 700 1200, 1100 1000 S 1500 980, 1600 960" />
        </g>
      </svg>
    </div>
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
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-orange to-ember"
          />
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
                  <span className="block size-7 rounded-full border-4 border-orange bg-bg" />
                </Reveal>

                <Reveal className={cn(textFirst ? "md:order-1" : "md:order-2")}>
                  <h3 className="font-display text-2xl font-bold tracking-tight md:text-[1.75rem]">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-fg/85">{step.text}</p>
                </Reveal>

                <Reveal variant="scale" delay={0.1} className={cn(textFirst ? "md:order-2" : "md:order-1")}>
                  <StepVisual step={step} />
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
