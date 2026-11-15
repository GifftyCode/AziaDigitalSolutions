import Image from "next/image";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { showcaseRows } from "@/data/showcase";
import { cn } from "@/lib/utils";

/** Two counter-moving rows of project shots with a centred label, as in the reference design. */
export function Showcase() {
  return (
    <section aria-label="Selected work" className="relative overflow-hidden py-20 cv-auto md:py-28">
      <SectionBackdrop tone="metal" flip opacity={0.2} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_9%,transparent),transparent)]" />
      </div>

      <Reveal variant="fade" className="relative">
        <div className="flex flex-col gap-5">
          {showcaseRows.map((row, r) => (
            <Marquee
              key={r}
              duration={r === 0 ? 70 : 85}
              reverse={r === 1}
              className="[mask-image:none] [--marquee-gap:1.25rem]"
            >
              {row.map((item) => (
                <div
                  key={item.src}
                  className="group/card w-44 shrink-0 rounded-2xl border border-border-strong bg-[#0b0b0f] p-1.5 transition-all duration-500 ease-out-expo hover:-translate-y-3 hover:scale-[1.06] hover:border-orange/60 hover:shadow-[0_30px_60px_-20px_rgb(245_138_46/0.45)] sm:w-56 md:w-60"
                >
                  <Image
                    quality={85}
                    src={item.src}
                    alt={item.alt}
                    width={640}
                    height={800}
                    sizes={
                      item.fit === "phone"
                        ? "(min-width: 768px) 15rem, 11rem"
                        : "(min-width: 768px) 30rem, 22rem"
                    }
                    className={cn(
                      "aspect-[5/6] w-full rounded-xl object-cover",
                      item.fit === "phone" ? "object-top" : "object-left-top",
                    )}
                  />
                </div>
              ))}
            </Marquee>
          ))}
        </div>

        {/* Centred label */}
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
          <p className="animate-float rounded-full border border-border-strong bg-black px-7 py-3.5 font-display text-2xl font-semibold shadow-[0_30px_80px_-10px_rgb(0_0_0/0.9)] sm:px-10 sm:py-5 sm:text-4xl">
            <span className="text-gradient-brand">Selected</span> Work
          </p>
        </div>
      </Reveal>
    </section>
  );
}
