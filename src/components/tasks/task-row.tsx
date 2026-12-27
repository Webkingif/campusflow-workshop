import { CheckIcon, ExclamationCircleIcon, FlagIcon } from "@heroicons/react/16/solid";
import { formatDue } from "@/lib/dates";
import { courses } from "@/lib/sample-data";
import { subtaskProgress } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

type TaskRowProps = {
  task: Task;
  now: Date;
};

/** One task in a list. The list around it supplies the surface and the dividers. */
export function TaskRow({ task, now }: TaskRowProps) {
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
            className="peer sunken size-5 cursor-pointer appearance-none bg-field hover:bg-surface-muted"
          />
          <CheckIcon
            className="pointer-events-none absolute hidden size-4 text-success peer-checked:block"
            aria-hidden="true"
          />
        </label>

        <div className="flex min-w-0 flex-1 flex-col gap-1 py-2.5 pl-1 @min-[25rem]:flex-row @min-[25rem]:justify-between @min-[25rem]:gap-4">
          <div className="min-w-0">
            <p className="line-clamp-2 font-medium wrap-anywhere">{task.title}</p>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                {course ? (
                  <span
                    data-course={course.color}
                    className="course-dot size-2.5 shrink-0"
                    aria-hidden="true"
                  />
                ) : null}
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
              {formatDue(task.due, now)}
            </time>
          </p>
        </div>
      </div>
    </div>
  );
}
