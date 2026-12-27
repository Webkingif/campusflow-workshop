"use client";

import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { TaskGroup } from "@/components/tasks/task-group";
import { useTasks } from "@/hooks/use-tasks";
import { formatLongDate, formatShortDate, getDayPeriod } from "@/lib/dates";
import { groupByDay, groupTasks, summariseToday } from "@/lib/tasks";
import { CampusScene } from "./campus-scene";
import { NextClassCard } from "./next-class-card";
import { TodayLayout } from "./today-layout";
import { TodaySkeleton } from "./today-skeleton";

export function TodayView() {
  const state = useTasks();

  if (state.status === "loading") return <TodaySkeleton />;

  const { tasks, now } = state;
  const groups = groupTasks(tasks, now);
  const period = getDayPeriod(now);

  return (
    <TodayLayout
      top={
        <>
          <CampusScene period={period} className="h-28 w-full rounded-xl md:h-36" />
          <header>
            <h1>{formatLongDate(now)}</h1>
            <p className="mt-1 text-muted-foreground">
              Good {period}. {summariseToday(groups.today.length, groups.overdue.length)}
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
        collapsible
      />
    </TodayLayout>
  );
}
