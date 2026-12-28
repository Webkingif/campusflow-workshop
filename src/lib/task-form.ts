import { toLocalInputValue } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
import type { NewTask, Priority, Task } from "@/types";

export const TITLE_MAX_LENGTH = 120;
export const NOTES_MAX_LENGTH = 1000;

/** What the form controls hold. The browser gives every one of them as a string. */
export type TaskFormValues = {
  title: string;
  /** Empty string for "No course". */
  courseId: string;
  /** Local time as `YYYY-MM-DDTHH:MM`, or an empty string while it is incomplete. */
  due: string;
  priority: Priority;
  notes: string;
};

export type TaskFormErrors = Partial<Record<keyof TaskFormValues, string>>;

export const emptyTaskForm: TaskFormValues = {
  title: "",
  courseId: "",
  due: "",
  priority: "medium",
  notes: "",
};

/** Fills in the form to edit a task. */
export function toFormValues(task: Task): TaskFormValues {
  return {
    title: task.title,
    courseId: courses.some(({ id }) => id === task.courseId) ? (task.courseId ?? "") : "",
    due: toLocalInputValue(new Date(task.due)),
    priority: task.priority,
    notes: task.notes,
  };
}

/** One message for each field with a problem. An empty object means the form is valid. */
export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};
  const notes = values.notes.trim();

  const titleError = validateTitle(values.title, "title");
  if (titleError) errors.title = titleError;

  if (values.due === "") errors.due = "Choose a due date and time";
  // Typing "25" as the year gives the year 25, which is a valid date but never what was meant.
  else if (!(new Date(values.due).getFullYear() >= 2000)) {
    errors.due = "Enter the year in full, such as 2026";
  }

  if (notes.length > NOTES_MAX_LENGTH) {
    errors.notes = tooLong("notes", notes.length, NOTES_MAX_LENGTH);
  }

  return errors;
}

/** Call this only with values that passed `validateTaskForm`. */
export function toNewTask(values: TaskFormValues): NewTask {
  return {
    title: values.title.trim(),
    courseId: values.courseId || null,
    due: new Date(values.due).toISOString(),
    priority: values.priority,
    notes: values.notes.trim(),
  };
}

/** Subtasks follow the same rules as task titles. Undefined means the title is valid. */
export function validateSubtaskTitle(title: string): string | undefined {
  return validateTitle(title, "subtask");
}

function validateTitle(value: string, field: string): string | undefined {
  const { length } = value.trim();
  if (length === 0) return `Enter a ${field}`;
  if (length > TITLE_MAX_LENGTH) return tooLong(field, length, TITLE_MAX_LENGTH);
}

function tooLong(field: string, length: number, max: number): string {
  const extra = length - max;
  return `Shorten the ${field} by ${extra} ${extra === 1 ? "character" : "characters"} (the limit is ${max})`;
}
