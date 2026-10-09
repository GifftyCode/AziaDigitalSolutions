"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, Check, Clock, Globe2, Loader2, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { areaClass, Field, inputClass, selectClass } from "@/components/ui/form";
import { consultationTopics, timezones } from "@/data/quote";
import { easeOutExpo } from "@/lib/motion";
import { EMAIL_RE, PHONE_RE } from "@/lib/validation";
import { cn } from "@/lib/utils";

/** Consultations run on West Africa Time (UTC+1, no daylight saving) between 9am and 5pm, weekdays. */
const WAT_OFFSET_HOURS = 1;
const START_HOURS = [9, 10, 11, 12, 14, 15, 16];
const DAYS_AHEAD = 10;
const MIN_NOTICE_MS = 4 * 60 * 60 * 1000;

function slotsForDay(ymd: [number, number, number]) {
  return START_HOURS.map((h) => new Date(Date.UTC(ymd[0], ymd[1] - 1, ymd[2], h - WAT_OFFSET_HOURS)));
}

function nextWeekdays(nowMs: number) {
  const out: [number, number, number][] = [];
  const now = new Date(nowMs + WAT_OFFSET_HOURS * 3600_000);
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  while (out.length < DAYS_AHEAD + 2) {
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6) out.push([d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]);
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
}

const fmtTime = (d: Date, tz: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(d);
const fmtDay = (d: Date, tz: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: tz }).format(
    d,
  );
const fmtFull = (d: Date, tz: string) =>
  new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: tz,
  }).format(d);

export function ConsultationForm() {
  // Dates and the visitor's time zone depend on their clock, so they are read after the page loads.
  const [now, setNow] = useState<number | null>(null);
  const [tz, setTz] = useState("Africa/Lagos");
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setNow(Date.now());
      setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Lagos");
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const zones = useMemo(() => (timezones.includes(tz) ? timezones : [tz, ...timezones]), [tz]);
  // Only days that still have bookable times are offered, so late in the day we start tomorrow.
  const days = useMemo(
    () =>
      now === null
        ? []
        : nextWeekdays(now)
            .filter((d) => slotsForDay(d).some((x) => x.getTime() > now + MIN_NOTICE_MS))
            .slice(0, DAYS_AHEAD),
    [now],
  );
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<Date | null>(null);
  const [f, setF] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "",
    notes: "",
    consent: false,
    honeypot: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  const daySlots =
    now === null || days.length === 0
      ? []
      : slotsForDay(days[dayIdx]).filter((s) => s.getTime() > now + MIN_NOTICE_MS);
  const set = (k: keyof typeof f, v: string | boolean) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  function validate() {
    const e: Record<string, string> = {};
    if (!slot) e.slot = "Please choose a time.";
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
    if (f.phone && !PHONE_RE.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (!f.consent) e.consent = "Please agree so we can contact you about this booking.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.values(e).some(Boolean) || !slot) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slot: slot.toISOString(),
          timezone: tz,
          name: f.name,
          email: f.email,
          phone: f.phone,
          topic: f.topic,
          notes: f.notes,
          consent: f.consent,
          company_website: f.honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setReference(json.reference);
      setStatus("done");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (now === null) {
    return <div aria-busy className="h-[28rem] animate-pulse rounded-2xl bg-white/[0.03]" />;
  }

  if (status === "done" && slot) {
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
          You are booked in, {f.name.split(" ")[0]}.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-fg-muted">
          {fmtFull(slot, tz)} ({tz.replace("_", " ")}). We will email {f.email} to confirm, with the video
          link.
        </p>
        <p className="mt-6 inline-block rounded-full border border-border-strong px-5 py-2 text-sm">
          Reference <span className="font-semibold text-orange">{reference}</span>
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
      <h3 className="font-display text-xl font-semibold">Pick a time that suits you</h3>
      <p className="mt-1 flex items-center gap-2 text-sm text-fg-muted">
        <Video className="size-4 text-orange" aria-hidden /> 30-minute video call, free of charge.
      </p>

      <div className="mt-6">
        <Field label="Your time zone" id="tz">
          <div className="relative">
            <Globe2
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-subtle"
              aria-hidden
            />
            <select
              id="tz"
              value={tz}
              onChange={(e) => {
                setTz(e.target.value);
                setSlot(null);
              }}
              className={cn(selectClass(), "pl-11")}
            >
              {zones.map((z) => (
                <option key={z} value={z}>
                  {z.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
        </Field>
      </div>

      <div className="mt-6">
        <p className="mb-2.5 flex items-center gap-2 text-sm font-medium">
          <Calendar className="size-4 text-orange" aria-hidden /> Day
        </p>
        <div
          className="flex [scrollbar-width:thin] gap-2 overflow-x-auto pb-2"
          role="radiogroup"
          aria-label="Choose a day"
        >
          {days.map((d, i) => {
            const date = slotsForDay(d)[0];
            const on = i === dayIdx;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setDayIdx(i);
                  setSlot(null);
                }}
                className={cn(
                  "shrink-0 rounded-xl border px-4 py-3 text-center text-sm transition-all",
                  on
                    ? "border-transparent bg-gradient-brand text-white"
                    : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
                )}
              >
                {fmtDay(date, "Africa/Lagos")}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2.5 flex items-center gap-2 text-sm font-medium">
          <Clock className="size-4 text-orange" aria-hidden /> Time
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={dayIdx + tz}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
            role="radiogroup"
            aria-label="Choose a time"
          >
            {daySlots.length === 0 && (
              <p className="col-span-full text-sm text-fg-muted">
                No times left on this day. Please choose another.
              </p>
            )}
            {daySlots.map((s) => {
              const on = slot?.getTime() === s.getTime();
              return (
                <button
                  key={s.toISOString()}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setSlot(s);
                    setErrors((e) => ({ ...e, slot: "" }));
                  }}
                  className={cn(
                    "rounded-xl border py-3 text-sm transition-all",
                    on
                      ? "border-transparent bg-gradient-brand text-white shadow-[0_10px_30px_-12px_var(--azia-ember)]"
                      : "border-border-strong text-fg-muted hover:border-orange hover:text-fg",
                  )}
                >
                  {fmtTime(s, tz)}
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
        {errors.slot && (
          <p role="alert" className="mt-2 text-xs text-ember">
            {errors.slot}
          </p>
        )}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="c-name" error={errors.name}>
          <input
            id="c-name"
            autoComplete="name"
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputClass(errors.name)}
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Email address" id="c-email" error={errors.email}>
          <input
            id="c-email"
            type="email"
            autoComplete="email"
            value={f.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass(errors.email)}
            aria-invalid={!!errors.email}
          />
        </Field>
        <Field label="Phone or WhatsApp" id="c-phone" optional error={errors.phone}>
          <input
            id="c-phone"
            type="tel"
            autoComplete="tel"
            value={f.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass(errors.phone)}
            aria-invalid={!!errors.phone}
          />
        </Field>
        <Field label="What would you like to discuss?" id="c-topic" optional>
          <select
            id="c-topic"
            value={f.topic}
            onChange={(e) => set("topic", e.target.value)}
            className={selectClass()}
          >
            <option value="">Choose a topic</option>
            {consultationTopics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field label="Anything we should know beforehand?" id="c-notes" optional>
          <textarea
            id="c-notes"
            value={f.notes}
            onChange={(e) => set("notes", e.target.value)}
            className={cn(areaClass(), "min-h-24")}
            maxLength={1000}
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
            I agree that Azia may contact me about this booking, as described in the{" "}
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
          {message}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-fg-muted">
          {slot ? (
            <>
              Selected: <span className="font-medium text-fg">{fmtFull(slot, tz)}</span>
            </>
          ) : (
            "No time selected yet"
          )}
        </p>
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Booking
            </>
          ) : (
            "Book my consultation"
          )}
        </Button>
      </div>
    </form>
  );
}
