import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { serviceGroups } from "@/data/services";

/** Foundation placeholder - replaced by the full homepage in the next feature. */
export default function HomePage() {
  return (
    <div className="relative isolate flex min-h-dvh items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 size-[40rem] animate-pulse-glow rounded-full bg-orange/20 blur-[140px]" />
        <div className="absolute -bottom-40 -left-40 size-[36rem] animate-pulse-glow rounded-full bg-navy/60 blur-[140px] [animation-delay:2s]" />
      </div>

      <Container className="grid items-center gap-16 py-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal>
            <Eyebrow>Azia Digital Solutions</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] font-semibold tracking-tight text-balance md:text-7xl">
              We engineer <span className="text-gradient-brand">digital growth</span> for ambitious brands.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg text-fg-muted">
              Software, apps, design, marketing and cloud, handled by one partner from first idea to ongoing
              support. The full experience is launching soon.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
            <Button href="/contact" arrow>
              Get a Quote
            </Button>
            <Button href="/services" variant="outline">
              Our Services
            </Button>
          </Reveal>

          <RevealGroup className="mt-14 flex flex-wrap gap-2" delay={0.4}>
            {serviceGroups.map((g) => (
              <RevealItem key={g.slug}>
                <span className="rounded-full border border-border px-4 py-1.5 text-xs text-fg-muted">
                  {g.title}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal variant="scale" delay={0.2} className="mx-auto">
          <div className="animate-float rounded-[2rem] bg-white p-8 shadow-[0_0_80px_-10px_var(--azia-orange)]">
            <Image
              src="/brand/azia-mark.png"
              alt="Azia Digital Solutions logo"
              width={410}
              height={640}
              priority
              className="h-auto w-48 md:w-60"
            />
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
