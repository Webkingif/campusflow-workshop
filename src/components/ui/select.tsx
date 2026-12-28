import { ChevronDownIcon } from "@heroicons/react/16/solid";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The look of every text field, select and textarea. */
export const controlStyles =
  "block min-h-11 w-full min-w-0 appearance-none rounded-md border border-border-strong bg-surface px-3 py-2 aria-invalid:border-danger";

/** A native select with our own arrow. Give it a visible <label>. */
export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative scheme-light-dark">
      <select
        className={cn(controlStyles, "cursor-pointer pr-9 text-ellipsis", className)}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
        aria-hidden="true"
      />
    </div>
  );
}
