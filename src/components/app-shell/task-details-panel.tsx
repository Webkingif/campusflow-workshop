"use client";

import { useEffect, useId } from "react";
import { TaskDetails } from "@/components/tasks/task-details";
import type { Task } from "@/types";

type TaskDetailsPanelProps = {
  task: Task;
  now: Date;
  onClose: () => void;
};

/** Task details beside the page, from 1024 px. Not modal: the list stays usable. */
export function TaskDetailsPanel({ task, now, onClose }: TaskDetailsPanelProps) {
  const titleId = useId();

  useEffect(() => {
    // On the document, because focus may be in the list while the panel is open.
    const onKeyDown = (event: KeyboardEvent) => {
      // In a dialog over the page, Escape closes only that dialog.
      if (document.querySelector("dialog:modal")) return;
      if (event.key === "Escape" && !event.defaultPrevented) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <aside
      aria-labelledby={titleId}
      className="fixed inset-y-0 right-0 z-20 w-105 overflow-y-auto rounded-l-xl bg-surface shadow-overlay transition-[opacity,translate] duration-150 ease-out starting:translate-x-4 starting:opacity-0"
    >
      <TaskDetails key={task.id} task={task} now={now} titleId={titleId} onClose={onClose} />
    </aside>
  );
}
