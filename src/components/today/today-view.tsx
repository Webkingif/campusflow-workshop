"use client";

import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { useLayoutEffect } from "react";
import { TaskGroup } from "@/components/tasks/task-group";
import { useTasks } from "@/hooks/use-tasks";
import { formatLongDate, formatShortDate, getDayPeriod } from "@/lib/dates";
import { releaseKeptTasks } from "@/lib/task-store";
import { countOpen, groupByDay, groupTasks, summariseToday } from "@/lib/tasks";
import { CampusScene } from "./campus-scene";
import { NextClassCard } from "./next-class-card";
import { TodayLayout } from "./today-layout";
import { TodaySkeleton } from "./today-skeleton";

export function TodayView() {
  const state = useTasks();

  // Visited pages stay mounted but hidden. The cleanup runs when this one is hidden.
  useLayoutEffect(() => releaseKeptTasks, []);

  if (state.status === "loading") return <TodaySkeleton />;

  const { tasks, now, keptIds } = state;
  const groups = groupTasks(tasks, now, keptIds);
  const period = getDayPeriod(now);

  return (
    <TodayLayout
      top={
        <>
          <CampusScene period={period} className="h-28 w-full rounded-xl md:h-36" />
          <header>
            <h1>{formatLongDate(now)}</h1>
            <p className="mt-1 text-muted-foreground">
              Good {period}. {summariseToday(countOpen(groups.today), countOpen(groups.overdue))}
            </p>
          </header>
          <TaskGroup
            title="Overdue"
            tone="coral"
            icon={ExclamationCircleIcon}
            tasks={groups.overdue}
            now={now}
          />
          <TaskGroup
            title="Due today"
            tone="sun"
            tasks={groups.today}
            now={now}
            emptyText="Nothing else due today."
          />
        </>
      }
      aside={<NextClassCard now={now} />}
    >
      <section aria-labelledby="this-week" className="flex flex-col gap-4">
        <h2 id="this-week" className="text-xl font-semibold">
          This week
        </h2>
        {groups.thisWeek.length === 0 ? (
          <p className="text-muted-foreground">Nothing due in the next seven days.</p>
        ) : (
          groupByDay(groups.thisWeek).map((day) => (
            <TaskGroup
              key={day.date.toISOString()}
              title={formatShortDate(day.date)}
              headingLevel={3}
              tone="sky"
              tasks={day.tasks}
              now={now}
              timeOnly
            />
          ))
        )}
      </section>
      <TaskGroup
        title="Completed today"
        tone="mint"
        tasks={groups.completedToday}
        now={now}
        countsCompleted
        collapsible
      />
    </TodayLayout>
  );
}
