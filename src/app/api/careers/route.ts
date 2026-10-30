import { NextResponse } from "next/server";
import { roles } from "@/data/careers";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { clean, referenceId, validateContact } from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/** Receives a job application. */
export async function POST(request: Request) {
  if (rateLimited(`careers:${clientKey(request)}`))
    return fail("Too many requests. Please try again shortly.", 429);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (clean(body.company_website)) return NextResponse.json({ ok: true, reference: referenceId("CR") });

  const role = clean(body.role, 60);
  if (role !== "general" && !roles.some((r) => r.slug === role)) return fail("Please choose a role.");
  const contact = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    phone: clean(body.phone, 30),
  };
  const errors = validateContact(contact);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0]);
  const link = clean(body.link, 300);
  if (!/^https?:\/\/\S+\.\S+/.test(link)) return fail("Please add a link to your portfolio, CV or LinkedIn.");
  if (clean(body.message, 2000).length < 20) return fail("Please tell us a little about yourself.");
  if (body.consent !== true) return fail("Please agree to the privacy policy.");

  const reference = referenceId("CR");
  const ok = await deliverLead({
    kind: "careers",
    reference,
    contact,
    summary: {
      role: roles.find((r) => r.slug === role)?.title ?? "General application",
      link,
      message: clean(body.message, 2000),
    },
  });
  if (!ok) return fail("We could not send that just now. Please try again, or email us directly.", 502);
  return NextResponse.json({ ok: true, reference });
}
