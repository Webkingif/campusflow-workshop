"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { useTaskDetails } from "@/hooks/use-task-details";
import { useTasks } from "@/hooks/use-tasks";
import { TaskDetailsPanel } from "./task-details-panel";
import { TaskDetailsSheet } from "./task-details-sheet";

/** The open task: a side panel on wide screens and a full-screen sheet on smaller ones. */
export function SelectedTaskDetails() {
  const state = useTasks();
  const { selectedId, closeDetails, isFormOpen } = useTaskDetails();
  // The same width as Tailwind's lg. Only one version is mounted, so only one can take focus.
  const isWide = useMediaQuery("(min-width: 64rem)");

  if (state.status === "loading") return null;
  const task = state.tasks.find(({ id }) => id === selectedId);
  if (!task) return null;
  // Only when the window gets narrower: the sheet would open on top of the form.
  if (isFormOpen && !isWide) return null;

  const Details = isWide ? TaskDetailsPanel : TaskDetailsSheet;
  return <Details task={task} now={state.now} onClose={closeDetails} />;
}
