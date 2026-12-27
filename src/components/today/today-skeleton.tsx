import { TaskListSkeleton } from "@/components/tasks/task-list-skeleton";
import { TodayLayout } from "./today-layout";

/** Holds the shape of the Today page while tasks load. Still on purpose: no pulsing. */
export function TodaySkeleton() {
  return (
    <TodayLayout
      top={
        <>
          <h1 className="sr-only">Today</h1>
          <p className="sr-only">Loading your tasks</p>
          <div className="h-28 rounded-xl bg-surface md:h-36" />
          <div className="flex flex-col gap-3 py-1">
            <div className="h-8 w-64 max-w-full rounded-sm bg-surface lg:h-10" />
            <div className="h-4 w-72 max-w-full rounded-sm bg-surface" />
          </div>
          <TaskListSkeleton />
        </>
      }
      aside={<div className="hidden h-64 rounded-xl bg-surface xl:block" />}
    />
  );
}
