import type { ReactNode, SelectHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const labelCls =
  "block mb-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-3";
const controlCls =
  "w-full bg-inset border rounded-[var(--r-sm)] px-3.5 py-3 text-[0.95rem] text-ink placeholder:text-ink-3 " +
  "focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_var(--glow)] transition-[border-color,box-shadow]";

function FieldShell({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={cn(labelCls, error && "text-crit")}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 font-mono text-[0.72rem] text-crit">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Field({
  id,
  label,
  error,
  ...props
}: { id: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlCls, error ? "border-crit" : "border-line-2")}
        {...props}
      />
    </FieldShell>
  );
}

export function Textarea({
  id,
  label,
  error,
  ...props
}: { id: string; label: string; error?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        name={id}
        rows={5}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(controlCls, "resize-y", error ? "border-crit" : "border-line-2")}
        {...props}
      />
    </FieldShell>
  );
}

export function Select({
  id,
  label,
  error,
  options,
  placeholder,
  ...props
}: {
  id: string;
  label: string;
  error?: string;
  options: string[];
  placeholder?: string;
} & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <select
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        defaultValue=""
        className={cn(controlCls, "appearance-none cursor-pointer", error ? "border-crit" : "border-line-2")}
        {...props}
      >
        <option value="" disabled>
          {placeholder ?? "Select…"}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
