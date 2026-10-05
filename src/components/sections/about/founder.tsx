import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { founder } from "@/data/about";
import { socials } from "@/components/layout/socials";

export function FounderWords() {
  return (
    <Section>
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
        <Reveal variant="scale" className="mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-b from-orange to-[#e07a1f] shadow-[0_40px_80px_-30px_rgb(245_138_46/0.5)]">
            <Image
              src={founder.image.src}
              alt={founder.image.alt}
              fill
              sizes="(min-width: 1024px) 24rem, 80vw"
              className="object-cover object-top mix-blend-multiply"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-orange via-orange/90 to-transparent p-5 pt-16 text-[#14090a]">
              <div className="leading-tight">
                <p className="font-display text-lg font-bold">{founder.name}</p>
                <p className="text-sm">{founder.role}</p>
              </div>
              <ul className="flex gap-2">
                {socials.slice(0, 3).map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={`${founder.name} on ${label}`}
                      className="grid size-7 place-items-center rounded-full bg-white text-[#2b2d63]"
                    >
                      <Icon className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            Words From The
            <span className="block text-gradient-brand">Founder</span>
          </h2>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-fg/90">
            {founder.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
