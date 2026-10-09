import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Section } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const c = siteConfig.contact;
const items: {
  Icon: LucideIcon;
  title: string;
  value: string;
  note: string;
  href?: string;
  external?: boolean;
}[] = [
  { Icon: Mail, title: "Email", value: c.email, note: "Best for detailed briefs", href: `mailto:${c.email}` },
  {
    Icon: MessageCircle,
    title: "WhatsApp",
    value: c.phone,
    note: "Quick questions, fast replies",
    href: `https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Hello Azia, I would like to talk about a project.")}`,
    external: true,
  },
  {
    Icon: Phone,
    title: "Call us",
    value: c.phone,
    note: "Mon to Fri, 9am to 6pm WAT",
    href: `tel:${c.phone.replace(/\s/g, "")}`,
  },
  { Icon: MapPin, title: "Office", value: c.address, note: "Visits by appointment" },
];

export function Channels() {
  return (
    <Section className="!pt-4 !pb-16 md:!pb-20">
      <div className="container-page">
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ Icon, title, value, note, href, external }) => {
            const body = (
              <div className="flex h-full flex-col rounded-2xl border border-border-strong bg-bg-elevated/70 p-6 transition-colors duration-300 group-hover:border-orange/50">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-[0_14px_30px_-14px_var(--azia-ember)]">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-5 text-xs font-semibold tracking-[0.18em] text-fg-subtle uppercase">
                  {title}
                </h2>
                <p className="mt-2 font-display text-lg font-semibold break-words">{value}</p>
                <p className="mt-1 text-sm text-fg-muted">{note}</p>
              </div>
            );
            return (
              <RevealItem key={title}>
                <Tilt max={5} className="h-full rounded-2xl">
                  {href ? (
                    <a
                      href={href}
                      className="group block h-full"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group h-full">{body}</div>
                  )}
                </Tilt>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-fg-muted">
          <Clock className="size-4 text-orange" aria-hidden /> We reply to every message within one working
          day.
        </p>
      </div>
    </Section>
  );
}
