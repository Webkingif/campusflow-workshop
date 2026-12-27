import { CheckIcon, ExclamationCircleIcon, FlagIcon } from "@heroicons/react/16/solid";
import { formatDue, formatTime } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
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
  const course = courses.find(({ id }) => id === task.courseId);
  const progress = subtaskProgress(task);
  const isDone = task.completedAt !== null;
  const isOverdue = !isDone && new Date(task.due) < now;

  return (
    // The layout follows the row's own width, not the screen's, so it also adapts in narrow columns.
    <div className="@container">
      <div className="flex items-start py-1 pr-3 pl-1">
        <label className="relative flex size-11 shrink-0 cursor-pointer items-center justify-center">
          <span className="sr-only">Mark &quot;{task.title}&quot; as done</span>
          {/* Read-only until step 4.1 connects it to the store. */}
          <input
            type="checkbox"
            checked={isDone}
            readOnly
            className="peer size-5 cursor-pointer appearance-none rounded-sm border-2 border-border-strong bg-surface transition-colors checked:border-success checked:bg-success hover:not-checked:bg-surface-muted"
          />
          <CheckIcon
            className="pointer-events-none absolute hidden size-4 text-success-foreground peer-checked:block"
            aria-hidden="true"
          />
        </label>

        <div className="flex min-w-0 flex-1 flex-col gap-1 py-2.5 pl-1 @min-[25rem]:flex-row @min-[25rem]:justify-between @min-[25rem]:gap-4">
          <div className="min-w-0">
            <p className="line-clamp-2 font-medium wrap-anywhere">{task.title}</p>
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
