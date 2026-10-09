"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { cn } from "@/lib/utils";
import { ConsultationForm } from "./consultation-form";
import { QuoteForm } from "./quote-form";

type Tab = "quote" | "consultation";

const next = [
  "We read your request carefully and reply within one working day.",
  "We suggest a short call to understand your goals properly.",
  "You receive a clear, itemised proposal with no surprises.",
];

/** Two tabs in one panel. The #quote and #consultation links used across the site open the matching tab. */
export function FormsSection() {
  const [tab, setTab] = useState<Tab>("quote");

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#consultation") setTab("consultation");
      else if (window.location.hash === "#quote") setTab("quote");
    };
    const id = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: "quote", label: "Request a quote" },
    { id: "consultation", label: "Book a consultation" },
  ];

  return (
    <Section id="quote" className="overflow-hidden !pt-8">
      <span id="consultation" className="absolute top-0" aria-hidden />
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <aside className="lg:pt-4">
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl">
            What happens <span className="text-gradient-brand">next</span>
          </h2>
          <ol className="mt-8 space-y-6">
            {next.map((t, i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-orange/60 font-display text-sm font-semibold text-orange">
                  {i + 1}
                </span>
                <p className="pt-1.5 leading-relaxed text-fg-muted">{t}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-10 space-y-3 text-sm text-fg-muted">
            {["Free, no-obligation advice", "Your details stay private", "Replies from a real person"].map(
              (t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-5 place-items-center rounded-full bg-gradient-brand text-white">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {t}
                </li>
              ),
            )}
          </ul>
        </aside>

        <div className="rounded-3xl border border-border-strong bg-bg-elevated/80 p-5 shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-8 md:p-10">
          <div
            role="tablist"
            aria-label="How would you like to start?"
            className="mb-8 grid grid-cols-2 gap-1 rounded-full border border-border-strong bg-white/[0.03] p-1"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                onClick={() => {
                  setTab(t.id);
                  history.replaceState(null, "", `#${t.id}`);
                }}
                className={cn(
                  "rounded-full px-3 py-3 text-sm font-semibold transition-all duration-300",
                  tab === t.id
                    ? "bg-gradient-brand text-white shadow-[0_10px_30px_-12px_var(--azia-ember)]"
                    : "text-fg-muted hover:text-fg",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
            {tab === "quote" ? <QuoteForm /> : <ConsultationForm />}
          </div>
        </div>
      </div>
    </Section>
  );
}
