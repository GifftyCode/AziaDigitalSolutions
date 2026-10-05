import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import type { ServiceContent } from "@/data/service-content";

/** White tile grid, as in the template's "Exceptional work for everyone" block. */
export function Tools({ content }: { content: ServiceContent }) {
  return (
    <Section>
      <div className="container-page">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Tools and technologies
          </h2>
          <p className="mt-4 text-sm font-semibold text-orange">Proven platforms, chosen for your project.</p>
        </Reveal>
        <RevealGroup className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
          {content.tools.map((t) => (
            <RevealItem key={t}>
              <div className="flex h-20 items-center justify-center rounded-lg bg-white px-4 text-center font-display text-base font-bold text-[#14163a] shadow-lg">
                {t}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
