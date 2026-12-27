import Link from "next/link";
import { formatDay, formatTime } from "@/lib/dates";
import { classSessions, courses } from "@/lib/sample-data";
import { getNextSessions } from "@/lib/schedule";
import type { SessionKind } from "@/types";

const kindLabels: Record<SessionKind, string> = {
  lecture: "Lecture",
  lab: "Lab",
  tutorial: "Tutorial",
};

export function NextClassCard({ now }: { now: Date }) {
  const upcoming = getNextSessions(classSessions, now, 2);

  return (
    <section aria-labelledby="next-class" className="@container rounded-xl bg-surface p-4 pt-2">
      <div className="flex items-center justify-between gap-4">
        <h2 id="next-class" className="font-semibold">
          Next class
        </h2>
        <Link
          href="/schedule"
          className="-mr-2 flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-primary underline underline-offset-4 hover:bg-surface-muted"
        >
          Week view
        </Link>
      </div>

      {/* Follows the card's own width: side by side in the list, stacked in the narrow column. */}
      <ul className="mt-1 grid gap-3 @min-[30rem]:grid-cols-2">
        {upcoming.map(({ session, start, end }) => {
          const course = courses.find(({ id }) => id === session.courseId);
          return (
            <li
              key={start.toISOString()}
              data-course={course?.color}
              className="course-tint course-border rounded-md border-l-3 px-3 py-2.5"
            >
              <p className="font-medium">{course?.code}</p>
              <p className="text-sm tabular-nums">
                {formatDay(start, now)} · {formatTime(start)}–{formatTime(end)}
              </p>
              <p className="text-sm">
                {kindLabels[session.kind]} · {session.location}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
