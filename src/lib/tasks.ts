import { addDays, isSameDay, startOfDay } from "@/lib/dates";
import type { Task } from "@/types";

export type TaskGroups = {
  /** Open, and the due time has passed (including earlier today). */
  overdue: Task[];
  /** Open and due later today. */
  today: Task[];
  /** Open and due from tomorrow up to seven days ahead. */
  thisWeek: Task[];
  /** Open and due after that. */
  later: Task[];
  /** Completed today, whenever it was due. */
  completedToday: Task[];
};

/** Tasks completed before today are left out. Each group is sorted by due date, soonest first. */
export function groupTasks(tasks: Task[], now: Date): TaskGroups {
  const groups: TaskGroups = {
    overdue: [],
    today: [],
    thisWeek: [],
    later: [],
    completedToday: [],
  };
  const tomorrow = addDays(startOfDay(now), 1);
  const afterThisWeek = addDays(startOfDay(now), 8);

  // Compare as dates, not strings: ISO strings can carry different time zone offsets.
  const byDue = tasks
    .map((task) => ({ task, due: new Date(task.due) }))
    .sort((a, b) => a.due.getTime() - b.due.getTime());

  for (const { task, due } of byDue) {
    if (task.completedAt !== null) {
      if (isSameDay(new Date(task.completedAt), now)) groups.completedToday.push(task);
    } else if (due < now) {
      groups.overdue.push(task);
    } else if (due < tomorrow) {
      groups.today.push(task);
    } else if (due < afterThisWeek) {
      groups.thisWeek.push(task);
    } else {
      groups.later.push(task);
    }
  }

  return groups;
}

/** "2 of 5", or null when the task has no subtasks. */
export function subtaskProgress(task: Task): string | null {
  if (task.subtasks.length === 0) return null;
  const done = task.subtasks.filter((subtask) => subtask.done).length;
  return `${done} of ${task.subtasks.length}`;
}
