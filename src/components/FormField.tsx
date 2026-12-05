"use client";
import React from "react";

interface RenderProps {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string | null;
  hint?: string;
  children: (props: RenderProps) => React.ReactNode;
}

/**
 * Wires a label, an optional hint, and an inline error message to a single
 * input via matching ids so screen readers announce validation state
 * (aria-invalid + aria-describedby) the moment it changes — the render-prop
 * lets the caller drop in whichever input primitive it needs (currency,
 * rate, tenure, plain) without this component knowing its shape.
 */
const FormField = ({ id, label, required, error, hint, children }: FormFieldProps) => {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="flex items-baseline gap-1 text-sm font-medium text-gray-700 dark:text-gray-200"
      >
        {label}
        {required && (
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {hint && !error && (
        <p id={hintId} className="text-xs text-gray-500 dark:text-gray-400">
          {hint}
        </p>
      )}
      <p
        id={errorId}
        aria-live="polite"
        className="text-xs font-medium text-red-600 dark:text-red-400 min-h-[1rem]"
      >
        {error || ""}
      </p>
    </div>
  );
};

export default FormField;
