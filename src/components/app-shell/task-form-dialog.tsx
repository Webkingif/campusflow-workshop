"use client";

import { XMarkIcon } from "@heroicons/react/20/solid";
import { useId, useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { TaskForm } from "@/components/tasks/task-form";
import { LiveRegion } from "@/components/ui/live-region";
import { useTaskDetails } from "@/hooks/use-task-details";
import { emptyTaskForm, toFormValues } from "@/lib/task-form";
import { addTask, announceChange, updateTask } from "@/lib/task-store";
import type { NewTask, Task } from "@/types";

type TaskFormDialogProps = {
  task?: Task;
  /** The course that is already chosen for a new task. */
  courseId?: string;
};

/** The task form: empty to add a task, or filled in to edit the one it is given. */
export function TaskFormDialog({ task, courseId = "" }: TaskFormDialogProps) {
  const { closeDialog } = useTaskDetails();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const submittedRef = useRef<NewTask | null>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // The browser would choose the close button, which comes first.
    dialog.querySelector<HTMLInputElement>('input[name="title"]')?.focus();
  }, []);

  function handleSubmit(values: NewTask) {
    submittedRef.current = values;
    dialogRef.current?.close();
  }

  // Saving, cancelling and Escape all end here. Focus can only leave after the dialog has closed.
  function handleClose() {
    const submitted = submittedRef.current;
    if (!submitted) {
      closeDialog();
      return;
    }
    if (task) {
      updateTask(task.id, submitted);
      closeDialog();
      announceChange("Task saved");
      return;
    }
    // On small screens the details open in another dialog. It has to be there before the message.
    flushSync(() => closeDialog(addTask(submitted)));
    announceChange("Task added");
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      className="h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-surface pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-foreground transition-[opacity,translate] duration-150 ease-out backdrop:bg-ink/50 md:m-auto md:h-fit md:max-h-[calc(100dvh-4rem)] md:max-w-lg md:rounded-xl md:shadow-overlay starting:translate-y-4 starting:opacity-0"
    >
      <div className="p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id={titleId} className="text-xl font-semibold">
            {task ? "Edit task" : "Add task"}
          </h2>
          <button
            type="button"
            aria-label="Close without saving"
            onClick={() => dialogRef.current?.close()}
            className="-mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-surface-muted"
          >
            <XMarkIcon className="size-5" aria-hidden="true" />
          </button>
        </div>
        <TaskForm
          initialValues={task ? toFormValues(task) : { ...emptyTaskForm, courseId }}
          submitLabel={task ? "Save changes" : "Add task"}
          onSubmit={handleSubmit}
          onCancel={() => dialogRef.current?.close()}
        />
      </div>
      <LiveRegion />
    </dialog>
  );
}
