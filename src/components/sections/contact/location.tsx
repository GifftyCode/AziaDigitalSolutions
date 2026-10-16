import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/**
 * Stylised map panel. A third-party map is not loaded here so no tracking scripts run before consent;
 * the button opens Google Maps instead. TODO(client): confirm the office address and exact map link.
 */
export function Location() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.address)}`;
  return (
    <Section className="overflow-hidden !pt-0">
      <div className="container-page">
        <Reveal
          variant="scale"
          className="relative grid overflow-hidden rounded-[2rem] border border-border-strong bg-bg-elevated/70 md:grid-cols-[1fr_1.2fr]"
        >
          <div className="relative z-10 p-8 md:p-12">
            <h2 className="font-display text-3xl font-bold tracking-tight">Find us</h2>
            <p className="mt-4 flex items-start gap-3 text-fg-muted">
              <MapPin className="mt-0.5 size-5 shrink-0 text-orange" aria-hidden />{" "}
              {siteConfig.contact.address}
            </p>
            <p className="mt-3 flex items-start gap-3 text-fg-muted">
              <Clock className="mt-0.5 size-5 shrink-0 text-orange" aria-hidden /> Monday to Friday, 9am to
              6pm West Africa Time
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg-muted">
              We work with clients across Nigeria and around the world. Most meetings happen by video, and we
              are glad to host you in person by appointment.
            </p>
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 py-2 font-semibold text-orange"
            >
              Open in Google Maps{" "}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
          <div aria-hidden className="relative min-h-64 overflow-hidden bg-[#0a0c18]">
            <svg
              viewBox="0 0 600 400"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 size-full"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="rgb(255 255 255 / 0.05)" />
                </pattern>
                <linearGradient id="road" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f58a2e" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#463859" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <rect width="600" height="400" fill="url(#grid)" />
              <path
                d="M-20 300 C140 250 220 330 340 250 S520 130 640 170"
                fill="none"
                stroke="url(#road)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M120 -10 C160 120 140 200 230 420"
                fill="none"
                stroke="rgb(255 255 255 / 0.1)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M360 -10 C380 90 460 120 620 80"
                fill="none"
                stroke="rgb(255 255 255 / 0.08)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {[
                [90, 80, 70, 50],
                [430, 230, 90, 60],
                [250, 60, 60, 40],
                [60, 330, 80, 40],
              ].map(([x, y, w, h]) => (
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="8"
                  fill="rgb(255 255 255 / 0.04)"
                />
              ))}
            </svg>
            <div className="absolute top-[46%] left-[54%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-6 animate-ping rounded-full bg-orange/30 [animation-duration:2.6s]" />
              <span className="relative grid size-12 place-items-center rounded-full bg-gradient-brand text-white shadow-[0_14px_40px_-8px_var(--azia-ember)]">
                <MapPin className="size-6" />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
