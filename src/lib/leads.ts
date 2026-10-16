/**
 * Single hand-off point for every enquiry (quote, consultation, newsletter).
 * TODO(integrations): send the internal notification and customer acknowledgement through the email
 * provider (Resend, Postmark or SendGrid) and create the contact in the CRM (HubSpot, Zoho or Pipedrive).
 * Until then leads are only logged, so nothing is stored or sent from the website itself.
 */
export type Lead = {
  kind: "quote" | "consultation" | "contact" | "mentorship" | "resource";
  reference: string;
  summary: Record<string, unknown>;
};

export async function deliverLead(lead: Lead) {
  console.info(`[lead] ${lead.kind} ${lead.reference}`);
}
