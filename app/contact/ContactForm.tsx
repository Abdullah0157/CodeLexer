"use client";

import { useActionState } from "react";
import { Field, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { submitContact } from "./actions";
import { initialContactState } from "./state";

const PROJECT_TYPES = [
  "Custom software / platform",
  "AI system or agents",
  "Web / e-commerce",
  "Mobile application",
  "Cloud & DevOps",
  "Data / analytics",
  "Consulting / architecture",
  "Something else",
];
const BUDGETS = ["< $25k", "$25k, $75k", "$75k, $250k", "$250k+", "Not sure yet"];
const TIMELINES = ["ASAP", "1, 3 months", "3, 6 months", "Exploring options"];

/**
 * ContactForm, scoping intake wired to the submitContact server
 * action via useActionState (React 19). Server-validated; field
 * errors explain the fix. On success the form is replaced by a real
 * confirmation, not a toast that vanishes.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);

  if (state.status === "success") {
    return (
      <div className="rounded-[var(--r-lg)] border border-line-2 bg-surface p-8 shadow-[var(--e1)]">
        <span className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ok">
          ✓ received
        </span>
        <h2 className="mt-3 text-[length:var(--step-2)] font-semibold">
          Thanks, we&apos;ve got it.
        </h2>
        <p className="mt-3 max-w-[52ch] text-ink-2">
          A senior engineer will read your note and reply within one business day. If it&apos;s
          urgent, email us directly and reference your company name.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {state.errors.form ? (
        <p role="alert" className="rounded-[var(--r-sm)] border border-crit/40 bg-crit/10 px-4 py-3 text-[0.88rem] text-crit">
          {state.errors.form}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" placeholder="Your name" defaultValue={state.values.name} error={state.errors.name} autoComplete="name" />
        <Field id="email" label="Work email" type="email" placeholder="you@company.com" defaultValue={state.values.email} error={state.errors.email} autoComplete="email" />
      </div>

      <Field id="company" label="Company" placeholder="Company name" defaultValue={state.values.company} autoComplete="organization" />

      <div className="grid gap-5 sm:grid-cols-3">
        <Select id="projectType" label="Project type" options={PROJECT_TYPES} placeholder="Select…" />
        <Select id="budget" label="Budget band" options={BUDGETS} placeholder="Select a range" error={state.errors.budget} />
        <Select id="timeline" label="Timeline" options={TIMELINES} placeholder="Select…" />
      </div>

      <Textarea id="message" label="What are you building?" placeholder="Tell us the problem other teams called impossible…" defaultValue={state.values.message} error={state.errors.message} />

      {/* Honeypot, visually hidden, ignored by humans */}
      <div aria-hidden className="absolute left-[-9999px]" tabIndex={-1}>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-center gap-4 pt-1">
        <Button type="submit" size="lg" arrow className={pending ? "opacity-60 pointer-events-none" : ""}>
          {pending ? "Sending…" : "Start a project"}
        </Button>
        <span className="font-mono text-[0.72rem] text-ink-3">No sales team. You&apos;ll hear from an engineer.</span>
      </div>
    </form>
  );
}
