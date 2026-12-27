"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode } from "react";

type TaskDetailsContextValue = {
  /** The task whose details are open, or null. */
  selectedId: string | null;
  /** Pass the control that was used, so focus can go back to it. */
  openDetails: (id: string, trigger: HTMLElement) => void;
  closeDetails: () => void;
};

const TaskDetailsContext = createContext<TaskDetailsContextValue | null>(null);

export function TaskDetailsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Visited pages stay mounted, so the selection has to be cleared when the route changes.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setSelectedId(null);
  }

  const openDetails = useCallback((id: string, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelectedId(id);
  }, []);

  const closeDetails = useCallback(() => {
    const trigger = triggerRef.current;
    triggerRef.current = null;
    setSelectedId(null);

    // Completing or reopening a task moves its row, which replaces the original control.
    const movedTriggers = document.querySelectorAll<HTMLElement>(
      `[data-details-trigger="${selectedId}"]`,
    );
    for (const element of [trigger, ...movedTriggers]) {
      element?.focus();
      // Focus does nothing on a control that is gone or inside a closed folder.
      if (element && document.activeElement === element) return;
    }
    // Don't leave the keyboard user stranded.
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [selectedId]);

  const value = useMemo(
    () => ({ selectedId, openDetails, closeDetails }),
    [selectedId, openDetails, closeDetails],
  );

  return <TaskDetailsContext value={value}>{children}</TaskDetailsContext>;
}

export function useTaskDetails(): TaskDetailsContextValue {
  const value = use(TaskDetailsContext);
  if (!value) throw new Error("useTaskDetails must be used inside TaskDetailsProvider");
  return value;
}
