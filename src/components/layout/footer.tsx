import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { companyNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { serviceGroups } from "@/data/services";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "./social-icons";

const socials = [
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "WhatsApp", href: `https://wa.me/${siteConfig.contact.whatsapp}`, Icon: WhatsAppIcon },
];

const linkClass = "inline-block py-1 text-sm text-fg-muted transition-all hover:translate-x-1 hover:text-fg";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-bg">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-52 left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-orange/15 blur-[150px]" />
        <div className="absolute -top-40 -left-40 size-[32rem] rounded-full bg-navy/40 blur-[140px]" />
      </div>

      <div className="container-page pt-20 md:pt-28">
        {/* Closing invitation + newsletter */}
        <div className="grid gap-12 border-b border-border pb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <h2 className="max-w-xl font-display text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:text-5xl">
              Have something worth <span className="text-gradient-brand">building?</span>
            </h2>
            <p className="mt-5 max-w-md text-fg-muted">
              Tell us where you want to take the business. We will tell you honestly how we would get there.
            </p>
            <Link
              href="/contact#quote"
              className="group mt-8 inline-flex items-center gap-2 font-medium text-orange"
            >
              Start a conversation
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="lg:justify-self-end">
            <p className="mb-4 text-sm font-semibold text-fg">One thoughtful email a month</p>
            <NewsletterForm />
            <p className="mt-3 text-xs text-fg-subtle">
              Practical notes on technology and growth. Unsubscribe whenever you like.
            </p>
          </Reveal>
        </div>

        {/* Link columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.6fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-fg-muted">
              We design, build and run the digital systems that help businesses grow, from Nigeria to the rest
              of the world.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-border-strong text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-black"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Company">
            <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-fg uppercase">Company</h3>
            <ul>
              {companyNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-fg uppercase">Services</h3>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {serviceGroups.map((group) => (
                <li key={group.slug}>
                  <Link href={`/services/${group.slug}`} className={linkClass}>
                    {group.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-fg uppercase">Get in touch</h3>
            <ul className="space-y-3 text-sm text-fg-muted">
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-fg">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-fg"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                <span>Mon to Fri, 9am to 6pm WAT</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden className="select-none">
        <Reveal variant="fade" className="container-page">
          <p className="bg-gradient-to-b from-white/90 via-white/25 to-transparent bg-clip-text pt-[0.08em] text-center font-display text-[clamp(6rem,27vw,26rem)] leading-[0.9] font-bold tracking-tight text-transparent">
            Azia
          </p>
        </Reveal>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-fg-subtle md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
