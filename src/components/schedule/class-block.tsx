import { courses } from "@/lib/sample-data";
import { getMinutes, sessionKindLabels } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import type { ClassSession } from "@/types";
import { toGridPercent } from "./grid-position";

type ClassBlockProps = {
  session: ClassSession;
  /** Leaves the right half of the column free for deadlines during the class. */
  isHalf: boolean;
};

/** One class in a day column. */
export function ClassBlock({ session, isHalf }: ClassBlockProps) {
  const course = courses.find(({ id }) => id === session.courseId);
  const start = getMinutes(session.start);
  const end = getMinutes(session.end);

  return (
    <li
      className={cn("absolute left-1 py-px", isHalf ? "right-[calc(50%+0.125rem)]" : "right-1")}
      style={{
        top: `${toGridPercent(start)}%`,
        height: `${toGridPercent(end) - toGridPercent(start)}%`,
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
        {end - start >= 90 ? <p>{sessionKindLabels[session.kind]}</p> : null}
      </div>
    </li>
  );
}
