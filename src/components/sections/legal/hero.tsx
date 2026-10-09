import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { legalDocs, type LegalDoc } from "@/data/legal";
import { cn } from "@/lib/utils";

export function LegalHero({ doc }: { doc: LegalDoc }) {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-12 md:pt-44 md:pb-16">
      <SectionBackdrop tone="metal" opacity={0.16} />
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="flex hero-rise items-center gap-1.5 text-sm text-fg-muted">
          <Link href="/" className="transition-colors hover:text-fg">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span>Legal</span>
          <ChevronRight className="size-3.5" aria-hidden />
          <span aria-current="page">{doc.title}</span>
        </nav>
        <h1
          className="mt-6 max-w-3xl hero-rise font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-semibold tracking-tight text-balance"
          style={{ ["--d" as string]: "0.08s" }}
        >
          <span className="text-gradient-brand">{doc.title}</span>
        </h1>
        <p
          className="mt-6 max-w-2xl hero-rise text-lg leading-relaxed text-fg-muted"
          style={{ ["--d" as string]: "0.16s" }}
        >
          {doc.intro}
        </p>
        <p
          className="mt-6 inline-flex hero-rise items-center gap-2 text-sm text-fg-subtle"
          style={{ ["--d" as string]: "0.24s" }}
        >
          <Clock className="size-4 text-orange" aria-hidden /> Last updated {doc.updated}
        </p>

        <div className="mt-10 flex hero-rise flex-wrap gap-2" style={{ ["--d" as string]: "0.3s" }}>
          {legalDocs.map((d) => (
            <Link
              key={d.slug}
              href={`/legal/${d.slug}`}
              aria-current={d.slug === doc.slug ? "page" : undefined}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors",
                d.slug === doc.slug
                  ? "border-transparent bg-gradient-brand text-white"
                  : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
              )}
            >
              {d.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
