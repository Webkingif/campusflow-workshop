import type { Subtask, Task } from "@/types";

const STORAGE_KEY = "campusflow:v1";
const VERSION = 1;

export type LoadResult =
  | { status: "loaded"; tasks: Task[] }
  /** Nothing saved yet: the first visit. */
  | { status: "empty" }
  /** Something is saved, but it isn't a task list we can use. */
  | { status: "damaged" }
  /** The browser doesn't let us read. */
  | { status: "blocked" };

export type StorageProblem = "damaged" | "blocked" | "save-failed";

export const storageMessages: Record<StorageProblem, string> = {
  damaged:
    "Your saved tasks couldn't be read, so you're seeing the sample tasks. Changing anything will replace the saved ones.",
  blocked:
    "This browser isn't letting CampusFlow save. Your changes will be lost when you reload.",
  "save-failed": "Your last change couldn't be saved.",
};

/** Reads the saved tasks. It never throws and never changes what is saved. */
export function loadTasks(): LoadResult {
  let text: string | null;
  try {
    // Even naming localStorage throws when the browser blocks site data.
    text = localStorage.getItem(STORAGE_KEY);
  } catch {
    return { status: "blocked" };
  }
  if (text === null) return { status: "empty" };

  try {
    const data: unknown = JSON.parse(text);
    // One bad task makes the whole list damaged, so that no task goes missing silently.
    if (isRecord(data) && data.version === VERSION && isTaskList(data.tasks)) {
      return { status: "loaded", tasks: data.tasks };
    }
  } catch {
    // Not JSON.
  }
  return { status: "damaged" };
}

/** Returns whether the tasks were saved. It fails when storage is blocked or full. */
export function saveTasks(tasks: Task[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: VERSION, tasks }));
    return true;
  } catch {
    return false;
  }
}

/** Calls back when another tab has changed what is saved. Browsers don't tell the tab that did it. */
export function watchSavedTasks(onChange: () => void) {
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) onChange();
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isId(value: unknown): value is string {
  return typeof value === "string" && value !== "";
}

function isDateString(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

/** Two items with the same id would be ticked or changed together. */
function hasUniqueIds(items: { id: string }[]): boolean {
  return new Set(items.map(({ id }) => id)).size === items.length;
}

function isTaskList(value: unknown): value is Task[] {
  return Array.isArray(value) && value.every(isTask) && hasUniqueIds(value);
}

function isTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    isId(value.id) &&
    typeof value.title === "string" &&
    (value.courseId === null || typeof value.courseId === "string") &&
    isDateString(value.due) &&
    (value.priority === "low" || value.priority === "medium" || value.priority === "high") &&
    typeof value.notes === "string" &&
    Array.isArray(value.subtasks) &&
    value.subtasks.every(isSubtask) &&
    hasUniqueIds(value.subtasks) &&
    (value.completedAt === null || isDateString(value.completedAt))
  );
}

function isSubtask(value: unknown): value is Subtask {
  return (
    isRecord(value) &&
    isId(value.id) &&
    typeof value.title === "string" &&
    typeof value.done === "boolean"
  );
}
