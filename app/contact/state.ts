import type { Lead } from "@/lib/leads";

/**
 * Shared contact-form state. Lives in a plain module (not the
 * "use server" actions file, which may only export async functions).
 */
export type ContactState = {
  status: "idle" | "success" | "error";
  errors: Partial<Record<keyof Lead | "form", string>>;
  values: Partial<Lead>;
};

export const initialContactState: ContactState = {
  status: "idle",
  errors: {},
  values: {},
};
