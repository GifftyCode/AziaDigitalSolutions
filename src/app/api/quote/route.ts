import { NextResponse } from "next/server";
import { allServices } from "@/data/services";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import {
  ALLOWED_FILE_TYPES,
  clean,
  MAX_FILE_BYTES,
  MAX_FILES,
  referenceId,
  validateContact,
} from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/** Receives the multi-step quote request (multipart, so a brief can be attached). */
export async function POST(request: Request) {
  if (rateLimited(`quote:${clientKey(request)}`))
    return fail("Too many requests. Please try again shortly.", 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (clean(form.get("company_website")))
    return NextResponse.json({ ok: true, reference: referenceId("AZ") });

  const services = form.getAll("services").map((s) => clean(s, 80));
  const valid = new Set(allServices.map((s) => s.slug));
  if (services.length === 0 || services.some((s) => !valid.has(s)))
    return fail("Please choose at least one service.");

  const details = clean(form.get("description"), 3000);
  if (details.length < 20) return fail("Please tell us a little more about your project.");

  const contact = {
    name: clean(form.get("name"), 120),
    email: clean(form.get("email"), 254),
    phone: clean(form.get("phone"), 30),
  };
  const errors = validateContact(contact);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0]);
  if (form.get("consent") !== "true") return fail("Please agree to the privacy policy.");

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) return fail(`Please attach no more than ${MAX_FILES} files.`);
  for (const f of files) {
    if (f.size > MAX_FILE_BYTES) return fail(`${f.name} is larger than 5 MB.`);
    if (!ALLOWED_FILE_TYPES.includes(f.type)) return fail(`${f.name} is not a supported file type.`);
  }

  const reference = referenceId("AZ");
  // Answers to the conditional questions (q_...) are included so the team sees the full picture.
  const answers = Object.fromEntries(
    [...form.entries()]
      .filter(([k, v]) => k.startsWith("q_") && typeof v === "string")
      .map(([k, v]) => [k, clean(v, 120)]),
  );
  const ok = await deliverLead({
    kind: "quote",
    reference,
    contact: { ...contact, company: clean(form.get("company"), 120) },
    summary: {
      services,
      businessType: clean(form.get("businessType")),
      budget: clean(form.get("budget")),
      timeline: clean(form.get("timeline")),
      description: details,
      ...answers,
      attachments: files.map((f) => `${f.name} (${Math.round(f.size / 1024)} KB)`),
    },
  });
  if (!ok) return fail("We could not send that just now. Please try again, or email us directly.", 502);
  return NextResponse.json({ ok: true, reference });
}
