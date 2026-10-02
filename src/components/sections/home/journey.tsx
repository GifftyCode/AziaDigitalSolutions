import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { journeySteps, type JourneyStep } from "@/data/journey";
import { cn } from "@/lib/utils";

function StepVisual({ step }: { step: JourneyStep }) {
  return (
    <div className="group relative mx-auto w-full max-w-[28rem]">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-orange/25 via-transparent to-navy/50 opacity-70 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border-strong shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <Image
          src={step.image.src}
          alt={step.image.alt}
          fill
          sizes="(min-width: 768px) 28rem, 90vw"
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent"
        />
      </div>
    </div>
  );
}

/** Concentric rings (top right) and a black satin backdrop, as in the reference design. */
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
      <div className="absolute inset-x-0 top-[18%] bottom-0 [mask-image:linear-gradient(to_bottom,transparent,#000_22%,#000_78%,transparent)]">
        <Image
          src="/placeholders/silk-backdrop.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-55"
        />
      </div>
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
