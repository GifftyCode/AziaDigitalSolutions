"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, FileText, Loader2, Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { areaClass, Field, inputClass, selectClass } from "@/components/ui/form";
import { budgets, businessTypes, conditionalQuestions, timelines } from "@/data/quote";
import { serviceGroups } from "@/data/services";
import { easeOutExpo } from "@/lib/motion";
import { ALLOWED_FILE_TYPES, EMAIL_RE, MAX_FILE_BYTES, MAX_FILES, PHONE_RE } from "@/lib/validation";
import { cn } from "@/lib/utils";

const steps = ["Services", "Project", "Budget", "Details"] as const;
type Errors = Record<string, string>;

const initial = {
  services: [] as string[],
  answers: {} as Record<string, string>,
  businessType: "",
  description: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  phone: "",
  company: "",
  consent: false,
  honeypot: "",
};

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof typeof initial>(k: K, v: (typeof initial)[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => {
      if (!e[k as string]) return e;
      const rest = { ...e };
      delete rest[k as string];
      return rest;
    });
  };

  const activeGroups = serviceGroups.filter((g) => g.services.some((s) => data.services.includes(s.slug)));

  function validate(s: number): Errors {
    const e: Errors = {};
    if (s === 0 && data.services.length === 0) e.services = "Please choose at least one service.";
    if (s === 1) {
      if (!data.businessType) e.businessType = "Please choose the option that fits best.";
      if (data.description.trim().length < 20)
        e.description = "Please tell us a little more (at least a couple of sentences).";
    }
    if (s === 3) {
      if (data.name.trim().length < 2) e.name = "Please enter your full name.";
      if (!EMAIL_RE.test(data.email.trim())) e.email = "Please enter a valid email address.";
      if (data.phone && !PHONE_RE.test(data.phone.trim())) e.phone = "Please enter a valid phone number.";
      if (!data.consent) e.consent = "Please agree so we can contact you about this request.";
    }
    return e;
  }

  function go(next: number) {
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function onNext() {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length === 0) go(step + 1);
  }

  function onFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    let problem = "";
    for (const f of Array.from(list)) {
      if (next.length >= MAX_FILES) problem = `You can attach up to ${MAX_FILES} files.`;
      else if (f.size > MAX_FILE_BYTES) problem = `${f.name} is larger than 5 MB.`;
      else if (!ALLOWED_FILE_TYPES.includes(f.type))
        problem = `${f.name} is not a supported type (PDF, Word, PNG or JPG).`;
      else next.push(f);
    }
    setFiles(next);
    setErrors((e) => ({ ...e, files: problem }));
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(3);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    const body = new FormData();
    data.services.forEach((s) => body.append("services", s));
    body.set("businessType", data.businessType);
    body.set("description", data.description);
    body.set("budget", data.budget);
    body.set("timeline", data.timeline);
    body.set("name", data.name);
    body.set("email", data.email);
    body.set("phone", data.phone);
    body.set("company", data.company);
    body.set("consent", String(data.consent));
    body.set("company_website", data.honeypot);
    Object.entries(data.answers).forEach(([k, v]) => body.set(k, v));
    files.forEach((f) => body.append("files", f));
    try {
      const res = await fetch("/api/quote", { method: "POST", body });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setReference(json.reference);
      setStatus("done");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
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
        <h3 className="mt-6 font-display text-2xl font-semibold">Thank you, {data.name.split(" ")[0]}.</h3>
        <p className="mx-auto mt-3 max-w-md text-fg-muted">
          We have your request. A member of our team will review it and reply to {data.email} within one
          working day.
        </p>
        <p className="mt-6 inline-block rounded-full border border-border-strong px-5 py-2 text-sm">
          Reference <span className="font-semibold text-orange">{reference}</span>
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div ref={topRef} />
      {/* Honeypot, hidden from people and assistive tech */}
      <input
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
        value={data.honeypot}
        onChange={(e) => set("honeypot", e.target.value)}
      />

      <ol className="mb-8 flex items-center gap-2" aria-label="Progress">
        {steps.map((label, i) => (
          <li
            key={label}
            className="flex flex-1 items-center gap-2"
            aria-current={i === step ? "step" : undefined}
          >
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors",
                i < step
                  ? "bg-gradient-brand text-white"
                  : i === step
                    ? "border border-orange text-orange"
                    : "border border-border-strong text-fg-subtle",
              )}
            >
              {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className={cn("hidden text-xs sm:block", i === step ? "text-fg" : "text-fg-subtle")}>
              {label}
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
              <legend className="font-display text-xl font-semibold">What do you need help with?</legend>
              <p className="mt-1 text-sm text-fg-muted">Choose everything that applies.</p>
              <div className="mt-6 space-y-6">
                {serviceGroups.map((g) => (
                  <div key={g.slug}>
                    <p className="mb-2.5 text-xs font-semibold tracking-[0.15em] text-fg-subtle uppercase">
                      {g.title}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {g.services.map((s) => {
                        const on = data.services.includes(s.slug);
                        return (
                          <button
                            key={s.slug}
                            type="button"
                            aria-pressed={on}
                            onClick={() =>
                              set(
                                "services",
                                on ? data.services.filter((x) => x !== s.slug) : [...data.services, s.slug],
                              )
                            }
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-all duration-300",
                              on
                                ? "border-transparent bg-gradient-brand text-white"
                                : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
                            )}
                          >
                            {on && <Check className="size-3.5" aria-hidden />}
                            {s.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              {errors.services && (
                <p role="alert" className="mt-4 text-sm text-ember">
                  {errors.services}
                </p>
              )}
            </fieldset>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h3 className="font-display text-xl font-semibold">Tell us about the project</h3>
              <Field label="What best describes you?" id="businessType" error={errors.businessType}>
                <select
                  id="businessType"
                  value={data.businessType}
                  onChange={(e) => set("businessType", e.target.value)}
                  className={selectClass(errors.businessType)}
                  aria-invalid={!!errors.businessType}
                >
                  <option value="">Choose one</option>
                  {businessTypes.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
              {activeGroups.map((g) => {
                const q = conditionalQuestions[g.slug];
                if (!q) return null;
                return (
                  <Field key={q.id} label={q.label} id={q.id} optional>
                    <select
                      id={q.id}
                      value={data.answers[q.id] ?? ""}
                      onChange={(e) => set("answers", { ...data.answers, [q.id]: e.target.value })}
                      className={selectClass()}
                    >
                      <option value="">Choose one</option>
                      {q.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                );
              })}
              <Field
                label="Describe your project"
                id="description"
                error={errors.description}
                hint="What are you trying to achieve, and for whom?"
              >
                <textarea
                  id="description"
                  value={data.description}
                  onChange={(e) => set("description", e.target.value)}
                  className={areaClass(errors.description)}
                  aria-invalid={!!errors.description}
                  maxLength={3000}
                />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h3 className="font-display text-xl font-semibold">Budget and timing</h3>
              <p className="-mt-2 text-sm text-fg-muted">
                Both are optional and approximate. They help us suggest the right approach.
              </p>
              <Field label="Budget range" id="budget" optional hint="Any currency is fine. We will convert.">
                <select
                  id="budget"
                  value={data.budget}
                  onChange={(e) => set("budget", e.target.value)}
                  className={selectClass()}
                >
                  <option value="">Choose a range</option>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
              <Field label="When would you like to start?" id="timeline" optional>
                <select
                  id="timeline"
                  value={data.timeline}
                  onChange={(e) => set("timeline", e.target.value)}
                  className={selectClass()}
                >
                  <option value="">Choose one</option>
                  {timelines.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <div>
                <p className="mb-2 flex items-baseline justify-between text-sm font-medium">
                  <span>Attach a brief</span>
                  <span className="text-xs font-normal text-fg-subtle">Optional</span>
                </p>
                <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-border-strong px-4 py-8 text-center text-sm text-fg-muted transition-colors hover:border-orange hover:text-fg">
                  <Paperclip className="size-5 text-orange" aria-hidden />
                  <span>Click to choose files</span>
                  <span className="text-xs text-fg-subtle">
                    PDF, Word, PNG or JPG. Up to 3 files, 5 MB each.
                  </span>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                    className="sr-only"
                    onChange={(e) => {
                      onFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
                {errors.files && (
                  <p role="alert" className="mt-2 text-xs text-ember">
                    {errors.files}
                  </p>
                )}
                {files.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {files.map((f) => (
                      <li
                        key={f.name}
                        className="flex items-center gap-3 rounded-lg border border-border bg-white/[0.03] px-3 py-2 text-sm"
                      >
                        <FileText className="size-4 shrink-0 text-orange" aria-hidden />
                        <span className="min-w-0 flex-1 truncate">{f.name}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${f.name}`}
                          onClick={() => setFiles(files.filter((x) => x !== f))}
                          className="text-fg-muted hover:text-ember"
                        >
                          <X className="size-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h3 className="font-display text-xl font-semibold">How can we reach you?</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" id="name" error={errors.name}>
                  <input
                    id="name"
                    autoComplete="name"
                    value={data.name}
                    onChange={(e) => set("name", e.target.value)}
                    className={inputClass(errors.name)}
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Email address" id="email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={data.email}
                    onChange={(e) => set("email", e.target.value)}
                    className={inputClass(errors.email)}
                    aria-invalid={!!errors.email}
                  />
                </Field>
                <Field label="Phone or WhatsApp" id="phone" optional error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={data.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className={inputClass(errors.phone)}
                    aria-invalid={!!errors.phone}
                  />
                </Field>
                <Field label="Company" id="company" optional>
                  <input
                    id="company"
                    autoComplete="organization"
                    value={data.company}
                    onChange={(e) => set("company", e.target.value)}
                    className={inputClass()}
                  />
                </Field>
              </div>
              <div className="rounded-xl border border-border bg-white/[0.03] p-4 text-sm text-fg-muted">
                <span className="font-medium text-fg">Your request:</span>{" "}
                {data.services
                  .map((s) => serviceGroups.flatMap((g) => g.services).find((x) => x.slug === s)?.title)
                  .join(", ")}
              </div>
              <div>
                <label className="flex items-start gap-3 text-sm text-fg-muted">
                  <input
                    type="checkbox"
                    checked={data.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    className="mt-0.5 size-4 accent-[var(--azia-orange)]"
                    aria-invalid={!!errors.consent}
                  />
                  <span>
                    I agree that Azia may contact me about this request, as described in the{" "}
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
                  {message}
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
            onClick={() => go(step - 1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4" aria-hidden /> Back
          </button>
        ) : (
          <span />
        )}
        {step < steps.length - 1 ? (
          <Button type="button" onClick={onNext}>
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
                Send request <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
