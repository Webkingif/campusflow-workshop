"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { useTasks } from "@/hooks/use-tasks";

type TaskDialog =
  /** `courseId` is the course that is already chosen in the form. */
  | { type: "add"; courseId?: string }
  | { type: "edit" | "delete"; taskId: string };

type TaskDetailsContextValue = {
  /** The task whose details are open, or null. */
  selectedId: string | null;
  /** Pass the control that was used, so focus can go back to it. */
  openDetails: (id: string, trigger: HTMLElement) => void;
  closeDetails: () => void;
  /** The dialog that is open over the page, or null. */
  dialog: TaskDialog | null;
  /** Pass the control that was used, so focus can go back to it. */
  openDialog: (dialog: TaskDialog, trigger: HTMLElement) => void;
  /** Focus goes back to the control that opened the dialog, or to the details of `addedId`. */
  closeDialog: (addedId?: string) => void;
  /** Closes the dialog and the details. Focus goes to the page title. */
  closeAfterDelete: () => void;
};

const TaskDetailsContext = createContext<TaskDetailsContextValue | null>(null);

/** What is open in the app shell: the details of a task, and a dialog. */
export function TaskDetailsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const tasksState = useTasks();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dialog, setDialog] = useState<TaskDialog | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  const detailsTriggerRef = useRef<HTMLElement | null>(null);
  const dialogTriggerRef = useRef<HTMLElement | null>(null);

  // Visited pages stay mounted, so this has to be cleared when the route changes.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setSelectedId(null);
    setDialog(null);
  }

  // Another tab can delete the task that is open here.
  if (tasksState.status === "ready") {
    const isGone = (id: string) => !tasksState.tasks.some((task) => task.id === id);
    if (selectedId !== null && isGone(selectedId)) setSelectedId(null);
    if (dialog !== null && dialog.type !== "add" && isGone(dialog.taskId)) setDialog(null);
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

  const openDialog = useCallback((next: TaskDialog, trigger: HTMLElement) => {
    dialogTriggerRef.current = trigger;
    setDialog(next);
  }, []);

  const closeDialog = useCallback((addedId?: string) => {
    const trigger = dialogTriggerRef.current;
    dialogTriggerRef.current = null;
    setDialog(null);

    if (addedId) {
      // The details take focus themselves. Closing them goes back to the "Add task" button.
      detailsTriggerRef.current = trigger;
      setSelectedId(addedId);
    } else {
      focusFirst([trigger]);
    }
  }, []);

  const closeAfterDelete = useCallback(() => {
    detailsTriggerRef.current = null;
    dialogTriggerRef.current = null;
    setDialog(null);
    setSelectedId(null);
    focusFirst([]);
  }, []);

  const value = useMemo(
    () => ({
      selectedId,
      openDetails,
      closeDetails,
      dialog,
      openDialog,
      closeDialog,
      closeAfterDelete,
    }),
    [selectedId, openDetails, closeDetails, dialog, openDialog, closeDialog, closeAfterDelete],
  );

  return <TaskDetailsContext value={value}>{children}</TaskDetailsContext>;
}

/** Focuses the first control that can take it, or the page title if they are all gone. */
export function focusFirst(controls: (HTMLElement | null)[]) {
  // Visited pages stay in the document. Their titles are hidden, so they can't take focus.
  const titles = document.querySelectorAll<HTMLElement>("#main h1");
  titles.forEach((title) => title.setAttribute("tabindex", "-1"));

  for (const control of [...controls, ...titles]) {
    control?.focus({ preventScroll: control.tagName === "H1" });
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
