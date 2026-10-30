import { Button } from "@/components/ui/button";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SilkBackground } from "@/components/ui/silk-background";

export function SupportHero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <SilkBackground className="-z-10" />
      <SectionBackdrop tone="amber" opacity={0.2} />
      <div className="container-page">
        <p className="inline-flex hero-rise items-center gap-2.5 rounded-full border border-border-strong bg-white/[0.03] py-1.5 pr-4 pl-3 text-xs font-medium text-fg-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ade80] opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-[#4ade80]" />
          </span>
          Monitoring is running
        </p>
        <h1
          className="mt-7 hero-rise max-w-4xl font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          Something needs attention? <span className="text-gradient-brand">We are on it.</span>
        </h1>
        <p
          className="mt-6 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.18s" }}
        >
          Support for existing Azia clients. Tell us what is wrong, how urgent it is, and a real person will pick
          it up within the response time for that level.
        </p>
        <div className="mt-10 flex hero-rise flex-wrap gap-4" style={{ ["--d" as string]: "0.28s" }}>
          <Button href="#request" size="lg" arrow>
            Raise a request
          </Button>
          <Button href="#response-times" size="lg" variant="outline">
            Response times
          </Button>
        </div>
      </div>
    </section>
  );
}
