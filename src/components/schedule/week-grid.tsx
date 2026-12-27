import { useId } from "react";
import { formatShortDate, isSameDay } from "@/lib/dates";
import { classSessions } from "@/lib/sample-data";
import { getSessionsOn, gridEndHour, gridStartHour } from "@/lib/schedule";
import { cn } from "@/lib/utils";
import { ClassBlock } from "./class-block";

const hours = Array.from({ length: gridEndHour - gridStartHour }, (_, i) => gridStartHour + i);

/** 5 rem for each hour: a one-hour class needs four lines of text in the narrowest column. */
const bodyHeight = "h-200";

/** Days as columns and hours as rows. Each day is a section, so it also reads well as a list. */
export function WeekGrid({ days, now }: { days: Date[]; now: Date }) {
  return (
    // Focusable, so the keyboard can scroll it when the columns don't fit.
    <div
      role="region"
      aria-label="Timetable"
      tabIndex={0}
      className="overflow-x-auto rounded-xl bg-surface p-3 pb-5"
    >
      <div
        className={cn(
          "grid",
          days.length > 5
            ? "grid-cols-[3.25rem_repeat(7,minmax(7rem,1fr))]"
            : "grid-cols-[3.25rem_repeat(5,minmax(7rem,1fr))]",
        )}
      >
        <HourLabels />
        {days.map((day) => (
          <DayColumn key={day.toISOString()} day={day} isToday={isSameDay(day, now)} />
        ))}
      </div>
    </div>
  );
}

/** Hidden from screen readers, because every class says its own times. */
function HourLabels() {
  return (
    // Stays in view when the grid scrolls sideways. The offset covers the padding of the region.
    <div aria-hidden="true" className="sticky -left-3 z-10 -ml-3 bg-surface pt-14 pl-3">
      <div className={cn("relative", bodyHeight)}>
        {[...hours, gridEndHour].map((hour, index) => (
          <span
            key={hour}
            className="absolute right-2 -translate-y-1/2 text-xs text-muted-foreground tabular-nums"
            style={{ top: `${(index / hours.length) * 100}%` }}
          >
            {String(hour).padStart(2, "0")}:00
          </span>
        ))}
      </div>
    </div>
  );
}

function DayColumn({ day, isToday }: { day: Date; isToday: boolean }) {
  const headingId = useId();
  const sessions = getSessionsOn(classSessions, day);

  return (
    <section aria-labelledby={headingId} className="min-w-0">
      <div className="h-14 px-1 pb-2">
        <h3
          id={headingId}
          className={cn(
            "flex h-full flex-col items-center justify-center rounded-md text-sm leading-5 font-semibold",
            isToday && "bg-mint",
          )}
        >
          {formatShortDate(day)}
          {isToday ? <span className="font-normal">Today</span> : null}
        </h3>
      </div>

      <div
        className={cn(
          "relative border-l border-border",
          bodyHeight,
          isToday && "bg-surface-muted",
        )}
      >
        <div aria-hidden="true" className="absolute inset-0 flex flex-col border-b border-border">
          {hours.map((hour) => (
            <div key={hour} className="flex-1 border-t border-border" />
          ))}
        </div>
        {sessions.length === 0 ? (
          <p className="sr-only">No classes</p>
        ) : (
          <ul>
            {sessions.map((session) => (
              <ClassBlock key={session.id} session={session} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
