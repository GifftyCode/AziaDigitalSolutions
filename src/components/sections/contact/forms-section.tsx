"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, FileText, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ConsultationForm } from "./consultation-form";
import { MessageForm } from "./message-form";

type Tab = "message" | "consultation";

/** Two tabs: a general message and a consultation booking. #consultation opens the booking tab. */
export function FormsSection() {
  const [tab, setTab] = useState<Tab>("message");

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#consultation") setTab("consultation");
      else if (window.location.hash === "#message") setTab("message");
    };
    const id = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: "message", label: "Send a message" },
    { id: "consultation", label: "Book a consultation" },
  ];

  return (
    <Section id="message" className="overflow-hidden !pt-8">
      <span id="consultation" className="absolute top-0" aria-hidden />
      <SectionBackdrop tone="metal" opacity={0.18} />
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <aside className="space-y-5 lg:pt-4">
          <div className="relative overflow-hidden rounded-3xl border border-orange/40 bg-gradient-to-br from-orange/15 via-bg-elevated to-bg-elevated p-7">
            <span
              aria-hidden
              className="absolute -top-10 -right-10 size-40 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_30%,transparent),transparent)]"
            />
            <span className="relative grid size-11 place-items-center rounded-xl bg-gradient-brand text-white">
              <FileText className="size-5" aria-hidden />
            </span>
            <h2 className="relative mt-5 font-display text-2xl font-semibold">Looking for a price?</h2>
            <p className="relative mt-2 text-sm leading-relaxed text-fg-muted">
              Tell us about your project in a few guided steps and receive a clear, itemised proposal.
            </p>
            <Button href="/quote" size="sm" arrow className="relative mt-5">
              Request a quote
            </Button>
          </div>

          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent("Hello Azia, I would like to talk about a project.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-3xl border border-border-strong bg-bg-elevated/70 p-6 transition-colors hover:border-orange/50"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-orange">
              <MessageCircle className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold">Prefer WhatsApp?</span>
              <span className="block text-sm text-fg-muted">Chat with us directly.</span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-5 shrink-0 text-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <div className="flex items-start gap-4 rounded-3xl border border-border-strong bg-bg-elevated/70 p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-orange">
              <Clock className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-display text-lg font-semibold">Business hours</p>
              <p className="text-sm text-fg-muted">
                Monday to Friday, 9am to 6pm West Africa Time. We reply to every message within one working
                day.
              </p>
            </div>
          </div>
        </aside>

        <div className="rounded-3xl border border-border-strong bg-bg-elevated/80 p-5 shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-8 md:p-10">
          <div
            role="tablist"
            aria-label="How would you like to reach us?"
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
            {tab === "message" ? <MessageForm /> : <ConsultationForm />}
          </div>
        </div>
      </div>
    </Section>
  );
}
