"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { areaClass, Field, inputClass, selectClass } from "@/components/ui/form";
import { roles } from "@/data/careers";
import { EMAIL_RE, PHONE_RE } from "@/lib/validation";
import { ROLE_EVENT } from "./roles";

export function Apply() {
  const [f, setF] = useState({
    role: "",
    name: "",
    email: "",
    phone: "",
    link: "",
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

  useEffect(() => {
    const on = (e: Event) => setF((x) => ({ ...x, role: (e as CustomEvent<string>).detail }));
    window.addEventListener(ROLE_EVENT, on);
    return () => window.removeEventListener(ROLE_EVENT, on);
  }, []);

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!f.role) e.role = "Please choose a role.";
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
    if (f.phone && !PHONE_RE.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (!/^https?:\/\/\S+\.\S+/.test(f.link.trim())) e.link = "Please add a link starting with https://";
    if (f.message.trim().length < 20) e.message = "Please tell us a little about yourself.";
    if (!f.consent) e.consent = "Please agree so we can reply to you.";
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/careers", {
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
    <Section id="apply" className="scroll-mt-20">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-brand">Tell us about yourself</span>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-fg">
            Share a link to your work and a few lines about what you want to do next. A real person reads every
            application.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-border-strong bg-bg-elevated/70 p-7 md:p-10">
            {status === "done" ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status" className="py-8 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-brand text-white shadow-[0_20px_50px_-15px_var(--azia-ember)]">
                  <Check className="size-8" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold">Application received, {f.name.split(" ")[0]}.</h3>
                <p className="mx-auto mt-3 max-w-md text-fg-muted">
                  Thank you for applying. We will reply to {f.email} within a week.
                </p>
                <p className="mt-6 inline-block rounded-full border border-border-strong px-5 py-2 text-sm">
                  Reference <span className="font-semibold text-orange">{ref}</span>
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <input
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="hidden"
                  value={f.honeypot}
                  onChange={(e) => set("honeypot", e.target.value)}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label="Role" id="c-role" error={errors.role}>
                      <select
                        id="c-role"
                        value={f.role}
                        onChange={(e) => set("role", e.target.value)}
                        className={selectClass(errors.role)}
                        aria-invalid={!!errors.role}
                      >
                        <option value="">Choose a role</option>
                        {roles.map((r) => (
                          <option key={r.slug} value={r.slug}>
                            {r.title}
                          </option>
                        ))}
                        <option value="general">General application</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Full name" id="c-name" error={errors.name}>
                    <input id="c-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} className={inputClass(errors.name)} aria-invalid={!!errors.name} />
                  </Field>
                  <Field label="Email address" id="c-email" error={errors.email}>
                    <input id="c-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={inputClass(errors.email)} aria-invalid={!!errors.email} />
                  </Field>
                  <Field label="Phone or WhatsApp" id="c-phone" optional error={errors.phone}>
                    <input id="c-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass(errors.phone)} aria-invalid={!!errors.phone} />
                  </Field>
                  <Field label="Portfolio, CV or LinkedIn link" id="c-link" error={errors.link}>
                    <input id="c-link" type="url" inputMode="url" placeholder="https://" value={f.link} onChange={(e) => set("link", e.target.value)} className={inputClass(errors.link)} aria-invalid={!!errors.link} />
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="About you" id="c-message" error={errors.message}>
                    <textarea id="c-message" value={f.message} onChange={(e) => set("message", e.target.value)} className={areaClass(errors.message)} aria-invalid={!!errors.message} maxLength={2000} />
                  </Field>
                </div>
                <div className="mt-5">
                  <label className="flex items-start gap-3 text-sm text-fg-muted">
                    <input type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-4 accent-[var(--azia-orange)]" aria-invalid={!!errors.consent} />
                    <span>
                      I agree that Azia may store my details to consider my application, as described in the{" "}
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
                      "Send application"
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
