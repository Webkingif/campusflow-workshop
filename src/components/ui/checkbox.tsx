import { CheckIcon } from "@heroicons/react/16/solid";
import type { ComponentProps } from "react";

/**
 * A 20 px checkbox with our own tick. Put it in a <label> that names it and is at least 44 px high.
 * In high-contrast mode the browser removes the green, so the tick takes the system text colour.
 * The done-* classes only animate inside a just-done element, see globals.css.
 */
export function Checkbox(props: Omit<ComponentProps<"input">, "type" | "className">) {
  return (
    <span className="done-check relative flex size-5 shrink-0 items-center justify-center">
      <input
        {...props}
        type="checkbox"
        className="peer size-5 cursor-pointer appearance-none rounded-sm border-2 border-border-strong bg-surface transition-colors checked:border-success checked:bg-success hover:not-checked:bg-surface-muted"
      />
      <CheckIcon
        className="done-tick pointer-events-none absolute hidden size-4 text-success-foreground peer-checked:block forced-colors:text-[CanvasText]"
        aria-hidden="true"
      />
    </span>
  );
}
