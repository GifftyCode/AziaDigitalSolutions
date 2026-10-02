import { LineReveal } from "@/components/motion/split-text";
import { socials } from "@/components/layout/socials";
import { Button } from "@/components/ui/button";
import { SilkBackground } from "@/components/ui/silk-background";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pt-36 pb-28 lg:pt-40">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 -right-48 size-[46rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_15%,transparent),transparent)]" />
        <div className="absolute -bottom-56 -left-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-navy)_55%,transparent),transparent)]" />
      </div>
      <SilkBackground className="-z-10" />

      {/* Social rail */}
      <div className="absolute top-1/2 left-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 2xl:flex">
        <span className="text-xs tracking-[0.3em] text-fg-subtle [writing-mode:vertical-rl]">Follow us</span>
        <span aria-hidden className="h-12 w-px bg-border-strong" />
        <ul className="flex flex-col gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="block text-fg-muted transition-colors hover:text-orange"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page grid items-center gap-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-14 xl:gap-x-24">
        <div className="[container-type:inline-size] max-w-2xl">
          <div className="hero-rise">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-white/[0.03] py-1.5 pr-4 pl-3 text-xs font-medium text-fg-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-orange" />
              </span>
              Now taking on new projects
            </p>
          </div>

          <h1 className="mt-8 font-display text-[clamp(1.75rem,10.6cqw,4.25rem)] leading-[1.04] font-semibold tracking-tight sm:whitespace-nowrap">
            <LineReveal delay={0.05}>Digital solutions</LineReveal>
            <LineReveal delay={0.12}>that move your</LineReveal>
            <LineReveal delay={0.19}>
              <span className="text-gradient-brand">business forward.</span>
            </LineReveal>
          </h1>

          <div className="hero-rise" style={{ ["--d" as string]: "0.3s" }}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-fg-muted">
              Azia builds websites, apps and cloud systems, then grows them with design, marketing and
              dependable support. One accountable partner, from the first idea to long-term results.
            </p>
          </div>

          <div
            className="mt-12 flex hero-rise flex-wrap items-center gap-4"
            style={{ ["--d" as string]: "0.4s" }}
          >
            <Button href="/contact#consultation" size="lg" arrow>
              Book a consultation
            </Button>
            <Button href="/portfolio" size="lg" variant="outline">
              View our work
            </Button>
          </div>

          <div className="hero-rise" style={{ ["--d" as string]: "0.5s" }}>
            <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm text-fg-subtle">
              {["Software", "Cloud", "Design", "Growth", "Mentorship"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span aria-hidden className="size-1 rounded-full bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroVisual />
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[0.65rem] tracking-[0.3em] text-fg-subtle uppercase">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-border-strong">
          <span className="absolute inset-0 animate-scroll-cue bg-gradient-brand" />
        </span>
      </div>
    </section>
  );
}
