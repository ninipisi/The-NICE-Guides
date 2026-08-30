import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (ids: { inputId: string; describedBy: string | undefined }) => ReactNode;
}

/** Shared label/hint/error wrapper so every form field has consistent, accessible markup. */
export function FieldShell({ label, hint, error, required, children }: FieldShellProps) {
  const inputId = useId();
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-fg text-sm font-medium">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-danger">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-fg-muted text-xs">
          {hint}
        </p>
      ) : null}
      {children({ inputId, describedBy })}
      {error ? (
        <p id={errorId} role="alert" className="text-danger text-sm font-medium">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, hint, error, required, className, ...props }, ref) => (
    <FieldShell label={label} hint={hint} error={error} required={required}>
      {({ inputId, describedBy }) => (
        <input
          ref={ref}
          id={inputId}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          required={required}
          className={cn(
            "border-border-strong bg-bg-raised text-fg placeholder:text-fg-muted h-11 rounded-[var(--radius-md)] border px-3",
            error && "border-danger",
            className,
          )}
          {...props}
        />
      )}
    </FieldShell>
  ),
);
TextField.displayName = "TextField";

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(
  ({ label, hint, error, required, className, ...props }, ref) => (
    <FieldShell label={label} hint={hint} error={error} required={required}>
      {({ inputId, describedBy }) => (
        <textarea
          ref={ref}
          id={inputId}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          required={required}
          className={cn(
            "border-border-strong bg-bg-raised text-fg placeholder:text-fg-muted min-h-32 rounded-[var(--radius-md)] border px-3 py-2",
            error && "border-danger",
            className,
          )}
          {...props}
        />
      )}
    </FieldShell>
  ),
);
TextAreaField.displayName = "TextAreaField";

interface CheckboxFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  error?: string;
}

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-start gap-2.5">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            aria-describedby={errorId}
            aria-invalid={Boolean(error)}
            className={cn(
              "border-border-strong text-brand mt-0.5 h-5 w-5 shrink-0 rounded-[var(--radius-sm)] border accent-[var(--color-brand)]",
              className,
            )}
            {...props}
          />
          <label htmlFor={inputId} className="text-fg text-sm">
            {label}
          </label>
        </div>
        {error ? (
          <p id={errorId} role="alert" className="text-danger ml-7 text-sm font-medium">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
CheckboxField.displayName = "CheckboxField";
