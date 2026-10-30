import { Button } from "@/components/ui/button";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SilkBackground } from "@/components/ui/silk-background";
import { processSteps } from "@/data/process";

export function ProcessHero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <SilkBackground className="-z-10" />
      <SectionBackdrop tone="amber" opacity={0.2} />
      <div className="container-page">
        <p className="hero-rise text-sm font-semibold tracking-[0.2em] text-orange uppercase">Our process</p>
        <h1
          className="mt-6 hero-rise max-w-4xl font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          A clear path from the first call to <span className="text-gradient-brand">steady growth.</span>
        </h1>
        <p
          className="mt-6 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.18s" }}
        >
          Eight stages, a deliverable at each one and a person you can reach all the way through. This is how
          we turn an idea into a product that earns its place.
        </p>
        <div className="mt-10 flex hero-rise flex-wrap gap-4" style={{ ["--d" as string]: "0.28s" }}>
          <Button href="#stages" size="lg" arrow>
            See the stages
          </Button>
          <Button href="/quote" size="lg" variant="outline">
            Start a project
          </Button>
        </div>

        {/* Journey track: a light travels along the eight stages */}
        <ol
          className="relative mt-20 hero-rise grid grid-cols-4 gap-y-8 md:grid-cols-8"
          style={{ ["--d" as string]: "0.4s" }}
        >
          <span aria-hidden className="absolute top-[0.9rem] right-[6%] left-[6%] hidden h-px bg-white/15 md:block" />
          <span
            aria-hidden
            className="absolute top-[0.9rem] left-[6%] hidden h-px w-[18%] animate-track-run bg-gradient-to-r from-transparent via-orange to-transparent md:block"
          />
          {processSteps.map((s, i) => (
            <li key={s.id} className="relative flex flex-col items-center gap-3 text-center">
              <span className="relative grid size-7 place-items-center rounded-full border-2 border-orange bg-bg text-[0.7rem] font-semibold text-orange">
                {i + 1}
              </span>
              <span className="text-xs font-medium text-fg sm:text-sm">{s.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
