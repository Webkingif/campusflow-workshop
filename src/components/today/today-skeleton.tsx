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
          <div className="divide-y divide-border rounded-xl bg-surface">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex gap-4 p-4">
                <div className="size-5 shrink-0 rounded-sm bg-border" />
                <div className="flex flex-1 flex-col gap-3">
                  <div className="h-4 w-3/5 rounded-sm bg-border" />
                  <div className="h-4 w-1/4 rounded-sm bg-border" />
                </div>
              </div>
            ))}
          </div>
        </>
      }
      aside={<div className="hidden h-64 rounded-xl bg-surface xl:block" />}
    />
  );
}
