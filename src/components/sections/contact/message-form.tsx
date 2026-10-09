"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { areaClass, Field, inputClass, selectClass } from "@/components/ui/form";
import { serviceGroups } from "@/data/services";
import { EMAIL_RE, PHONE_RE } from "@/lib/validation";

export function MessageForm() {
  const [f, setF] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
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

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
    if (f.phone && !PHONE_RE.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (f.message.trim().length < 10) e.message = "Please write a short message.";
    if (!f.consent) e.consent = "Please agree so we can reply to you.";
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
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

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="py-10 text-center"
      >
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-brand text-white shadow-[0_20px_50px_-15px_var(--azia-ember)]">
          <Check className="size-8" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold">
          Message received, {f.name.split(" ")[0]}.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-fg-muted">
          Thank you for getting in touch. We will reply to {f.email} within one working day.
        </p>
        <p className="mt-6 inline-block rounded-full border border-border-strong px-5 py-2 text-sm">
          Reference <span className="font-semibold text-orange">{ref}</span>
        </p>
      </motion.div>
    );
  }

  return (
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
      <h3 className="font-display text-xl font-semibold">Send us a message</h3>
      <p className="mt-1 text-sm text-fg-muted">Questions, ideas or just a hello. We read every message.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="m-name" error={errors.name}>
          <input
            id="m-name"
            autoComplete="name"
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputClass(errors.name)}
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Email address" id="m-email" error={errors.email}>
          <input
            id="m-email"
            type="email"
            autoComplete="email"
            value={f.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass(errors.email)}
            aria-invalid={!!errors.email}
          />
        </Field>
        <Field label="Phone or WhatsApp" id="m-phone" optional error={errors.phone}>
          <input
            id="m-phone"
            type="tel"
            autoComplete="tel"
            value={f.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass(errors.phone)}
            aria-invalid={!!errors.phone}
          />
        </Field>
        <Field label="Service you are interested in" id="m-interest" optional>
          <select
            id="m-interest"
            value={f.interest}
            onChange={(e) => set("interest", e.target.value)}
            className={selectClass()}
          >
            <option value="">Not sure yet</option>
            {serviceGroups.map((g) => (
              <optgroup key={g.slug} label={g.title}>
                {g.services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field label="Your message" id="m-message" error={errors.message}>
          <textarea
            id="m-message"
            value={f.message}
            onChange={(e) => set("message", e.target.value)}
            className={areaClass(errors.message)}
            aria-invalid={!!errors.message}
            maxLength={3000}
          />
        </Field>
      </div>
      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-fg-muted">
          <input
            type="checkbox"
            checked={f.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 size-4 accent-[var(--azia-orange)]"
            aria-invalid={!!errors.consent}
          />
          <span>
            I agree that Azia may contact me about this message, as described in the{" "}
            <Link
              href="/legal/privacy"
              target="_blank"
              className="text-orange underline underline-offset-2 hover:text-fg"
            >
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
            "Send message"
          )}
        </Button>
      </div>
    </form>
  );
}
