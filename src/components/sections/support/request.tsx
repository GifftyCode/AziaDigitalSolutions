"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { areaClass, Field, inputClass } from "@/components/ui/form";
import { priorities } from "@/data/support";
import { EMAIL_RE, PHONE_RE } from "@/lib/validation";
import { cn } from "@/lib/utils";

export function Request() {
  const [f, setF] = useState({
    priority: "normal",
    name: "",
    email: "",
    phone: "",
    company: "",
    product: "",
    message: "",
    consent: false,
    honeypot: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [note, setNote] = useState("");
  const [ref, setRef] = useState("");
  const set = (k: keyof typeof f, v: string | boolean) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };
  const current = priorities.find((p) => p.id === f.priority)!;

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
    if (f.phone && !PHONE_RE.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (f.product.trim().length < 2) e.product = "Tell us which website or product this is about.";
    if (f.message.trim().length < 15) e.message = "Please describe the issue in a little more detail.";
    if (!f.consent) e.consent = "Please agree so we can reply to you.";
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, company_website: f.honeypot }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setRef(json.reference);
      setStatus("done");
    } catch (err) {
      setNote(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <Section id="request" className="scroll-mt-20">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Raise a support request</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg">
            The more detail you give, the faster we can fix it. Include the page, what you expected and what
            happened instead.
          </p>
          <p className="mt-6 max-w-sm rounded-2xl border border-border-strong bg-white/[0.03] p-4 text-sm text-fg-muted">
            Selected: <span className="font-semibold text-fg">{current.label}</span>. Our target is{" "}
            <span className="font-semibold text-orange">{current.target.toLowerCase()}</span>.
            {f.priority === "critical" && " For critical issues, please also call or message us on WhatsApp."}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-border-strong bg-bg-elevated/70 p-7 md:p-10">
            {status === "done" ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status" className="py-8 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-brand text-white shadow-[0_20px_50px_-15px_var(--azia-ember)]">
                  <Check className="size-8" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold">Request logged, {f.name.split(" ")[0]}.</h3>
                <p className="mx-auto mt-3 max-w-md text-fg-muted">
                  We have it. Our target for this request is {current.target.toLowerCase()}. A confirmation is on its
                  way to {f.email}.
                </p>
                <p className="mt-6 inline-block rounded-full border border-border-strong px-5 py-2 text-sm">
                  Reference <span className="font-semibold text-orange">{ref}</span>
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.honeypot} onChange={(e) => set("honeypot", e.target.value)} />
                <fieldset>
                  <legend className="mb-3 text-sm font-medium">How urgent is it?</legend>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {priorities.map((p) => (
                      <label
                        key={p.id}
                        className={cn(
                          "cursor-pointer rounded-xl border px-3 py-3 text-center text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-orange",
                          f.priority === p.id ? "border-orange bg-orange/10 text-fg" : "border-border-strong text-fg-muted hover:text-fg",
                        )}
                      >
                        <input type="radio" name="priority" value={p.id} checked={f.priority === p.id} onChange={() => set("priority", p.id)} className="sr-only" />
                        {p.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" id="s-name" error={errors.name}>
                    <input id="s-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} className={inputClass(errors.name)} aria-invalid={!!errors.name} />
                  </Field>
                  <Field label="Email address" id="s-email" error={errors.email}>
                    <input id="s-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={inputClass(errors.email)} aria-invalid={!!errors.email} />
                  </Field>
                  <Field label="Phone or WhatsApp" id="s-phone" optional error={errors.phone}>
                    <input id="s-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass(errors.phone)} aria-invalid={!!errors.phone} />
                  </Field>
                  <Field label="Company" id="s-company" optional>
                    <input id="s-company" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} className={inputClass()} />
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="Website or product affected" id="s-product" error={errors.product} hint="For example, your website address or app name.">
                    <input id="s-product" value={f.product} onChange={(e) => set("product", e.target.value)} className={inputClass(errors.product)} aria-invalid={!!errors.product} />
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="What is happening?" id="s-message" error={errors.message}>
                    <textarea id="s-message" value={f.message} onChange={(e) => set("message", e.target.value)} className={areaClass(errors.message)} aria-invalid={!!errors.message} maxLength={3000} />
                  </Field>
                </div>
                <div className="mt-5">
                  <label className="flex items-start gap-3 text-sm text-fg-muted">
                    <input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-4 accent-[var(--azia-orange)]" aria-invalid={!!errors.consent} />
                    <span>
                      I agree that Azia may contact me about this request, as described in the{" "}
                      <Link href="/legal/privacy" target="_blank" className="text-orange underline underline-offset-2 hover:text-fg">
                        privacy policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1.5 text-xs text-ember">
                      {errors.consent}
                    </p>
                  )}
                </div>
                {status === "error" && (
                  <p role="alert" className="mt-4 text-sm text-ember">
                    {note}
                  </p>
                )}
                <div className="mt-8 flex justify-end">
                  <Button type="submit" disabled={status === "sending"}>
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
                      </>
                    ) : (
                      "Send request"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
