"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Download, Loader2, X } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/tilt";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Field, inputClass } from "@/components/ui/form";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { resources } from "@/data/articles";
import { EMAIL_RE } from "@/lib/validation";
import { easeOutExpo } from "@/lib/motion";

function Gate({ id, onClose }: { id: string; onClose: () => void }) {
  const r = resources.find((x) => x.id === id)!;
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");
  const [consentErr, setConsentErr] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setConsentErr("");
    if (!EMAIL_RE.test(email.trim())) return setErr("Please enter a valid email address.");
    if (!consent) return setConsentErr("Please agree to receive the resource by email.");
    setState("sending");
    try {
      const res = await fetch("/api/resource", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resource: id, email, consent, company_website: hp }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong.");
      setState("idle");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: easeOutExpo }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-border-strong bg-bg-elevated p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 grid size-9 place-items-center rounded-full text-fg-muted hover:bg-white/10 hover:text-fg"
        >
          <X className="size-5" />
        </button>
        {state === "done" ? (
          <div role="status" className="py-4 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-gradient-brand text-white">
              <Check className="size-7" aria-hidden />
            </span>
            <h3 id="gate-title" className="mt-5 font-display text-xl font-semibold">
              Check your inbox
            </h3>
            <p className="mt-2 text-sm text-fg-muted">
              We will email {email} with &ldquo;{r.title}&rdquo;.
            </p>
            <Button type="button" onClick={onClose} className="mt-6" variant="outline" size="sm">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="text-xs font-semibold tracking-[0.15em] text-orange uppercase">{r.tag}</p>
            <h3 id="gate-title" className="mt-2 font-display text-xl font-semibold">
              {r.title}
            </h3>
            <p className="mt-2 text-sm text-fg-muted">
              Enter your email and we will send it straight to you.
            </p>
            <input
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
            <div className="mt-6">
              <Field label="Email address" id="gate-email" error={err}>
                <input
                  id="gate-email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErr("");
                  }}
                  className={inputClass(err)}
                />
              </Field>
            </div>
            <label className="mt-4 flex items-start gap-3 text-sm text-fg-muted">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setErr("");
                }}
                className="mt-0.5 size-4 accent-[var(--azia-orange)]"
              />
              <span>
                Email me this resource and occasional useful articles. I can unsubscribe at any time.
              </span>
            </label>
            {consentErr && (
              <p role="alert" className="mt-1.5 text-xs text-ember">
                {consentErr}
              </p>
            )}
            <Button type="submit" disabled={state === "sending"} className="mt-6 w-full">
              {state === "sending" ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
                </>
              ) : (
                <>
                  <Download className="size-4" aria-hidden /> Send it to me
                </>
              )}
            </Button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Resources() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Section className="overflow-hidden">
      <SectionBackdrop tone="amber" opacity={0.14} />
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Free <span className="text-gradient-brand">guides and templates</span>
          </h2>
          <p className="mt-5 leading-relaxed text-fg/85">
            Practical tools we use ourselves. Free, and sent straight to your inbox.
          </p>
        </Reveal>
        <RevealGroup className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
          {resources.map((r) => (
            <RevealItem key={r.id}>
              <Tilt max={6} className="h-full rounded-3xl">
                <div className="flex h-full flex-col rounded-3xl border border-border-strong bg-bg-elevated/80 p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gradient-brand text-white">
                    <Download className="size-5" aria-hidden />
                  </span>
                  <p className="mt-6 text-xs font-semibold tracking-[0.15em] text-orange uppercase">
                    {r.tag}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{r.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{r.text}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-6 w-full"
                    onClick={() => setOpen(r.id)}
                  >
                    Get it free
                  </Button>
                </div>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <AnimatePresence>{open && <Gate id={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
}
