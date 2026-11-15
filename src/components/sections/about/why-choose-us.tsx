import Image from "next/image";
import { CountUp } from "@/components/motion/count-up";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { Section } from "@/components/ui/container";
import { aboutStats } from "@/data/about";

export function WhyChooseUs() {
  return (
    <Section className="overflow-hidden">
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            Why Choose Us
            <span className="mt-1 block text-gradient-brand">Azia Digital Solutions</span>
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-fg/90">
            We are a team of designers, engineers and strategists who care about the businesses we serve. We
            start by understanding your goals, we plan before we build, and we keep you informed at every
            step. You work with people who answer the phone, explain trade-offs honestly and stay with you
            long after launch.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-fg-muted">
            From a first website to a full enterprise platform, one accountable team covers design,
            development, hosting and growth, so nothing falls between suppliers.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:max-w-md">
            {aboutStats.map((s) => (
              <div key={s.label}>
                <dd className="order-2 text-gradient-brand font-display text-4xl font-bold tabular-nums">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-1 text-sm font-semibold text-fg">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal variant="scale" delay={0.1} className="relative mx-auto w-full max-w-xl">
          <svg aria-hidden viewBox="0 0 80 80" className="absolute -top-8 -right-6 size-20 text-orange">
            <path
              d="M40 8a32 32 0 1 1-26 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M6 22l14 2M2 30l14 2M0 38l12 2" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
          </svg>
          <svg aria-hidden viewBox="0 0 120 120" className="absolute -bottom-10 -left-8 size-28 text-orange">
            {[14, 26, 38, 50].map((r) => (
              <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" />
            ))}
          </svg>
          <Parallax speed={22}>
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image
                src="/team/group.webp"
                alt="The Azia team: founder Uloka Ngozi with David, Christianah, Amarachi and Samson"
                fill
                sizes="(min-width: 1024px) 36rem, 90vw"
                className="object-cover"
              />
            </div>
          </Parallax>
        </Reveal>
      </div>
    </Section>
  );
}
