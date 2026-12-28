/** Holds the shape of a task list while tasks load. Still on purpose: no pulsing. */
export function TaskListSkeleton() {
  return (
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
  );
}
