import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { siteConfig } from "@/config/site";
import { MessageForm } from "./message-form";

const c = siteConfig.contact;
const rows: { Icon: LucideIcon; label: string; value: string; href?: string; external?: boolean }[] = [
  { Icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: c.phone,
    href: `https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Hello Azia, I would like to talk about a project.")}`,
    external: true,
  },
  { Icon: Phone, label: "Phone", value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
  { Icon: MapPin, label: "Office", value: c.address },
  { Icon: Clock, label: "Hours", value: "Mon to Fri, 9am to 6pm WAT" },
];

/** One luminous split panel: an animated brand side with direct channels, and the message form. */
export function ContactPanel() {
  return (
    <Section className="overflow-hidden !pt-4">
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page">
        <Reveal variant="scale">
          <div className="rounded-[2.25rem] bg-gradient-to-br from-orange/60 via-white/10 to-navy/70 p-px shadow-[0_60px_140px_-60px_var(--azia-orange)]">
            <div className="grid overflow-hidden rounded-[calc(2.25rem-1px)] bg-bg-elevated lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#1a1d4a] via-[#12142e] to-[#0b0c1a] p-8 md:p-12">
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 -z-10 size-96 animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_45%,transparent),transparent)]"
                />
                <svg
                  aria-hidden
                  viewBox="0 0 100 100"
                  className="absolute -right-24 -bottom-24 -z-10 size-[26rem] opacity-60"
                >
                  <g className="origin-center animate-orbit">
                    <circle
                      cx="50"
                      cy="50"
                      r="48"
                      fill="none"
                      stroke="#f58a2e"
                      strokeOpacity="0.5"
                      strokeWidth="0.25"
                      strokeDasharray="0.8 2"
                    />
                    <circle cx="50" cy="2" r="1.3" fill="#f58a2e" />
                  </g>
                  <g className="origin-center animate-orbit [animation-direction:reverse] [animation-duration:110s]">
                    <circle
                      cx="50"
                      cy="50"
                      r="36"
                      fill="none"
                      stroke="#a8b0ff"
                      strokeOpacity="0.4"
                      strokeWidth="0.25"
                    />
                    <circle cx="14" cy="50" r="1" fill="#a8b0ff" />
                  </g>
                </svg>
                <p className="text-xs font-semibold tracking-[0.25em] text-orange uppercase">Get in touch</p>
                <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
                  Say hello. <span className="text-gradient-brand">We reply fast.</span>
                </h2>
                <p className="mt-4 max-w-sm leading-relaxed text-white/70">
                  Questions, ideas or a project in mind? Write to us or use any channel below.
                </p>
                <ul className="mt-10 space-y-2">
                  {rows.map(({ Icon, label, value, href, external }) => {
                    const inner = (
                      <>
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.07] text-orange transition-colors group-hover:bg-gradient-brand group-hover:text-white">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs tracking-[0.15em] text-white/50 uppercase">
                            {label}
                          </span>
                          <span className="block truncate text-[0.95rem] font-medium">{value}</span>
                        </span>
                        {href && (
                          <ArrowUpRight
                            aria-hidden
                            className="size-4 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange"
                          />
                        )}
                      </>
                    );
                    return (
                      <li key={label}>
                        {href ? (
                          <a
                            href={href}
                            className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.05]"
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className="group flex items-center gap-4 rounded-2xl p-2">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="p-6 sm:p-10 md:p-12">
                <MessageForm />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
