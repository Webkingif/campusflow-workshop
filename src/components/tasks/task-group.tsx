import { useId, type ComponentType, type SVGProps } from "react";
import type { Task } from "@/types";
import { TaskRow } from "./task-row";

type TaskGroupTone = "coral" | "sun" | "sky" | "mint" | "lilac" | "rose";

type TaskGroupProps = {
  title: string;
  tasks: Task[];
  now: Date;
  /** Use 3 when the group sits under another section heading. */
  headingLevel?: 2 | 3;
  /** A 20 px solid Heroicon. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  /** The folder colour. Coral is for overdue and sun is for today. */
  tone?: TaskGroupTone;
  /** Shown when there are no tasks. Without it, an empty group renders nothing. */
  emptyText?: string;
};

const folderColors: Record<TaskGroupTone, string> = {
  coral: "[--folder:var(--cf-coral)]",
  sun: "[--folder:var(--cf-sun)]",
  sky: "[--folder:var(--cf-sky)]",
  mint: "[--folder:var(--cf-mint)]",
  lilac: "[--folder:var(--cf-lilac)]",
  rose: "[--folder:var(--cf-rose)]",
};

/** A coloured folder: a tab with the title, and a list of tasks inside. */
export function TaskGroup({
  title,
  tasks,
  now,
  headingLevel = 2,
  icon: Icon,
  tone = "sky",
  emptyText,
}: TaskGroupProps) {
  const headingId = useId();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const isEmpty = tasks.length === 0;

  if (isEmpty && !emptyText) return null;

  return (
    <section aria-labelledby={headingId} className={folderColors[tone]}>
      <div className="folder-tab -mb-px flex w-fit max-w-[calc(100%-2rem)] items-center gap-2 rounded-t-lg px-4 pt-2 pb-[5px]">
        {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
        <Heading id={headingId} className="min-w-0 font-semibold">
          {title}
        </Heading>
        <p className="min-w-6 shrink-0 rounded-full bg-surface px-1.5 text-center text-sm leading-6 font-medium tabular-nums">
          {tasks.length}
          <span className="sr-only">{tasks.length === 1 ? " task" : " tasks"}</span>
        </p>
      </div>

      <div className="rounded-xl rounded-tl-none bg-(--folder) p-1.5">
        {isEmpty ? (
          <p className="rounded-lg border border-dashed border-border-strong bg-surface px-4 py-5 text-muted-foreground">
            {emptyText}
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-lg bg-surface">
            {tasks.map((task) => (
              <li key={task.id}>
                <TaskRow task={task} now={now} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
