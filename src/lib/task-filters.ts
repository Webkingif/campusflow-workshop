import { courses } from "@/lib/sample-data";
import type { Priority, Task } from "@/types";

export type StatusFilter = "open" | "completed" | "all";
export type TaskSort = "due-soonest" | "due-latest" | "priority";

export type TaskFilters = {
  /** "all", "none" for tasks without a course, or the id of a course. */
  course: string;
  status: StatusFilter;
  priority: "any" | Priority;
};

export const defaultFilters: TaskFilters = { course: "all", status: "open", priority: "any" };

const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

/**
 * Applies the course and priority filters. The status filter decides which folders are shown
 * instead, because a task ticked on this page stays in its folder.
 */
export function filterTasks(tasks: Task[], { course, priority }: TaskFilters): Task[] {
  return tasks.filter(
    (task) =>
      (course === "all" || course === getCourseFilter(task)) &&
      (priority === "any" || task.priority === priority),
  );
}

/** How many tasks match all the filters. Tasks kept in place after ticking count as completed. */
export function countMatches(tasks: Task[], filters: TaskFilters): number {
  return filterTasks(tasks, filters).filter(
    (task) => filters.status === "all" || (filters.status === "open") === (task.completedAt === null),
  ).length;
}

/** Returns a sorted copy. Tasks with the same priority are sorted by due date, soonest first. */
export function sortTasks(tasks: Task[], sort: TaskSort): Task[] {
  const byDue = (a: Task, b: Task) => new Date(a.due).getTime() - new Date(b.due).getTime();
  return tasks.toSorted((a, b) => {
    if (sort === "due-latest") return byDue(b, a);
    if (sort === "priority") {
      return priorityOrder[a.priority] - priorityOrder[b.priority] || byDue(a, b);
    }
    return byDue(a, b);
  });
}

function getCourseFilter(task: Task): string {
  // The rest of the app shows an unknown course as "No course" too.
  return courses.find(({ id }) => id === task.courseId)?.id ?? "none";
}
