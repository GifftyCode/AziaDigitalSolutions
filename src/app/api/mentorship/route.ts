import { NextResponse } from "next/server";
import { tracks } from "@/data/mentorship";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { clean, referenceId, validateContact } from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/** Receives a mentorship application. */
export async function POST(request: Request) {
  if (rateLimited(`mentor:${clientKey(request)}`))
    return fail("Too many requests. Please try again shortly.", 429);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (clean(body.company_website)) return NextResponse.json({ ok: true, reference: referenceId("MP") });

  const track = clean(body.track, 40);
  if (!tracks.some((t) => t.id === track)) return fail("Please choose a track.");
  const contact = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    phone: clean(body.phone, 30),
  };
  const errors = validateContact(contact);
  if (Object.keys(errors).length) return fail(Object.values(errors)[0]);
  if (clean(body.goals, 2000).length < 20) return fail("Please tell us a little about your goals.");
  if (body.consent !== true) return fail("Please agree to the privacy policy.");

  const reference = referenceId("MP");
  const ok = await deliverLead({
    kind: "mentorship",
    reference,
    contact,
    summary: {
      track,
      level: clean(body.level),
      sponsor: clean(body.sponsor),
      goals: clean(body.goals, 2000),
    },
  });
  if (!ok) return fail("We could not send that just now. Please try again, or email us directly.", 502);
  return NextResponse.json({ ok: true, reference });
}
