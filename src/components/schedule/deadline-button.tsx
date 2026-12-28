"use client";

import { ClockIcon, ExclamationCircleIcon } from "@heroicons/react/16/solid";
import { useTaskDetails } from "@/hooks/use-task-details";
import { formatTime } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

type DeadlineButtonProps = {
  task: Task;
  now: Date;
  /** Larger text and two lines for the title, where the height doesn't stand for time. */
  isRoomy?: boolean;
};

/** An open task on the schedule. On the grid its height, 44 px, is `deadlineMinutes`. */
export function DeadlineButton({ task, now, isRoomy = false }: DeadlineButtonProps) {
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
        "course-outline block w-full cursor-pointer rounded-md border bg-surface text-left hover:bg-surface-muted",
        isRoomy ? "min-h-11 px-3 py-2 text-sm" : "h-11 px-1.5 text-xs",
        // A ring and not a wider border, so the text doesn't move.
        isSelected && "bg-surface-muted inset-ring inset-ring-(--course,var(--cf-border-strong))",
      )}
    >
      <span className={cn("flex items-center gap-0.75", isOverdue && "text-danger")}>
        <Icon className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="sr-only">Due </span>
        <span className="tabular-nums">{formatTime(new Date(task.due))}</span>
        {isOverdue ? <span>Overdue</span> : null}
      </span>
      <span className={cn("font-medium", isRoomy ? "line-clamp-2 text-base wrap-anywhere" : "block truncate")}>{task.title}</span>
    </button>
  );
}
