"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { LiveRegion } from "@/components/ui/live-region";
import { useTaskDetails } from "@/hooks/use-task-details";
import { announceChange, deleteTask } from "@/lib/task-store";
import type { Task } from "@/types";

/** Asks before deleting, because there is no undo. */
export function DeleteTaskDialog({ task }: { task: Task }) {
  const { closeDialog, closeAfterDelete } = useTaskDetails();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const isConfirmedRef = useRef(false);
  const titleId = useId();
  const textId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // The safe choice, so pressing Enter by accident deletes nothing.
    cancelRef.current?.focus();
  }, []);

  function handleDelete() {
    isConfirmedRef.current = true;
    dialogRef.current?.close();
  }

  // Both buttons and Escape end here. Focus can only leave after the dialog has closed.
  function handleClose() {
    if (!isConfirmedRef.current) {
      closeDialog();
      return;
    }
    // On small screens the details are a dialog too, and it hides the page until it is gone.
    flushSync(() => deleteTask(task.id));
    closeAfterDelete();
    announceChange("Task deleted");
  }

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={textId}
      onClose={handleClose}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-xl bg-surface p-6 text-foreground shadow-overlay transition-[opacity,translate] duration-150 ease-out backdrop:bg-ink/50 starting:translate-y-2 starting:opacity-0"
    >
      <h2 id={titleId} className="text-xl font-semibold">
        Delete this task?
      </h2>
      <div id={textId} className="mt-3 flex flex-col gap-1">
        <p className="font-medium wrap-anywhere">{task.title}</p>
        <p className="text-muted-foreground">This can&apos;t be undone.</p>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <button
          ref={cancelRef}
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="min-h-11 cursor-pointer rounded-md px-4 font-medium hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="min-h-11 cursor-pointer rounded-md bg-danger px-5 font-medium text-surface transition-colors hover:bg-danger/90"
        >
          Delete
        </button>
      </div>
      <LiveRegion />
    </dialog>
  );
}
