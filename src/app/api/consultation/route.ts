import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { clean, referenceId, validateContact } from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/** Receives a consultation booking. The slot is an ISO instant (UTC) so time zones never get ambiguous. */
export async function POST(request: Request) {
  if (rateLimited(`consult:${clientKey(request)}`))
    return fail("Too many requests. Please try again shortly.", 429);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (clean(body.company_website)) return NextResponse.json({ ok: true, reference: referenceId("CB") });

  const slot = new Date(clean(body.slot, 40));
  if (Number.isNaN(slot.getTime()) || slot.getTime() < Date.now() + 2 * 60 * 60 * 1000) {
    return fail("Please choose a time at least two hours from now.");
  }
  const contact = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    phone: clean(body.phone, 30),
  };
  const errors = validateContact(contact);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0]);
  if (body.consent !== true) return fail("Please agree to the privacy policy.");

  const reference = referenceId("CB");
  const ok = await deliverLead({
    kind: "consultation",
    reference,
    contact,
    summary: {
      slotUtc: slot.toISOString(),
      visitorTimezone: clean(body.timezone, 60),
      topic: clean(body.topic, 120),
      notes: clean(body.notes, 1000),
    },
  });
  if (!ok) return fail("We could not send that just now. Please try again, or email us directly.", 502);
  return NextResponse.json({ ok: true, reference });
}
