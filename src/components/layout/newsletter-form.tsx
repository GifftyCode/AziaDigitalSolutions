"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), company: form.get("company") }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="w-full max-w-md">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="flex items-center gap-3 rounded-full border border-border-strong px-5 py-3.5 text-sm text-fg"
          >
            <span className="grid size-6 place-items-center rounded-full bg-gradient-brand text-white">
              <Check className="size-3.5" aria-hidden />
            </span>
            You are on the list. Thank you.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            exit={{ opacity: 0, y: -8 }}
            className="relative"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email address"
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "newsletter-error" : undefined}
              className={cn(
                "h-14 w-full rounded-full border bg-white/[0.03] pr-16 pl-6 text-sm text-fg transition-colors outline-none placeholder:text-fg-subtle focus:border-orange",
                status === "error" ? "border-ember" : "border-border-strong",
              )}
            />
            {/* Honeypot, hidden from people and assistive tech */}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <button
              type="submit"
              disabled={status === "loading"}
              aria-label="Subscribe"
              className="absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full bg-gradient-brand text-white transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
            >
              {status === "loading" ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <ArrowRight className="size-4" aria-hidden />
              )}
            </button>
            {status === "error" && (
              <p id="newsletter-error" role="alert" className="mt-2 pl-6 text-xs text-ember">
                {message}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
