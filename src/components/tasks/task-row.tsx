"use client";

import { CheckIcon, ExclamationCircleIcon, FlagIcon } from "@heroicons/react/16/solid";
import { useState, type ChangeEvent } from "react";
import { flushSync } from "react-dom";
import { useTaskDetails } from "@/hooks/use-task-details";
import { formatDue, formatTime } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
import { setTaskDone } from "@/lib/task-store";
import { subtaskProgress } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

type TaskRowProps = {
  task: Task;
  now: Date;
  /** Shows only the due time, for lists that already name the day. */
  timeOnly?: boolean;
};

/** One task in a list. The list around it supplies the surface and the dividers. */
export function TaskRow({ task, now, timeOnly = false }: TaskRowProps) {
  const { selectedId, openDetails, closeDetails } = useTaskDetails();
  const isSelected = selectedId === task.id;
  const course = courses.find(({ id }) => id === task.courseId);
  const progress = subtaskProgress(task);
  const isDone = task.completedAt !== null;
  // Only animate a change that happens here, not a row that appears already completed.
  const [startedDone] = useState(isDone);
  const isOverdue = !isDone && new Date(task.due) < now;

  function handleDoneChange(event: ChangeEvent<HTMLInputElement>) {
    const checkbox = event.currentTarget;
    const hadFocus = document.activeElement === checkbox;
    const row = checkbox.closest("li");
    const neighbour = row?.nextElementSibling ?? row?.previousElementSibling;

    // Update the page now, to find out whether the row has moved to another group.
    flushSync(() => setTaskDone(task.id, checkbox.checked));

    if (hadFocus && !checkbox.isConnected) {
      const nextCheckbox = neighbour?.querySelector<HTMLElement>("input[type=checkbox]");
      if (nextCheckbox) nextCheckbox.focus();
      else document.getElementById("main")?.focus({ preventScroll: true });
    }
  }

  return (
    // The layout follows the row's own width, not the screen's, so it also adapts in narrow columns.
    <div className="@container">
      <div
        className={cn(
          "relative flex items-start py-1 pr-3 pl-1 transition-colors has-[button:hover]:bg-surface-muted",
          isSelected &&
            "bg-surface-muted [--row-before:var(--cf-surface-muted)] before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-primary",
          isDone && "bg-surface-done",
          isDone && !startedDone && "just-done",
        )}
      >
        {/* Above the button below, which covers the whole row. */}
        <label className="relative z-10 flex size-11 shrink-0 cursor-pointer items-center justify-center">
          <span className="sr-only">Mark &quot;{task.title}&quot; as done</span>
          <span className="done-check flex size-5 items-center justify-center">
            <input
              type="checkbox"
              checked={isDone}
              onChange={handleDoneChange}
              className="peer size-5 cursor-pointer appearance-none rounded-sm border-2 border-border-strong bg-surface transition-colors checked:border-success checked:bg-success hover:not-checked:bg-surface-muted"
            />
            <CheckIcon
              className="done-tick pointer-events-none absolute hidden size-4 text-success-foreground peer-checked:block"
              aria-hidden="true"
            />
          </span>
        </label>

        <div className="flex min-w-0 flex-1 flex-col gap-1 py-2.5 pl-1 @min-[25rem]:flex-row @min-[25rem]:justify-between @min-[25rem]:gap-4">
          <div className="min-w-0">
            <button
              type="button"
              data-details-trigger={task.id}
              aria-expanded={isSelected}
              onClick={(event) =>
                isSelected ? closeDetails() : openDetails(task.id, event.currentTarget)
              }
              className="block cursor-pointer text-left font-medium outline-none after:absolute after:inset-0 focus-visible:after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-focus"
            >
              <span className="line-clamp-2 wrap-anywhere">
                <span className={cn(isDone && "strike-line")}>{task.title}</span>
              </span>
            </button>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span
                data-course={course?.color}
                className="course-tint flex items-center gap-1.5 rounded-full px-2"
              >
                <span className="course-dot size-2 shrink-0 rounded-full" aria-hidden="true" />
                {course ? course.code : "No course"}
              </span>
              {progress ? <span>{progress} subtasks</span> : null}
              {task.priority === "high" ? (
                <span className="flex items-center gap-1 text-warning">
                  <FlagIcon className="size-4 shrink-0" aria-hidden="true" />
                  High priority
                </span>
              ) : null}
            </div>
          </div>

          <p
            className={cn(
              "flex shrink-0 items-center gap-1 self-start text-sm leading-6 tabular-nums",
              isOverdue && "text-danger",
            )}
          >
            {isOverdue ? (
              <ExclamationCircleIcon className="size-4 shrink-0" aria-hidden="true" />
            ) : null}
            <time dateTime={task.due}>
              {isOverdue ? "Overdue · " : null}
              {timeOnly ? formatTime(new Date(task.due)) : formatDue(task.due, now)}
            </time>
          </p>
        </div>
      </div>
    </div>
  );
}
