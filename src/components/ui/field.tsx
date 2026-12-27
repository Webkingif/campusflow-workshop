import { ExclamationCircleIcon } from "@heroicons/react/16/solid";
import type { ReactNode } from "react";

type FieldProps = {
  /** The id of the control. */
  id: string;
  label: string;
  isOptional?: boolean;
  /** Also spread `getErrorProps(id, error)` on the control. */
  error?: string;
  children: ReactNode;
};

/** A visible label, the control, and its error message below. */
export function Field({ id, label, isOptional = false, error, children }: FieldProps) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
        {isOptional ? (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={getErrorId(id)} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
          <ExclamationCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Links a control to the error message of its Field. */
export function getErrorProps(id: string, error: string | undefined) {
  return error ? { "aria-invalid": true, "aria-describedby": getErrorId(id) } : undefined;
}

function getErrorId(id: string): string {
  return `${id}-error`;
}
