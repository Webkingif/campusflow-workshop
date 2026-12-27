"use client";

import {
  ArrowUturnLeftIcon,
  CheckCircleIcon,
  CheckIcon,
  PencilSquareIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import { ExclamationCircleIcon, FlagIcon } from "@heroicons/react/16/solid";
import { useEffect, useRef, type ReactNode } from "react";
import { useTaskDetails } from "@/hooks/use-task-details";
import { formatShortDate, formatTime } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
import { setTaskDone } from "@/lib/task-store";
import { priorityLabels, subtaskProgress } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

type TaskDetailsProps = {
  task: Task;
  now: Date;
  /** The id of the title, for the panel or dialog around this to use as its label. */
  titleId: string;
  onClose: () => void;
};

/**
 * Everything about one task. It fills a panel or dialog, which supplies the surface.
 * The title takes focus on mount, so give it `key={task.id}` to repeat that for each task.
 */
export function TaskDetails({ task, now, titleId, onClose }: TaskDetailsProps) {
  const { openDialog } = useTaskDetails();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const course = courses.find(({ id }) => id === task.courseId);
  const progress = subtaskProgress(task);
  const due = new Date(task.due);
  const isDone = task.completedAt !== null;
  const DoneIcon = isDone ? ArrowUturnLeftIcon : CheckIcon;

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="relative flex flex-col gap-6 p-6 pt-4">
      <div>
        <div className="flex min-h-11 items-center pr-11">
          <p
            data-course={course?.color}
            className="course-tint flex min-w-0 items-center gap-1.5 rounded-full px-2.5 text-sm leading-6"
          >
            <span className="course-dot size-2 shrink-0 rounded-full" aria-hidden="true" />
            <span className="truncate">{course ? course.title : "No course"}</span>
          </p>
        </div>
        <h2
          ref={titleRef}
          id={titleId}
          tabIndex={-1}
          className="mt-2 text-xl font-semibold wrap-anywhere outline-none"
        >
          {task.title}
        </h2>
        {/* After the title, so it is the next Tab stop from there. */}
        <button
          type="button"
          aria-label="Close task details"
          onClick={onClose}
          className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-md hover:bg-surface-muted"
        >
          <XMarkIcon className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap gap-x-2 gap-y-3">
        {/* One button for both actions, so it keeps focus when the label changes. */}
        <button
          type="button"
          onClick={() => setTaskDone(task.id, !isDone)}
          className={cn(
            "flex min-h-11 cursor-pointer items-center gap-2 px-4 font-medium",
            isDone ? "rounded-md bg-surface-muted hover:bg-border" : "key-button",
          )}
        >
          <DoneIcon className="size-5" aria-hidden="true" />
          {isDone ? "Reopen" : "Mark complete"}
        </button>
        {/* Together, so they move to the next line as a pair. */}
        <div className="flex">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) =>
              openDialog({ type: "edit", taskId: task.id }, event.currentTarget)
            }
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3 font-medium hover:bg-surface-muted"
          >
            <PencilSquareIcon className="size-5" aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) =>
              openDialog({ type: "delete", taskId: task.id }, event.currentTarget)
            }
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3 font-medium text-danger hover:bg-surface-muted"
          >
            <TrashIcon className="size-5" aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <dl className="divide-y divide-border border-y border-border">
        <DetailRow label="Status">
          <TaskStatus task={task} now={now} />
        </DetailRow>
        <DetailRow label="Due">
          <time dateTime={task.due} className="tabular-nums">
            {formatShortDate(due)} · {formatTime(due)}
          </time>
        </DetailRow>
        <DetailRow label="Course">{course ? course.code : "None"}</DetailRow>
        <DetailRow label="Priority">
          {task.priority === "high" ? (
            <span className="flex items-center gap-1 text-warning">
              <FlagIcon className="size-4 shrink-0" aria-hidden="true" />
              {priorityLabels.high}
            </span>
          ) : (
            priorityLabels[task.priority]
          )}
        </DetailRow>
      </dl>

      <section>
        <h3 className="font-semibold">Notes</h3>
        {task.notes ? (
          <p className="mt-1 wrap-anywhere whitespace-pre-line">{task.notes}</p>
        ) : (
          <p className="mt-1 text-muted-foreground">No notes for this task.</p>
        )}
      </section>

      {progress ? (
        <section>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-semibold">Subtasks</h3>
            <p className="text-sm text-muted-foreground tabular-nums">{progress}</p>
          </div>
          <ul className="mt-2 flex flex-col gap-2">
            {task.subtasks.map((subtask) => (
              <li key={subtask.id} className="flex items-start gap-2">
                <span className="flex h-6 w-5 shrink-0 items-center justify-center">
                  {subtask.done ? (
                    <CheckCircleIcon className="size-5 text-success" aria-hidden="true" />
                  ) : (
                    <span className="size-4 rounded-full border-2 border-border-strong" />
                  )}
                </span>
                <span className="min-w-0 wrap-anywhere">
                  <span className="sr-only">{subtask.done ? "Done: " : "Not done: "}</span>
                  {subtask.title}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 py-2.5">
      <dt className="w-20 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

function TaskStatus({ task, now }: { task: Task; now: Date }) {
  if (task.completedAt !== null) {
    return (
      <span className="flex items-center gap-1 text-success">
        <CheckCircleIcon className="size-4 shrink-0" aria-hidden="true" />
        Completed
      </span>
    );
  }
  if (new Date(task.due) < now) {
    return (
      <span className="flex items-center gap-1 text-danger">
        <ExclamationCircleIcon className="size-4 shrink-0" aria-hidden="true" />
        Overdue
      </span>
    );
  }
  return "To do";
}
