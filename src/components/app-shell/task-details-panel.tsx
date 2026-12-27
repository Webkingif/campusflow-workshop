"use client";

import { useEffect, useId } from "react";
import { TaskDetails } from "@/components/tasks/task-details";
import { useTaskDetails } from "@/hooks/use-task-details";
import { useTasks } from "@/hooks/use-tasks";

/** Task details beside the page, from 1024 px. Not modal: the list stays usable. */
export function TaskDetailsPanel() {
  const state = useTasks();
  const { selectedId, closeDetails } = useTaskDetails();
  const titleId = useId();
  const isOpen = selectedId !== null;

  useEffect(() => {
    if (!isOpen) return;
    // On the document, because focus may be in the list while the panel is open.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) closeDetails();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDetails]);

  if (state.status === "loading") return null;
  const task = state.tasks.find(({ id }) => id === selectedId);
  if (!task) return null;

  return (
    <aside
      aria-labelledby={titleId}
      className="fixed inset-y-0 right-0 z-20 hidden w-105 overflow-y-auto rounded-l-xl bg-surface shadow-overlay transition-[opacity,translate] duration-150 ease-out lg:block starting:translate-x-4 starting:opacity-0"
    >
      <TaskDetails
        key={task.id}
        task={task}
        now={state.now}
        titleId={titleId}
        onClose={closeDetails}
      />
    </aside>
  );
}
