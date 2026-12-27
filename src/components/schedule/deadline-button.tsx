"use client";

import { ClockIcon, ExclamationCircleIcon } from "@heroicons/react/16/solid";
import { useTaskDetails } from "@/hooks/use-task-details";
import { formatTime } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

/** An open task on the schedule. Its height, 44 px, is `deadlineMinutes` on the grid. */
export function DeadlineButton({ task, now }: { task: Task; now: Date }) {
  const { selectedId, openDetails, closeDetails } = useTaskDetails();
  const course = courses.find(({ id }) => id === task.courseId);
  const isSelected = selectedId === task.id;
  const isOverdue = new Date(task.due) < now;
  const Icon = isOverdue ? ExclamationCircleIcon : ClockIcon;

  return (
    <button
      type="button"
      data-details-trigger={task.id}
      data-course={course?.color}
      aria-expanded={isSelected}
      onClick={(event) =>
        isSelected ? closeDetails() : openDetails(task.id, event.currentTarget)
      }
      className={cn(
        "course-outline block h-11 w-full cursor-pointer rounded-md border bg-surface px-1.5 text-left text-xs hover:bg-surface-muted",
        isSelected && "border-2 bg-surface-muted px-1.25",
      )}
    >
      <span className={cn("flex items-center gap-0.75", isOverdue && "text-danger")}>
        <Icon className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="sr-only">Due </span>
        <span className="tabular-nums">{formatTime(new Date(task.due))}</span>
        {isOverdue ? <span>Overdue</span> : null}
      </span>
      <span className="block truncate font-medium">{task.title}</span>
    </button>
  );
}
