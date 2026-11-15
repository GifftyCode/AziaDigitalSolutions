import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { ModelFlow } from "./model-flow";

/** Nested, softly drifting contour lines in the bottom-left corner of the panel. */
function Contours() {
  const rings = Array.from({ length: 15 }, (_, i) => 0.3 + i * 0.075);
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 700"
      className="pointer-events-none absolute -bottom-24 -left-24 w-[46rem] max-w-[120%] animate-drift [mask-image:linear-gradient(to_top_right,#000_30%,transparent_85%)] opacity-60"
    >
      <g transform="translate(330 400)" fill="none" stroke="rgb(255 255 255 / 0.22)">
        {rings.map((s) => (
          <path
            key={s}
            transform={`scale(${s})`}
            vectorEffect="non-scaling-stroke"
            strokeWidth="1"
            d="M-420 -60 C-300 -260 120 -300 360 -120 C520 0 520 200 300 260 C60 320 -300 240 -420 -60 Z"
          />
        ))}
      </g>
    </svg>
  );
}

export function HowWeWork() {
  return (
    <Section id="how-we-work" className="!py-14 md:!py-24">
      <div className="container-page">
        <Reveal variant="scale">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#12142b] p-7 ring-1 ring-white/10 sm:p-10 md:p-14 xl:p-16">
            <Contours />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-40 -right-32 -z-10 size-[34rem] animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_14%,transparent),transparent)]"
            />
            <div className="grid gap-12 xl:grid-cols-[minmax(18rem,0.37fr)_1fr] xl:gap-6">
              <div className="flex flex-col xl:min-h-[27rem]">
                <p className="text-xs font-semibold tracking-[0.4em] text-orange uppercase">Our model</p>
                <h2 className="mt-5 font-display text-[clamp(2.6rem,5.2vw,4.4rem)] leading-[1.02] font-semibold tracking-tight text-white xl:text-[clamp(2.2rem,2.9vw,2.8rem)] xl:whitespace-nowrap">
                  How we work
                </h2>
                <p className="mt-6 max-w-xs text-lg leading-relaxed text-white/80 xl:mt-8">
                  Save time and money with a method that keeps every project on track.
                </p>
                <Button href="/process" size="lg" arrow className="mt-10 self-start xl:mt-auto">
                  Learn more
                </Button>
              </div>
              <div className="xl:self-center">
                <ModelFlow />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
