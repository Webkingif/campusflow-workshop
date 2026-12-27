import {
  getMinutes,
  gridEndHour,
  gridStartHour,
  sessionKindLabels,
} from "@/lib/schedule";
import { courses } from "@/lib/sample-data";
import type { ClassSession } from "@/types";

const gridMinutes = (gridEndHour - gridStartHour) * 60;

/** One class in a day column. The column is as tall as the grid, so percentages are times. */
export function ClassBlock({ session }: { session: ClassSession }) {
  const course = courses.find(({ id }) => id === session.courseId);
  const start = getMinutes(session.start);
  const duration = getMinutes(session.end) - start;

  return (
    <li
      className="absolute inset-x-1 py-px"
      style={{
        top: `${((start - gridStartHour * 60) / gridMinutes) * 100}%`,
        height: `${(duration / gridMinutes) * 100}%`,
      }}
    >
      <div
        data-course={course?.color}
        className="course-tint course-border h-full overflow-hidden rounded-md border-l-3 py-1 pr-1 pl-2 text-xs"
      >
        <p className="text-sm font-semibold">{course?.code}</p>
        <p className="tabular-nums">
          {session.start}–{session.end}
        </p>
        <p className="text-balance">{session.location}</p>
        {/* A one-hour block has no room for this. */}
        {duration >= 90 ? <p>{sessionKindLabels[session.kind]}</p> : null}
      </div>
    </li>
  );
}
