import { NextResponse } from "next/server";
import { resources } from "@/data/articles";
import { deliverLead } from "@/lib/leads";
import { clientKey, rateLimited } from "@/lib/rate-limit";
import { clean, EMAIL_RE, referenceId } from "@/lib/validation";

const fail = (error: string, status = 422) => NextResponse.json({ ok: false, error }, { status });

/**
 * Gated resource request. TODO(integrations): email the download link and add the subscriber to the
 * email platform with double opt-in. Until then nothing is sent from the site.
 */
export async function POST(request: Request) {
  if (rateLimited(`resource:${clientKey(request)}`))
    return fail("Too many requests. Please try again shortly.", 429);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  if (clean(body.company_website)) return NextResponse.json({ ok: true });
  const id = clean(body.resource, 60);
  if (!resources.some((r) => r.id === id)) return fail("Please choose a resource.");
  const email = clean(body.email, 254);
  if (!EMAIL_RE.test(email)) return fail("Please enter a valid email address.");
  if (body.consent !== true) return fail("Please agree to receive the resource by email.");
  const ok = await deliverLead({
    kind: "resource",
    reference: referenceId("RS"),
    contact: { email },
    summary: { resource: id },
  });
  if (!ok) return fail("We could not send that just now. Please try again, or email us directly.", 502);
  return NextResponse.json({ ok: true });
}
