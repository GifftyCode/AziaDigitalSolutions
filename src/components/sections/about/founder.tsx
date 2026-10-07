import Image from "next/image";
import { Tilt } from "@/components/motion/tilt";
import { Reveal } from "@/components/motion/reveal";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { Section } from "@/components/ui/container";
import { socials } from "@/components/layout/socials";
import { founder } from "@/data/about";

const iconColor: Record<string, string> = {
  LinkedIn: "text-[#0a66c2]",
  Instagram: "text-[#d6249f]",
  X: "text-black",
};

/** Brand-gradient card with a grayscale cut-out that breaks out of the top and side, as in the template. */
export function FounderWords() {
  return (
    <Section>
      <SectionBackdrop tone="metal" flip opacity={0.16} />
      <div className="container-page grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal variant="scale" className="mx-auto w-full max-w-[27rem] pt-16 pr-8">
          <Tilt max={5} className="rounded-xl">
            <div className="relative aspect-[432/594] rounded-xl bg-gradient-to-b from-[#ffb347] via-orange to-[#f07a1a]">
              {/* Blobs */}
              <svg aria-hidden viewBox="0 0 200 160" className="absolute top-[8%] left-[6%] w-[44%]">
                <path d="M44 6c14-6 26 8 28 22 2 14 10 26 2 38-10 12-30 6-36-8-6-12-8-46 6-52Z" fill="#000" />
                <path
                  d="M104 2c10-4 22 4 24 16 2 8 10 14 8 26-4 16-24 12-30-2-6-14-14-34-2-40Z"
                  fill="#fff"
                />
                <path d="M6 118c10-14 40-18 58-8 6 4 4 12-4 14-16 6-38 4-52-2-4-2-4-3-2-4Z" fill="#000" />
              </svg>

              <Image
                src={founder.image.src}
                alt={founder.image.alt}
                width={900}
                height={1051}
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="absolute bottom-[19%] left-0 z-10 w-full max-w-none"
              />

              <div className="absolute inset-x-0 bottom-0 z-20 h-[19%] px-[8%]">
                <div className="h-px w-full bg-black" />
                <div className="mt-[4%] flex items-center justify-between gap-3 text-[#14090a]">
                  <div className="leading-tight">
                    <p className="font-display text-xl font-bold md:text-2xl">{founder.name}</p>
                    <p className="mt-1 text-base font-semibold text-black/70">{founder.role}</p>
                  </div>
                  <ul className="flex gap-2.5">
                    {socials.slice(0, 3).map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          aria-label={`${founder.name} on ${label}`}
                          className={`grid size-8 place-items-center rounded-full bg-white ${iconColor[label] ?? ""}`}
                        >
                          <Icon className="size-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Tilt>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            Words From The
            <span className="block text-gradient-brand">Founder</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-[0.95rem] leading-[2] text-fg/90">
            {founder.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
