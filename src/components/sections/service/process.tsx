import {
  Headset,
  LayoutTemplate,
  Code2,
  PackageCheck,
  FileText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";

const steps: { title: string; text: string; Icon: LucideIcon }[] = [
  {
    title: "Discovery",
    text: "We listen first, study your goals and agree what success looks like.",
    Icon: FileText,
  },
  {
    title: "Planning and design",
    text: "A clear plan and a prototype you can react to before we build.",
    Icon: LayoutTemplate,
  },
  {
    title: "Development",
    text: "Short sprints with regular demos, so you see real progress every week.",
    Icon: Code2,
  },
  {
    title: "Testing and quality",
    text: "Checks for speed, security and accessibility on real devices.",
    Icon: ShieldCheck,
  },
  {
    title: "Launch and handover",
    text: "We go live with monitoring ready and hand over everything you own.",
    Icon: PackageCheck,
  },
  {
    title: "Support and growth",
    text: "Updates, fast help and ongoing improvement after launch.",
    Icon: Headset,
  },
];

/** Six-step process from the template, with dashed connectors between steps on large screens. */
export function ServiceProcess() {
  return (
    <Section className="overflow-hidden">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Our Process <span className="text-gradient-brand">How we work</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            The same clear path on every project, so you always know what is happening and what comes next.
          </p>
        </Reveal>
        <RevealGroup
          className="relative mx-auto mt-16 grid max-w-5xl gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
          gap={0.1}
        >
          {steps.map(({ title, text, Icon }, i) => (
            <RevealItem key={title} className="relative text-center">
              <span className="relative mx-auto grid size-24 place-items-center rounded-[1.6rem] bg-gradient-to-b from-[#ffb25c] to-orange shadow-[0_24px_50px_-20px_var(--azia-orange)]">
                <Icon className="size-10 text-[#14090a]" strokeWidth={1.3} aria-hidden />
                <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-bg text-xs font-bold text-orange ring-1 ring-orange/50">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 font-display text-base font-semibold text-orange">{title}</h3>
              <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-fg-muted">{text}</p>
              {i % 3 !== 2 && (
                <svg
                  aria-hidden
                  viewBox="0 0 120 30"
                  className="absolute top-8 -right-[4.5rem] hidden h-8 w-28 text-fg-subtle lg:block"
                >
                  <path d="M2 24C30 2 80 2 116 20" fill="none" stroke="currentColor" strokeDasharray="3 4" />
                  <path d="m110 14 7 7-9 3" fill="none" stroke="currentColor" />
                </svg>
              )}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
