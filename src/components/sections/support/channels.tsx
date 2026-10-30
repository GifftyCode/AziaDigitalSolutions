import { Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { priorities } from "@/data/support";
import { cn } from "@/lib/utils";

const channels: { icon: LucideIcon; title: string; value: string; href: string; note: string }[] = [
  { icon: Mail, title: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, note: "Best for detail and screenshots" },
  { icon: MessageCircle, title: "WhatsApp", value: siteConfig.contact.phone, href: `https://wa.me/${siteConfig.contact.whatsapp}`, note: "Quick questions and urgent issues" },
  { icon: Phone, title: "Phone", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`, note: "Critical issues, Monday to Friday 9am to 6pm WAT" },
];

const tone = ["border-ember/60", "border-orange/50", "border-white/20", "border-white/10"];

export function Channels() {
  return (
    <Section id="response-times">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            How fast we <span className="text-gradient-brand">respond</span>
          </h2>
          <p className="mt-5 text-lg text-fg-muted">The more urgent the issue, the faster we move.</p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {priorities.map((p, i) => (
            <RevealItem key={p.id}>
              <div className={cn("h-full rounded-3xl border bg-bg-elevated/70 p-7", tone[i])}>
                <p className="text-xs font-semibold tracking-[0.18em] text-orange uppercase">{p.label}</p>
                <p className="mt-3 font-display text-xl font-semibold">{p.target}</p>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{p.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <RevealGroup className="mx-auto mt-24 grid max-w-5xl gap-5 md:grid-cols-3">
          {channels.map((c) => (
            <RevealItem key={c.title}>
              <Tilt max={5} className="h-full rounded-3xl">
                <a
                  href={c.href}
                  className="block h-full rounded-3xl border border-border-strong bg-bg-elevated/70 p-7 transition-colors hover:border-orange/50"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-white shadow-[0_14px_30px_-14px_var(--azia-ember)]">
                    <c.icon className="size-6" strokeWidth={1.6} aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm break-words text-orange">{c.value}</p>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{c.note}</p>
                </a>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
