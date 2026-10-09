import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SilkBackground } from "@/components/ui/silk-background";
import { Eyebrow } from "@/components/ui/eyebrow";

export function QuoteHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-10 md:pt-44 md:pb-14">
      <SilkBackground className="-z-10" />
      <SectionBackdrop tone="amber" opacity={0.2} />
      <div className="container-page text-center">
        <div className="flex hero-rise justify-center">
          <Eyebrow>Request a quote</Eyebrow>
        </div>
        <h1
          className="mx-auto mt-6 max-w-4xl hero-rise font-display text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          Tell us about your project and get a <span className="text-gradient-brand">clear quote.</span>
        </h1>
        <p
          className="mx-auto mt-7 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.18s" }}
        >
          Answer a few short questions. It takes about three minutes, and there is no obligation.
        </p>
      </div>
    </section>
  );
}
