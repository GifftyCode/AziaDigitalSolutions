import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { SilkBackground } from "@/components/ui/silk-background";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Back Soon",
  description: "Azia Digital Solutions is carrying out planned maintenance and will be back shortly.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <main id="main" className="relative isolate flex min-h-dvh items-center overflow-hidden py-16">
      <SilkBackground className="-z-10" />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-10 size-[44rem] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_16%,transparent),transparent)]"
      />
      <div className="container-page text-center">
        <div className="hero-rise flex justify-center">
          <Logo prefetch={false} />
        </div>

        {/* Two rings turning around a steady centre */}
        <div aria-hidden className="hero-rise relative mx-auto mt-14 size-40" style={{ ["--d" as string]: "0.1s" }}>
          <span className="absolute inset-0 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-orange/50" />
          <span className="absolute inset-5 animate-[spin_9s_linear_infinite_reverse] rounded-full border border-dashed border-white/30" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="size-5 animate-pulse rounded-full bg-gradient-brand shadow-[0_0_30px_var(--azia-ember)]" />
          </span>
        </div>

        <h1
          className="mx-auto mt-12 hero-rise max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] leading-[1.08] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.2s" }}
        >
          We are making things <span className="text-gradient-brand">better.</span>
        </h1>
        <p
          className="mx-auto mt-6 max-w-xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.3s" }}
        >
          The site is down for planned maintenance and will be back shortly. Thank you for your patience.
        </p>

        <div
          role="presentation"
          className="mx-auto mt-10 h-1 w-full max-w-xs hero-rise overflow-hidden rounded-full bg-white/10"
          style={{ ["--d" as string]: "0.4s" }}
        >
          <span className="block h-full w-1/3 animate-track-run rounded-full bg-gradient-brand" />
        </div>

        <div className="mt-12 flex hero-rise flex-wrap justify-center gap-4" style={{ ["--d" as string]: "0.5s" }}>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:border-orange/60"
          >
            <Mail className="size-4 text-orange" aria-hidden /> {siteConfig.contact.email}
          </a>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-border-strong px-6 py-3 text-sm font-medium transition-colors hover:border-orange/60"
          >
            <MessageCircle className="size-4 text-orange" aria-hidden /> Message us on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
