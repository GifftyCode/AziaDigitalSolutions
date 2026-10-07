import Image from "next/image";
import { ParallaxZoom } from "@/components/motion/parallax";
import { socials } from "@/components/layout/socials";

/** Opening statement over a grey fade, with a wide architectural photograph. */
export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-0 md:pt-44">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-gradient-to-b from-white/[0.16] via-white/[0.05] to-transparent"
      />
      {/* Social rail */}
      <div className="absolute top-[45%] left-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex">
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
                className="block text-fg transition-colors hover:text-orange"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page text-center">
        <h1 className="hero-rise font-display text-[clamp(1.9rem,5.2vw,4rem)] leading-[1.05] font-bold tracking-tight text-balance uppercase">
          Built in Nigeria, for the world.
        </h1>
        <p
          className="mt-5 hero-rise text-sm font-bold tracking-wide text-balance uppercase md:text-base"
          style={{ ["--d" as string]: "0.12s" }}
        >
          We believe technology should be useful, yet beautiful.
        </p>
      </div>

      <div className="container-page mt-12 hero-rise md:mt-16" style={{ ["--d" as string]: "0.25s" }}>
        <div className="relative mx-auto aspect-[16/10] max-w-4xl overflow-hidden md:aspect-[16/9]">
          <ParallaxZoom className="absolute inset-0">
            <Image
              src="/placeholders/about/hero.jpg"
              alt="A lone figure walking beneath a sweeping curved concrete structure"
              fill
              priority
              sizes="(min-width: 1024px) 56rem, 92vw"
              className="object-cover"
            />
          </ParallaxZoom>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
