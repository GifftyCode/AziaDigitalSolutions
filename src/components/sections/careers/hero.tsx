import { Button } from "@/components/ui/button";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SilkBackground } from "@/components/ui/silk-background";
import { roles } from "@/data/careers";

export function CareersHero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <SilkBackground className="-z-10" />
      <SectionBackdrop tone="amber" opacity={0.2} />
      <div className="container-page">
        <p className="inline-flex hero-rise items-center gap-2.5 rounded-full border border-border-strong bg-white/[0.03] py-1.5 pr-4 pl-3 text-xs font-medium text-fg-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-orange" />
          </span>
          {roles.length} open roles
        </p>
        <h1
          className="mt-7 hero-rise max-w-4xl font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          Do the best work of your career, <span className="text-gradient-brand">with people who care.</span>
        </h1>
        <p
          className="mt-6 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.18s" }}
        >
          We are a small team building software for ambitious businesses. If you like craft, clear thinking and
          ownership, come and build with us.
        </p>
        <div className="mt-10 flex hero-rise flex-wrap gap-4" style={{ ["--d" as string]: "0.28s" }}>
          <Button href="#roles" size="lg" arrow>
            See open roles
          </Button>
          <Button href="#apply" size="lg" variant="outline">
            Apply now
          </Button>
        </div>
      </div>
    </section>
  );
}
