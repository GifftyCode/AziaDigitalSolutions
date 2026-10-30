import { NextResponse } from "next/server";
import { priorities } from "@/data/support";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { clean, referenceId, validateContact } from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/** Receives a support request from an existing client. */
export async function POST(request: Request) {
  if (rateLimited(`support:${clientKey(request)}`, 8))
    return fail("Too many requests. Please try again shortly.", 429);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (clean(body.company_website)) return NextResponse.json({ ok: true, reference: referenceId("SP") });

  const priority = priorities.find((p) => p.id === clean(body.priority, 20));
  if (!priority) return fail("Please choose how urgent this is.");
  const contact = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    phone: clean(body.phone, 30),
    company: clean(body.company, 120),
  };
  const errors = validateContact(contact);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0]);
  if (clean(body.product, 200).length < 2) return fail("Please tell us which website or product this is about.");
  if (clean(body.message, 3000).length < 15) return fail("Please describe the issue in a little more detail.");
  if (body.consent !== true) return fail("Please agree to the privacy policy.");

  const reference = referenceId("SP");
  const ok = await deliverLead({
    kind: "support",
    reference,
    contact,
    summary: {
      priority: `${priority.label} (${priority.target})`,
      product: clean(body.product, 200),
      message: clean(body.message, 3000),
    },
  });
  if (!ok) return fail("We could not send that just now. Please email or call us directly.", 502);
  return NextResponse.json({ ok: true, reference });
}
