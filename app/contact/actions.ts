"use server";

import { sendLead, type Lead } from "@/lib/leads";
import type { ContactState } from "./state";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * submitContact, server action behind the scoping form. Validates
 * on the server (never trusts the client), routes valid leads to the
 * inbox, and returns field-level errors that explain the fix.
 */
export async function submitContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot, bots fill hidden fields; humans don't.
  if ((formData.get("website") as string)?.length) {
    return { status: "success", errors: {}, values: {} };
  }

  const values: Lead = {
    name: (formData.get("name") as string)?.trim() ?? "",
    email: (formData.get("email") as string)?.trim() ?? "",
    company: (formData.get("company") as string)?.trim() ?? "",
    projectType: (formData.get("projectType") as string) ?? "",
    budget: (formData.get("budget") as string) ?? "",
    timeline: (formData.get("timeline") as string) ?? "",
    message: (formData.get("message") as string)?.trim() ?? "",
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Tell us who we'll be talking to.";
  if (!EMAIL_RE.test(values.email))
    errors.email = "Enter a work email so we can reply.";
  if (!values.budget) errors.budget = "Pick a range so we can staff the right team.";
  if (values.message.length < 10)
    errors.message = "A sentence or two on the problem helps us prepare.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  try {
    const { ok } = await sendLead(values);
    if (!ok) throw new Error("send failed");
    return { status: "success", errors: {}, values: {} };
  } catch {
    return {
      status: "error",
      errors: { form: "Something broke on our end. Email us directly and we'll fix it." },
      values,
    };
  }
}
