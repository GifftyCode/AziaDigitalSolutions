import { CreditCard } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { technologies } from "@/data/technologies";

export function TechBar() {
  return (
    <section
      aria-label="Technologies we build with"
      className="relative border-y border-border bg-white/[0.02]"
    >
      <div className="container-page flex flex-col items-center gap-6 py-10 lg:flex-row lg:gap-14">
        <Reveal variant="fade" className="shrink-0 text-center lg:text-left">
          <p className="text-xs font-semibold tracking-[0.2em] text-fg-subtle uppercase">Our stack</p>
          <p className="mt-1.5 font-display text-lg font-semibold text-fg">Technologies we build with</p>
        </Reveal>

        <Reveal variant="fade" delay={0.15} className="w-full max-w-full min-w-0 flex-1">
          <Marquee duration={55}>
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-3 text-fg-subtle transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:text-orange"
              >
                {tech.path ? (
                  <svg viewBox="0 0 24 24" aria-hidden className="size-7 fill-current">
                    <path d={tech.path} />
                  </svg>
                ) : (
                  <CreditCard aria-hidden className="size-6" strokeWidth={1.6} />
                )}
                <span className="font-display text-lg font-semibold whitespace-nowrap">{tech.name}</span>
              </div>
            ))}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}
