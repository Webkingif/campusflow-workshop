"use client";

import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { useId, useState, type ComponentType, type SVGProps } from "react";
import { cn } from "@/lib/utils";
import { countOpen } from "@/lib/tasks";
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
  /** Shows only due times, for groups that are named after a day. */
  timeOnly?: boolean;
  /** Counts completed tasks too. Otherwise the number shows open tasks only. */
  countsCompleted?: boolean;
  /** The tab becomes a button that opens and closes the folder. */
  collapsible?: boolean;
  /** A collapsible folder starts closed without this. */
  startsOpen?: boolean;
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
  timeOnly,
  countsCompleted = false,
  collapsible = false,
  startsOpen = false,
}: TaskGroupProps) {
  const [isOpen, setIsOpen] = useState(!collapsible || startsOpen);
  const headingId = useId();
  const contentId = useId();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const isEmpty = tasks.length === 0;

  if (isEmpty && !emptyText) return null;

  const countValue = countsCompleted ? tasks.length : countOpen(tasks);
  const count = (
    <span className="min-w-6 shrink-0 rounded-full bg-surface px-1.5 text-center text-sm leading-6 font-medium tabular-nums">
      {countValue}
      <span className="sr-only">
        {countsCompleted ? null : " open"}
        {countValue === 1 ? " task" : " tasks"}
      </span>
    </span>
  );

  return (
    <section aria-labelledby={headingId} className={folderColors[tone]}>
      <div
        className={cn(
          "folder-tab -mb-px flex w-fit max-w-[calc(100%-2rem)] items-center gap-2 rounded-t-lg",
          !collapsible && "px-4 pt-2 pb-[5px]",
        )}
      >
        {collapsible ? (
          <Heading className="min-w-0 font-semibold">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => setIsOpen((open) => !open)}
              className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-t-lg pr-3 pl-4 text-left focus-visible:-outline-offset-4"
            >
              {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
              <span id={headingId} className="min-w-0">
                {title}
              </span>
              {count}
              <ChevronDownIcon
                className={cn("size-5 shrink-0 transition-transform", isOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>
          </Heading>
        ) : (
          <>
            {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
            <Heading id={headingId} className="min-w-0 font-semibold">
              {title}
            </Heading>
            {count}
          </>
        )}
      </div>

      <div className="rounded-xl rounded-tl-none bg-(--folder) p-1.5">
        {/* A closed folder keeps its coloured edge, so only the content is hidden. */}
        <div id={contentId} hidden={!isOpen}>
          {isEmpty ? (
            <p className="rounded-lg border border-dashed border-border-strong bg-surface px-4 py-5 text-muted-foreground">
              {emptyText}
            </p>
          ) : (
            <ul className="divide-y divide-border overflow-clip rounded-lg bg-surface">
              {tasks.map((task) => (
                <li key={task.id}>
                  <TaskRow task={task} now={now} timeOnly={timeOnly} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
