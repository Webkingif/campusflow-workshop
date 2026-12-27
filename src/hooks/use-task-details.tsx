"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode } from "react";

type TaskDetailsContextValue = {
  /** The task whose details are open, or null. */
  selectedId: string | null;
  /** Pass the control that was used, so focus can go back to it. */
  openDetails: (id: string, trigger: HTMLElement) => void;
  closeDetails: () => void;
  /** Whether the "Add task" form is open. */
  isFormOpen: boolean;
  /** Pass the control that was used, so focus can go back to it. */
  openForm: (trigger: HTMLElement) => void;
  /** Focus goes back to the control that opened the form, or to the details of `addedId`. */
  closeForm: (addedId?: string) => void;
};

const TaskDetailsContext = createContext<TaskDetailsContextValue | null>(null);

/** What is open in the app shell: the details of a task, and the "Add task" form. */
export function TaskDetailsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const detailsTriggerRef = useRef<HTMLElement | null>(null);
  const formTriggerRef = useRef<HTMLElement | null>(null);

  // Visited pages stay mounted, so this has to be cleared when the route changes.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setSelectedId(null);
    setIsFormOpen(false);
  }

  const openDetails = useCallback((id: string, trigger: HTMLElement) => {
    detailsTriggerRef.current = trigger;
    setSelectedId(id);
  }, []);

  const closeDetails = useCallback(() => {
    const trigger = detailsTriggerRef.current;
    detailsTriggerRef.current = null;
    setSelectedId(null);

    // Completing or reopening a task moves its row, which replaces the original control.
    const movedTriggers = document.querySelectorAll<HTMLElement>(
      `[data-details-trigger="${selectedId}"]`,
    );
    focusFirst([trigger, ...movedTriggers]);
  }, [selectedId]);

  const openForm = useCallback((trigger: HTMLElement) => {
    formTriggerRef.current = trigger;
    setIsFormOpen(true);
  }, []);

  const closeForm = useCallback((addedId?: string) => {
    const trigger = formTriggerRef.current;
    formTriggerRef.current = null;
    setIsFormOpen(false);

    if (addedId) {
      // The details take focus themselves. Closing them goes back to the "Add task" button.
      detailsTriggerRef.current = trigger;
      setSelectedId(addedId);
    } else {
      focusFirst([trigger]);
    }
  }, []);

  const value = useMemo(
    () => ({ selectedId, openDetails, closeDetails, isFormOpen, openForm, closeForm }),
    [selectedId, openDetails, closeDetails, isFormOpen, openForm, closeForm],
  );

  return <TaskDetailsContext value={value}>{children}</TaskDetailsContext>;
}

/** Focuses the first control that can take it, or the page, so keyboard users aren't stranded. */
function focusFirst(controls: (HTMLElement | null)[]) {
  for (const control of controls) {
    control?.focus();
    // Focus does nothing on a control that is gone, hidden or inside a closed folder.
    if (control && document.activeElement === control) return;
  }
  document.getElementById("main")?.focus({ preventScroll: true });
}

export function useTaskDetails(): TaskDetailsContextValue {
  const value = use(TaskDetailsContext);
  if (!value) throw new Error("useTaskDetails must be used inside TaskDetailsProvider");
  return value;
}
