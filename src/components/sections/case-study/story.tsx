import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Story({ p }: { p: Project }) {
  return (
    <>
      <Section className="overflow-hidden">
        <SectionBackdrop tone="amber" opacity={0.14} />
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">The brief</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
              What needed solving
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-fg/90">{p.brief}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">What we built</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
              How we solved it
            </h2>
            <ol className="mt-6 space-y-5">
              {p.built.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-orange/60 text-sm font-semibold text-orange">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed text-fg-muted">{s}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {p.gallery.length > 0 && (
        <Section className="!py-12">
          <div className="container-page grid gap-6 md:grid-cols-2">
            {p.gallery.map((g, i) => (
              <Parallax key={g.src} speed={i % 2 ? -14 : 14}>
                <div
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]",
                    p.gallery.length % 2 === 1 &&
                      i === p.gallery.length - 1 &&
                      "md:col-span-2 md:mx-auto md:w-3/4",
                  )}
                >
                  <Image
                    quality={85}
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 1440px) 700px, (min-width: 768px) 48vw, 92vw"
                    className="object-cover object-top"
                  />
                </div>
              </Parallax>
            ))}
          </div>
        </Section>
      )}

      {p.mobile.length > 0 && (
        <Section className="overflow-hidden !py-12">
          <div className="container-page">
            <Reveal className="text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                On the <span className="text-gradient-brand">phone</span>
              </h2>
              <p className="mx-auto mt-3 max-w-md text-fg-muted">
                Built to work properly on the small screen first.
              </p>
            </Reveal>
            <RevealGroup className="mt-12 flex flex-wrap items-start justify-center gap-6 md:gap-10">
              {p.mobile.map((m, i) => (
                <RevealItem key={m.src} className={cn("w-[min(15rem,70vw)]", i % 2 === 1 && "md:mt-14")}>
                  <Tilt max={6} className="rounded-[2rem]">
                    <div className="relative aspect-[390/844] overflow-hidden rounded-[2rem] border-[6px] border-[#1c1c24] bg-[#0b0b0f] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
                      <Image
                        quality={85}
                        src={m.src}
                        alt={m.alt}
                        fill
                        sizes="15rem"
                        className="object-cover object-top"
                      />
                    </div>
                  </Tilt>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Section>
      )}

      <Section className="overflow-hidden">
        <div className="container-page">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              What it <span className="text-gradient-brand">does</span>
            </h2>
          </Reveal>
          <RevealGroup className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.highlights.map((h, i) => (
              <RevealItem key={h.title}>
                <div className="h-full rounded-3xl border border-border-strong bg-bg-elevated/70 p-7">
                  <span className="font-display text-sm font-semibold text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{h.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-14 text-center" delay={0.1}>
            <p className="text-xs font-semibold tracking-[0.2em] text-fg-subtle uppercase">Built with</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border-strong px-4 py-2 text-sm text-fg-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
