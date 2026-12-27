"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe, type TaskState } from "@/lib/task-store";

/** The task list. Handle `status: "loading"` first: it is what prerendered pages show. */
export function useTasks(): TaskState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
