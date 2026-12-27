import { useId, type ComponentType, type SVGProps } from "react";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";
import { TaskRow } from "./task-row";

type TaskGroupTone = "main" | "default" | "danger";

type TaskGroupProps = {
  title: string;
  tasks: Task[];
  now: Date;
  /** Use 3 when the group sits under another section heading. */
  headingLevel?: 2 | 3;
  /** A 20 px solid Heroicon. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  /** "main" is the navy title bar: use it for one group per page. "danger" is for overdue. */
  tone?: TaskGroupTone;
  /** Shown when there are no tasks. Without it, an empty group renders nothing. */
  emptyText?: string;
};

const titleBarStyles: Record<TaskGroupTone, string> = {
  main: "titlebar",
  default: "titlebar-inactive",
  danger: "bg-danger-soft text-danger",
};

/** A window with a title bar and a list of tasks. */
export function TaskGroup({
  title,
  tasks,
  now,
  headingLevel = 2,
  icon: Icon,
  tone = "default",
  emptyText,
}: TaskGroupProps) {
  const headingId = useId();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const isEmpty = tasks.length === 0;

  if (isEmpty && !emptyText) return null;

  return (
    <section aria-labelledby={headingId} className="raised bg-surface p-[3px]">
      <div className={cn("flex items-center gap-2 px-3 py-1.5", titleBarStyles[tone])}>
        {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
        <Heading id={headingId} className="min-w-0 flex-1 font-bold">
          {title}
        </Heading>
        <p className="shrink-0 tabular-nums">
          {tasks.length}
          <span className="sr-only">{tasks.length === 1 ? " task" : " tasks"}</span>
        </p>
      </div>

      {isEmpty ? (
        <p className="mt-[3px] border border-dashed border-border-strong bg-field px-3 py-4 text-muted-foreground">
          {emptyText}
        </p>
      ) : (
        <ul className="sunken mt-[3px] divide-y divide-border bg-field">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskRow task={task} now={now} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
