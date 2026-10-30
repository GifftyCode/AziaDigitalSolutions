"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useConsent } from "./consent-provider";

const categories = [
  {
    id: "necessary",
    title: "Strictly necessary",
    text: "Keep the site secure and working, including forms and your cookie choice. Always on.",
    locked: true,
  },
  { id: "preferences", title: "Preferences", text: "Remember choices such as your time zone for bookings." },
  {
    id: "analytics",
    title: "Analytics",
    text: "Show us which pages are useful so we can improve them. Anonymous where possible.",
  },
  {
    id: "marketing",
    title: "Marketing",
    text: "Measure our advertising and show relevant ads on other sites.",
  },
] as const;

function Toggle({
  on,
  onChange,
  label,
  locked,
}: {
  on: boolean;
  onChange?: (v: boolean) => void;
  label: string;
  locked?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={locked}
      onClick={() => onChange?.(!on)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 disabled:cursor-not-allowed",
        on ? "bg-gradient-brand" : "bg-white/15",
        locked && "opacity-70",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow transition-transform duration-300",
          on && "translate-x-5",
        )}
      />
    </button>
  );
}

function Panel() {
  const { consent, closePanel, save, acceptAll, rejectAll } = useConsent();
  const [state, setState] = useState({
    preferences: consent?.preferences ?? false,
    analytics: consent?.analytics ?? false,
    marketing: consent?.marketing ?? false,
  });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>("button:not([disabled]),a[href]");
        const first = f[0],
          last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      prev?.focus();
    };
  }, [closePanel]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={closePanel}
    >
      <motion.div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-panel-title"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: easeOutExpo }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border-strong bg-bg-elevated p-7 shadow-2xl outline-none sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cookie-panel-title" className="font-display text-2xl font-semibold">
              Cookie settings
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              Choose what you are happy with. You can change this at any time from the footer. See our{" "}
              <Link
                href="/legal/cookies"
                prefetch={false}
                onClick={closePanel}
                className="text-orange underline underline-offset-2"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={closePanel}
            aria-label="Close"
            className="grid size-9 shrink-0 place-items-center rounded-full text-fg-muted hover:bg-white/10 hover:text-fg"
          >
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-6 divide-y divide-border">
          {categories.map((c) => (
            <li key={c.id} className="flex items-start justify-between gap-5 py-4">
              <div>
                <p className="font-medium">{c.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">{c.text}</p>
              </div>
              <Toggle
                label={c.title}
                locked={"locked" in c}
                on={c.id === "necessary" ? true : state[c.id as "preferences"]}
                onChange={(v) => setState((s) => ({ ...s, [c.id]: v }))}
              />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => save(state)}
            className="h-12 flex-1 rounded-full bg-gradient-brand text-sm font-semibold text-white shadow-[0_10px_30px_-12px_var(--azia-ember)] transition-transform hover:-translate-y-0.5"
          >
            Save my choices
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className="h-12 flex-1 rounded-full border border-border-strong text-sm font-semibold transition-colors hover:border-orange"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={rejectAll}
            className="h-12 flex-1 rounded-full border border-border-strong text-sm font-semibold transition-colors hover:border-orange"
          >
            Reject all
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** First-visit banner plus the preferences dialog. Accept and reject have equal prominence, as privacy rules expect. */
export function CookieBanner() {
  const { consent, ready, acceptAll, rejectAll, openPanel, panelOpen } = useConsent();
  const showBanner = ready && !consent && !panelOpen;
  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.section
            aria-label="Cookie notice"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 1.2, duration: 0.7, ease: easeOutExpo } }}
            exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
            className="fixed right-3 bottom-3 left-3 z-[65] mx-auto max-w-4xl sm:right-6 sm:bottom-5 sm:left-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-bg-elevated/95 p-5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl">
              <div
                aria-hidden
                className="absolute -top-16 -right-16 size-44 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--azia-orange)_25%,transparent),transparent)]"
              />
              <div className="relative flex items-start gap-4 lg:pr-[22rem]">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-brand text-white">
                  <Cookie className="size-5" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold">Your privacy, your choice</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    We use essential cookies to run the site. With your permission we also use analytics and
                    marketing cookies to improve it.{" "}
                    <Link href="/legal/cookies" prefetch={false} className="text-orange underline underline-offset-2">
                      Read our Cookie Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
              <div className="relative mt-5 grid grid-cols-2 gap-2.5 lg:absolute lg:top-1/2 lg:right-6 lg:mt-0 lg:w-[20rem] lg:-translate-y-1/2">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="h-11 rounded-full bg-gradient-brand text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Accept all
                </button>
                <button
                  type="button"
                  onClick={rejectAll}
                  className="h-11 rounded-full border border-border-strong text-sm font-semibold transition-colors hover:border-orange"
                >
                  Reject all
                </button>
                <button
                  type="button"
                  onClick={openPanel}
                  className="col-span-2 flex h-9 items-center justify-center gap-2 rounded-full text-sm font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  <ShieldCheck className="size-4" aria-hidden /> Customise
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      <AnimatePresence>{panelOpen && <Panel />}</AnimatePresence>
    </>
  );
}

/** Footer link that reopens the settings so a choice can be changed or withdrawn. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const { openPanel } = useConsent();
  return (
    <button type="button" onClick={openPanel} className={className}>
      Cookie settings
    </button>
  );
}
