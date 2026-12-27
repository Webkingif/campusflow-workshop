"use client";

import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { useLayoutEffect, useState } from "react";
import { useTasks } from "@/hooks/use-tasks";
import { announce } from "@/lib/announcer";
import {
  countMatches,
  defaultFilters,
  filterTasks,
  sortTasks,
  type TaskFilters,
  type TaskSort,
} from "@/lib/task-filters";
import { releaseKeptTasks } from "@/lib/task-store";
import { groupTasks } from "@/lib/tasks";
import type { Task } from "@/types";
import { TaskFilterBar } from "./task-filter-bar";
import { TaskGroup } from "./task-group";
import { TaskListSkeleton } from "./task-list-skeleton";

/** Every task in folders by due date, with filters. The page around it supplies the title. */
export function TasksView() {
  const state = useTasks();
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState<TaskSort>("due-soonest");

  // Visited pages stay mounted but hidden. The cleanup runs when this one is hidden.
  useLayoutEffect(() => releaseKeptTasks, []);

  if (state.status === "loading") {
    return (
      <>
        <p className="sr-only">Loading your tasks</p>
        <div className="h-28 rounded-xl bg-surface" />
        <TaskListSkeleton />
      </>
    );
  }

  const { tasks, now, keptIds } = state;
  const groups = groupTasks(filterTasks(tasks, filters), now, keptIds);
  const showsOpen = filters.status !== "completed";
  const showsCompleted = filters.status !== "open";
  // Rows rather than matches: a folder with only just-ticked tasks is not empty.
  const isEmpty =
    (!showsOpen ||
      groups.overdue.length + groups.today.length + groups.thisWeek.length + groups.later.length ===
        0) &&
    (!showsCompleted || groups.completed.length === 0);

  function changeFilters(next: TaskFilters) {
    setFilters(next);
    announce(formatCount(countMatches(tasks, next)));
  }

  const groupProps = (group: Task[]) => ({ tasks: sortTasks(group, sort), now });

  return (
    <>
      <div>
        <TaskFilterBar
          filters={filters}
          sort={sort}
          onFiltersChange={changeFilters}
          onSortChange={setSort}
        />
        <div className="mt-2 flex items-center justify-between gap-4">
          <p className="font-medium tabular-nums">{formatCount(countMatches(tasks, filters))}</p>
          <button
            type="button"
            onClick={() => changeFilters(defaultFilters)}
            className="min-h-11 cursor-pointer rounded-md px-4 font-medium hover:bg-surface"
          >
            Clear filters
          </button>
        </div>
      </div>

      {isEmpty ? (
        <p className="rounded-lg border border-dashed border-border-strong bg-surface px-4 py-5 text-muted-foreground">
          {tasks.length === 0
            ? "No tasks yet. Use “Add task” to add your first one."
            : "No tasks match these filters."}
        </p>
      ) : null}

      {showsOpen ? (
        <>
          <TaskGroup
            title="Overdue"
            tone="coral"
            icon={ExclamationCircleIcon}
            {...groupProps(groups.overdue)}
          />
          <TaskGroup title="Today" tone="sun" {...groupProps(groups.today)} />
          <TaskGroup title="Next 7 days" tone="sky" {...groupProps(groups.thisWeek)} />
          <TaskGroup title="Later" tone="lilac" {...groupProps(groups.later)} />
        </>
      ) : null}
      <TaskGroup
        // A new key, so the folder opens or closes again when the status filter asks for it.
        key={showsCompleted ? "open" : "closed"}
        title="Completed"
        tone="mint"
        {...groupProps(groups.completed)}
        countsCompleted
        collapsible
        startsOpen={showsCompleted}
      />
    </>
  );
}

function formatCount(count: number): string {
  return `${count} ${count === 1 ? "task" : "tasks"}`;
}
