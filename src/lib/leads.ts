import { siteConfig } from "@/config/site";

/**
 * Single hand-off point for every enquiry (quote, consultation, message, mentorship, guide, newsletter).
 *
 * Configure through environment variables (see .env.example):
 * - RESEND_API_KEY + CONTACT_TO_EMAIL + CONTACT_FROM_EMAIL: emails the team and sends the visitor an acknowledgement.
 * - CRM_WEBHOOK_URL: posts the lead as JSON to HubSpot, Zoho, Pipedrive, Make, Zapier or n8n.
 *
 * With nothing configured (local development) leads are only logged, and delivery counts as successful.
 * If a channel is configured and every channel fails, delivery fails so the visitor is told and can use another route.
 */
export type LeadKind = "quote" | "consultation" | "contact" | "mentorship" | "resource" | "newsletter" | "careers" | "support";
export type Lead = {
  kind: LeadKind;
  reference: string;
  contact?: { name?: string; email?: string; phone?: string; company?: string };
  summary: Record<string, unknown>;
};

const labels: Record<LeadKind, string> = {
  quote: "Quote request",
  consultation: "Consultation booking",
  contact: "Message",
  mentorship: "Mentorship application",
  resource: "Guide request",
  newsletter: "Newsletter signup",
  careers: "Job application",
  support: "Support request",
};

const TIMEOUT_MS = 8000;

async function post(url: string, init: RequestInit) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${new URL(url).host} responded ${res.status}`);
}

const text = (lead: Lead) =>
  [
    `${labels[lead.kind]} (${lead.reference})`,
    "",
    ...Object.entries({ ...lead.contact, ...lead.summary })
      .filter(([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0))
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`),
  ].join("\n");

async function sendEmails(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? `${siteConfig.name} <onboarding@resend.dev>`;
  if (!key || !to) return false;
  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const jobs = [
    post("https://api.resend.com/emails", {
      method: "POST",
      headers,
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.contact?.email,
        subject: `[${labels[lead.kind]}] ${lead.contact?.name ?? lead.reference}`,
        text: text(lead),
      }),
    }),
  ];
  const visitor = lead.contact?.email;
  if (visitor && lead.kind !== "newsletter") {
    jobs.push(
      post("https://api.resend.com/emails", {
        method: "POST",
        headers,
        body: JSON.stringify({
          from,
          to: [visitor],
          // Replies to the acknowledgement reach the team inbox, not a no-reply address.
          reply_to: to,
          subject: `We have your ${labels[lead.kind].toLowerCase()} (${lead.reference})`,
          text: `Hello ${lead.contact?.name?.split(" ")[0] ?? "there"},\n\nThank you for getting in touch with ${siteConfig.name}. We have received your ${labels[lead.kind].toLowerCase()} and will reply within one working day.\n\nYour reference: ${lead.reference}\n\nWarm regards,\nThe ${siteConfig.shortName} team`,
        }),
      }),
    );
  }
  const results = await Promise.allSettled(jobs);
  const teamOk = results[0].status === "fulfilled";
  if (!teamOk) console.error("[lead] team email failed", (results[0] as PromiseRejectedResult).reason);
  return teamOk;
}

async function sendWebhook(lead: Lead) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return false;
  try {
    await post(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.CRM_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify({
        ...lead,
        label: labels[lead.kind],
        source: siteConfig.url,
        receivedAt: new Date().toISOString(),
      }),
    });
    return true;
  } catch (e) {
    console.error("[lead] webhook failed", e);
    return false;
  }
}

/** Returns true when the lead reached at least one configured channel (or none are configured yet). */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const configured = Boolean(
    (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) || process.env.CRM_WEBHOOK_URL,
  );
  if (!configured) {
    console.info(`[lead] ${lead.kind} ${lead.reference} (no delivery channel configured)`);
    return true;
  }
  const [email, hook] = await Promise.all([sendEmails(lead), sendWebhook(lead)]);
  return email || hook;
}
