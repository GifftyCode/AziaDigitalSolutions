import { Marquee } from "@/components/motion/marquee";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SilkBackground } from "@/components/ui/silk-background";
import { allServices } from "@/data/services";

const stats = [
  { v: "19", l: "Services" },
  { v: "6", l: "Practice areas" },
  { v: "8", l: "Project stages" },
];

export function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20">
      <SilkBackground className="-z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_14%,transparent),transparent)]"
      />
      <div className="container-page text-center">
        <div className="flex hero-rise justify-center">
          <Eyebrow>Our services</Eyebrow>
        </div>
        <h1
          className="mx-auto mt-6 max-w-4xl hero-rise font-display text-[clamp(2.2rem,5.4vw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          Everything your business needs to <span className="text-gradient-brand">grow online.</span>
        </h1>
        <p
          className="mx-auto mt-7 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.18s" }}
        >
          Nineteen services across six practice areas, delivered by one accountable team. Start with a single
          service or let us run the whole journey, from first idea to long-term support.
        </p>
        <div
          className="mt-10 flex hero-rise flex-wrap justify-center gap-4"
          style={{ ["--d" as string]: "0.28s" }}
        >
          <Button href="/contact#consultation" size="lg" arrow>
            Book a consultation
          </Button>
          <Button href="#practice-areas" size="lg" variant="outline">
            Browse practice areas
          </Button>
        </div>
        <dl
          className="mx-auto mt-14 flex max-w-md hero-rise justify-between gap-6"
          style={{ ["--d" as string]: "0.38s" }}
        >
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <dd className="text-gradient-brand font-display text-4xl font-bold tabular-nums">{s.v}</dd>
              <dt className="mt-1 text-sm text-fg-muted">{s.l}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 space-y-4">
        <Marquee duration={70} className="[--marquee-gap:1rem]">
          {allServices.map((s) => (
            <span
              key={s.slug}
              className="rounded-full border border-border-strong bg-white/[0.03] px-5 py-2.5 text-sm whitespace-nowrap text-fg-muted"
            >
              {s.title}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
