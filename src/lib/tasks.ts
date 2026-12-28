import { addDays, isSameDay, startOfDay } from "@/lib/dates";
import type { Priority, Task } from "@/types";

export type TaskGroups = {
  /** The due time has passed (including earlier today). */
  overdue: Task[];
  /** Due later today. */
  today: Task[];
  /** Due from tomorrow up to seven days ahead. */
  thisWeek: Task[];
  /** Due after that. */
  later: Task[];
  /** Every completed task. */
  completed: Task[];
  /** Completed today, whenever it was due. */
  completedToday: Task[];
};

/**
 * Sorts tasks into groups, each by due date with the soonest first. The first four groups hold open
 * tasks, plus completed ones in `keptIds`, which are in the completed groups as well.
 */
export function groupTasks(
  tasks: Task[],
  now: Date,
  keptIds: ReadonlySet<string> = new Set(),
): TaskGroups {
  const groups: TaskGroups = {
    overdue: [],
    today: [],
    thisWeek: [],
    later: [],
    completed: [],
    completedToday: [],
  };
  const tomorrow = addDays(startOfDay(now), 1);
  const afterThisWeek = addDays(startOfDay(now), 8);

  // Compare as dates, not strings: ISO strings can carry different time zone offsets.
  const byDue = tasks
    .map((task) => ({ task, due: new Date(task.due) }))
    .sort((a, b) => a.due.getTime() - b.due.getTime());

  for (const { task, due } of byDue) {
    const completedAt = task.completedAt === null ? null : new Date(task.completedAt);
    if (completedAt) {
      groups.completed.push(task);
      if (isSameDay(completedAt, now)) groups.completedToday.push(task);
      if (!keptIds.has(task.id)) continue;
    }

    // A completed task can't become overdue later on.
    if (due < (completedAt ?? now)) {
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

export const priorityLabels: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

/** Open tasks and the completed ones in `keptIds`, by due date with the soonest first. */
export function getOpenTasks(tasks: Task[], keptIds: ReadonlySet<string>): Task[] {
  return tasks
    .filter(({ id, completedAt }) => completedAt === null || keptIds.has(id))
    .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
}

export function countOpen(tasks: Task[]): number {
  return tasks.filter((task) => task.completedAt === null).length;
}

export type TaskDay = {
  /** Midnight at the start of the day. */
  date: Date;
  tasks: Task[];
};

/** Splits tasks that are sorted by due date into days. Days without tasks are left out. */
export function groupByDay(sortedTasks: Task[]): TaskDay[] {
  const days: TaskDay[] = [];

  for (const task of sortedTasks) {
    const date = startOfDay(new Date(task.due));
    const lastDay = days.at(-1);
    if (lastDay && isSameDay(lastDay.date, date)) {
      lastDay.tasks.push(task);
    } else {
      days.push({ date, tasks: [task] });
    }
  }

  return days;
}

/** "2 tasks due today, 1 overdue." A part that is zero is left out. */
export function summariseToday(dueCount: number, overdueCount: number): string {
  const countTasks = (count: number) => `${count} ${count === 1 ? "task" : "tasks"}`;

  if (dueCount === 0 && overdueCount === 0) return "Nothing due today.";
  if (dueCount === 0) return `${countTasks(overdueCount)} overdue.`;
  if (overdueCount === 0) return `${countTasks(dueCount)} due today.`;
  return `${countTasks(dueCount)} due today, ${overdueCount} overdue.`;
}

/** "2 of 5", or null when the task has no subtasks. */
export function subtaskProgress(task: Task): string | null {
  if (task.subtasks.length === 0) return null;
  const done = task.subtasks.filter((subtask) => subtask.done).length;
  return `${done} of ${task.subtasks.length}`;
}
