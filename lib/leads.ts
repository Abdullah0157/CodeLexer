import { site } from "@/content/site";

export type Lead = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
};

/**
 * sendLead — routes a scoping enquiry to the inbox (the chosen lead
 * path). Provider-agnostic: if RESEND_API_KEY is set we send via
 * Resend; otherwise we log in dev so the flow is testable without
 * credentials. Swap in a CRM here later without touching the form.
 *
 * Env (see .env.example):
 *   RESEND_API_KEY  — enables real sending
 *   LEADS_TO        — destination inbox (defaults to site.contactEmail)
 *   LEADS_FROM      — verified sender address
 */
export async function sendLead(lead: Lead): Promise<{ ok: boolean }> {
  const to = process.env.LEADS_TO ?? site.contactEmail;
  const from = process.env.LEADS_FROM ?? "CodeLexer <onboarding@resend.dev>";
  const key = process.env.RESEND_API_KEY;

  const subject = `New project enquiry — ${lead.company || lead.name}`;
  const text = [
    `Name:     ${lead.name}`,
    `Email:    ${lead.email}`,
    `Company:  ${lead.company}`,
    `Type:     ${lead.projectType}`,
    `Budget:   ${lead.budget}`,
    `Timeline: ${lead.timeline}`,
    "",
    lead.message,
  ].join("\n");

  if (!key) {
    // Dev fallback — no provider configured yet.
    console.info(`[lead] → ${to}\n${text}`);
    return { ok: true };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, text, reply_to: lead.email }),
  });

  return { ok: res.ok };
}
