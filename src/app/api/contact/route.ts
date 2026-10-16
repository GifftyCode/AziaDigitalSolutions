import { NextResponse } from "next/server";
import { allServices } from "@/data/services";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { clean, referenceId, validateContact } from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/** Receives the general contact message. */
export async function POST(request: Request) {
  if (rateLimited(`contact:${clientKey(request)}`))
    return fail("Too many requests. Please try again shortly.", 429);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (clean(body.company_website)) return NextResponse.json({ ok: true, reference: referenceId("MS") });

  const contact = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    phone: clean(body.phone, 30),
  };
  const errors = validateContact(contact);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0]);
  const message = clean(body.message, 3000);
  if (message.length < 10) return fail("Please write a short message.");
  const interest = clean(body.interest, 80);
  if (interest && !allServices.some((s) => s.slug === interest))
    return fail("Please choose a valid service.");
  if (body.consent !== true) return fail("Please agree to the privacy policy.");

  const reference = referenceId("MS");
  const ok = await deliverLead({ kind: "contact", reference, contact, summary: { interest, message } });
  if (!ok) return fail("We could not send that just now. Please try again, or email us directly.", 502);
  return NextResponse.json({ ok: true, reference });
}
