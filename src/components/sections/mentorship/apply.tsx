"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { areaClass, Field, inputClass, selectClass } from "@/components/ui/form";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { tracks } from "@/data/mentorship";
import { easeOutExpo } from "@/lib/motion";
import { EMAIL_RE, PHONE_RE } from "@/lib/validation";
import { cn } from "@/lib/utils";

const steps = ["Track", "About you", "Your goals"] as const;
const levels = [
  "Complete beginner",
  "I have tried a little",
  "I have some experience",
  "I work in the field already",
];
const sponsors = ["I am paying myself", "My employer is paying", "A scholarship or sponsor", "Not sure yet"];

export function Apply() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({
    track: "",
    level: "",
    name: "",
    email: "",
    phone: "",
    sponsor: "",
    goals: "",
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

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0 && !f.track) e.track = "Please choose a track.";
    if (s === 1) {
      if (f.name.trim().length < 2) e.name = "Please enter your full name.";
      if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
      if (f.phone && !PHONE_RE.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
    }
    if (s === 2) {
      if (f.goals.trim().length < 20) e.goals = "Please tell us a little about your goals.";
      if (!f.consent) e.consent = "Please agree so we can contact you.";
    }
    return e;
  }
  const next = () => {
    const e = validate(step);
    setErrors(e);
    if (!Object.keys(e).length) setStep(step + 1);
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(2);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/mentorship", {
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
    <Section id="apply" className="overflow-hidden">
      <SectionBackdrop tone="amber" opacity={0.2} />
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:pt-6">
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight md:text-5xl">
            Ready to <span className="text-gradient-brand">start?</span>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-fg/85">
            Apply in three short steps. We reply within two working days to arrange a friendly chat about the
            right track for you.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-fg-muted">
            {[
              "No experience needed for most tracks",
              "Instalment plans available",
              "Teams and employers welcome",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-5 place-items-center rounded-full bg-gradient-brand text-white">
                  <Check className="size-3" aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border-strong bg-bg-elevated/80 p-6 shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-10">
          {status === "done" ? (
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
                Application received, {f.name.split(" ")[0]}.
              </h3>
              <p className="mx-auto mt-3 max-w-md text-fg-muted">
                Thank you. We will email {f.email} within two working days to arrange a short call.
              </p>
              <p className="mt-6 inline-block rounded-full border border-border-strong px-5 py-2 text-sm">
                Reference <span className="font-semibold text-orange">{ref}</span>
              </p>
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate>
              <input
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="hidden"
                value={f.honeypot}
                onChange={(e) => set("honeypot", e.target.value)}
              />
              <ol className="mb-8 flex items-center gap-2" aria-label="Progress">
                {steps.map((l, i) => (
                  <li
                    key={l}
                    className="flex flex-1 items-center gap-2"
                    aria-current={i === step ? "step" : undefined}
                  >
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold",
                        i < step
                          ? "bg-gradient-brand text-white"
                          : i === step
                            ? "border border-orange text-orange"
                            : "border border-border-strong text-fg-subtle",
                      )}
                    >
                      {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
                    </span>
                    <span
                      className={cn("hidden text-xs sm:block", i === step ? "text-fg" : "text-fg-subtle")}
                    >
                      {l}
                    </span>
                    {i < steps.length - 1 && <span aria-hidden className="h-px flex-1 bg-border-strong" />}
                  </li>
                ))}
              </ol>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                >
                  {step === 0 && (
                    <fieldset>
                      <legend className="font-display text-xl font-semibold">
                        Which track interests you?
                      </legend>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {tracks.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            aria-pressed={f.track === t.id}
                            onClick={() => set("track", t.id)}
                            className={cn(
                              "rounded-2xl border p-5 text-left transition-all duration-300",
                              f.track === t.id
                                ? "border-orange bg-orange/10 shadow-[0_14px_40px_-20px_var(--azia-orange)]"
                                : "border-border-strong hover:border-orange/60",
                            )}
                          >
                            <span className="block font-display font-semibold">{t.title}</span>
                            <span className="mt-1 block text-xs text-fg-muted">
                              {t.weeks} weeks · {t.level}
                            </span>
                          </button>
                        ))}
                      </div>
                      {errors.track && (
                        <p role="alert" className="mt-3 text-sm text-ember">
                          {errors.track}
                        </p>
                      )}
                      <div className="mt-6">
                        <Field label="Your experience so far" id="level" optional>
                          <select
                            id="level"
                            value={f.level}
                            onChange={(e) => set("level", e.target.value)}
                            className={selectClass()}
                          >
                            <option value="">Choose one</option>
                            {levels.map((l) => (
                              <option key={l}>{l}</option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    </fieldset>
                  )}
                  {step === 1 && (
                    <div className="space-y-5">
                      <h3 className="font-display text-xl font-semibold">Tell us about you</h3>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Full name" id="a-name" error={errors.name}>
                          <input
                            id="a-name"
                            autoComplete="name"
                            value={f.name}
                            onChange={(e) => set("name", e.target.value)}
                            className={inputClass(errors.name)}
                            aria-invalid={!!errors.name}
                          />
                        </Field>
                        <Field label="Email address" id="a-email" error={errors.email}>
                          <input
                            id="a-email"
                            type="email"
                            autoComplete="email"
                            value={f.email}
                            onChange={(e) => set("email", e.target.value)}
                            className={inputClass(errors.email)}
                            aria-invalid={!!errors.email}
                          />
                        </Field>
                        <Field label="Phone or WhatsApp" id="a-phone" optional error={errors.phone}>
                          <input
                            id="a-phone"
                            type="tel"
                            autoComplete="tel"
                            value={f.phone}
                            onChange={(e) => set("phone", e.target.value)}
                            className={inputClass(errors.phone)}
                            aria-invalid={!!errors.phone}
                          />
                        </Field>
                        <Field label="Who is paying?" id="a-sponsor" optional>
                          <select
                            id="a-sponsor"
                            value={f.sponsor}
                            onChange={(e) => set("sponsor", e.target.value)}
                            className={selectClass()}
                          >
                            <option value="">Choose one</option>
                            {sponsors.map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="space-y-5">
                      <h3 className="font-display text-xl font-semibold">What would you like to achieve?</h3>
                      <Field
                        label="Your goals"
                        id="a-goals"
                        error={errors.goals}
                        hint="For example the job you want, or a project you would love to build."
                      >
                        <textarea
                          id="a-goals"
                          value={f.goals}
                          onChange={(e) => set("goals", e.target.value)}
                          className={areaClass(errors.goals)}
                          aria-invalid={!!errors.goals}
                          maxLength={2000}
                        />
                      </Field>
                      <div>
                        <label className="flex items-start gap-3 text-sm text-fg-muted">
                          <input
                            type="checkbox"
                            checked={f.consent}
                            onChange={(e) => set("consent", e.target.checked)}
                            className="mt-0.5 size-4 accent-[var(--azia-orange)]"
                            aria-invalid={!!errors.consent}
                          />
                          <span>
                            I agree that Azia may contact me about this application, as described in the{" "}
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
                        <p role="alert" className="text-sm text-ember">
                          {note}
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
              <div className="mt-10 flex items-center justify-between gap-4">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="inline-flex items-center gap-2 py-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
                  >
                    <ArrowLeft className="size-4" aria-hidden /> Back
                  </button>
                ) : (
                  <span />
                )}
                {step < 2 ? (
                  <Button type="button" onClick={next}>
                    Continue <ArrowRight className="size-4" aria-hidden />
                  </Button>
                ) : (
                  <Button type="submit" disabled={status === "sending"}>
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
                      </>
                    ) : (
                      <>
                        Submit application <ArrowRight className="size-4" aria-hidden />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
