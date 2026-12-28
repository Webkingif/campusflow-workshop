"use client";

import type { ReactNode } from "react";
import { useTaskDetails } from "@/hooks/use-task-details";
import { cn } from "@/lib/utils";

/**
 * On phones, the bottom padding clears the bottom bar and the Add button.
 * tabIndex lets the skip link move focus here. It isn't a control, so it shows no ring.
 */
export function MainContent({ children }: { children: ReactNode }) {
  const { selectedId } = useTaskDetails();

  return (
    <main
      id="main"
      tabIndex={-1}
      className={cn(
        "flex min-w-0 flex-1 flex-col px-4 pt-6 pb-[calc(9.5rem+env(safe-area-inset-bottom))] outline-none md:px-8 md:py-8",
        // The usual 2rem plus the 26.25rem (420 px) details panel.
        selectedId !== null && "lg:pr-113",
      )}
    >
      {children}
    </main>
  );
}
