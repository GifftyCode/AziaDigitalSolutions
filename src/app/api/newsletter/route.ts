import { NextResponse } from "next/server";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { referenceId } from "@/lib/validation";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter signup endpoint.
 * Validates input and drops bots via a honeypot field. Delivery to the email platform
 * (Brevo, Mailchimp or HubSpot) is connected in the integrations feature.
 */
export async function POST(request: Request) {
  if (rateLimited(`news:${clientKey(request)}`, 8))
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  let body: { email?: unknown; company?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }

  const ok = await deliverLead({
    kind: "newsletter",
    reference: referenceId("NL"),
    contact: { email },
    summary: { source: "website footer" },
  });
  if (!ok)
    return NextResponse.json(
      { ok: false, error: "We could not subscribe you just now. Please try again." },
      { status: 502 },
    );
  return NextResponse.json({ ok: true });
}
