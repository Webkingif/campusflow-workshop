"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { TaskDetails } from "@/components/tasks/task-details";
import { LiveRegion } from "@/components/ui/live-region";
import type { Task } from "@/types";

type TaskDetailsSheetProps = {
  task: Task;
  now: Date;
  onClose: () => void;
};

/** Task details as a full-screen modal sheet, below 1024 px. */
export function TaskDetailsSheet({ task, now, onClose }: TaskDetailsSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // A layout effect, so the dialog is open before TaskDetails moves focus to its title.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // Escape and the close button both end here. The page can only take focus back after the
      // dialog has closed, so clear the selection now and not earlier.
      onClose={onClose}
      className="h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-surface pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-foreground transition-[opacity,translate] duration-150 ease-out starting:translate-y-4 starting:opacity-0"
    >
      <div className="mx-auto max-w-160">
        <TaskDetails
          key={task.id}
          task={task}
          now={now}
          titleId={titleId}
          onClose={() => dialogRef.current?.close()}
        />
      </div>
      <LiveRegion />
    </dialog>
  );
}
