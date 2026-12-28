"use client";

import { useTaskDetails } from "@/hooks/use-task-details";
import { useTasks } from "@/hooks/use-tasks";
import { DeleteTaskDialog } from "./delete-task-dialog";
import { TaskFormDialog } from "./task-form-dialog";

/** The open dialog, if any. Dialogs are mounted only while open, so they always start fresh. */
export function TaskDialogs() {
  const state = useTasks();
  const { dialog } = useTaskDetails();

  if (dialog === null || state.status === "loading") return null;
  if (dialog.type === "add") return <TaskFormDialog courseId={dialog.courseId} />;

  const task = state.tasks.find(({ id }) => id === dialog.taskId);
  if (!task) return null;
  return dialog.type === "edit" ? <TaskFormDialog task={task} /> : <DeleteTaskDialog task={task} />;
}
